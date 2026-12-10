import type { ToolSeed } from '@/lib/catalog-types'
import { SCOUTED_2026_11_14, none, tool } from '../shared'

/** Tools from the 2026-11-14 bot scout, in catalog order. */
export const scouted20261114ToolSeeds: ToolSeed[] = [
  // Bot scout 2026-11-14. Unrated: no editorial score, pros or cons until Forge rubric review.
  // Scout ratings stay in the comments and are not shown.
  // SnapDub, Dex Semantics, Trainn MCP, AdFlame.ai and Thrive have affiliate programs. SnapDub is approved and seeded active. Its tracking link is on that row. Dex, Trainn, AdFlame and Thrive stay inactive: hasProgram only, not applied or accepted, and no tracking link.
  // Caveman Code, Antelog, HiringNow, GAtrends, Gamma PDF, Holp, Problembot, Aven App Agent, miingl social, Talkify and Anvil have unknown affiliate programs and use the empty affiliate.
  // No BestBotFor sponsorship is recorded. Thrive's founding-partner page is a vendor sponsor offer and is not stored. Caveman's press address is not a sponsorship.
  // Public vendor offers are not stored as deals. Promo codes are not stored. The four inactive programs store no /go tracking link.
  // Gamma PDF is https://gammapdf.com. It is not gamma.app, and it does not replace the Gamma tool.
  // Problembot's url is https://bot.problembo.com/features. Problembo is the parent.
  // Holp is priced in pounds. SnapDub is priced in euros. Anvil's card billing is Zambian kwacha. No dollar from-price is stored for those three.
  // There is no Marketing or Finance category. GAtrends, AdFlame.ai and Thrive stay on Research. miingl social stays on Automation.
  // scout 2026-11-14 | category: Coding assistant | scout rating 4.2 (not shown) | launch: 2026-11-13 (Launch YC) | pricing: Free on your own Claude/ChatGPT plans and API keys. Credit plans (monthly): Pro $20 ($20 credits, up to $60 on GLM-5.3), Pro $60, Max $100 ($105 credits, up to $315 on GLM-5.3; $80/mo billed yearly), Max $200 ($220 credits, up to $660; $160/mo billed yearly). Caveman Cloud: free for one person, Team $300/mo after 7-day trial, Enterprise custom. Open-source CLI free (Apache-2.0).
  // note: priceFromUsd is Pro monthly, $20. Free use on keys you already pay for, the free CLI and Cloud for one person are the free tier. Yearly Max rates, the Cloud trial and the two free months of Pro are the vendor's public offer and are not the stored from-price. A press address is not a sponsorship. Affiliate unknown, not seeded.
  tool({
    slug: 'caveman-code',
    addedAt: SCOUTED_2026_11_14,
    name: 'Caveman Code',
    vendor: 'Caveman',
    url: 'https://caveman.so',
    allowedHosts: ['caveman.so'],
    category: 'Coding assistant',
    shortDesc: 'A Mac and web app that runs Claude, Codex, Cursor and its own agent side by side, with a Chief that reports back.',
    longDesc:
      'Caveman Code is a Mac and web app that runs Claude, Codex, Cursor and its own Caveman agent side by side. A Chief starts the chats, answers their questions and reports back. It is built to read and say less, so the same model costs less. It comes from the team behind the Caveman plugin. You can use it free on Claude or ChatGPT plans and API keys you already pay for. That free use is the free tier. The open-source command-line tool is free under the Apache-2.0 license. Caveman Cloud is free for one person. Credit plans billed monthly are Pro at $20, with $20 of credits (up to $60 on GLM-5.3), another Pro plan at $60, Max at $100, with $105 of credits (up to $315 on GLM-5.3), and Max at $200, with $220 of credits (up to $660). Max at $100 is $80 a month billed yearly, and Max at $200 is $160 a month billed yearly. Those yearly rates are the vendor\'s public billing and are not the stored from-price. The stored from-price is Pro at $20 a month. Cloud Team is $300 a month after a 7-day trial. Enterprise is custom. The trial and the two free months of Pro included with Max at $100 are the vendor\'s public offer. They are not a free plan.',
    pricingModel: 'freemium',
    priceFromUsd: 20,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web', 'macOS', 'Terminal'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Development | scout rating 4.0 (not shown) | launch: 2026-11-14 (Product Hunt) | pricing: Free $0 (was $20; one person, runs on your computer, 50,000 AI checks/month per machine, online dashboard, 14-day history). Team: custom (company rules on every computer, audit log and CSV export, roles, SSO and self-hosting on request).
  // note: the Team price is not published, so priceFromUsd stays null. The $0 plan is a free tier. The operating system was not named, so platforms stays Web for the dashboard. The change from $20 to $0 is the vendor's public offer. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'antelog',
    addedAt: SCOUTED_2026_11_14,
    name: 'Antelog',
    vendor: 'Antelog',
    url: 'https://antelog.dev',
    allowedHosts: ['antelog.dev'],
    category: 'Development',
    shortDesc: 'A safety layer that checks commands and MCP tool calls before Claude Code, Cursor or Codex runs them.',
    longDesc:
      'Antelog is a safety layer for Claude Code, Cursor and Codex. It checks every command and MCP tool call before it runs, blocks data destruction and secret leaks, and keeps a tamper-proof log of what the agent did. It is built on Meta\'s LogAct research. Free is $0 for one person. It runs on your computer, with 50,000 AI checks a month per machine, an online dashboard and 14 days of history. It was listed at $20 and is now $0. That $0 plan is the free tier. Team is custom: company rules on every computer, an audit log and CSV export, roles, and SSO and self-hosting on request. The Team price is not published, so no paid price is stored. The change from $20 to $0 is the vendor\'s public offer. The operating system was not named.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Video editing | scout rating 4.0 (not shown) | launch: 2026-11-13 (Product Hunt, per StartupCorners recap) | pricing: Free €0 (500 one-time credits, watermark, first 3 clips per video, 14-day retention). Starter €12/mo (€120/yr; 3,000 credits/mo, 3 users). Pro €27/mo launch price (€270/yr; 9,000 credits, 10 users, brand kit, Premiere/DaVinci export, AI dubbing beta). Business €99/mo (€990/yr; 33,000 credits, 50 users). Posting add-ons €12–€39/mo. Yearly = 2 months free. USD prices also shown.
  // note: prices are in euros, so priceFromUsd stays null. Do not convert euros to dollars. The dollar amounts are not recorded, so none are stored. The €0 plan is a free tier. Yearly prices and posting add-ons are not a dollar from-price. The Black Friday code is not stored. The first-month discount through December 4 is the vendor's public offer.
  // affiliate: approved and seeded active. Tracking URL https://snapdub.ai?via=bestbotfor. The allowlist pins that query on the empty path. /go/snapdub sends that URL and does not add other parameters. Commission note: 30% of each sale for 12 months (90-day cookie). Network is PromoteKit, which has no SubID key, so none is added.
  tool({
    slug: 'snapdub',
    addedAt: SCOUTED_2026_11_14,
    name: 'SnapDub',
    vendor: 'SnapDub',
    url: 'https://snapdub.ai',
    allowedHosts: ['snapdub.ai', 'snapdub.ai/?via=bestbotfor'],
    category: 'Video editing',
    shortDesc: 'Turns a YouTube, Twitch or podcast link into captioned vertical clips and can schedule the posts.',
    longDesc:
      'SnapDub turns a YouTube, Twitch or podcast link, or an upload, into captioned vertical clips with titles and hashtags. It watches the video and listens to the audio, not only the transcript, and it can schedule posts to TikTok, Instagram, YouTube, Bluesky, Pinterest, X, Facebook, LinkedIn and Telegram. Prices are in euros. Free is €0: 500 one-time credits, a watermark, the first 3 clips of each video and 14 days of retention. That €0 plan is the free tier. Starter is €12 a month (€120 a year) with 3,000 credits a month and 3 users. Pro is €27 a month at the launch price (€270 a year) with 9,000 credits, 10 users, a brand kit, Premiere and DaVinci export, and AI dubbing in beta. Business is €99 a month (€990 a year) with 33,000 credits and 50 users. Posting add-ons are €12 to €39 a month. Yearly billing is two months free. The site also shows prices in US dollars. No dollar amount is recorded, so no dollar from-price is stored. The yearly prices and the posting add-ons are not a dollar from-price. The 500 credits and a first-month discount through December 4 are the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: {
      hasProgram: true,
      network: 'PromoteKit',
      sourceUrl: 'https://snapdub.ai/affiliate',
      status: 'active',
      commissionNote: '30% of each sale for 12 months (90-day cookie).',
      affiliateUrl: 'https://snapdub.ai?via=bestbotfor',
    },
  }),
  // scout 2026-11-14 | category: Productivity | scout rating 3.9 (not shown) | launch: 2026-11-14 (Product Hunt) | pricing: Free: $0 (10 auto-applies one-time, no card required). Pro: $29/mo billed monthly (100 auto-applies/month). Autopilot: $49/mo billed monthly (300 auto-applies/month). Autopilot Max: $99/mo billed monthly (1,000 auto-applies/month). Quarterly billing saves ~33% (e.g., Pro $59/quarter). Top-up packs available on paid plans.
  // note: priceFromUsd is Pro monthly, $29. The $0 plan is a free tier. Its 10 auto-applies are granted once, same one-time free-plan convention as Shot.video. Quarterly prices are not the stored from-price. The Product Hunt first-month discount is the vendor's public offer and is not a reader deal. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'hiringnow',
    addedAt: SCOUTED_2026_11_14,
    name: 'HiringNow',
    vendor: 'HiringNow',
    url: 'https://hiringnow.ai',
    allowedHosts: ['hiringnow.ai'],
    category: 'Productivity',
    shortDesc: 'A job-search agent that watches career sites, tailors your resume and applies only after you approve.',
    longDesc:
      'HiringNow watches company career sites and applicant-tracking systems, matches jobs to your profile, tailors the resume and cover letter for each one, and submits the application only after you approve. Free is $0: 10 auto-applies, granted once, with no card. That $0 plan is the free tier. Pro is $29 a month for 100 auto-applies a month. Autopilot is $49 a month for 300. Autopilot Max is $99 a month for 1,000. Quarterly billing saves about 33 percent. Pro is $59 a quarter on that billing. Top-up packs are available on paid plans. The quarterly prices are the vendor\'s public billing and are not the stored from-price. The stored from-price is Pro at $29 a month. The Product Hunt listing shows 50 percent off the first month. That discount is the vendor\'s public offer and is not a free plan.',
    pricingModel: 'freemium',
    priceFromUsd: 29,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Development | scout rating 3.9 (not shown) | launch: 2026-11-14 (Product Hunt) | pricing: Dex: free forever, open source (Apache 2.0), no account. Dex Enterprise: custom pricing, in development with design partners (not generally available).
  // note: the engine is free, so the model is free and priceFromUsd stays null. Enterprise is not generally available and its price is not published, so no paid price is stored. No desktop, browser or API surface was named, so platforms stays empty. Affiliate seeded inactive below. Sponsorship unknown.
  // affiliate: in-house partner program (Referral, Agency, Value-Added Reseller). Commission unknown (referral rewards agreed with the Exmergo team; for Dex Enterprise). Recurring unknown. Apply page https://trydex.ai/partners, on the official host. Not applied or accepted. Seeded inactive, hasProgram only. No tracking link.
  tool({
    slug: 'exmergo-dex',
    addedAt: SCOUTED_2026_11_14,
    name: 'Dex Semantics (Exmergo Dex)',
    vendor: 'Exmergo',
    url: 'https://trydex.ai',
    allowedHosts: ['trydex.ai'],
    category: 'Development',
    shortDesc: 'An open-source analytics engine that lets coding agents work on a warehouse, dbt models and metric meanings.',
    longDesc:
      'Dex Semantics, from Exmergo, is an open-source analytics engine for coding agents such as Claude Code. Agents can explore a warehouse, write dbt models and semantic layers, and look for drift. Dex Semantics stores what rows and metrics mean. Dex is free under the Apache 2.0 license, and it needs no account. Your data is not routed through Exmergo. Dex Enterprise is custom, in development with design partners, and not generally available. Its price is not published. No desktop, browser or API surface was named.',
    pricingModel: 'free',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'pro',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: {
      hasProgram: true,
      network: 'in-house partner program (Referral, Agency, Value-Added Reseller)',
      sourceUrl: 'https://trydex.ai/partners',
      status: 'inactive',
      commissionNote:
        'Referral rewards are agreed with the Exmergo team, for Dex Enterprise. The rate is not stated. Recurring is unknown. Not applied or accepted. No tracking link stored.',
    },
  }),
  // scout 2026-11-14 | category: AI video | scout rating 3.9 (not shown) | launch: 2026-11-13 (Product Hunt #5) | pricing: Creator $19/mo (1 user, 15 videos & guides, 3-day trial); Launch $2,400/yr (3 users, 120 videos & guides, 14-day trial); Scale $10,000/yr (talk to sales; LMS, in-app tutorials, knowledge hub); Enterprise custom. Trainn MCP included on all plans. Annual billing saves 20%.
  // note: priceFromUsd is Creator monthly, $19. Launch and Scale are yearly totals and are not the stored from-price. The 20% annual billing is the vendor's public billing. The trials are not a free plan. No free plan was found. The referred-customer discount is the vendor's public offer.
  // affiliate: in-house referral program (in-app link). 50% of each referred customer's monthly subscription every month, up to $150 per referral; paid via PayPal or Venmo; link never expires. Recurring until the $150 cap. Apply page https://trainn.co/referral-program/, on the official host. Not applied or accepted. Seeded inactive, hasProgram only. No tracking link.
  tool({
    slug: 'trainn',
    addedAt: SCOUTED_2026_11_14,
    name: 'Trainn MCP',
    vendor: 'Trainn',
    url: 'https://trainn.co',
    allowedHosts: ['trainn.co'],
    category: 'AI video',
    shortDesc: 'Turns screen recordings into product demos, training videos and guides, including from a chat through MCP.',
    longDesc:
      'Trainn turns screen recordings into product demos, training videos and step-by-step guides, with AI voiceovers. Trainn MCP creates those videos and courses from a chat, including Claude and ChatGPT. Creator is $19 a month for 1 user and 15 videos and guides, with a 3-day trial. Launch is $2,400 a year for 3 users and 120 videos and guides, with a 14-day trial. Scale is $10,000 a year and adds an LMS, in-app tutorials and a knowledge hub. Enterprise is custom. Trainn MCP is included on every plan. Annual billing saves 20%. The stored from-price is Creator at $19 a month. The yearly Launch and Scale prices, and the 20% annual billing, are not the stored from-price. The trials are the vendor\'s public offer. They are not a free plan. No free plan was found. The vendor offers referred customers 20% off any plan for 6 months. That discount is the vendor\'s public offer.',
    pricingModel: 'paid',
    priceFromUsd: 19,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: {
      hasProgram: true,
      network: 'in-house referral program (in-app link)',
      sourceUrl: 'https://trainn.co/referral-program/',
      status: 'inactive',
      commissionNote:
        '50% of each referred customer\'s monthly subscription every month, up to $150 per referral. Paid via PayPal or Venmo. The link never expires. Recurring until the $150 cap. Not applied or accepted. No tracking link stored.',
    },
  }),
  // scout 2026-11-14 | category: Research (no Marketing category; a keyword trend radar stays on Research, the category used for analytics products such as Tulu, rather than SEO) | scout rating 3.8 (not shown) | launch: 2026-11-13 (Product Hunt #11) | pricing: Free $0 (3 keywords, hourly checks, Telegram alerts, no card); Starter $12/mo (15 keywords, 30-day history); Pro $29/mo (75 keywords, 15-minute checks, Claude/ChatGPT connection, CSV export); Business $99/mo (300 keywords, webhook/API, 5 seats); Enterprise custom. Yearly = 2 months free; 14-day money-back on first payment.
  // note: priceFromUsd is Starter monthly, $12. The $0 plan is a free tier. Yearly billing is not the stored from-price. The money-back window and the Product Hunt first-payment discount are the vendor's public offer and are not a free plan. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'gatrends',
    addedAt: SCOUTED_2026_11_14,
    name: 'GAtrends',
    vendor: 'GAtrends',
    url: 'https://gatrends.com',
    allowedHosts: ['gatrends.com'],
    category: 'Research',
    shortDesc: 'Watches your keywords across news, GitHub, Product Hunt and other sources and alerts you when one spikes.',
    longDesc:
      'GAtrends watches keywords you choose across Google News, Hacker News, Wikipedia, Steam, Google Trends, GitHub and Product Hunt. It learns each keyword\'s normal level and sends a Telegram alert when one spikes. On Pro you can ask Claude or ChatGPT what is rising, through MCP. Free is $0 for 3 keywords, hourly checks and Telegram alerts, with no card. That $0 plan is the free tier. Starter is $12 a month for 15 keywords and 30 days of history. Pro is $29 a month for 75 keywords, checks every 15 minutes, the Claude and ChatGPT connection, and CSV export. Business is $99 a month for 300 keywords, a webhook and API, and 5 seats. Enterprise is custom. Yearly billing is two months free. That yearly billing is the vendor\'s public billing and is not the stored from-price. The stored from-price is Starter at $12 a month. The first payment has a 14-day money-back window, and the Product Hunt listing shows 25 percent off that payment. Those are the vendor\'s public offer and are not a free plan.',
    pricingModel: 'freemium',
    priceFromUsd: 12,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Research | scout rating 3.8 (not shown) | launch: 2026-11-14 (Show HN) | pricing: Free $0 (open-source desktop app and self-hosted server, AI with your own key). Gamma Cloud: Lite $2/mo or $20/yr (1 GB); Plus $5/mo or $50/yr (6 GB); Pro $20/mo or $200/yr (own server for 10 accounts, 100 GB). No refunds.
  // note: priceFromUsd is Lite monthly, $2. The $0 app and server are a free tier. Yearly cloud prices are two months free and are not the stored from-price. This product is https://gammapdf.com. It is not gamma.app. macOS and Windows are named by the unsigned installers. iPad is stored as iOS, the catalog's iPad platform. The browser is Web. The Docker server is Self-hosted. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'gamma-pdf',
    addedAt: SCOUTED_2026_11_14,
    name: 'Gamma PDF',
    vendor: 'Gamma PDF',
    url: 'https://gammapdf.com',
    allowedHosts: ['gammapdf.com'],
    category: 'Research',
    shortDesc: 'An open-source PDF reader for papers, with notes, live math and AI on your own key, including offline.',
    longDesc:
      'Gamma PDF is an open-source PDF reader for papers. You can annotate, keep outliner notes, render math live and ask AI about what you read, with your own OpenAI or Anthropic key or a ChatGPT plan. It works offline on desktop, iPad and in the browser, and it connects to Codex and Claude Code over MCP. The desktop app and the self-hosted server are free, and AI uses your own key. That free app is the free tier. Gamma Cloud Lite is $2 a month or $20 a year for 1 GB. Plus is $5 a month or $50 a year for 6 GB. Pro is $20 a month or $200 a year for your own server, 10 accounts and 100 GB. Paid plans are non-refundable. The stored from-price is Lite at $2 a month. The yearly prices are the vendor\'s public billing and are not the stored from-price. The site is gammapdf.com.',
    pricingModel: 'freemium',
    priceFromUsd: 2,
    hasFreeTier: true,
    skillLevel: 'intermediate',
    platforms: ['Web', 'macOS', 'Windows', 'iOS', 'Self-hosted'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Chat assistant | scout rating 3.7 (not shown) | launch: 2026-11-13 (Product Hunt, per StartupCorners recap) | pricing: Monthly (ex VAT): Starter £25/$35, Grow £55, Core £95, Scale £195; yearly two months free (Starter £250/$350/yr). Conversations: 150 / 500 / 1,000 / 2,500 a month; top-up packs from £12. Prices also in EUR and USD. 30-day free trial.
  // note: prices are in pounds, so priceFromUsd stays null. Do not convert pounds to dollars. Starter is also shown as $35 a month and $350 a year. Those dollar figures are not the stored from-price. No euro amount is recorded. The 30-day trial is not a free plan. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'holp',
    addedAt: SCOUTED_2026_11_14,
    name: 'Holp',
    vendor: 'Holp',
    url: 'https://holp.ai',
    allowedHosts: ['holp.ai'],
    category: 'Chat assistant',
    shortDesc: 'A customer-service agent trained on your site and documents, answering through a widget, a link or a QR code.',
    longDesc:
      'Holp is an AI customer-service agent trained on your website and documents. It answers customers at all hours in 50 or more languages, through a website widget, a shareable link and a QR code. It is based in the UK. Prices are in pounds, excluding VAT. Starter is £25 a month. Grow is £55 a month. Core is £95 a month. Scale is £195 a month. Yearly billing is two months free, and Starter is £250 a year. Conversation allowances are 150, 500, 1,000 and 2,500 a month. Top-up packs start at £12. The same plans are also shown in euros and US dollars. Starter is shown as $35 a month and $350 a year. The prices are in pounds, so no dollar from-price is stored. No euro amount is recorded. A 30-day free trial is the vendor\'s public offer. The trial is not a free plan. No free plan was found. Starter is English-only.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Research (no Marketing category; synthetic-audience ad pre-testing stays on Research, not Automation, because it does not run the live campaigns) | scout rating 3.7 (not shown) | launch: 2026-11-13 (Product Hunt) | pricing: Starter $199/mo (25 ad simulations a month, 50 synthetic buyers per test; about $7.96 per video); Growth $499/mo; Enterprise $1,499/mo; annual billing saves 20%. 2 free test credits, no card.
  // note: priceFromUsd is Starter monthly, $199. The per-video figure is not the stored from-price. Annual billing is the vendor's public billing and is not the stored from-price. The 2 free test credits are not a free plan. No free plan was found. The partner discount for referred customers is the vendor's public offer.
  // affiliate: in-house partner program. 20% of every payment for 12 months per referred customer; referred customers get 20% off for 3 months. Recurring for 12 months. Apply page https://adflame.ai/partners, on the official host. Not applied or accepted. Seeded inactive, hasProgram only. No tracking link.
  tool({
    slug: 'adflame',
    addedAt: SCOUTED_2026_11_14,
    name: 'AdFlame.ai',
    vendor: 'AdFlame',
    url: 'https://adflame.ai',
    allowedHosts: ['adflame.ai'],
    category: 'Research',
    shortDesc: 'Pre-tests short-form video ads on synthetic buyers and scores the hook before you spend.',
    longDesc:
      'AdFlame.ai pre-tests TikTok, Meta Reels and YouTube Shorts video ads on synthetic buyers before you spend. It predicts second-by-second drop-off, scores the hook and rewrites the script. It also covers LinkedIn, Snapchat and X. Starter is $199 a month for 25 ad simulations a month and 50 synthetic buyers per test, about $7.96 per video. Growth is $499 a month. Enterprise is $1,499 a month. Annual billing saves 20%. The stored from-price is Starter at $199 a month. The per-video figure and the annual billing are not the stored from-price. Two free test credits need no card. Those credits are the vendor\'s public offer. They are not a free plan. No free plan was found. Referred customers get 20% off for 3 months. That discount is the vendor\'s public offer.',
    pricingModel: 'paid',
    priceFromUsd: 199,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: {
      hasProgram: true,
      network: 'in-house partner program',
      sourceUrl: 'https://adflame.ai/partners',
      status: 'inactive',
      commissionNote:
        '20% of every payment for 12 months per referred customer. Referred customers get 20% off for 3 months. Recurring for 12 months. Not applied or accepted. No tracking link stored.',
    },
  }),
  // scout 2026-11-14 | category: Automation | scout rating 3.7 (not shown) | launch: 2026-11-13 (Problembo launch post) | pricing: No subscription: pay-as-you-go from your Problembo balance (bonus included) only for what the agent uses; the price of every answer is shown, with a per-answer spending limit. Problembo gives a daily bonus balance of up to $0.60. Per-task rates not published for the agent.
  // note: per-task rates are not published and the charge is not a monthly plan, so priceFromUsd stays null. The daily bonus is the vendor's public offer and is not a free plan. No free plan was found. The catalog URL is the product page https://bot.problembo.com/features. Problembo.com is the parent and is not an allowlist host. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'problembot',
    addedAt: SCOUTED_2026_11_14,
    name: 'Problembot',
    vendor: 'Problembo',
    url: 'https://bot.problembo.com/features',
    allowedHosts: ['bot.problembo.com'],
    category: 'Automation',
    shortDesc: 'A personal agent with its own cloud Linux computer that searches, codes, browses and sends files back in chat.',
    longDesc:
      'Problembot, from Problembo, is a personal AI agent with its own cloud Linux computer. It searches the web, X and Reddit, writes and runs code, works on spreadsheets, uses websites in a browser and can generate images and video with Problembo models. Files come back in the chat. There is no subscription. You pay for what the agent uses from a Problembo balance, and the price of each answer is shown, with a spending limit on each answer. Problembo includes a daily bonus balance of up to $0.60. Per-task rates are not published, so no monthly price is stored. The usage rate is not a monthly plan. The daily bonus is the vendor\'s public offer. It is not a free plan. No free plan was found.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Development | scout rating 3.6 (not shown) | launch: 2026-11-13 (Product Hunt #12) | pricing: Starter $174/mo ($2,088/yr, save 30%; 7-day free trial; 2,500 active users, 5,000 conversations); Growth $349/mo ($4,188/yr); Enterprise $699/mo ($8,388/yr).
  // note: priceFromUsd is Starter monthly, $174. The yearly totals are the vendor's public billing and are not the stored from-price. The 7-day trial is not a free plan. No free plan was found. SDKs name Web and Android. Flutter and React Native are frameworks, not catalog platforms, and iOS was not named, so it is not stored. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'aven-app-agent',
    addedAt: SCOUTED_2026_11_14,
    name: 'Aven App Agent',
    vendor: 'Aven',
    url: 'https://www.avenappagent.com',
    allowedHosts: ['www.avenappagent.com'],
    category: 'Development',
    shortDesc: 'An SDK that adds an in-app assistant and a guided walkthrough to a web or mobile product.',
    longDesc:
      'Aven App Agent is an SDK that adds an in-app assistant to a web or mobile product. A user asks how to do something and gets an answer plus a Guide me walkthrough that highlights the right controls, using pages and workflows the team registers. Starter is $174 a month, or $2,088 a year, with a 7-day free trial, 2,500 active users and 5,000 conversations. The page says yearly billing saves 30%. Growth is $349 a month, or $4,188 a year. Enterprise is $699 a month, or $8,388 a year. The stored from-price is Starter at $174 a month. The yearly totals are the vendor\'s public billing and are not the stored from-price. The 7-day trial is the vendor\'s public offer. It is not a free plan. No free plan was found. SDKs are listed for Web, Android, Flutter and React Native.',
    pricingModel: 'paid',
    priceFromUsd: 174,
    hasFreeTier: false,
    skillLevel: 'pro',
    platforms: ['Web', 'Android'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Research (no Finance category; a read-only trading journal and market-context review stays on Research, not Productivity, because it does not keep books or place orders) | scout rating 3.6 (not shown) | launch: 2026-11-14 (Product Hunt) | pricing: Pro $29/mo for the first 3 months, then $99/mo (yearly saves $189, 2 months free); Pro+ $199/mo. No free trial; first full payment refundable within 7 days.
  // note: priceFromUsd is the ongoing Pro price, $99. The $29 intro and the yearly savings are the vendor's public offer and are not the stored from-price. The 7-day refund is not a free plan. No free plan was found. Sponsorship is a vendor founding-partner page (one sponsor per category, $3,000–$5,000/mo, hi@thrive.fi). It is not a BestBotFor sponsorship and is not stored.
  // affiliate: in-house (active Pro members only). 15% of each paid charge (subscriptions and credit packs), up to 12 commissions; 30-day cookie. Recurring for 12 months. Apply page https://thrive.fi/affiliates, on the official host. Not applied or accepted. Seeded inactive, hasProgram only. No tracking link.
  tool({
    slug: 'thrive',
    addedAt: SCOUTED_2026_11_14,
    name: 'Thrive',
    vendor: 'Thrive',
    url: 'https://thrive.fi',
    allowedHosts: ['thrive.fi'],
    category: 'Research',
    shortDesc: 'A read-only crypto trading journal that ties each trade to the market at that moment and reviews it with AI.',
    longDesc:
      'Thrive is an AI journal and market review for crypto perpetual trades on centralized exchanges. It syncs an exchange read-only, links each trade to funding, liquidations, volume and open interest at that time, and gives AI trade reviews and performance analytics. It cannot place orders or move funds. Pro is $29 a month for the first 3 months, then $99 a month. Yearly billing saves $189, which is two months free. Pro+ is $199 a month. The stored from-price is the ongoing Pro price, $99 a month. The $29 intro price and the yearly savings are not the stored from-price. There is no free trial. The first full payment is refundable within 7 days. That refund and the intro price are the vendor\'s public offer. They are not a free plan. No free plan was found.',
    pricingModel: 'paid',
    priceFromUsd: 99,
    hasFreeTier: false,
    skillLevel: 'intermediate',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: {
      hasProgram: true,
      network: 'in-house (active Pro members only)',
      sourceUrl: 'https://thrive.fi/affiliates',
      status: 'inactive',
      commissionNote:
        '15% of each paid charge, including subscriptions and credit packs, up to 12 commissions. 30-day cookie. Recurring for 12 months. Active Pro members only. Not applied or accepted. No tracking link stored.',
    },
  }),
  // scout 2026-11-14 | category: Automation (a social manager that writes, schedules and publishes after approval stays on Automation, the category used for campaign tools that run the posting, rather than Writing) | scout rating 3.5 (not shown) | launch: 2026-11-13 (Product Hunt) | pricing: Free to use (generation supported by ads/sponsored actions; watermark); optional paid upgrades to skip sponsored actions, remove the watermark or unlock conveniences, prices not published.
  // note: upgrade prices are not published, so priceFromUsd stays null. The free plan is a free tier. The no-card free plan is the vendor's public offer. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'miingl-social',
    addedAt: SCOUTED_2026_11_14,
    name: 'miingl social',
    vendor: 'miingl',
    url: 'https://miingl.social',
    allowedHosts: ['miingl.social'],
    category: 'Automation',
    shortDesc: 'A free social manager that learns your brand, drafts posts and publishes to many platforms after you approve.',
    longDesc:
      'miingl social is an AI social manager. It learns your brand, writes posts and visuals, builds a schedule and publishes to Facebook, Instagram, LinkedIn, TikTok, X, YouTube, Threads, Bluesky and more, after you approve. It is free to use. Generation is supported by ads and sponsored actions, and posts carry a watermark. Optional paid upgrades skip the sponsored actions, remove the watermark or unlock conveniences. Those upgrade prices are not published, so no paid price is stored. The free plan is the free tier. It needs no card. That free plan is the vendor\'s public offer.',
    pricingModel: 'freemium',
    priceFromUsd: null,
    hasFreeTier: true,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Writing | scout rating 3.4 (not shown) | launch: 2026-11-13 (Product Hunt, not featured) | pricing: $32/year (one plan, every feature); AI runs on your own Anthropic API key, billed by Anthropic. A plan with AI included is "coming later".
  // note: $32 is a yearly total, not a monthly rate, so priceFromUsd stays null and the label says "$32 a year". Do not divide it into a monthly figure. No platform was named, so platforms stays empty. No deal was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'talkify',
    addedAt: SCOUTED_2026_11_14,
    name: 'Talkify',
    vendor: 'Talkify',
    url: 'https://talkify.cc',
    allowedHosts: ['talkify.cc'],
    category: 'Writing',
    shortDesc: 'A talk-prep app that maps ideas to the clock, rehearses against a timer and fact-checks without writing the words.',
    longDesc:
      'Talkify is a talk-prep app for speakers, pastors, professors and teachers. You capture ideas, arrange them as cards on a clock, read a script with slide and pause cues, cut the talk to fit and rehearse against a timer. AI can critique and fact-check, and it does not write the words for you. The plan is $32 a year and includes every feature. That price is a yearly total, so it is not a monthly from-price. AI runs on your own Anthropic API key, billed by Anthropic. A plan with AI included is described as coming later. No free plan was found. No platform was named.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: [],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
  // scout 2026-11-14 | category: Site builder | scout rating 3.3 (not shown) | launch: 2026-11-13 (Show HN) | pricing: 7-day trial $1 for 1M credits; Mini $3/mo (3M credits), Basic $5/mo (5M), Starter $10/mo (10M), Pro $20/mo (30M). Card billing in Zambian kwacha (e.g. K60, K100); mobile money in Zambia.
  // note: card billing is Zambian kwacha, so priceFromUsd stays null. The listed dollar prices are not a stored from-price. Do not convert kwacha to dollars, and do not treat K60 or K100 as a dollar amount. The $1 trial is not a free plan. No free plan was found. Affiliate unknown, not seeded. Sponsorship unknown.
  tool({
    slug: 'anvil',
    addedAt: SCOUTED_2026_11_14,
    name: 'Anvil',
    vendor: 'Anvil',
    url: 'https://tryanvil.dev/',
    allowedHosts: ['tryanvil.dev'],
    category: 'Site builder',
    shortDesc: 'An AI builder for sites, shops, booking and print flyers, with React code you can export to GitHub.',
    longDesc:
      'Anvil is an AI app builder that makes websites, landing pages, shops, booking systems and print-ready flyers from a chat. The result is React code you can export to GitHub, and a live link in one click. It is built in Zambia. The page lists a 7-day trial at $1 for 1 million credits, then Mini at $3 a month (3 million credits), Basic at $5 a month (5 million), Starter at $10 a month (10 million) and Pro at $20 a month (30 million). Card billing is in Zambian kwacha, for example K60 and K100, and mobile money is available in Zambia. The card charge is in kwacha, so no dollar from-price is stored. The $1 trial is the vendor\'s public offer. The trial is not a free plan. No free plan was found.',
    pricingModel: 'paid',
    priceFromUsd: null,
    hasFreeTier: false,
    skillLevel: 'beginner',
    platforms: ['Web'],
    lastVerifiedAt: SCOUTED_2026_11_14,
    fits: [],
    affiliate: none,
  }),
]
