import type { ToolSeed } from '@/lib/catalog-types'
import { SCOUTED_2026_11_08, FRESHNESS_2026_11_09, none, tool } from '../shared'

/** Tools from the 2026-11-08 bot scout, in catalog order. */
export const scouted20261108ToolSeeds: ToolSeed[] = [
  // Bot scout 2026-11-08. Unrated: no editorial score, pros or cons until Forge rubric review.
  // Scout ratings stay in the comments and are not shown.
  // No affiliate row is seeded. Affiliate programs are unknown for all eight.
  // Codend's /affiliates page redirects to sign-up and publishes no terms, so it is not a program and no tracking URL is stored.
  // No BestBotFor sponsorship is recorded. A partnerships or press contact is not a sponsorship and is not stored.
  // Public vendor offers are not stored as deals.
  // scout 2026-11-08 | category: Coding assistant | scout rating 4.1 (not shown) | launch: 2026-11-07 (Product Hunt #2) | pricing: Free $0 (30k reviewed lines of code/month, up to 3 members); Premium from $32/mo for 100k reviewed LOC with unlimited users, scaling through fixed monthly bands ($64, $128, $256, $512, $1,024); Enterprise custom (optional self-hosted deployment and self-hosted AI models, SSO). Priced by reviewed LOC, not seats.
  // note: priceFromUsd is Premium $32/mo. The $0 plan is a free tier. Affiliate unknown, not seeded. A general Hexmos contact page is not a sponsorship. Vendor is Hexmos.
  tool({
    slug: 'livereview',
    addedAt: SCOUTED_2026_11_08,
    name: 'LiveReview',
    vendor: 'Hexmos',
    url: 'https://hexmos.com/livereview',
    allowedHosts: ['hexmos.com'],
    category: 'Coding assistant',
    shortDesc: 'Risk-aware AI code review from Hexmos that scores each change and can auto-approve the lowest-risk ones.',
    longDesc: 'LiveReview is risk-aware AI code review from Hexmos. It scores every pull request or merge request by blending an LLM, an ML model trained on your production incident and rollback signals, and a code graph of your codebase. It can auto-approve the lowest-risk 30 to 50 percent and route risky changes to engineers. It is source-available and self-hostable. The free plan is $0 for 30,000 reviewed lines of code a month and up to 3 members. Premium starts at $32 a month for 100,000 reviewed lines, with unlimited users, then fixed monthly bands at $64, $128, $256, $512 and $1,024. Enterprise is custom and can include self-hosted deployment, self-hosted AI models and SSO. Pricing is by reviewed lines of code, not seats.',
    pricingModel: 'freemium',
    priceFromUsd: 32,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: ['Web', 'Self-hosted'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Chat assistant | scout rating 3.8 (not shown) | launch: 2026-11-07 (Product Hunt #3) | pricing: Free on the App Store (iPhone, iPad, iMessage; iOS 18+); no paid plan listed on the App Store or Product Hunt ('Free Options').
  // note: pricingModel is free. No paid Quest plan was found, so priceFromUsd stays null. Affiliate unknown, not seeded. Sponsorship unknown. Vendor is the product name; no separate company was named.
  tool({
    slug: 'quest-advisor',
    addedAt: SCOUTED_2026_11_08,
    name: 'Quest',
    vendor: 'Quest',
    url: 'https://new.quest',
    allowedHosts: ['new.quest'],
    category: 'Chat assistant',
    shortDesc: 'A personal AI advisor in iMessage that keeps an editable memory and advises on your goals.',
    longDesc: 'Quest is a personal AI advisor that lives in iMessage, with an iOS companion app. After you connect your apps it builds a Memory of 100 or more wiki files and a relationship map, then advises on goals it calls quests, builds mini-apps, has its own phone for messaging apps and can brief your other AI assistants. You can see, correct or delete that Memory. The app is free on the App Store for iPhone, iPad and iMessage, and it needs iOS 18 or later. No paid plan is listed on the App Store or Product Hunt. It is iOS and iMessage only.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['iOS'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Productivity | scout rating 3.8 (not shown) | launch: 2026-11-07 (Show HN) | pricing: Free $0 (1 board; unlimited milestones, tasks, decisions and Claude reads/writes; JSON export); Pro $18/mo or $180/yr (unlimited boards); Team $30/user/mo or $300/user/yr (coming soon). USD before tax.
  // note: priceFromUsd is Pro $18/mo. The $0 plan is a free tier. The $180 yearly price is the vendor's public pricing, not the stored from-price, and it is not a catalog deal. Team is not available yet. Affiliate unknown, not seeded. A press or partnerships contact form is listed; that is not a sponsorship. Vendor is Hatobash, the team named in the scout.
  tool({
    slug: 'vondet',
    addedAt: SCOUTED_2026_11_08,
    name: 'Vondet',
    vendor: 'Hatobash',
    url: 'https://vondet.com/en',
    allowedHosts: ['vondet.com'],
    category: 'Productivity',
    shortDesc: 'A planning board that Claude writes to over MCP, so tasks, milestones and decisions stay in one place.',
    longDesc: 'Vondet is a planning board that Claude and Claude Code write to over MCP. The AI reads and records tasks, milestones and decisions, including the reasoning, so the plan stays in one place instead of a pile of Markdown files. The free plan is $0 for 1 board, with unlimited milestones, tasks, decisions and Claude reads and writes, plus JSON export. Pro is $18 a month or $180 a year for unlimited boards. Team is $30 per user a month or $300 per user a year, and it is not available yet. Prices are USD before tax. Sharing a board with other people is not built yet. The yearly Pro price is the vendor\'s public pricing. It is not the stored from-price.',
    pricingModel: 'freemium',
    priceFromUsd: 18,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Development | scout rating 3.8 (not shown) | launch: 2026-11-07 (Show HN) | pricing: Free allowance $0 (10 requests/minute, 100 MB traffic/month, unlimited keys and services); then capacity units at $0.50 per unit per month (1 unit = 50 req/min + 1 GB/month; e.g. 4 units $2, 20 units $10).
  // note: priceFromUsd is $0.50 per capacity unit per month. The $0 allowance is a free tier. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'keycontain',
    addedAt: SCOUTED_2026_11_08,
    name: 'KeyContain',
    vendor: 'KeyContain',
    url: 'https://keycontain.com',
    allowedHosts: ['keycontain.com'],
    category: 'Development',
    shortDesc: 'A gateway that gives each AI agent its own key, with per-action rules and phone approval for risky calls.',
    longDesc: 'KeyContain is a gateway that gives each AI agent its own key with per-action permissions on Gmail, QuickBooks, GitHub, Cloudflare and other APIs. Routine calls pass. Risky ones wait for approval on your phone. Everything else is refused with a message the agent can read. The free allowance is $0: 10 requests a minute, 100 MB of traffic a month, and unlimited keys and services. Capacity is then $0.50 per unit a month. One unit is 50 requests a minute plus 1 GB a month. Four units are $2 and 20 units are $10. An approval wait can last up to 24 hours.',
    pricingModel: 'freemium',
    priceFromUsd: 0.5,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: ['Web', 'API'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Vibe coding | scout rating 3.8 (not shown) | launch: 2026-11-08 (Show HN) | pricing: Free $0 (5 credits daily for the first 7 days plus 10 welcome credits that never expire); Plus $8/mo (800 credits); Pro $20/mo (2,000 credits, GitHub repositories and PRs); Max $100/mo (10,000 credits); yearly billing saves 15%.
  // note: priceFromUsd is Plus $8/mo. The 7-day daily credits and the 10 welcome credits are not a free tier. The 15% yearly discount is the vendor's public pricing, not the stored from-price, and it is not a catalog deal. Affiliate unknown. A /affiliates page redirects to sign-up and publishes no terms, so no program is seeded and no tracking URL is stored. A general contact address is not a sponsorship.
  tool({
    slug: 'codend',
    addedAt: SCOUTED_2026_11_08,
    name: 'Codend',
    vendor: 'Codend',
    url: 'https://codend.dev',
    allowedHosts: ['codend.dev'],
    category: 'Vibe coding',
    shortDesc: 'A browser agent that builds and publishes web apps from a prompt and can open pull requests on GitHub.',
    longDesc: 'Codend is a browser AI agent that builds, previews and publishes web apps from a prompt. It can take coding tasks on your GitHub repositories, such as bug fixes, tests and dependency upgrades, and hand back a pull request. It also runs scheduled automations and connects to GitHub and Notion. Plus is $8 a month for 800 credits. Pro is $20 a month for 2,000 credits, and it includes GitHub repositories and pull requests. Max is $100 a month for 10,000 credits. Yearly billing saves 15 percent. That discount is the vendor\'s public pricing. It is not the stored from-price. New accounts get 5 credits a day for the first 7 days and 10 welcome credits that do not expire. That allowance is not a free plan. Repository access is only on Pro and Max.',
    pricingModel: 'paid',
    priceFromUsd: 8,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Productivity | scout rating 3.7 (not shown) | launch: 2026-11-07 (Product Hunt #8) | pricing: One-time $19.90 for 2 Macs, all updates included, no subscription; free 48-hour trial with no credit card; 14-day money-back guarantee.
  // note: priceFromUsd is the one-time license, $19.90, same one-time convention as pauta and whoiscooking. The 48-hour trial is not a free tier. The trial and the 14-day money-back guarantee are the vendor's public offer and are not stored as a deal. Affiliate unknown, not seeded. A general contact address is not a sponsorship.
  tool({
    slug: 'seam-notch',
    addedAt: SCOUTED_2026_11_08,
    name: 'seam',
    vendor: 'seam',
    url: 'https://getseam.app',
    allowedHosts: ['getseam.app'],
    category: 'Productivity',
    shortDesc: 'A Mac menu-bar app that turns the notch into a Dynamic Island, with on-device dictation and translation.',
    longDesc: 'seam is a Mac menu-bar app that turns the notch into a Dynamic Island. It does on-device voice dictation and translation into any app, plus music controls, a calendar, a focus timer and an alert when Claude Code finishes. Nothing leaves the Mac. A license is $19.90, paid once, for 2 Macs, with all updates and no subscription. A 48-hour trial needs no credit card, and there is a 14-day money-back guarantee. Both are the vendor\'s public offer. The trial is not a free plan.',
    pricingModel: 'paid',
    priceFromUsd: 19.9,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['macOS'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Automation | scout rating 3.7 (not shown) | launch: 2026-11-07 (There's An AI For That, initial release) | pricing: Prices AUD/month excl. GST: Free $0 (1 invoice/month, email only); Starter $19 (10 invoices, 50 SMS); Growth $49 (50 invoices, 250 SMS); Scale $99 (200 invoices, 1,000 SMS); SMS top-ups $15 per 250; month to month. Australia and Xero only.
  // note: prices are AUD excl. GST, not USD, so priceFromUsd stays null (same non-USD convention as Tulu). The $0 plan is a free tier. Australia and Xero only. Affiliate unknown, not seeded. The Partners page is for bookkeepers managing clients, not advertising, and it is not a sponsorship.
  tool({
    slug: 'churnproof',
    addedAt: SCOUTED_2026_11_08,
    name: 'Churnproof',
    vendor: 'Churnproof',
    url: 'https://churnproof.ai',
    allowedHosts: ['churnproof.ai'],
    category: 'Automation',
    shortDesc: 'An AI assistant for Australian small businesses that chases overdue Xero invoices by SMS and email.',
    longDesc: 'Churnproof is an AI employee for Australian small businesses. It connects to Xero, chases overdue invoices by SMS and email from its own Australian mobile number, reads replies, tracks promises and part payments, stops on disputes and keeps you updated by text. Prices are in AUD per month and exclude GST. The free plan is 0 AUD for 1 invoice a month, by email only. Starter is 19 AUD for 10 invoices and 50 SMS. Growth is 49 AUD for 50 invoices and 250 SMS. Scale is 99 AUD for 200 invoices and 1,000 SMS. SMS top-ups are 15 AUD per 250 messages. Plans are month to month. It is for Australia and Xero only for now. MYOB and Stripe are listed as coming.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-08 | category: Productivity | scout rating 3.6 (not shown) | launch: 2026-11-07 (Show HN) | pricing: Free alpha (v0.2.0) for Mac (Apple Silicon and Intel, notarized) and Windows 10/11; uses your own Claude Code/Codex login or OpenRouter key.
  // note: pricingModel is free. No paid Spot plan was found, so priceFromUsd stays null. Affiliate unknown, not seeded. Deemwar's Partnership Program is for engineering clients, not advertising, and it is not a sponsorship. Vendor is Deemwar.
  tool({
    slug: 'spot-deemwar',
    addedAt: SCOUTED_2026_11_08,
    name: 'Spot',
    vendor: 'Deemwar',
    url: 'https://spot.deemwar.com',
    allowedHosts: ['spot.deemwar.com'],
    category: 'Productivity',
    shortDesc: 'A free desktop voice and text agent for Mac and Windows that shows each step as it runs.',
    longDesc: 'Spot is a desktop voice and text agent for Mac and Windows. Press a shortcut, say what you want, and it does the steps in a visible panel: check the battery or slowdowns, find and open files, add calendar events, send WhatsApp messages, or summarize GitHub commits. It uses the Claude Code or Codex app you already have, or an OpenRouter key. Spot is a free alpha (v0.2.0) for Mac, on Apple silicon and Intel, notarized, and for Windows 10 and 11. The Windows build is unsigned. No paid Spot plan is listed. On Mac it needs Accessibility and Screen Recording permission. Nothing is captured until you press the key.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['macOS', 'Windows'],
    lastVerifiedAt: SCOUTED_2026_11_08,
    fits: [],
    affiliate: none,
  }),
  // freshness 2026-11-09 (Forge). Unrated (fits: []), addedAt so the quiz rating gate applies.
  // Appended after the 2026-11-08 scout block. Codend stays that scout row. This batch does not add or edit it.
  // Pages re-read 2026-11-10 against the cited sources. No affiliate URL, no tracking link, no reader deal.
  // Lindy is unchanged. https://www.lindy.ai/pricing still starts Team at $29.99/mo for 3,000 credits.
  // $49.99 on that page is the 5,000-credit option, not the from-price, so the draft's 29.99 -> 49.99 edit is not applied.
  // source: https://www.alibabacloud.com/blog/introducing-qoder-lite-start-creating-with-qoder-for-%2410-a-month_603718 (November 3, 2026)
  // https://qoder.com/pricing did not render plan prices. Pro+ and Ultra are named in the post with no dollar amount, so those prices stay unknown.
  // Named products are Qoder IDE, the JetBrains plugin, CLI, Qoder Mobile and the web app. OS names are not given, so macOS, Windows, iOS and Android are not stored. CLI uses the existing Terminal platform.
  tool({
    slug: 'qoder',
    addedAt: FRESHNESS_2026_11_09,
    name: 'Qoder',
    vendor: 'Alibaba Cloud',
    url: 'https://qoder.com',
    allowedHosts: ['qoder.com'],
    category: 'Coding assistant',
    shortDesc: 'An agentic coding platform (IDE, CLI, JetBrains plugin and mobile) with a $10 Lite plan.',
    longDesc:
      'Qoder is Alibaba Cloud\'s agentic coding family: Qoder IDE, a JetBrains plugin, a CLI, Qoder Mobile and a web app, with Cloud Agents, Repo Wiki, Skills, Hooks, MCP and bring-your-own-key. On November 3, 2026 it added Lite at $10 a month for 1,000 credits and cost-effective models. Free is $0, including a 2-week Pro trial of 300 credits, and staying on Free keeps a basic model with daily and monthly limits. Pro is $20 a month for 2,000 credits. Pro+ and Ultra are named as higher plans. The launch post does not give their dollar prices.',
    pricingModel: 'freemium',
    priceFromUsd: 10,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: ['Web', 'JetBrains', 'Terminal'],
    lastVerifiedAt: FRESHNESS_2026_11_09,
    fits: [],
    affiliate: none,
  }),
  // source: https://boltai.com/pricing (Pro list $99, Pro+ list $199, Lifetime list $399; Mac, Windows, web, iPhone and Android; 30-day money-back)
  // https://boltai.com/blog/boltai-3 datePublished 2026-11-09. The pricing page shows a BFCM2026 sale and the blog lists a different code price, so no sale dollar amount is stored.
  // priceFromUsd is the $99 list price. The sale is the vendor's public pricing, not a reader deal. The draft's 14-day trial is not on the pricing page.
  tool({
    slug: 'boltai',
    addedAt: FRESHNESS_2026_11_09,
    name: 'BoltAI',
    vendor: 'BoltAI',
    url: 'https://boltai.com',
    allowedHosts: ['boltai.com'],
    category: 'Productivity',
    shortDesc: 'A one-time license for ChatGPT, Claude, Gemini and local models, with your own API keys. BoltAI 3 adds agents.',
    longDesc:
      'BoltAI is an app you pay for once and use with your own API keys. BoltAI 3, published November 9, 2026, adds local models that need no account or key, Browser Use and Computer Use agents, Agent Skills and Image Studio. Pro is a one-time $99 list price, Pro+ is $199 and Lifetime is $399. The pricing page also shows a BFCM2026 sale. That sale is the vendor\'s public pricing, and the stored price is the $99 list price. There is a 30-day money-back guarantee and no free plan.',
    pricingModel: 'paid',
    priceFromUsd: 99,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['macOS', 'Windows', 'Web', 'iOS', 'Android'],
    lastVerifiedAt: FRESHNESS_2026_11_09,
    fits: [],
    affiliate: none,
  }),
  // source: https://thunderphone.com/pricing (cost-plus, calls from about 2 cents a minute) ; https://thunderphone.com/blog/introducing-zeus (November 9, 2026)
  // usage-based, so priceFromUsd stays null (same as deepgram). A US number at $1 a month is a line add-on and is not stored.
  // Zeus costs nothing while it is new. That temporary waiver is not stored as a free plan.
  tool({
    slug: 'thunderphone',
    addedAt: FRESHNESS_2026_11_09,
    name: 'ThunderPhone',
    vendor: 'ThunderPhone',
    url: 'https://thunderphone.com',
    allowedHosts: ['thunderphone.com'],
    category: 'Voice',
    shortDesc: 'A voice-agent platform with Zeus, an AI harness that builds, tests and tunes your phone agents.',
    longDesc:
      'ThunderPhone v3 launched November 9, 2026 with Zeus, an agent that builds, tests and tunes voice agents. Pricing is cost-plus: vendor list prices plus hosting and a 17 to 25 percent margin. Example calls on the pricing page run about 2 cents a minute (lean), 4.7 cents (receptionist) and 6.8 cents (premium voice). Zeus costs nothing while it is new. There is no flat monthly plan price.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'pro',
    platforms: ['Web', 'API'],
    lastVerifiedAt: FRESHNESS_2026_11_09,
    fits: [],
    affiliate: none,
  }),
  // source: https://cosyra.com/pricing (Core $20/mo, Pro $30/mo; 7-day App Store trial; Remote Control on your own computer is free)
  // The page does not say Ubuntu, does not say agents are pre-installed, and does not give a November 5 launch date, so those draft lines are not stored.
  // Remote Control is a free option, so this is freemium. The App Store trial is not the free tier. Stripe cloud subscriptions are paid from day one.
  tool({
    slug: 'cosyra',
    addedAt: FRESHNESS_2026_11_09,
    name: 'Cosyra',
    vendor: 'Cosyra',
    url: 'https://cosyra.com',
    allowedHosts: ['cosyra.com'],
    category: 'Development',
    shortDesc: 'A cloud terminal for AI coding agents on your phone, with free remote control of your own computer.',
    longDesc:
      'Cosyra is a mobile cloud terminal for AI coding agents. You use the same workspace on a phone, a computer or a browser. Remote Control of your own Mac, Linux computer or VPS is free on any account, and only the cloud workspace needs a plan. Core is $20 a month (2 vCPU, 4 GB, 120 workspace hours) and Pro is $30 a month (2 vCPU, 8 GB burstable, 120 workspace hours). The subscription covers the workspace. You connect your own AI subscription or API account and pay that provider separately. The App Store offers a 7-day trial. That trial is not the free tier.',
    pricingModel: 'freemium',
    priceFromUsd: 20,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: ['iOS', 'Android', 'Web'],
    lastVerifiedAt: FRESHNESS_2026_11_09,
    fits: [],
    affiliate: none,
  }),
  // source: https://host0.ai/pricing (Free $0 forever / Pro $9 a month, $90 a year / Team $99 coming soon) ; https://host0.ai
  tool({
    slug: 'host0',
    addedAt: FRESHNESS_2026_11_09,
    name: 'host0',
    vendor: 'host0',
    url: 'https://host0.ai',
    allowedHosts: ['host0.ai'],
    category: 'Development',
    shortDesc: 'Hosting that turns what your coding agent builds into a shareable link.',
    longDesc:
      'host0 publishes the pages, sites, files and small team apps your coding agent creates, through a Bash skill or an optional MCP connector. It works with Claude Code, Codex and Cursor. Free is $0 forever, with no card, 5 apps, 500 MB and a host0 badge. Pro is $9 a month ($90 a year) for no badge, 100 apps, 10 GB, analytics and 30-day version history. A $99 Team plan is listed as coming soon.',
    pricingModel: 'freemium',
    priceFromUsd: 9,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web', 'API'],
    lastVerifiedAt: FRESHNESS_2026_11_09,
    fits: [],
    affiliate: none,
  }),
  // source: https://ponder.ing/pricing (monthly tab: Free $0 / Casual $14 / Plus $24 / Pro $42)
  // https://ponder.ing/release-notes : data analysis is dated November 4, 2026. Draft is dated September 22, 2026 on the same page, so it is not described as part of the November 4 release.
  tool({
    slug: 'ponder',
    addedAt: FRESHNESS_2026_11_09,
    name: 'Ponder',
    vendor: 'Ponder AI',
    url: 'https://ponder.ing',
    allowedHosts: ['ponder.ing'],
    category: 'Research',
    shortDesc: 'An AI research workspace that goes from sources and data analysis to a finished manuscript.',
    longDesc:
      'Ponder is an AI research assistant that works with mind maps and documents. Its November 4, 2026 release reads Excel, CSV, SPSS, Stata and SAS files, writes and runs the analysis, and saves charts that can go into a Word export. A Draft stage, dated September 22, 2026 on the same release notes, carries a project through to a manuscript. Free is $0 with 40 credits refreshed daily. Casual is $14 a month (1,100 credits), Plus is $24 and Pro is $42, billed monthly.',
    pricingModel: 'freemium',
    priceFromUsd: 14,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: FRESHNESS_2026_11_09,
    fits: [],
    affiliate: none,
  }),
]
