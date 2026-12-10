import type { ToolSeed } from '@/lib/catalog-types'
import { SCOUTED_2026_11_16, FRESHNESS_2026_11_16, none, tool } from '../shared'

/** Tools from the 2026-11-16 bot scout, in catalog order. */
export const scouted20261116ToolSeeds: ToolSeed[] = [
  // Bot scout 2026-11-16. Unrated: no editorial score, pros or cons until Forge rubric review.
  // Scout ratings stay in the comments and are not shown.
  // All forty-two have unknown affiliate programs and use the empty affiliate.
  // No BestBotFor sponsorship is recorded. Press addresses are not sponsorships.
  // Public vendor offers are not stored as deals. Promo codes are not stored. No /go tracking link is stored.
  // OpenBot is the CopilotKit workspace at https://open.bot. It is not the older OpenBot robotics project. The slug is openbot.
  // Fluid 1 is KugelAudio's model at https://kugelaudio.com/en/fluid-1. The slug is kugelaudio-fluid.
  // Locke is from Sonomos at https://sonomos.ai/locke. The slug is sonomos-locke.
  // Puffin is the agent-identity platform at https://www.justpuffin.tech. It is not the Puffin browser. The slug is puffin-agents.
  // Folklore is https://folklorehq.com. The slug is folklore-hq.
  // TestAIx's site is https://sentraix.com. SentrAIx is the parent. The slug is testaix.
  // Agency is makors' USB installer at https://agency.makors.xyz. The slug is agency-makors.
  // ByteAsk Cloud Agents is https://cloud.byteask.ai. The slug is byteask.
  // There is no Security, Education, Testing or Data category. Locke stays on Productivity. TestAIx and StateWeave stay on Development. Hemle, Labby, Perit Marketplace and SyRev stay on Research. YoFluent and SilverSafe AI stay on Voice. Cliedesk and DimensionKit stay on Automation.
  // Pharen Hub, Xeek Sites and Fluid 1 are priced in euros. OffiAI's free plan is €0. No dollar from-price is stored for those euro prices.
  // Formulate AI credits are billed in INR. No rupee rate is published, so no price is stored.
  // ByteVoice's published Plus and Pro rates are monthly figures billed annually. The slug is on ANNUAL_BILLED_SLUGS. priceFromUsd is Plus at $12.
  // Pricing is unknown for readywhen, Simpleton, Newsology's paid tier, Widefleet's managed cloud, BrainMate, Pammy and Moonbird.
  // Perit Marketplace is quote-only. LexiCAD is usage-based and publishes no rates.
  // Glifa's from-price is the current one-time launch price, $14.99. The regular $19.99 is not the stored from-price.
  // OpenBot business is capped at $29 per user, and the rate falls, so priceFromUsd stays null.
  // LingoMic, Celesto, Flamigo, Farside Research and SyRev are not monthly plans, so priceFromUsd stays null.
  // scout 2026-11-16 | category: Development | scout rating 4.0 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Free: $10 credit once, 2 concurrent VMs, no card required. $20/mo: 444 hours of default size (4 vCPU, 8GB), 15 concurrent VMs. $100/mo: usage on top, 50 concurrent VMs. $500/mo: 11,111 hours of default, coming soon. Per-second billing: small (2 vCPU, 4GB) $0.0225/hr ($16/mo), default (4 vCPU, 8GB) $0.045/hr ($33/mo), large (8 vCPU, 16GB) $0.09/hr ($66/mo), xlarge (16 vCPU, 32GB) $0.18/hr ($131/mo). Past plan: same hourly rate, billed per second. Egress and AI keys: $0. Disk free for 48 hours, then $0.10/GB/month.
  // note: priceFromUsd is the $20 monthly plan. The $10 credit is one-time, so it is not a free plan. Hourly rates, the disk charge and the $500 plan (coming soon) are not the stored from-price. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'zode',
    addedAt: SCOUTED_2026_11_16,
    name: 'Zode',
    vendor: 'Zode',
    url: 'https://zode.dev',
    allowedHosts: ['zode.dev'],
    category: 'Development',
    shortDesc: 'Full Linux virtual machines for coding agents, billed per second, with built-in CI, secret vaulting and a live desktop.',
    longDesc:
      'Zode gives coding agents full Linux virtual machines with root access, their own kernel, Docker, PostgreSQL, Node and Python. You can fork a running machine with its memory in about 20 seconds, open a live desktop and browser, and run CI in the same place. Claude Code and Codex are supported. The region today is Belgium. US East is described as coming soon. A one-time $10 credit needs no card and covers 2 concurrent machines. That credit is the vendor\'s public offer. It is not a free plan. No free plan was found. The $20 a month plan includes 444 hours of the default size (4 vCPU, 8 GB) and 15 concurrent machines. The $100 a month plan adds usage on top and 50 concurrent machines. A $500 a month plan, with 11,111 hours of the default size, is coming soon. Per-second rates are $0.0225 an hour for small (2 vCPU, 4 GB), $0.045 an hour for default (4 vCPU, 8 GB), $0.09 an hour for large (8 vCPU, 16 GB) and $0.18 an hour for xlarge (16 vCPU, 32 GB). Past the plan, the same hourly rate is billed per second. Egress and AI keys are $0. Disk is free for 48 hours, then $0.10 per GB a month. The stored from-price is the $20 a month plan. The hourly rates, the disk charge and the $500 plan are not the stored from-price.',
    pricingModel: 'paid',
    priceFromUsd: 20,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Development (no Testing or Data category; stateful app clones for agent tests stay on Development) | scout rating 4.0 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Free: $0/month, 5 sandbox hours/month, Starter sandbox with all 10 apps. Basic: $249/month, 200 sandbox hours/month then $0.50/hour, unlimited new sandboxes, 15 AI-generated data sandboxes/month, 5 concurrent sandboxes. Custom: contact for pricing, includes custom app clones, data import help, task writing help, custom hours/sandboxes.
  // note: priceFromUsd is Basic monthly, $249. The $0 plan is a free tier. The $0.50 an hour overage and the Custom quote are not the stored from-price. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'stateweave',
    addedAt: SCOUTED_2026_11_16,
    name: 'StateWeave',
    vendor: 'StateWeave',
    url: 'https://stateweave.net',
    allowedHosts: ['stateweave.net'],
    category: 'Development',
    shortDesc: 'Stateful clones of the apps an agent uses, so you can test it with fault injection and graded replays before production.',
    longDesc:
      'StateWeave builds working clones of the apps an agent uses, with the same APIs, MCP servers and screens, so you can test the agent before production. You can inject faults such as outages and 401s, and graded runs record every call for replay. Free is $0 a month: 5 sandbox hours a month and a Starter sandbox with all 10 apps, with no card. That $0 plan is the free tier. Basic is $249 a month: 200 sandbox hours, then $0.50 an hour, unlimited new sandboxes, 15 AI-generated data sandboxes a month and 5 concurrent sandboxes. Custom is a quote and can include custom app clones, data-import help, task-writing help and custom hours. The stored from-price is Basic at $249 a month. The overage rate and the Custom quote are not the stored from-price. The free plan is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: 249,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Writing | scout rating 3.9 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: $19.99 one-time (regular), $14.99 at launch, for every 1.x version on up to 3 Macs; 15-day free trial with all features, no account or card required
  // note: priceFromUsd is the current launch price, $14.99, paid once, same one-time convention as Nameshot. The regular $19.99 is not the stored from-price. The 15-day trial and the 30-day refund are not a free plan. No free plan was found. Vendor is Lukasz Majda. A press address on the press kit is not a sponsorship. Affiliate unknown, not seeded.
  tool({
    slug: 'glifa',
    addedAt: SCOUTED_2026_11_16,
    name: 'Glifa',
    vendor: 'Lukasz Majda',
    url: 'https://glifa.app',
    allowedHosts: ['glifa.app'],
    category: 'Writing',
    shortDesc: 'A Mac Markdown editor where you select text and ask your own AI to change it, and nothing changes until you click Replace.',
    longDesc:
      'Glifa, from Lukasz Majda, is a Markdown editor for the Mac. You select text, press Shift-Command-R and ask for what you need, such as a table from rough notes or a first draft. Nothing changes until you click Replace. It includes 18 built-in AI actions, tables, TeX math, Mermaid diagrams, callouts, footnotes and tasks. It can open an Obsidian vault and import Typora themes. It runs no AI servers of its own. It uses Claude Code or Codex on your plan, Apple Intelligence, a local model such as LM Studio or Ollama, or an API key. It needs macOS 15 or later on Apple silicon. The launch price is $14.99 once, for every 1.x version, on up to 3 Macs. The regular price is $19.99 once. The stored from-price is $14.99, paid once. The regular price is not the stored from-price. A 15-day trial includes every feature and needs no account or card. A full refund is available within 30 days. The trial and the refund are the vendor\'s public offer. They are not a free plan. No free plan was found.',
    pricingModel: 'paid',
    priceFromUsd: 14.99,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['macOS'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Agent builder | scout rating 3.9 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: OpenBot Free: free for personal projects (run on laptop with Docker, bring your own agents/models/tools, model provider charges separately). OpenBot for Business Pay as you go: up to $29 per active user per month (per-user rate falls as team grows, credit card billing monthly, no commitment, connected tools included, standard support included, model usage charge applies only to monthly model spend over $5,000, self-hosted by default or hosted in early access at same price). OpenBot for Business Annual: custom pricing (SSO, RBAC, offline/air-gapped deployment, custom contract terms, 24/7 production support, invoicing/Purchase Orders, AWS Marketplace private offers). Model usage charge: 5% of monthly model spend above $5,000 per organization.
  // note: the business rate is a cap of $29 per active user and falls as the team grows, so priceFromUsd stays null. The personal plan is a free tier. The 5% model charge and custom annual pricing are not a from-price. This product is https://open.bot from CopilotKit. It is not the older OpenBot robotics project. Early access for business is the vendor's public offer. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'openbot',
    addedAt: SCOUTED_2026_11_16,
    name: 'OpenBot (CopilotKit)',
    vendor: 'CopilotKit',
    url: 'https://open.bot',
    allowedHosts: ['open.bot'],
    category: 'Agent builder',
    shortDesc: 'CopilotKit\'s self-hosted agent workspace, free for personal use, where a team brings its own agents, models and tools.',
    longDesc:
      'OpenBot, from CopilotKit, is a modular agent workspace you can host yourself. The site is open.bot. It is not the older OpenBot robotics project. You bring the agents your engineers build, or start with theirs, and you choose the models, tools and infrastructure. The source is MIT-licensed. Personal use is free: run it on a laptop with Docker and bring your own agents, models and tools. Model-provider charges are separate. That free personal plan is the free tier. Business pay-as-you-go is up to $29 per active user a month. The per-user rate falls as the team grows, so $29 is a cap and not a from-price, and no dollar from-price is stored. Billing is monthly by card, with no commitment. Connected tools and standard support are included. It is self-hosted by default. Hosted business is in early access at the same price. A model-usage charge of 5 percent applies only to monthly model spend over $5,000 for the organization. Annual business is custom and can include SSO, role-based access, offline deployment, a custom contract, round-the-clock production support, invoicing and AWS Marketplace private offers. Early access for business is the vendor\'s public offer. It is not a free plan.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web', 'Self-hosted'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Coding assistant | scout rating 3.8 (not shown) | launch: 2026-11-15 (Product Hunt, featured) | pricing: Free: $0/month, $5 usage credit/month; Pro: $20/month or $200/year (2 months free), $20 usage credit/month; Max: $100/month or $1,000/year (2 months free), $100 usage credit/month; Ultra: $200/month or $2,000/year (2 months free), $200 usage credit/month; Enterprise: Custom, on contract
  // note: priceFromUsd is Pro monthly, $20. The $0 plan is a free tier. Yearly billing is two months free and is not the stored from-price. The catalog URL is https://cloud.byteask.ai. Cloud Agents is the product launched Nov 15. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'byteask',
    addedAt: SCOUTED_2026_11_16,
    name: 'ByteAsk Cloud Agents',
    vendor: 'ByteAsk',
    url: 'https://cloud.byteask.ai',
    allowedHosts: ['cloud.byteask.ai'],
    category: 'Coding assistant',
    shortDesc: 'A cloud coding agent for C and C++ that compiles, sanitizes and tests each change before it opens a pull request.',
    longDesc:
      'ByteAsk Cloud Agents is a coding agent for C and C++. The site is cloud.byteask.ai. It verifies its own work by compiling, running sanitizers such as ASan, UBSan and TSan, and testing every change against your build before it delivers a pull request. You can start it from Slack. It also works with Claude Code, Cursor, Codex and Windsurf over MCP. The company says it keeps no data, and on-premises and air-gapped deployment are available. Free is $0 a month with $5 of usage credit a month. That $0 plan is the free tier. Pro is $20 a month, or $200 a year, with $20 of usage credit a month. Max is $100 a month, or $1,000 a year, with $100 of credit. Ultra is $200 a month, or $2,000 a year, with $200 of credit. Yearly billing is two months free. Enterprise is custom, on a contract. The stored from-price is Pro at $20 a month. Yearly billing is the vendor\'s public billing and is not the stored from-price. The free credit is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: 20,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Design | scout rating 3.8 (not shown) | launch: 2026-11-16 (Show HN) | pricing: Free forever - $0.00, all features included, no seat limits, no usage meters, no credit card required
  // note: the app is free, so the model is free and priceFromUsd stays null. No paid plan was found. It needs your own AI agent, so no AI tokens are included. macOS on Apple silicon is the only desktop named. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'codecaine',
    addedAt: SCOUTED_2026_11_16,
    name: 'Codecaine',
    vendor: 'Codecaine',
    url: 'https://codecainehq.com',
    allowedHosts: ['codecainehq.com'],
    category: 'Design',
    shortDesc: 'A free Mac design canvas over a project you already have, which writes visual changes back through the AI agent you use.',
    longDesc:
      'Codecaine is a desktop design editor for code you already have. It opens your running project on an infinite canvas, lets you select real elements and change them with design-tool controls, and works with your AI agent to write those changes into your files. It can import a live website, a Figma frame or a PDF as editable layers. It works with Claude Code, Codex, Cursor, opencode and Pi. It includes no AI tokens of its own. You use the agent account you already have. The app is free forever, with every feature, no seat limit and no usage meter, and it needs no card. No paid plan was found. The desktop app is macOS on Apple silicon. No Windows or Linux app was named.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['macOS'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Writing | scout rating 3.8 (not shown) | launch: 2026-11-15 (Product Hunt) | pricing: Free: US$0 never expires, includes chapters, scenes, search, offline writing, story bible, worldbuilding, maps, outline, grammar/style/orthotypography checks, versions, beta readers, export to DOCX/EPUB/print PDF, and a complete sample novel. Author: US$19/month or US$180/year plus tax (yearly saves 21%), includes everything in Free plus continuity checks with quotes, discoveries and bible extraction on import, developmental diagnosis with revision plan, advanced AI review, AI maps, portraits, and creator directory. Team members included at no extra per-seat cost. 14-day full refund on first payment, once per person. Country-specific VAT-inclusive prices listed for many countries.
  // note: priceFromUsd is Author monthly, $19. The $0 plan is a free tier. The $180 yearly total is not a monthly from-price. Country VAT prices were not recorded, so none are stored as a dollar amount. The refund is the vendor's public offer and is not a free plan. A press address is not a sponsorship. The phone operating system was not named, so platforms stays Web. The catalog URL is https://journzy.com/en/. Affiliate unknown, not seeded.
  tool({
    slug: 'journzy',
    addedAt: SCOUTED_2026_11_16,
    name: 'Journzy',
    vendor: 'Journzy',
    url: 'https://journzy.com/en/',
    allowedHosts: ['journzy.com'],
    category: 'Writing',
    shortDesc: 'Novel-writing software whose AI checks the manuscript against your story bible and does not write the words for you.',
    longDesc:
      'Journzy is novel-writing software with a living story bible. It compares the manuscript with the bible you build as you write and flags continuity contradictions, with quotes. The AI watches, checks and suggests. It does not write in the manuscript. Free is $0 and never expires: chapters, scenes, search, offline writing, the story bible, worldbuilding, maps, an outline, grammar and style checks, versions, beta readers, and export to DOCX, EPUB and print PDF, plus a complete sample novel. That $0 plan is the free tier. Author is $19 a month, or $180 a year plus tax. Yearly billing saves 21 percent. Author adds continuity checks with quotes, discoveries and bible extraction on import, a developmental diagnosis with a revision plan, advanced AI review, AI maps, portraits and a creator directory. Team members are included at no extra per-seat cost. The stored from-price is Author at $19 a month. The $180 figure is a yearly total, so it is not a monthly from-price. Country-specific VAT-inclusive prices are listed and were not recorded, so they are not stored. A 14-day full refund on the first payment, once per person, is the vendor\'s public offer. It is not a free plan. The page is in Spanish and English. Web is the app that was named. No phone operating system was named.',
    pricingModel: 'freemium',
    priceFromUsd: 19,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: AI video | scout rating 3.7 (not shown) | launch: 2026-11-15 (Product Hunt) | pricing: Free: $0/month, 100 AI credits/month, 5 projects, export up to 1280px, videos up to 10 seconds, satellite/3D terrain in preview only, no audio, watermark, personal non-commercial use. Pro: $30/month billed yearly ($360/year) or $40/month billed monthly, 1000 AI credits/month, 50 projects, export up to 3840px (4K), videos up to 3 minutes, satellite/3D terrain in exports, audio in exports, no watermark, commercial use on own channels, 5GB uploads. Studio: $66.67/month billed yearly ($800/year) or $80/month billed monthly, 3000 AI credits/month, 500 projects, videos up to 10 minutes in 4K, 20GB uploads, videos for clients. Team: Coming soon. Founding member: Pro for $20/month instead of $40 (50% off monthly) or $200/year instead of $360, limited to first 100 subscribers.
  // note: priceFromUsd is Pro billed monthly, $40. The $0 plan is a free tier. Yearly rates and the founding-member price are not the stored from-price. Team is not available yet. No promo code is stored. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'maptake',
    addedAt: SCOUTED_2026_11_16,
    name: 'Maptake',
    vendor: 'Maptake',
    url: 'https://maptake.com',
    allowedHosts: ['maptake.com'],
    category: 'AI video',
    shortDesc: 'Turns a place into a map animation you can edit on a timeline, in the browser or from Claude.',
    longDesc:
      'Maptake is an AI map-animation editor. It drafts a cinematic map video from a place, in the browser or from Claude, and you can then edit it on a timeline. Map data such as satellite, 3D terrain and borders is included. Free is $0 a month: 100 AI credits a month, 5 projects, export up to 1280 pixels, videos up to 10 seconds, satellite and 3D terrain in preview only, no audio, a watermark and personal non-commercial use. That $0 plan is the free tier. Pro billed monthly is $40 a month. Billed yearly it is $30 a month, or $360 a year: 1,000 AI credits a month, 50 projects, export up to 3840 pixels, videos up to 3 minutes, satellite and 3D terrain in exports, audio, no watermark, commercial use on your own channels and 5 GB of uploads. Studio billed monthly is $80 a month. Billed yearly it is $66.67 a month, or $800 a year: 3,000 AI credits, 500 projects, videos up to 10 minutes in 4K, 20 GB of uploads and videos for clients. Team is coming soon. Credits reset each month and do not roll over. The stored from-price is Pro at $40 a month. The yearly rates are the vendor\'s public billing and are not the stored from-price. The first 100 subscribers can get Pro for $20 a month instead of $40, or $200 a year instead of $360. That founding price is the vendor\'s public offer and is not the stored from-price. No promo code is stored.',
    pricingModel: 'freemium',
    priceFromUsd: 40,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Voice | scout rating 3.7 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Fluid 1: €0.05 per minute (€0.0595 incl. 19% German VAT), billed by the second; back-office model costs not included. Text-to-Speech: kugel-3 €0.07/min excl. VAT (€0.0833 incl.), kugel-2-turbo €0.035/min excl. VAT (€0.04165 incl.). Clarity: €0.0015/min excl. VAT (€0.001785 incl.). Enterprise: custom pricing with on-premise, SLAs, committed rates.
  // note: prices are in euros and are per minute, so priceFromUsd stays null. Do not convert euros to dollars. The €5 credit is not a free plan. No free plan was found for Fluid 1 minutes. This product is https://kugelaudio.com/en/fluid-1. KugelAudio is the parent. A press address is not a sponsorship. No app operating system was named, so platforms stays empty. Affiliate unknown, not seeded.
  tool({
    slug: 'kugelaudio-fluid',
    addedAt: SCOUTED_2026_11_16,
    name: 'Fluid 1 (KugelAudio)',
    vendor: 'KugelAudio',
    url: 'https://kugelaudio.com/en/fluid-1',
    allowedHosts: ['kugelaudio.com'],
    category: 'Voice',
    shortDesc: 'KugelAudio\'s speech-to-speech model for voice agents, on the OpenAI Live protocol, billed per minute in euros.',
    longDesc:
      'Fluid 1, from KugelAudio, is a speech-to-speech model for voice agents. It hears the caller, answers in a natural voice and hands off to your backend. It follows the OpenAI Live protocol and supports phone audio at several sample rates. It can switch languages mid-call. Hosting is in the EU. The product page is kugelaudio.com/en/fluid-1. Fluid 1 is €0.05 a minute excluding VAT, or €0.0595 including 19 percent German VAT, billed by the second. Back-office model costs are not included. Other KugelAudio rates on the same page are kugel-3 text-to-speech at €0.07 a minute excluding VAT (€0.0833 including VAT), kugel-2-turbo at €0.035 a minute excluding VAT (€0.04165 including VAT) and Clarity at €0.0015 a minute excluding VAT (€0.001785 including VAT). Enterprise is custom, with on-premises hosting, SLAs and committed rates. Prices are in euros and are per minute, so they are not a monthly plan and no dollar from-price is stored. New accounts get €5 of text-to-speech credit, described as 70 or more minutes, with no card and no expiry. That credit is the vendor\'s public offer. It is not a free plan. No free plan was found for Fluid 1 minutes. No app operating system was named.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'pro',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Development | scout rating 3.7 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Pay-as-you-go sandbox runtime: Micro (1 vCPU, 2 GB RAM) $0.015/hr; Small (1 vCPU, 4 GB) $0.020/hr; Standard (2 vCPU, 4 GB) $0.030/hr; Memory (2 vCPU, 8 GB) $0.040/hr; Large (4 vCPU, 16 GB) $0.080/hr; XL (8 vCPU, 32 GB) $0.160/hr. No monthly platform fee. One-time $5 Micro runtime credit free trial (no card, expires 30 days). Prepaid top-ups from $2.01.
  // note: hourly rates are not a monthly plan, so priceFromUsd stays null. The label is the Micro rate, $0.015 an hour. The $5 credit expires and is not a free plan. Top-ups are not the stored from-price. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'celesto',
    addedAt: SCOUTED_2026_11_16,
    name: 'Celesto',
    vendor: 'Celesto',
    url: 'https://celesto.ai',
    allowedHosts: ['celesto.ai'],
    category: 'Development',
    shortDesc: 'A drop-in replacement for GitHub Actions runners, and cloud computers for agents, billed by the hour with no monthly fee.',
    longDesc:
      'Celesto is a drop-in replacement for GitHub Actions runners that starts in under 2 seconds, and it also provides cloud computers for AI agents with persistent sessions. There is no monthly platform fee. Runtime is pay as you go: Micro (1 vCPU, 2 GB) is $0.015 an hour, Small (1 vCPU, 4 GB) is $0.020 an hour, Standard (2 vCPU, 4 GB) is $0.030 an hour, Memory (2 vCPU, 8 GB) is $0.040 an hour, Large (4 vCPU, 16 GB) is $0.080 an hour and XL (8 vCPU, 32 GB) is $0.160 an hour. Those rates are not a monthly plan, so no monthly price is stored. A one-time $5 Micro runtime credit needs no card and expires 30 days after activation. That credit is the vendor\'s public offer. It is not a free plan. No free plan was found. Prepaid top-ups start at $2.01. Those top-ups are not a monthly plan. A paid account is limited to 20 concurrent sandboxes by default, and a sandbox depends on host capacity.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Voice | scout rating 3.6 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Free: $0/forever (5,000 words/week voice input, 1,500 words/week agent summary); Plus: $12/month billed annually (2 months free), 14-day free trial; Pro: $16/month billed annually (2 months free), 14-day free trial; Enterprise: $25/user/month, contact sales
  // note: priceFromUsd is Plus at $12 a month, billed annually. The slug is on ANNUAL_BILLED_SLUGS. No month-to-month Plus or Pro price was published. The $0 plan is a free tier. The 14-day trial is not a free plan. Enterprise is contact sales and is not the stored from-price. macOS is the only desktop named. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'bytevoice',
    addedAt: SCOUTED_2026_11_16,
    name: 'ByteVoice',
    vendor: 'ByteVoice',
    url: 'https://bytevoice.app',
    allowedHosts: ['bytevoice.app'],
    category: 'Voice',
    shortDesc: 'Talk to Claude Code, Codex and Cursor, and hear them answer, with agent status you can catch from Slack.',
    longDesc:
      'ByteVoice is a voice interface for AI coding agents. You talk to Claude Code, Codex and Cursor and hear their replies, including into any text field, and you can catch agent status and Slack voice replies. A domain context tunes recognition to your stack. Free is $0 with no time limit: 5,000 words a week of voice input and 1,500 words a week of agent summary. That $0 plan is the free tier. Plus is $12 a month billed annually, which the page describes as two months free. Pro is $16 a month billed annually, also two months free. Both include a 14-day free trial. No month-to-month Plus or Pro price was published. Enterprise is $25 a user a month and is contact sales. The stored from-price is Plus at $12 a month, billed annually. Enterprise is not the stored from-price. The trial is the vendor\'s public offer. It is not a free plan. The desktop named is macOS.',
    pricingModel: 'freemium',
    priceFromUsd: 12,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['macOS'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Meetings | scout rating 3.6 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: 30 minutes free on sign-in (no card needed). 5-day free trial on 6-month plan (card required, $0 today, then $29 every 6 months). 6-month plan: $29 every 6 months (launch price $29 vs $39). 1-year plan: $49 billed yearly (launch price $49 vs $79). Lifetime: $79 one-time (launch price $79 vs $129). Launch prices for first 300 customers.
  // note: none of the prices is a monthly plan, so priceFromUsd stays null. The label is the current 6-month launch price, $29 every 6 months. The later prices, the yearly plan and the lifetime price are not a monthly from-price. The 30 minutes and the 5-day trial are not a free plan. No free plan was found. Paid plans need your own Gemini key. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'lingomic',
    addedAt: SCOUTED_2026_11_16,
    name: 'LingoMic',
    vendor: 'LingoMic',
    url: 'https://lingomic.com',
    allowedHosts: ['lingomic.com'],
    category: 'Meetings',
    shortDesc: 'Translates your voice live on Google Meet, Zoom and Teams, keeps your tone, and writes bilingual captions and notes.',
    longDesc:
      'LingoMic translates your voice live on Google Meet, Zoom and Microsoft Teams and keeps your tone. It also writes bilingual captions and meeting notes, and you can ask questions about the call. No bot joins the meeting. Meetings stay on your device. It needs a Chrome extension and a Windows app. Paid plans need your own Gemini API key. Sign-in includes 30 minutes free and needs no card. That grant is the vendor\'s public offer. It is not a free plan. The 6-month plan is $29 every 6 months at the launch price, against a later price of $39. The 1-year plan is $49 billed yearly at the launch price, against $79 later. Lifetime is $79 once at the launch price, against $129 later. Launch prices are for the first 300 customers. A 5-day trial on the 6-month plan needs a card, charges $0 today and then $29 every 6 months. None of these prices is a monthly plan, so no monthly price is stored. The current 6-month launch price is $29 every 6 months. The later prices, the yearly plan and the lifetime price are not a monthly from-price. The trial is the vendor\'s public offer. It is not a free plan. No free plan was found.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Windows', 'Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Site builder | scout rating 3.6 (not shown) | launch: 2026-11-15 (Product Hunt) | pricing: Free: €0/month (xeek.site address, 5 pages, 1 language, 1,000 AI credits once, 50 collection items). Starter: €12 excl. VAT/month (€14.52 incl. 21% VAT) — own domain, 30 pages, 2 languages, 2,000 AI credits/month. Pro: €29 excl. VAT/month (€35.09 incl. 21% VAT) — 150 pages, 4 languages, 6,000 AI credits/month, own AI key, staging. Business: €59 excl. VAT/month (€71.39 incl. 21% VAT) — 500 pages, 8 languages, 15,000 AI credits/month. Yearly billing gives 20% discount. Agency Workspace plan: price to be announced. AI credit packs: 5,000 credits €20 excl. VAT, 15,000 credits €50 excl. VAT, 50,000 credits €150 excl. VAT.
  // note: prices are in euros, so priceFromUsd stays null. Do not convert euros to dollars. The €0 plan is a free tier. Yearly billing and credit packs are not a dollar from-price. The Agency price is not published. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'xeek-sites',
    addedAt: SCOUTED_2026_11_16,
    name: 'Xeek Sites',
    vendor: 'Xeek',
    url: 'https://xeek.be',
    allowedHosts: ['xeek.be'],
    category: 'Site builder',
    shortDesc: 'Drafts a whole site from one sentence, hosted in the EU, then lets you edit it visually or by chatting with an agent.',
    longDesc:
      'Xeek Sites drafts a website from one sentence, including pages, copy, design and forms, and hosts it in the EU. You can then change any detail visually or by chatting with the AI agent. Prices are in euros. Free is €0 a month: a xeek.site address, 5 pages, 1 language, 1,000 AI credits once, 50 collection items and a Made with Xeek badge. That €0 plan is the free tier. Starter is €12 a month excluding VAT, or €14.52 including 21 percent VAT: your own domain, 30 pages, 2 languages and 2,000 AI credits a month. Pro is €29 a month excluding VAT, or €35.09 including VAT: 150 pages, 4 languages, 6,000 AI credits a month, your own AI key and staging. Business is €59 a month excluding VAT, or €71.39 including VAT: 500 pages, 8 languages and 15,000 AI credits a month. Yearly billing is 20 percent off. An Agency Workspace price is not announced. Credit packs are €20 excluding VAT for 5,000 credits, €50 for 15,000 and €150 for 50,000. Prices are in euros, so no dollar from-price is stored. Yearly billing and the credit packs are not a dollar from-price. The free plan is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Productivity | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Free: 0 €/month (up to 3 members, 1 team). Starter: 25 €/month (regular price from 01.04.2027: 50 €/month, up to 5 members, 2 teams). Team: 79 €/month (regular price from 01.04.2027: 158 €/month, up to 20 members, 5 teams). Pro: 199 €/month (regular price from 01.04.2027: 398 €/month, up to 50 members, 10 teams). Enterprise: custom pricing, self-hosted option. Beta prices (50% off regular) valid until 31.03.2027. AI credits from 5 € required on workspace creation. All prices plus VAT.
  // note: prices are in euros, so priceFromUsd stays null. Do not convert euros to dollars. The €0 plan is a free tier. Beta prices until March 31, 2027, the later regular prices and the €5 credit minimum are not a dollar from-price. Enterprise is a quote. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'pharen-hub',
    addedAt: SCOUTED_2026_11_16,
    name: 'Pharen Hub',
    vendor: 'Pharen',
    url: 'https://hub.pharen.de',
    allowedHosts: ['hub.pharen.de'],
    category: 'Productivity',
    shortDesc: 'A German AI workspace for chat, documents, projects, mail, calendar, agents and workflows, with a human check on critical steps.',
    longDesc:
      'Pharen Hub is an AI workspace that puts chat, documents, projects, mail, calendar, agents and workflows in one place. Agents and workflows can run recurring work, and critical steps wait for a person. Every plan includes the modules. It connects to Google, Microsoft and GitHub, among other services. Prices are in euros and exclude VAT. Free is €0 a month for up to 3 members and 1 team. That €0 plan is the free tier. Beta prices, half off the later regular price, last until March 31, 2027. Starter is €25 a month until then and €50 a month after, for up to 5 members and 2 teams. Team is €79 a month until then and €158 a month after, for up to 20 members and 5 teams. Pro is €199 a month until then and €398 a month after, for up to 50 members and 10 teams. Enterprise is custom and can be self-hosted. AI credits start at €5 when a workspace is created. Prices are in euros, so no dollar from-price is stored. The beta prices, the later regular prices and the credit minimum are not a dollar from-price. The free plan and the beta prices are the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web', 'Self-hosted'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Productivity | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Free account: 2,000,000 free Credits $0 (about 20 slides). Pro one-time Credits: 2,000,000 Credits $2 USD one-time; 8,000,000 Credits $5 USD one-time; 20,000,000 Credits $10 USD one-time. No subscription, credits never expire.
  // note: credit packs are one-time, so priceFromUsd stays null. The label is the smallest pack, $2 for 2,000,000 credits. The signup grant is not a free plan. No free plan was found. Inviting a friend is the vendor's public offer and is not an affiliate program. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'flamigo',
    addedAt: SCOUTED_2026_11_16,
    name: 'Flamigo',
    vendor: 'Flamigo',
    url: 'https://flamigo.ai',
    allowedHosts: ['flamigo.ai'],
    category: 'Productivity',
    shortDesc: 'Turns rough notes, documents or an idea into slides you can edit, paid with credits that never expire.',
    longDesc:
      'Flamigo turns notes, documents or an idea into designed slides you can edit and share. There is no subscription. Credits never expire. A new account includes 2,000,000 credits, about 20 slides, at $0, and needs no card. That grant is the vendor\'s public offer. It is not a free plan. No free plan was found. One-time packs are 2,000,000 credits for $2, 8,000,000 credits for $5 and 20,000,000 credits for $10. Those packs are not a monthly plan, so no monthly price is stored. The smallest pack is $2 for 2,000,000 credits. How many credits a deck uses depends on the deck. Downloading PowerPoint is only on a paid pack. The page says used and unused credits are not refunded. Inviting a friend can add the same credit grant, and the page also describes a share of that friend\'s purchases. That bonus is the vendor\'s public offer. It is not an affiliate program recorded here.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Research | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Credit packs: Mini 500 credits $15 ($0.030/credit), Plus 1,000 credits $29 ($0.029/credit), Top-up 2,500 credits $120 ($0.048/credit), Small 5,000 credits $220 ($0.044/credit), Medium 25,000 credits $950 ($0.038/credit), Large 100,000 credits $3,200 ($0.032/credit), Bulk 500,000 credits $14,000 ($0.028/credit). Commercial licensing for StateFrame (open-source engine): Solo $9.99/mo or $99.99/yr, Team (2-10) $99/mo or $990/yr, Company (11-50) $390/mo or $3,900/yr, Growth (51-250) $1,200/mo or $12,000/yr, Scale (251-1,000) $3,000/mo or $30,000/yr, Enterprise (1,001+) from $60,000/yr. Research run pricing (Standard, Deep, Rabbit hole, Dossier) requires live estimator; not published.
  // note: credit packs are not a monthly plan, so priceFromUsd stays null. The label is the Mini pack, $15 for 500 credits. StateFrame license prices are a separate product and are not the research from-price. Per-run prices are not published. The open-source evaluation is not a free plan. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'farside-research',
    addedAt: SCOUTED_2026_11_16,
    name: 'Farside Research',
    vendor: 'Farside Research',
    url: 'https://farsideresearch.com',
    allowedHosts: ['farsideresearch.com'],
    category: 'Research',
    shortDesc: 'Runs cited research dossiers from the web app, a REST API or MCP, and lets you follow a claim back to graded evidence.',
    longDesc:
      'Farside Research produces cited, inspectable dossiers. You can run an investigation in the web app, over a REST API or over MCP, chain runs into a schedule and follow a source back to graded evidence. Research credit packs are Mini at $15 for 500 credits, Plus at $29 for 1,000, a top-up at $120 for 2,500, Small at $220 for 5,000, Medium at $950 for 25,000, Large at $3,200 for 100,000 and Bulk at $14,000 for 500,000. Those packs are not a monthly plan, so no monthly price is stored. The smallest pack is $15 for 500 credits. Standard, Deep, Rabbit hole and Dossier run prices are not published. They need a live estimator. A commercial license for StateFrame, the open-source engine, is a separate product: Solo is $9.99 a month or $99.99 a year, Team (2 to 10) is $99 a month or $990 a year, Company (11 to 50) is $390 a month or $3,900 a year, Growth (51 to 250) is $1,200 a month or $12,000 a year, Scale (251 to 1,000) is $3,000 a month or $30,000 a year, and Enterprise (1,001 or more) is from $60,000 a year. Those license prices are not the research from-price. Evaluating the open-source engine under AGPL-3.0-only before a commercial license is the vendor\'s public offer. It is not a free plan. No free plan was found. Failed work is credited back.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Productivity (no Security category; on-device masking before text reaches an AI chat stays on Productivity) | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free: $0 forever for individuals, no card, no time limit. Teams: $12.99 per user/month, 30-day free trial up to 20 seats, US customers only. Enterprise: coming soon, custom pricing.
  // note: priceFromUsd is Teams monthly, $12.99. The $0 plan is a free tier. The 30-day trial is not a free plan. Enterprise is not available and its price is not published. The desktop operating system was not named, so platforms stays empty. This product is https://sonomos.ai/locke. Sonomos is the parent. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'sonomos-locke',
    addedAt: SCOUTED_2026_11_16,
    name: 'Locke (Sonomos)',
    vendor: 'Sonomos',
    url: 'https://sonomos.ai/locke',
    allowedHosts: ['sonomos.ai'],
    category: 'Productivity',
    shortDesc: 'Sonomos\'s on-device filter that masks names, account numbers, patient details and API keys before they reach an AI tool.',
    longDesc:
      'Locke, from Sonomos, is a desktop app and browser extension that detects and masks sensitive data, including names, account numbers, patient details and API keys, on your device before the text reaches an AI tool. If the check cannot be verified, it blocks the request. The product page is sonomos.ai/locke. Free is $0 forever for an individual, with no card and no time limit, and it includes the full protection engine. That $0 plan is the free tier. Teams is $12.99 per user a month, for US customers only, with a 30-day free trial of up to 20 seats. Enterprise is coming soon and its price is not published, so no Enterprise price is stored. The stored from-price is Teams at $12.99 per user a month. The trial is the vendor\'s public offer. It is not a free plan. The desktop operating system was not named.',
    pricingModel: 'freemium',
    priceFromUsd: 12.99,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Research | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free: 2 free title/abstract evaluations on signup. Replay: $149 (academic) / $499 (commercial) per review. Plus: $249 (academic) / $899 (commercial) per review. Team: $29/seat/mo (monthly) or $129/seat/mo billed annually. Enterprise: from $25,000/yr quoted by email. Student price: $99 Replay. The code is not stored. Design partners: first managed Replay free.
  // note: a review is priced per review, so priceFromUsd stays null. The label is academic Replay, $149 per review. Team seat prices are not the stored from-price. The two signup evaluations and the design-partner review are not a free plan. The student price is the vendor's public offer. No promo code is stored. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'syrev',
    addedAt: SCOUTED_2026_11_16,
    name: 'SyRev',
    vendor: 'SyRev',
    url: 'https://syrev.ai',
    allowedHosts: ['syrev.ai'],
    category: 'Research',
    shortDesc: 'Pre-screens systematic-review search results and auto-excludes clear misses, with a confidence score and an audit trail, before Covidence.',
    longDesc:
      'SyRev pre-screens systematic-review search results. It auto-excludes records that are clearly irrelevant before they reach Covidence, with a calibrated confidence score and an audit trail. Signup includes 2 free title and abstract evaluations. That grant is the vendor\'s public offer. It is not a free plan. No free plan was found. Replay is $149 per review for academic use and $499 per review for commercial use. Plus is $249 per review academic and $899 per review commercial. Those prices are per review, so they are not a monthly plan and no monthly price is stored. Academic Replay is $149 per review. Team is $29 a seat a month, or $129 a seat a month billed annually. Enterprise is from $25,000 a year, quoted by email. The seat prices and the Enterprise quote are not the stored from-price. A student price on Replay, and a first managed Replay for design partners, are the vendor\'s public offer. No promo code is stored. They are not a free plan.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Development (no Testing category; autonomous browser tests stay on Development) | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free plan: two applications, limited AI test case generation, 500 execution credits/month (enough for ~50 test cases). Paid plans from $39/month (launch pricing), no per-seat pricing. Pro tier unlocks additional features. Exact pricing details published on pricing page.
  // note: priceFromUsd is the launch from-price, $39 a month. The free plan is a free tier. Higher tiers were not recorded as dollar amounts, so they are not stored. The site is https://sentraix.com. SentrAIx is the parent. The slug is testaix. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'testaix',
    addedAt: SCOUTED_2026_11_16,
    name: 'TestAIx (SentrAIx)',
    vendor: 'SentrAIx',
    url: 'https://sentraix.com',
    allowedHosts: ['sentraix.com'],
    category: 'Development',
    shortDesc: 'Walks real user journeys in a browser, adapts when the interface changes and keeps the release decision with a person.',
    longDesc:
      'TestAIx, from SentrAIx, is an autonomous testing platform. The site is sentraix.com. It walks real user journeys in a browser, adapts when the interface changes and attaches evidence to every run, including screenshots, steps and network logs. A person still makes the release decision. There is no per-seat price. The whole team is included. Free covers two applications, limited AI test-case generation and 500 execution credits a month, about 50 test cases. That free plan is the free tier. Paid plans start at $39 a month at the launch price. A Pro tier unlocks more features. The stored from-price is the launch price, $39 a month. Higher dollar amounts were not recorded, so they are not stored. The free plan is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: 39,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Automation (no separate help-desk category; a WordPress help desk stays on Automation) | scout rating 3.5 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free Help Desk Plugin; Cliedesk Pro plans: Agent (1 site) $41/mo regular, $29/mo now, $11.60/mo Black Friday; Copilot (10 sites) $69/mo regular, $49/mo now, $19.60/mo Black Friday; Autopilot (100 sites) $111/mo regular, $79/mo now, $31.60/mo Black Friday; Infinity (unlimited sites) $209/mo regular, $149/mo now, $59.60/mo Black Friday. Yearly and lifetime options also shown. All Pro plans include unlimited Revoye Desk AI tokens ($299 value). Black Friday is 60% off and ends Cyber Monday. The code is not stored.
  // note: priceFromUsd is the current Agent price, $29 a month. The free plugin is a free tier. Regular list prices, Black Friday rates, and yearly and lifetime options are not the stored from-price. No promo code is stored. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'cliedesk',
    addedAt: SCOUTED_2026_11_16,
    name: 'Cliedesk',
    vendor: 'Cliedesk',
    url: 'https://cliedesk.com',
    allowedHosts: ['cliedesk.com'],
    category: 'Automation',
    shortDesc: 'An AI help desk inside WordPress that answers customers and can act on WooCommerce orders, using your own AI key.',
    longDesc:
      'Cliedesk is an AI help desk that runs inside the WordPress admin. An agent answers customers and can act on WooCommerce orders, a copilot drafts replies, and the shared inbox, live chat, help center and customer portal are included. Data stays in your database and AI runs on your own key. There is no per-seat fee. The help desk plugin is free. That free plugin is the free tier. Pro is priced per sites. Agent, for 1 site, is $41 a month regular and $29 a month now. Copilot, for 10 sites, is $69 a month regular and $49 a month now. Autopilot, for 100 sites, is $111 a month regular and $79 a month now. Infinity, for unlimited sites, is $209 a month regular and $149 a month now. The stored from-price is the current Agent price, $29 a month. The regular list prices are not the stored from-price. A lower Black Friday rate is the vendor\'s public offer. No promo code is stored. It is not a free plan. Yearly and lifetime options are shown. Those amounts were not recorded, so they are not stored. Every Pro plan includes unlimited Revoye Desk AI tokens, described as a $299 value. That inclusion is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: 29,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Voice (no separate safety category; a phone companion for scam checks stays on Voice) | scout rating 3.4 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Essential: $19.99/mo (unlimited SMS scam checks, 100 voice minutes, 10 Scam Detector checks, weekly safety tips). Essential Plus: $29.99/mo with 7-day free trial (unlimited SMS, 200 voice minutes, 10 Scam Detector checks, caregiver alerts, wellness check-in calls, up to 2 linked caregivers). Complete: $39.99/mo (unlimited SMS, 300 voice minutes, 10 Scam Detector checks, caregiver alerts, wellness check-in calls, up to 3 linked caregivers). Annual billing saves 20%. Every phone number gets 2 free scam checks lifetime. Additional voice minutes: 50 for $9.99 or 100 for $14.99 one-time.
  // note: priceFromUsd is Essential monthly, $19.99. The two lifetime checks are not a free plan. The 7-day trial, annual billing and minute packs are not the stored from-price. No free plan was found. No app is required, and no phone operating system was named, so platforms stays empty. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'silversafe-ai',
    addedAt: SCOUTED_2026_11_16,
    name: 'SilverSafe AI',
    vendor: 'SilverSafe AI',
    url: 'https://silversafe.ai',
    allowedHosts: ['silversafe.ai'],
    category: 'Voice',
    shortDesc: 'A phone and text companion that checks scams for an older adult and can alert a caregiver, with no app to install.',
    longDesc:
      'SilverSafe AI is scam protection for older adults and their families. SAM is a voice companion that checks scams on phone calls, texts and forwarded messages, at any hour. No app is required. Every phone number gets 2 scam checks for life. That grant is the vendor\'s public offer. It is not a free plan. No free plan was found. Essential is $19.99 a month: unlimited SMS scam checks, 100 voice minutes, 10 Scam Detector checks and weekly safety tips. Essential Plus is $29.99 a month: unlimited SMS, 200 voice minutes, 10 Scam Detector checks, caregiver alerts, wellness check-in calls and up to 2 linked caregivers, with a 7-day free trial. Complete is $39.99 a month: unlimited SMS, 300 voice minutes, 10 Scam Detector checks, caregiver alerts, wellness check-in calls and up to 3 linked caregivers. Annual billing saves 20 percent. Extra voice minutes are 50 for $9.99 or 100 for $14.99, once. The stored from-price is Essential at $19.99 a month. Annual billing, the minute packs and the trial are not the stored from-price. The trial is the vendor\'s public offer. It is not a free plan. No phone operating system was named.',
    pricingModel: 'paid',
    priceFromUsd: 19.99,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Agent builder | scout rating 3.4 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Starter $25/month (3 agents, 500 AI replies, 100 emails/day, 5 chat connections); Pro $69/month (10 agents, 1,500 AI replies, 300 emails/day, 20 chat connections); Team $179/month (25 agents, 4,000 AI replies, 1,000 emails/day, 50 chat connections); Custom (talk to founders)
  // note: priceFromUsd is Starter monthly, $25. No free plan was found. A sample dashboard is not a free plan. This product is https://www.justpuffin.tech. It is not the Puffin browser. No deal was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'puffin-agents',
    addedAt: SCOUTED_2026_11_16,
    name: 'Puffin',
    vendor: 'Puffin',
    url: 'https://www.justpuffin.tech',
    allowedHosts: ['www.justpuffin.tech'],
    category: 'Agent builder',
    shortDesc: 'Gives an AI agent an email address, chat accounts and a calendar, and holds each outbound message for approval.',
    longDesc:
      'Puffin is an identity and communication platform for AI agents. The site is justpuffin.tech. It is not the Puffin browser. An agent can have an email address, Discord and Telegram, a calendar and AI replies that cite uploaded documents. Sending waits for approval by default. Phone, SMS, iMessage, Slack and WhatsApp are described as coming soon. Starter is $25 a month: 3 agents, 500 AI replies, 100 emails a day and 5 chat connections. Pro is $69 a month: 10 agents, 1,500 AI replies, 300 emails a day and 20 chat connections. Team is $179 a month: 25 agents, 4,000 AI replies, 1,000 emails a day and 50 chat connections. Custom is a conversation with the founders. The stored from-price is Starter at $25 a month. No free plan was found. Access to a sample agent dashboard is the vendor\'s public offer. It is not a free plan. No public offer with a price cut was found.',
    pricingModel: 'paid',
    priceFromUsd: 25,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: AI video | scout rating 3.4 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free: $0 one-time trial with 40 credits signup bonus, 1 UGC video trial, 1 product photo trial, 1 AI avatar trial, 5 product URL imports total. Standard: $39.9/month ($0.013/credit), 3000 credits/month (~15 UGC videos), up to 1000 product photos/month, up to 1000 AI avatars/month, unlimited product URL imports. Premium: $89.9/month ($0.012/credit), 7500 credits/month (~38 UGC videos), up to 2500 product photos/month, up to 2500 AI avatars/month, unlimited product URL imports. Credit Pack: one-time payment, $0.016/credit, options $20, $120 (7,500 credits valid 1 year), $300.
  // note: priceFromUsd is Standard monthly, $39.9. The one-time trial is not a free plan. No free plan was found. Credit packs are not the stored from-price. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'designugc',
    addedAt: SCOUTED_2026_11_16,
    name: 'DesignUGC',
    vendor: 'DesignUGC',
    url: 'https://designugc.com',
    allowedHosts: ['designugc.com'],
    category: 'AI video',
    shortDesc: 'Makes creator-style product ads from an image and a description, with an AI avatar, without booking a shoot.',
    longDesc:
      'DesignUGC turns a product image and a description into a creator-style video ad. You pick an AI avatar or make one, add the product and describe the scene, the dialogue and the demonstration. It can also make product photos, and it can import a product from TikTok Shop, Amazon or Shopify. A one-time trial is $0: 40 signup credits, 1 UGC video, 1 product photo, 1 AI avatar and 5 product URL imports in total. That trial is the vendor\'s public offer. It is not a free plan. No free plan was found. Standard is $39.90 a month, about $0.013 a credit: 3,000 credits a month, about 15 UGC videos, up to 1,000 product photos, up to 1,000 AI avatars and unlimited product URL imports. Premium is $89.90 a month, about $0.012 a credit: 7,500 credits a month, about 38 UGC videos, up to 2,500 product photos and up to 2,500 AI avatars. One-time credit packs are about $0.016 a credit, including $20, $120 for 7,500 credits valid for 1 year, and $300. The stored from-price is Standard at $39.90 a month. The credit packs are not the stored from-price.',
    pricingModel: 'paid',
    priceFromUsd: 39.9,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Design | scout rating 3.4 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Usage-based: compute billed by core-hour (one core ~7.2 GB RAM). Regeneration costs small share; photorealistic renders/animations show exact cost before running. No fixed tiers or free tier mentioned.
  // note: no rate is published, so priceFromUsd stays null and the label says pricing is not published. Usage is not a monthly plan. No free plan was found. No deal was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'lexicad',
    addedAt: SCOUTED_2026_11_16,
    name: 'LexiCAD',
    vendor: 'LexiCAD',
    url: 'https://lexicad.com',
    allowedHosts: ['lexicad.com'],
    category: 'Design',
    shortDesc: 'Turns a plain-language description into editable CAD, including STEP, STL and DXF, billed by compute with no published rate.',
    longDesc:
      'LexiCAD generates manufacturable 3D models and 2D drawings from a plain-language description. The files are editable STEP, STL, 3MF, DXF, SVG and PDF. It includes manufacturability checks for 3D printing and laser cutting, and version history with parametric edits. It is not aimed at artistic or organic models such as characters. Compute is billed by the core-hour. One core is about 7.2 GB of RAM. Regeneration is described as a small share of the cost, and a photorealistic render or animation shows its cost before it runs. No rate and no fixed tier are published, so no price is stored. Usage is not a monthly plan. No free plan was found. No public offer was found. It needs an internet connection for the cloud compute.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'pro',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Research (no Education category; an AI tutor over your own lectures stays on Research) | scout rating 3.4 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free: $0 one-time trial (1 upload, 100 pages, 50 learning interactions, no card). Pro weekly: $9.99/week (10 uploads/week, 1,000 pages/week, 150 interactions/week). Pro monthly: $14.99/month (60 uploads/month, 2,000 pages/month, 400 interactions/month). Max: $44.99/month (unlimited uploads, 5,000 pages/month, unlimited interactions).
  // note: priceFromUsd is Pro monthly, $14.99. The weekly price is not the stored from-price. The one-time trial is not a free plan. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'hemle',
    addedAt: SCOUTED_2026_11_16,
    name: 'Hemle',
    vendor: 'Hemle',
    url: 'https://hemle.app',
    allowedHosts: ['hemle.app'],
    category: 'Research',
    shortDesc: 'An AI tutor that teaches from your lectures, PDFs and recordings, with spaced repetition and a citation for every answer.',
    longDesc:
      'Hemle teaches from the lectures, PDFs and recordings you upload. It uses spaced repetition and quizzes, and every answer cites the minute or the page it came from. It is for adults 18 or older in the United States. A one-time trial is $0 and needs no card: 1 upload, 100 pages and 50 learning interactions. That trial is the vendor\'s public offer. It is not a free plan. No free plan was found. Pro weekly is $9.99 a week: 10 uploads, 1,000 pages and 150 interactions a week. Pro monthly is $14.99 a month: 60 uploads, 2,000 pages and 400 interactions a month. Max is $44.99 a month: unlimited uploads, 5,000 pages a month and unlimited interactions. The stored from-price is Pro at $14.99 a month. The weekly price is not the stored from-price.',
    pricingModel: 'paid',
    priceFromUsd: 14.99,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Productivity | scout rating 3.4 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free for teams up to 3 people; Paid 60-day pilot with custom pricing (discussed per team, no per-person licensing)
  // note: the free plan for up to 3 people is a free tier. The pilot price is not published, so priceFromUsd stays null. The pilot is not a free plan. This product is https://folklorehq.com. The slug is folklore-hq. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'folklore-hq',
    addedAt: SCOUTED_2026_11_16,
    name: 'Folklore',
    vendor: 'Folklore',
    url: 'https://folklorehq.com',
    allowedHosts: ['folklorehq.com'],
    category: 'Productivity',
    shortDesc: 'A company memory that turns pull requests, reviews and tickets into cited pages of what was decided and why.',
    longDesc:
      'Folklore keeps each decision, and why it was made, as a cited living page. It reads pull requests, reviews and tickets so engineering, product, support and leadership can read the page or ask a question. It connects to GitHub, Linear, Jira, Slack, Notion and Intercom. The site is folklorehq.com. It is free for teams of up to 3 people. That free plan is the free tier. A paid 60-day pilot is custom, discussed per team, with no per-person license. That price is not published, so no paid price is stored. The pilot is the vendor\'s public offer. It is not a free plan.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Coding assistant | scout rating 3.3 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: Free: €0 — 3 desks, standard office and window view, Reception, desks and Approvals, macOS (phone apps when they ship). Pro: Price TBA — 10 desks, full office library (furniture and themes), robot outfits, window views (city, beach, mountains, night sky), visit other offices, everything in Free. Teams: Later — collaborate via shared offices, more floors.
  // note: the free plan is €0, so priceFromUsd stays null. Do not convert euros to dollars. Pro's price is not published. The €0 plan is a free tier. Phone apps are not out, so they are not stored. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'offiai',
    addedAt: SCOUTED_2026_11_16,
    name: 'OffiAI',
    vendor: 'OffiAI',
    url: 'https://offiai.app',
    allowedHosts: ['offiai.app'],
    category: 'Coding assistant',
    shortDesc: 'A free Mac app that puts Claude Code, Codex and Gemini sessions at their own desks, with approvals in one office.',
    longDesc:
      'OffiAI is a Mac app that gives your AI agents an office. Claude Code, Claude Cowork, Codex CLI and Gemini sessions each get a desk. Every agent keeps its own tools, and you get one place to see the work, including a reception desk and approvals. It masks secrets and has no ads. Free is €0: 3 desks, the standard office and window view, reception, desks and approvals, on macOS. Phone apps are described as shipping later and are not stored. That €0 plan is the free tier. Pro is price to be announced: 10 desks, the full office library, robot outfits, more window views, visits to other offices and everything in Free. Teams, for shared offices and more floors, is later. The free price is in euros, and the Pro price is not published, so no dollar from-price is stored. The free plan is the vendor\'s public offer. A free macOS preview is also on GitHub. That preview is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['macOS'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Chat assistant | scout rating 3.3 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: unknown
  // note: no price is published, so priceFromUsd stays null and the label says pricing is not published. The page says you can start free, but no plan is published, so no free plan is recorded. No platform was named, so platforms stays empty. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'readywhen',
    addedAt: SCOUTED_2026_11_16,
    name: 'readywhen',
    vendor: 'readywhen',
    url: 'https://readywhen.ai',
    allowedHosts: ['readywhen.ai'],
    category: 'Chat assistant',
    shortDesc: 'A personal assistant for hands-on business owners that lives in email and can also take a voice note or a call.',
    longDesc:
      'readywhen is a personal assistant for hands-on business owners. It lives in email around the clock. You can message it, send a voice note, call it or email it. It drafts emails, manages calendars, chases invoices, sends follow-ups, sets reminders and preps for calls. It connects to tools including Gmail, Google Calendar, Drive, Outlook and Slack. Pricing is not published, so no price is stored. The page says you can start free. No plan is published, so no free plan is recorded. No platform was named. No public price was found.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Coding assistant | scout rating 3.3 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: unknown
  // note: no price is published, so priceFromUsd stays null and the label says pricing is not published. No free plan is recorded. No deal was found. The desktop named is macOS. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'simpleton',
    addedAt: SCOUTED_2026_11_16,
    name: 'Simpleton',
    vendor: 'Simpleton',
    url: 'https://www.simpleton.io',
    allowedHosts: ['www.simpleton.io'],
    category: 'Coding assistant',
    shortDesc: 'A Mac app that runs Claude Code and Codex in parallel, shares any branch as a live link and opens a pull request in one click.',
    longDesc:
      'Simpleton is a Mac app that runs Claude Code and Codex in parallel. You can share any branch as a live link when it has a dev server, and open a pull request in one click with a generated description. It installs as a Homebrew cask. Pricing is not published, so no price is stored. No free plan is recorded. No public offer was found. The desktop named is macOS.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['macOS'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Research | scout rating 3.3 (not shown) | launch: 2026-11-15 (Product Hunt, featured) | pricing: Contact for pricing, quoted in 48 hours; priced per program based on locale scarcity, annotation depth, turnaround, exclusivity, and rig/environment for embodied data. Contributor pay shown as separate line on every quote.
  // note: pricing is a quote, so priceFromUsd stays null and the label says pricing is not published. A free speech dataset and a pilot batch are not a free plan. No free plan is recorded. The catalog URL is https://perit.ai/marketplace. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'perit-marketplace',
    addedAt: SCOUTED_2026_11_16,
    name: 'Perit Marketplace',
    vendor: 'Perit',
    url: 'https://perit.ai/marketplace',
    allowedHosts: ['perit.ai'],
    category: 'Research',
    shortDesc: 'A marketplace for expert-collected speech, video, code, clinical and enterprise datasets, with contributor pay shown on the quote.',
    longDesc:
      'Perit Marketplace sells expert-led speech, video, code, clinical and enterprise datasets for AI training, and it also buys data and reinforcement-learning tasks for frontier labs. Licensing is described as transparent, contributor pay is a separate line on every quote, and each batch comes with a quality report. A quote is priced per program from locale scarcity, annotation depth, turnaround, whether one buyer is the only licensee, and the rig or environment for embodied data, and it is promised within 48 hours. No public price list is published, so no price is stored. A free Duplex support speech dataset on Hugging Face, and a pilot batch, are the vendor\'s public offer. They are not a free plan. No free plan is recorded. The product page is perit.ai/marketplace.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'pro',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Research | scout rating 3.3 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free: $0/month (3 Active Experiments, Digital Lab Notebook, Scientific Calculator, Basic Planner, Limited Ask Labby); Researcher: $12/month (Unlimited Experiments, Full Ask Labby, Protocol Explainer, Research Memory, Workflow Builder, Smart Timers, Result Interpretation, Advanced Planner); Labby Pro: $29/month (Everything in Researcher, Research Poster Generator, Research Report Generator, Visual Experiment Workflows, Advanced Analysis, Higher Storage)
  // note: priceFromUsd is Researcher monthly, $12. The $0 plan is a free tier. The trial on paid plans is not a free plan. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'labby',
    addedAt: SCOUTED_2026_11_16,
    name: 'Labby',
    vendor: 'Labby',
    url: 'https://www.labby.in',
    allowedHosts: ['www.labby.in'],
    category: 'Research',
    shortDesc: 'A lab notebook that also plans protocols, runs timers and answers questions from the experiment you are in.',
    longDesc:
      'Labby is an experiment workspace that combines a digital lab notebook, protocol planning, calculations, timers and a research memory. The assistant answers from the experiment you are in and can recall past work. Free is $0 a month: 3 active experiments, the digital lab notebook, a scientific calculator, a basic planner and limited Ask Labby. That $0 plan is the free tier. Researcher is $12 a month: unlimited experiments, full Ask Labby, a protocol explainer, research memory, a workflow builder, smart timers, result interpretation and an advanced planner. Labby Pro is $29 a month and adds a research poster generator, a research report generator, visual experiment workflows, advanced analysis and more storage. The stored from-price is Researcher at $12 a month. A free trial on Researcher and Labby Pro is the vendor\'s public offer. It is not a free plan.',
    pricingModel: 'freemium',
    priceFromUsd: 12,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Voice (no Education category; a speaking tutor stays on Voice) | scout rating 3.3 (not shown) | launch: 2026-11-15 (Product Hunt) | pricing: 3-day trial for $0.99 (web), then $59.99/year ($5.00/month) or $14.99/month; yearly plan includes 66% discount. On iOS, yearly plan starts with a free trial via App Store.
  // note: priceFromUsd is the month-to-month price, $14.99. The yearly rate is not the stored from-price. The $0.99 trial and the iOS trial are not a free plan. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'yofluent',
    addedAt: SCOUTED_2026_11_16,
    name: 'YoFluent',
    vendor: 'YoFluent',
    url: 'https://yofluent.com',
    allowedHosts: ['yofluent.com'],
    category: 'Voice',
    shortDesc: 'An English speaking tutor you talk to out loud, with feedback on pronunciation, grammar and fluency after each call.',
    longDesc:
      'YoFluent is an English speaking tutor. You practice a real-life conversation out loud and get feedback on pronunciation, grammar and fluency after the call, including a score per sound and a CEFR estimate. It works best in Chrome with a microphone. On the web, a 3-day trial is $0.99, then $14.99 a month or $59.99 a year. The yearly price is $5.00 a month and is described as 66 percent off. On iOS, the yearly plan starts with a free trial through the App Store. The stored from-price is the month-to-month price, $14.99 a month. The yearly rate is the vendor\'s public billing and is not the stored from-price. The $0.99 trial and the iOS trial are the vendor\'s public offer. They are not a free plan. No free plan was found.',
    pricingModel: 'paid',
    priceFromUsd: 14.99,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web', 'iOS'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Agent builder | scout rating 3.2 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Start free with 500 credits (no card), then pay-as-you-go for agent runs. Credits billed in INR. No plans, no seats, no monthly subscriptions. Free tier allows up to 5 runs/day and 5 results per run. SSO, agreements, and invoicing available for larger teams by contacting sales.
  // note: credits are billed in INR and no rupee rate is published, so priceFromUsd stays null. Do not invent a rupee amount. The daily free allowance is a free tier. The 500 credits are not a monthly plan. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'formulate-ai',
    addedAt: SCOUTED_2026_11_16,
    name: 'Formulate AI',
    vendor: 'Formulate AI',
    url: 'https://www.formulateai.in',
    allowedHosts: ['www.formulateai.in'],
    category: 'Agent builder',
    shortDesc: 'One chat for an AI executive assistant and department agents that share a company memory, paid with rupee credits.',
    longDesc:
      'Formulate AI is a workspace where people and agents run work from one chat. An executive assistant and specialist agents cover departments, and they share a company memory. It connects to tools such as Slack, GitHub, Jira and HubSpot. There are no plans, no seats and no monthly subscription. You start with 500 credits and no card, then pay as you go for agent runs. Credits are billed in Indian rupees. No rupee rate is published, so no price is stored. The free allowance is up to 5 runs a day and 5 results per run. That allowance is the free tier. The 500 starting credits are the vendor\'s public offer. They are not a monthly plan. SSO, agreements and invoicing for a larger team are by contacting sales. Hosting is described as primarily in India.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Automation | scout rating 3.2 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Starter: Free during open beta (planned $19/mo after beta); Premium: $99/mo (coming soon); Enterprise: Custom pricing (contact us)
  // note: the planned $19 and the coming-soon $99 are not charged yet, so priceFromUsd stays null. The open beta is a free tier. Enterprise is a quote. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'dimensionkit',
    addedAt: SCOUTED_2026_11_16,
    name: 'DimensionKit Scorecards',
    vendor: 'DimensionKit',
    url: 'https://dimensionkit.com',
    allowedHosts: ['dimensionkit.com'],
    category: 'Automation',
    shortDesc: 'Builds a scored lead-generation assessment from your expertise, which a visitor completes with their own AI assistant.',
    longDesc:
      'DimensionKit Scorecards turns expertise into a scored assessment. You connect Claude, ChatGPT or Cursor and build a scorecard that generates leads. A visitor completes it with their own AI assistant. It can be embedded, and the iframe can be locked to your domain. Starter is free during the open beta. A later price of $19 a month is planned and is not charged yet, so it is not stored. That open beta is the free tier. Premium is $99 a month and is coming soon, so it is not stored. Enterprise is custom. The planned prices are the vendor\'s public pricing. They are not the current from-price. The beta needs no card. It is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Research | scout rating 3.2 (not shown) | launch: 2026-11-16 (Product Hunt, featured) | pricing: unknown
  // note: a free plan exists and the paid price is not published, so priceFromUsd stays null. The free plan is a free tier. Mobile apps are not out, so they are not stored. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'newsology',
    addedAt: SCOUTED_2026_11_16,
    name: 'Newsology',
    vendor: 'Newsology',
    url: 'https://newsology.app',
    allowedHosts: ['newsology.app'],
    category: 'Research',
    shortDesc: 'Groups a news story across outlets and shows a bias breakdown, a claim check and how each side tells it.',
    longDesc:
      'Newsology follows a news story as it develops and groups articles across outlets. Each article can show a bias breakdown, a claim check and a coverage comparison, so you can see how different sides tell it. A free plan needs no card. That free plan is the free tier. The paid tier\'s price is not published, so no paid price is stored. Mobile apps and a browser plugin are still in development and are not stored. The free plan is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Development | scout rating 3.2 (not shown) | launch: 2026-11-15 (Show HN) | pricing: unknown
  // note: the open-source self-hosted platform is a free tier. Managed-cloud pricing is not published, so priceFromUsd stays null. No license name was recorded. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'widefleet',
    addedAt: SCOUTED_2026_11_16,
    name: 'Widefleet',
    vendor: 'Widefleet',
    url: 'https://widefleet.com',
    allowedHosts: ['widefleet.com'],
    category: 'Development',
    shortDesc: 'An open-source platform where coding agents deploy internal apps with company login, databases, files and background jobs.',
    longDesc:
      'Widefleet is an open-source platform for apps and workflows that coding agents deploy. Agents get company login, databases, file storage, background jobs and controlled access to your systems. It is aimed at agents such as Claude Code and Codex. You can self-host it. Self-hosting needs Linux and Docker Compose, and app development is Node.js with pnpm. That self-hosted platform is the free tier. A managed cloud is offered and its price is not published, so no paid price is stored. No license name was recorded. No public price was found.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: ['Linux', 'Self-hosted', 'Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Images | scout rating 3.2 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free to install; no credit card required; free plan available; roughly $1 per product
  // note: no price tier is published. The roughly $1 figure is not a monthly plan, so priceFromUsd stays null. The free plan is a free tier. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'prodofoto',
    addedAt: SCOUTED_2026_11_16,
    name: 'Prodofoto',
    vendor: 'Prodofoto',
    url: 'https://prodofoto.com',
    allowedHosts: ['prodofoto.com'],
    category: 'Images',
    shortDesc: 'Studio-style product photos for a Shopify store, with no prompt, in about a minute, and a free plan.',
    longDesc:
      'Prodofoto makes studio-style product photos for Shopify merchants. It has five photoshoot modes, up to 9 shots a session, and it does not ask you to write a prompt. A session takes about 60 seconds. You get commercial rights to the images. It is free to install and needs no card, and a free plan is available. That free plan is the free tier. The page says a product costs roughly $1. No price tier is published. That figure is not a monthly plan, so no price is stored. It is Shopify only. The free plan is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Development | scout rating 3.1 (not shown) | launch: 2026-11-16 (Show HN) | pricing: Free (open source)
  // note: the installer is free, so the model is free and priceFromUsd stays null. No paid plan was found. This product is https://agency.makors.xyz. makors is the parent. The slug is agency-makors. The source repo is named in the scout and is not the catalog URL. No app platform was named, so platforms stays empty. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'agency-makors',
    addedAt: SCOUTED_2026_11_16,
    name: 'Agency (makors)',
    vendor: 'makors',
    url: 'https://agency.makors.xyz',
    allowedHosts: ['agency.makors.xyz'],
    category: 'Development',
    shortDesc: 'A free open-source USB installer from makors that turns an old laptop into a computer for Claude Code, Codex or OpenCode.',
    longDesc:
      'Agency, from makors, turns an old laptop into a dedicated computer for AI agents. You boot from a USB stick and the agent gets root, its own desktop and commit-based rollback, in about 5 minutes. It is preconfigured for Claude Code, Codex and OpenCode, and you can watch the desktop from a browser. The site is agency.makors.xyz. It needs an x86-64 laptop with TPM 2.0, Secure Boot turned off, TPM turned on, and a GitHub account with an SSH key. It is free and open source. No paid plan was found. The source is published at github.com/makors/agency. That repository is not the catalog URL. No app operating system was named beyond the machine you boot.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Coding assistant | scout rating 3.1 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: Free Explorer tier; paid plans not specified
  // note: the Explorer tier is a free tier. Paid prices are not published, so priceFromUsd stays null. The desktop operating system was not named, so platforms stays empty. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'graphtia',
    addedAt: SCOUTED_2026_11_16,
    name: 'Graphtia Explorer',
    vendor: 'Graphtia',
    url: 'https://graphtia.com',
    allowedHosts: ['graphtia.com'],
    category: 'Coding assistant',
    shortDesc: 'Maps a codebase as a graph of relationships so people and agents can refactor with the structure in view.',
    longDesc:
      'Graphtia Explorer maps your software and the relationships in it, so you can build, refactor and reason with that context. It is visual code intelligence for people and for AI agents. It runs locally and asks you to sign in. Explorer is free. That free tier is the free tier. Paid plans are mentioned and their prices are not published, so no paid price is stored. The free Explorer tier is the vendor\'s public offer. The desktop operating system was not named.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Agent builder | scout rating 3.0 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: unknown
  // note: no price is published, so priceFromUsd stays null and the label says pricing is not published. A pilot is not a free plan. No free plan is recorded. No platform was named, so platforms stays empty. No deal was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'brainmate',
    addedAt: SCOUTED_2026_11_16,
    name: 'BrainMate',
    vendor: 'BrainMate',
    url: 'https://brainmate.dev',
    allowedHosts: ['brainmate.dev'],
    category: 'Agent builder',
    shortDesc: 'Governed specialist agents that answer from reviewed business metrics and cite the row, or refuse to guess.',
    longDesc:
      'BrainMate runs specialist agent swarms for a company. They answer from a governed catalog of reviewed metrics, cite the business data, and refuse to guess. Spend caps are enforced and the audit trail is tamper-evident. Agents are reached through one MCP and SDK interface. There is no self-serve purchase. Access is a pilot. Pricing is not published, so no price is stored. The pilot is the vendor\'s public offer. It is not a free plan. No free plan is recorded. No platform was named. No public price was found.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'pro',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: Site builder | scout rating 3.0 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: unknown
  // note: no price is published, so priceFromUsd stays null and the label says pricing is not published. No free plan is recorded. No deal was found. It works through WhatsApp, and no phone operating system was named, so platforms stays empty. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'pammy',
    addedAt: SCOUTED_2026_11_16,
    name: 'Pammy',
    vendor: 'Pammy',
    url: 'https://pammy.ai',
    allowedHosts: ['pammy.ai'],
    category: 'Site builder',
    shortDesc: 'Builds and updates a small-business website, including bookings, entirely through a WhatsApp chat.',
    longDesc:
      'Pammy creates and manages a business website through WhatsApp. You send the business details, including by voice note, and it generates a site with bookings or a contact form. You can update the site by chatting. A live site is described as taking about ten minutes. It works only through WhatsApp. Pricing is not published, so no price is stored. No free plan is recorded. No public offer was found. No phone operating system was named.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-16 | category: AI video | scout rating 2.9 (not shown) | launch: 2026-11-16 (Product Hunt) | pricing: unknown
  // note: no price is published, so priceFromUsd stays null and the label says pricing is not published. No free plan is recorded. No deal was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'moonbird',
    addedAt: SCOUTED_2026_11_16,
    name: 'Moonbird',
    vendor: 'Moonbird',
    url: 'https://moonbird.tv',
    allowedHosts: ['moonbird.tv'],
    category: 'AI video',
    shortDesc: 'A site of AI-generated videos and series that fans can steer with sparks.',
    longDesc:
      'Moonbird is a platform for AI-generated videos and series. Fans influence the content through sparks. It covers a range of genres. Pricing is not published, so no price is stored. No subscription price was found. No free plan is recorded. No public offer was found.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // freshness 2026-11-16 (Forge). Unrated (fits: []), addedAt so the quiz rating gate applies.
  // Appended after the 2026-11-15 scout block. The 2026-11-09 Part A price edits did not land and are not applied here.
  // Lindy stays $29.99. RunInfra stays $10. No affiliate URL, no tracking link, and no reader deal.
  // source: https://dipoleml.com/pricing (Free $0 forever / Pro $20 a month / Ultra $100 a month / DCode $29 a month) ; https://dipoleml.com/news/the-new-raven-app (November 11, 2026)
  tool({
    slug: 'raven',
    addedAt: FRESHNESS_2026_11_16,
    name: 'Raven',
    vendor: 'Dipole ML',
    url: 'https://raven.dipoleml.com',
    allowedHosts: ['raven.dipoleml.com'],
    category: 'Chat assistant',
    shortDesc: 'An AI assistant with a real in-chat browser, cited research, image Studio, projects and scheduled routines.',
    longDesc:
      'Raven is Dipole ML\'s AI assistant. The rebuilt app went live on November 11, 2026 with a real browser you take over to sign in, web search and deeper research that ends in a cited report, a Studio for images, a Files area, projects with their own instructions and memory, and routines that run on a schedule. Free is $0 forever with automatically replenishing limits. Pro is $20 a month ($200 a year) and Ultra is $100 a month. A separate DCode Coding Plan is $29 a month and the API is pay-as-you-go from $5 of prepaid credits.',
    pricingModel: 'freemium',
    priceFromUsd: 20,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: FRESHNESS_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // source: https://beeble.ai/pricing-cloud (Creator $19 a month, $16 billed annually; Professional $75 a month, $60 billed annually; free accounts get 90 credits a month for non-commercial use) ; https://beeble.ai/research/switchx-3-0 (November 10, 2026)
  tool({
    slug: 'beeble',
    addedAt: FRESHNESS_2026_11_16,
    name: 'Beeble',
    vendor: 'Beeble',
    url: 'https://beeble.ai',
    allowedHosts: ['beeble.ai'],
    category: 'AI video',
    shortDesc: 'A cloud VFX toolkit (SwitchX video-to-video, relighting, background removal) with a node-based Canvas.',
    longDesc:
      'Beeble Cloud is an AI VFX toolkit: SwitchX video-to-video (change the background, lighting and scene around a locked performance), Reframe, Background Remover, VFX Pass Generator, 3D Relight, SDR to HDR, an upscaler and built-in image and video generators, wired together in a node-based Canvas. SwitchX 3.0 launched on November 10, 2026 (up to four references, moving backgrounds, camera tracking, up to 4K) at the same credit price as 2.0. Creator is $19 a month ($16 billed annually) with 540 credits and a commercial license. Professional is $75 a month ($60 billed annually) with 2,400 credits and 4K / 10-bit output. Accounts without a paid plan get 90 credits a month for the VFX Pass Generator and 3D Relight, for non-commercial use only.',
    pricingModel: 'freemium',
    priceFromUsd: 19,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: ['Web'],
    lastVerifiedAt: FRESHNESS_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // source: https://nod.n8n.io (free to download, Apache 2.0; you connect your own AI service) ; https://blog.n8n.io/meet-nod/ ; https://github.com/n8n-io/nod
  tool({
    slug: 'nod',
    addedAt: FRESHNESS_2026_11_16,
    name: 'Nod',
    vendor: 'n8n Labs',
    url: 'https://nod.n8n.io',
    allowedHosts: ['nod.n8n.io'],
    category: 'Automation',
    shortDesc: 'An open-source personal agent from n8n Labs that runs on your own computer and asks before it acts.',
    longDesc:
      'Nod is a standalone, open-source personal agent from n8n Labs, released as a research preview on November 10, 2026 for Mac and Windows. It runs on your machine with its own computer, preps a call brief each morning from your threads and calendar, chases invoices, watches pages for price changes and cancels trials, and asks for approval before it speaks or acts for you. The app is free to download under the Apache 2.0 licence. You connect your own AI service or a supported plan and pay that provider directly.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['macOS', 'Windows'],
    lastVerifiedAt: FRESHNESS_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // source: https://captureflow.dev/pricing (Free $0 / Light $5 / Pro $12 per member, monthly; yearly billing saves 20%) ; Product Hunt launch November 14, 2026
  tool({
    slug: 'captureflow',
    addedAt: FRESHNESS_2026_11_16,
    name: 'CaptureFlow',
    vendor: 'CaptureFlow',
    url: 'https://captureflow.dev',
    allowedHosts: ['captureflow.dev'],
    category: 'Productivity',
    shortDesc: 'An open-source screen recorder with instant share links that AI agents can also drive over MCP.',
    longDesc:
      'CaptureFlow records your screen from a Chrome extension and gives you a share link, with transcripts, captions and editing from the transcript. Its MCP server lets an AI agent record demos, how-tos and bug reports for you. It launched on Product Hunt on November 14, 2026 and can also be self-hosted for free. Free covers your first 25 recordings (5 minutes each). Light is $5 per member per month with unlimited recordings in data-saver quality. Pro is $12 per member per month with full quality, AI clean-up and custom branding.',
    pricingModel: 'freemium',
    priceFromUsd: 5,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web', 'Chrome'],
    lastVerifiedAt: FRESHNESS_2026_11_16,
    fits: [],
    affiliate: none,
  }),
  // source: https://tk.xyz (checked 2026-11-16, HTTP 200, title "TK — A new way to write from Medium"). https://tk.medium.com returned 403. https://medium.com is the publisher, not the app.
  // Medium handbook https://medium.com/medium-handbook/tk-is-open-to-everyone-477439517a88 (open November 9, 2026, free). TechCrunch 2026-11-09: free for a Medium account, on the web, desktop app on the roadmap.
  // Category Writing matches the product title and those two sources. iOS and Android were named by The Verge and were not checked, so they are not listed.
  tool({
    slug: 'tk-medium',
    addedAt: FRESHNESS_2026_11_16,
    name: 'TK by Medium',
    vendor: 'Medium',
    url: 'https://tk.xyz',
    allowedHosts: ['tk.xyz'],
    category: 'Writing',
    shortDesc: 'Medium\'s writing app for messy notes and drafts, with an @TK assistant that helps you write rather than writing for you.',
    longDesc:
      'TK is Medium\'s writing app, opened to everyone on November 9, 2026. It is a private-by-default place for notes and half-finished drafts, with an @TK assistant for lookups, editorial and headline feedback and Medium style-guide checks, a way to share early drafts for human feedback, and an MCP server and Claude skill to connect your own agent. Medium says the AI helps you write, does not generate your text, and never trains on your writing. TK is free for anyone with a Medium account. It is on the web today. A desktop app is on the roadmap.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: FRESHNESS_2026_11_16,
    fits: [],
    affiliate: none,
  }),
]
