# CI audit

The `check` job runs `npm run check:audit`, which is `node scripts/audit-check.mjs`.

The script runs `npm audit --json --audit-level=high` and reads that JSON. High and critical advisories fail the job. Moderate, low, and info advisories stay reported by npm and do not fail the job. The audit level is `high`.

## Allowlist

`scripts/audit-check.mjs` has one entry:

| id | expires | reason |
| --- | --- | --- |
| `GHSA-fc5q-39xc-vjpf` | `2026-12-15` | picomatch `<=4.0.7` (ReDoS via repeated extglobs) has no patched release. Every installed copy is a devDependency of vitest, vite, or tinyglobby. Renewed from `2026-12-01` because no published version sits outside that range. |

The entry waives that advisory id only while all of these stay true:

- The UTC date is before `2026-12-15`. On `2026-12-15` the waiver stops and the advisory fails the job again.
- Every installed copy has `dev: true` in `package-lock.json`, on each `npm audit` node and on every lockfile copy of that package. `devOptional` is not dev-only: `npm ls --omit=dev` still installs those packages. A copy without `dev: true` fails the job, and the waiver is not applied.
- `npm audit --omit=dev --json` does not contain this advisory id. The script reads that output. An exact id match voids the waiver. A longer id such as `GHSA-fc5q-39xc-vjpfX` or `GHSA-fc5q-39xc-vjpf-extra` is a different advisory.
- No stable release of the package sits outside the advisory range. The script reads `npm view picomatch versions --json --prefer-online`. Prereleases are ignored. A stable version outside `<=4.0.7` means a patched picomatch is published, the waiver stops, and the job fails on the advisory again.

npm suggests fixing the finding by moving vitest to `3.1.4`, a semver-major downgrade of a different package. The waiver looks for a stable picomatch release outside `<=4.0.7`.

## Why the waiver was renewed

Checked on 2026-11-30. `npm view picomatch version` is `4.0.7`. The published version list ends at `4.0.7`. [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) lists patched versions as none and affected versions as `<=4.0.7`. GitHub withdrew the advisory on 2026-11-18 because it is not a security issue. `npm audit --audit-level=high` on this lockfile currently reports zero high or critical advisories and does not mention picomatch. The waiver stays so a restored advisory still passes until `2026-12-15`.

No parent upgrade leaves the range. The installed copies, and the latest parent releases checked the same day, all resolve picomatch to `4.0.7`:

- `vitest@5.0.5` (latest `5.1.2`) depends on `picomatch@^4.0.7`
- `vite@8.3.4` (latest `8.4.0`) depends on `picomatch@^4.0.7`
- `tinyglobby@0.2.17` (latest) depends on `picomatch@^4.0.4`
- `fdir@6.5.0` (latest) has an optional peer of `picomatch@^3 || ^4`

An `overrides` entry cannot select a version that is not on the registry. A direct dependency on `picomatch@4.0.7` is the same release already installed.

The expired entry can stay in the file. The date check is what makes the job fail again. Delete the entry in a follow-up once the package is upgraded or the finding is otherwise gone.

## Dependency path

Checked on the lockfile with `npm ls picomatch --all` and `npm audit --omit=dev` (zero vulnerabilities). picomatch `4.0.7` is installed only as a devDependency:

- `vitest@5.0.5` → `picomatch@4.0.7`
- `vitest@5.0.5` → `vite@8.3.4` → `picomatch@4.0.7`
- `vitest@5.0.5` → `tinyglobby@0.2.17` → `picomatch@4.0.7`
- `vitest@5.0.5` → `tinyglobby@0.2.17` → `fdir@6.5.0` → `picomatch@4.0.7` (deduped)
- `typescript-eslint@8.71.2` → `@typescript-eslint/typescript-estree@8.71.2` → `tinyglobby@0.2.17` → `picomatch@4.0.7`

`typescript-eslint`, `vitest`, and `vite` are devDependencies. `npm audit --omit=dev` reports no vulnerabilities, so production dependencies do not reach this advisory. Lockfile copies:

- `node_modules/vitest/node_modules/picomatch`
- `node_modules/vite/node_modules/picomatch`
- `node_modules/tinyglobby/node_modules/picomatch`

Each of those entries is `dev: true`. `devOptional` would not qualify.

Parents that npm marks high only because they depend on this advisory (`fdir`, `tinyglobby`, `vite`, `vitest`, and `@typescript-eslint/typescript-estree` through `tinyglobby`) follow the same waiver. A different high or critical advisory on any of those packages still fails the job.

## Other gates

Lighthouse (`bash scripts/ci-lighthouse.sh`), the Stripe key check, gitleaks, the database-write allowlist, the member-route check, lint, typecheck, unit tests, the build, the client-bundle scan, and end-to-end tests are separate steps.
