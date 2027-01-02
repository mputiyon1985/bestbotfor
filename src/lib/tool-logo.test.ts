import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import sharp from 'sharp'
import { toolSeeds } from '@/data/catalog'
import manifestJson from '@/data/logo-manifest.json'
import logoSlugsJson from '@/data/logo-slugs.json'
import { LOGO_PUBLIC_DIR, monogramLetter, TOOL_LOGO_MARK_FILL } from '@/lib/logo-source'
import { monogramFontSize, resolveToolLogo, TOOL_LOGO_SIZE } from '@/lib/tool-logo'
import { MONOGRAM_OVERRIDES, NEUTRAL_TILE_FILL, NEUTRAL_TILE_SLUGS, markLongSideFill, normalizeLogo, readSources, sanitizeSvg } from '../../scripts/fetch-tool-logos'

type ManifestEntry = { slug: string; sourceUrl: string; fetchedAt: string }

const manifest = manifestJson as ManifestEntry[]
const MISSING = [
  '1designtool', '1password-for-agents', '3dbuilds', '3way-social', '7daystyle', 'a-few-paws', 'abbyy-fineparser', 'ableten-hybrid-ai-travel-planner', 'abrobot', 'acctbot', 'acta-ai', 'actor-studio', 'actual-ai', 'adal', 'adanotch', 'adchestra', 'adctrl', 'adflame', 'adject', 'adkrill', 'adlab-ai', 'adobe-firefly', 'adrate', 'adsgroom', 'adside', 'adversarypr', 'aegisdatastra', 'aeo-action', 'aeo-growth', 'aeosome', 'afterrushes', 'agav', 'agency-makors', 'agensh', 'agent-capability-contract', 'agent-co-founder', 'agent-doctor', 'agent-eval-loop', 'agent-flock', 'agent-inbox', 'agent-layover', 'agent-mcts', 'agent-starter', 'agentcall', 'agentde', 'agentdesign', 'agentdrive', 'agentest', 'agentgrid', 'agentivity', 'agentkey', 'agentkit', 'agentmsgr', 'agentproof', 'agentrail', 'agentranked', 'agentready-mcp', 'agentspot', 'agentteams', 'agentvalley', 'agi-one-realtime-playground', 'agnost-ai', 'agora-ai-developer-toolkit', 'ai-alex', 'ai-anime-fights', 'ai-brain', 'ai-call', 'ai-citation-tracker', 'ai-clip-generator', 'ai-code-review-gpt-claude-gemini-deepseek-ollama', 'ai-context-flow', 'ai-cool-talks', 'ai-detect', 'ai-fanfic', 'ai-fruit-drama-generator', 'ai-gateway', 'ai-imagetovideo-org', 'ai-kitchen-design', 'ai-m-fine', 'ai-manga-translator', 'ai-md', 'ai-mechanic', 'ai-mic-quality-checker', 'ai-minecraft-skin-generator', 'ai-object-remover', 'ai-photoshoot', 'ai-rap-forge', 'ai-search-guru', 'ai-short-drama', 'ai-sticker-maker-online', 'ai-sticker-maker-org', 'ai-svg-converter', 'ai-texture', 'ai-usage-tracker', 'ai-video-expander', 'ai-visibility-by-trulata', 'ai-voice-agent-malaysia', 'ai-voice-remover', 'aicopal', 'aidealy', 'aider', 'aidify-world', 'aifetchly', 'aimangatranslator-online', 'aimoviefinder', 'aipost-social', 'air', 'air-office', 'airbin', 'airbot', 'airgen', 'airoom', 'aisantavideo', 'aisma', 'aiteam-space', 'aiva-your-ai-salesperson', 'aizeum', 'akked', 'aktor', 'al-narjis-ai', 'alesia', 'alineo', 'aliza', 'alloop', 'almma-s-pii-guard', 'alsona', 'altercontacts', 'altertable', 'alyn', 'amnify', 'analyzeit', 'animama', 'animateme-ai', 'anime-studio', 'animg', 'anjin-media', 'ankhet', 'annotate', 'ansvisor', 'answeredchat', 'antelog', 'ants', 'anvil', 'anvil-ide', 'anya-imai', 'anychat', 'anyimg', 'apertrue-witness', 'apollox', 'apply-ready', 'applysparrow', 'ar-workflow', 'arbitrica', 'arcade-ai-video', 'archbeagle', 'archon-ai', 'archseed', 'arcjet', 'arcroom', 'aremu', 'argus', 'aria-voice', 'arivaanai-chat', 'arkviz', 'arkweaver', 'arsel', 'artie', 'artie-catalog', 'artifactkit', 'artifactry', 'arvak', 'asgard-learn', 'asgardhire', 'ashuteacher', 'ask-before-you-tap', 'askdoozy', 'askhooman', 'askjeevanguru', 'askprobe', 'asterism-ai', 'astor', 'astra-3d', 'astral-homeschool', 'astro-weights', 'astrocartographymap', 'astrolabio', 'atelier', 'ateve', 'athenion', 'athollus', 'atlantic-ai', 'atlas-compiler', 'atlon', 'attackerview', 'attest-agents', 'audibloom', 'audioclear', 'audiont', 'auditio', 'auditmatic', 'audivise-ai-voice-to-text', 'audjust-ai-creative-workspace', 'augnix-ai', 'aul-polis', 'aupply', 'aureum', 'aussie-ai-voice', 'auteo', 'authentify', 'authoric-ai', 'autoghost', 'autumn-voice', 'avasight', 'aven-app-agent', 'avenlo', 'aveyx', 'avp', 'avva', 'aws-continuum', 'ayk-maps', 'ayven', 'b2b-buying-intent-signals', 'b8grid', 'baanzon-chat', 'backdoor', 'backplane', 'backstage', 'badya', 'ballet', 'bannerswipe', 'base-studio', 'basellm', 'baylo', 'be-outside', 'beacon-sh', 'beardstyles-formen', 'bechosenby', 'beeble', 'beepop', 'bel', 'beluga', 'bestboy', 'besydr', 'bg-be-gone', 'bibgenie', 'bidhelm', 'bifura', 'bigvu', 'billet', 'binadesk', 'blazly-ai', 'blobby', 'block-dreamer', 'blogcrew', 'bloque', 'blueping', 'blurt-mac', 'blushadow', 'bob', 'bobble', 'bolqan', 'boltai', 'bond', 'booksfly', 'bookybara', 'boom-design', 'boomship', 'boski', 'bot-inator', 'botato', 'botforbizz-ai', 'botora', 'botric', 'botza', 'bounce-sessions', 'brainchain-mcp', 'brainmate', 'braintasia', 'brandlio-mcp', 'brandvideos', 'brandy', 'brelato', 'brim-js', 'brisano', 'brokecrm', 'brokerai', 'brydepth', 'buddy-day-planner', 'buildcraft-ai', 'builddu', 'builderpro-ai', 'bulkimg-flow', 'burncaps', 'burnie-by-geilstekerze', 'burnstate', 'busabase', 'busymail', 'buy-and-charter', 'buzzmark', 'byname', 'bysicle', 'byteask', 'bytevoice', 'cachesurgeon', 'cactorial', 'cadabra-ai', 'cadcraft', 'cadreen-model-training', 'cadyam', 'caelario', 'calibracall', 'call-e', 'call-md', 'calladhere', 'calmly-ai', 'calyban', 'candilyt', 'candor', 'cantdetect', 'canvaslab-ai-photo-editor', 'capcap', 'cape', 'captureflow', 'car-roast', 'cardboard-ai', 'career-visibility-report-by-trove', 'casecite', 'casttake', 'casttranscript', 'catchmeet', 'cattle-ai-weight-herd', 'caughtthemagic', 'caveman-code', 'cc-harness-studio', 'cdx-code-booster', 'cedric-ai', 'celesto', 'cerebellum-cloud', 'chalcack', 'chalkie', 'chameleon-icons', 'chapterbind', 'character-jam', 'character-turnaround-ai', 'chartsense-ai', 'chat-cx', 'chat-with-work', 'chatacademia', 'chatlongs', 'chatlume', 'chatmakky', 'cheapest-imagen', 'checkmyapp', 'chess-journal', 'chophub', 'christmas-ai', 'chromeping', 'churchtranslation-com-au', 'churnproof', 'cinemation', 'cinnamon', 'circles-whatsapp', 'circuitai', 'citable', 'cited-lens', 'citewing', 'clam', 'clamor', 'clarify', 'clarifybro', 'clary', 'claude-duet', 'clawdtime', 'clawsecure', 'clawsgo-science', 'clayzo', 'cleanbleep', 'clearbrief', 'clearfills', 'clearmyclip', 'cleartape', 'clearwatermark', 'cliche-killer', 'clickthumb', 'cliedesk', 'clientforge-ai-os', 'clip-vuno', 'clipanda', 'clipbeat', 'clipbun', 'clipflux', 'clipilot', 'clipinai', 'clipping-ai', 'clips-by-plastic', 'clipsonic', 'clipstyles', 'clothesmorph', 'clothify', 'cloudish', 'clutterbuster', 'co-review', 'coauthor', 'cobrain', 'cocomusic', 'code-carta', 'code-slowmo', 'codecaine', 'codela', 'codend', 'coderbaba', 'codesignflo', 'codetik', 'cohear', 'coinversa-pulse', 'colix', 'college-essay-grader', 'columns-ai', 'comilla', 'compagnion', 'compass-os', 'compilecraft-code', 'compunity', 'cona', 'concourse', 'confetto', 'confidential-ai-cloud', 'conjuro', 'constor', 'contactai-desk', 'contentin', 'contentskeeper', 'contenttosocial', 'context-dev', 'context-engine', 'context-link', 'contextslicer', 'continual-arc', 'contral', 'contrl', 'conversaflex', 'conviction', 'copilot-trips', 'copostr', 'coral-gateway', 'core-loop', 'corgi', 'cornerhold', 'corpfinai', 'corply', 'coslash-hub', 'costpertoken', 'cosyra', 'cotton', 'cotypist', 'cpm-o-desktop', 'crawlito', 'creatend', 'crisp-caption', 'criticly', 'crocode', 'croct-audit', 'croon', 'crosshead', 'crowela', 'cruise', 'crystl', 'cuedis', 'cullman', 'cup-of-sugar', 'custom-song-for-you', 'custom-song-gift', 'customermates', 'cute-outfits-ai', 'cutfac', 'cutroom', 'cybershield-studio', 'cyera-dspm', 'cyravo-securebuild-ai', 'd-waste', 'dageno-ai', 'daksha', 'dark-studio', 'darkcrate', 'dash', 'dashpad', 'databox', 'datafluxor', 'dataford', 'dauphinia', 'dawnroom', 'daydream', 'dayora', 'de-ai-text', 'dearbuddy', 'dearinside', 'debo-ai', 'decks', 'decorai', 'deed-page', 'deeepspace', 'deep-agnt', 'deepcell', 'dekho', 'delightful-click', 'depost-ai', 'derrick-cpp', 'descant', 'design-lounge', 'designforge', 'designugc', 'deskfit', 'deskfleet', 'deskhall', 'deskmagic', 'dessa', 'dex', 'dfirst', 'dial-local-ai', 'diffkind', 'digital-maker-ai', 'dijitalikiz', 'dimensionkit', 'dingdo', 'dippr', 'diskwarden', 'display-dev', 'disposable', 'distill-by-neuralyn', 'district-assurance', 'dl-new', 'dney', 'doc2doodle', 'docdost-ai', 'dockito', 'docsalot', 'docup', 'does-ai-recommend-me', 'dolcenota', 'doodle', 'dorbit-pr-labeler', 'dori', 'dotell', 'douxia-app', 'draftlikeyou', 'draftmux', 'dravik', 'dray', 'dreamwork', 'dripraven', 'dualx-ai', 'dubduck', 'dubmeet', 'dubsync', 'duly-invoicing', 'dunoya', 'dusk-bot', 'dx-code', 'dynos-work', 'e3lani', 'eardub', 'earthsort', 'easelpaw', 'easy-lens-cli', 'easy-write', 'eazyrender', 'echo', 'echobloom-foundation', 'echoes', 'echonic', 'ecomeye', 'ecomup-ai', 'eden-gen', 'edgekit', 'editedimage', 'editphototext', 'eevi', 'efortis-ai', 'eggapi', 'eigen', 'el-analyzer', 'elco-console', 'elixiary-ai', 'elkdesk', 'eluna-ai-period-cycle-tracker-for-couples-pms-mood-diary', 'elysia-ai', 'elyx', 'embage', 'emote-studio', 'empacer', 'encoded-brands', 'encore', 'engine7', 'enrichly', 'enzo', 'episode', 'epivoke', 'eqlo', 'eqvesta', 'erpclimb', 'esgenix', 'estim8-pro', 'evalrouter', 'even', 'every-signal', 'exact-3d-video', 'exaflop', 'exmergo-dex', 'experimentlab', 'explainmint', 'explorbot', 'extraorbital', 'ezvoice-ai', 'ezytoon', 'face-shape-haircut-ai', 'faceless-kit', 'faceless-reels-ai', 'facemirror-ai', 'faive', 'falcon-tms', 'fanficwizard', 'fardesk', 'faros-desktop', 'farside-research', 'fasil-ai', 'fastdive', 'fastn', 'fecto', 'fefou', 'fencer-intel', 'fencio-cli', 'fenna-crew', 'fere-ai', 'ferrow', 'fieldwork-code', 'figmamcp', 'filament', 'finer-split', 'finseo', 'firsttake', 'fitdiary', 'fixture', 'fizzler', 'flamigo', 'flashbox', 'flashjini', 'fleetify', 'fleetlayer', 'fleo', 'flip-ads', 'fliq', 'floot', 'flourish', 'flow-ai-studio', 'flowctl', 'flowhow', 'flowloop', 'flowmaps', 'flowood', 'flur-commerce', 'flurra', 'focallab', 'folio', 'foliogen', 'folklore-hq', 'folkscale', 'fonazo', 'forge-sec', 'formulate-ai', 'fortyfivelab', 'foundly-seo', 'foxleaf', 'foxpit', 'foxplug', 'foxylab', 'frank', 'freddy-health-data-server', 'free-ai-essay-grader', 'free-ai-image-editor', 'free-ai-mastering', 'free-ai-recipe-generator', 'freebuff', 'freetcf', 'freshstore', 'fridgefree', 'frisbi', 'fromflow', 'frugl', 'frwrd-to', 'fumadocs-factory', 'funding-flow', 'futureproof', 'fuzz-puppy-background-remover', 'g-mos', 'gableplan', 'gamma', 'gamma-pdf', 'gander', 'gaple', 'gateweave', 'gatherhq-agent-research', 'gatrends', 'geckodub', 'gemini-api-cli', 'gen-new', 'generaition-headshots', 'genkite-ai-ad-generator', 'genvibe', 'geohats', 'geotune', 'get-shouting', 'get-your-lawyers', 'get1pct', 'getintel', 'gistbox', 'gistsmith', 'gitdb', 'gitseed', 'glass-editor', 'glass-page', 'glasshand', 'glifa', 'glossbeam', 'glot-translate', 'glowscript', 'goaltree', 'goheather', 'goldcrest', 'gologin-cloud-browser', 'gozy', 'gpt-image-playground', 'gpyou', 'gradium', 'graine-qui-pousse', 'granular', 'graphon', 'graphtia', 'graypass', 'greatai-review', 'greeftforu', 'greenci', 'gregale', 'greta-sh', 'gridline-gpu', 'groundbox', 'groundwork', 'grove', 'growfyt', 'growpython', 'grumbic', 'grumpy-frenchie', 'gutcheck', 'gvid', 'h3-image', 'habakkuk', 'haira', 'hairshapely', 'hairstyle-changer', 'hako', 'hakucel', 'hala-ai', 'halovoice', 'handshakr', 'haris', 'harnessrouter', 'harny', 'hashfor', 'hasmord', 'hawky-singularity', 'headbop-maker', 'heal-dev', 'healthsutra', 'heavano', 'helix-gtm', 'helloaisearch', 'helpwing', 'hemle', 'hera', 'hesabdar-ai', 'hexta-ai', 'hey-holly', 'hey-mint', 'heycube', 'heydot', 'higgsfield', 'hilbase', 'hintora', 'hireme', 'hirescoot', 'hiresome', 'hiringnow', 'hithora', 'hitoby-ai', 'hitsi', 'hnpeek', 'hob', 'holly-os', 'holofame', 'holp', 'hooop', 'hopfix', 'hopleads', 'host0', 'hostbloom', 'hostomatic', 'hotbutton', 'hotline-computer', 'houseexterior', 'hronika', 'hrthroo', 'hue', 'hum-does-rest', 'human-in-circuit', 'human-required', 'humanai-date', 'humanizegpt', 'hurston-1', 'huxly', 'hydrilla', 'hyference-studio', 'hypeclip', 'hyperorbs', 'hyperresearch', 'iboomto-ai', 'iceshore', 'iconking-ai', 'ide-tea-idetea', 'identitas', 'idiary', 'idressy', 'ifx-optimizer', 'ilion-v5-public-lab', 'ilovegpt', 'image-text-editor', 'image-to-3d', 'image-to-image', 'imagecombiner', 'imagetexteditor-io', 'imagetopsd', 'img2-video', 'imzala-net', 'inba', 'inboundy', 'inbox-hero', 'inclamo', 'inclipp', 'incredible-agents', 'index-for-mac', 'infaiw', 'inferbase-ai', 'inference-stack', 'infinity-chat', 'initialed-ai', 'ink', 'inkhammy', 'insight7-voice-agents', 'inspection-ready', 'instant-redesign', 'instant-search', 'instibrain', 'instly-quote', 'interaone', 'interview-ai-assistant', 'interview-coach', 'interview-cop', 'interviewengine', 'interweave', 'intoslides', 'intragpt', 'intriq', 'intrusive-ai', 'inyon', 'inyourdreams', 'issen', 'ivibe', 'ivory', 'ivycraft', 'iwantmy-app', 'izzzy-ai', 'jigward', 'jinglelark', 'jinko', 'jobbee', 'jobcatch-ai', 'jobclip-ai', 'jobmate-ai', 'joonoo-art', 'journeybuddy-ai', 'journzy', 'junction', 'juncts', 'k-stra', 'kaabist', 'kadeep-ai', 'kads', 'kafkai', 'kcap', 'kdp-folio', 'kea-heard-labs', 'keepoe-ai', 'keepplain', 'kepler-by-rubixkube', 'keybrum', 'keycontain', 'keytally', 'kimi', 'kinetik', 'kino-ai', 'kippy-ai', 'kipt', 'kira-ai', 'kira-id', 'kiravu', 'kiwi', 'kk', 'klaussy-review', 'klipa-ai', 'klistra', 'kodare', 'koed', 'kogvio', 'koi-launch', 'kosa8', 'kovax', 'kove', 'koyal-tts', 'kreovar', 'krev-ai', 'kugelaudio-fluid', 'kuriko', 'kwave', 'kwizai', 'l-eco-di-turing', 'labby', 'labtool-ai', 'ladybird-agentic', 'lally-ai', 'landscapecraft', 'lanepost', 'lanes', 'langtown', 'lantern-promos', 'lara-enterprise', 'lasso-mac', 'latch-ai', 'latent-mac', 'lathoa', 'latte-calendar', 'launch-script-by-cinemaai', 'launch-shots', 'launchpat', 'layerpx', 'leadalf', 'leadgennie', 'learnxops-debug-coach', 'lectio', 'leda', 'legal-touch-ai', 'lenz', 'lernelle', 'lessai', 'letter-command-l', 'letterslot', 'levellens', 'levelup', 'lexicad', 'lexmount', 'lightscale-ai', 'lin-says', 'linexa', 'linger', 'lingomic', 'lingonibble', 'linguashield', 'link-bio', 'linkedai', 'linkedin-post-composer', 'linkedinrank', 'linkintel', 'litescribe', 'litmus-nvr', 'littlenod', 'livereview', 'liveswap-ai', 'living-brain', 'llama-app', 'llmbase', 'llpro', 'local-bakery', 'localhero-ai', 'localinbox', 'locant', 'longformly', 'longmemory', 'longtermemory', 'lookerpulse-ai', 'lookhatch', 'loop-gtm-agents', 'loop-social', 'loops-ads', 'lopaw', 'loqui', 'loreve', 'lottiefiles', 'lotusq', 'louez', 'loyalty-cards', 'lumier', 'lumiying', 'lumo-code', 'luna-by-gambix', 'lynxcatai', 'lynxient', 'lyra-labs', 'lyricfast', 'm84-patch', 'machinemail', 'machinence', 'macswarm', 'mad-ronin', 'magi-2', 'magi-2-ai-video-generator', 'magi-ai-video-generator', 'magi2-ai-video-generator', 'magic-patterns', 'maglev', 'mai-transcribe-2-5', 'mailbox-bot', 'mailpipe', 'major', 'make-music-ai', 'makealbum', 'makelead', 'makemidas', 'makemods', 'makethemcode', 'makla', 'mangapage', 'manovella', 'manufact', 'manwe', 'manyagents', 'maptake', 'maritime', 'marketing-decks', 'marmalade', 'marsell', 'massal-stories', 'maverick-builds', 'maxhumanizer', 'maxma', 'maya-by-pizi', 'mazee-ai', 'mcbot-studio', 'mcp1', 'mcpapi', 'mcpfolio', 'mdkit', 'mediapostai', 'meetini', 'megabrain', 'mellow-ai', 'melodious', 'memanto-cloud', 'membrick', 'memolio', 'memora', 'memory-fit', 'mentionbuddy', 'mergelock', 'meridian', 'mermaid-flow', 'merrin', 'mesakem', 'mesh-api', 'meshmind', 'metabody24', 'metal-computers', 'metic-beauty-personal-color-test', 'metrion', 'mevvcrew', 'microfeed', 'midjourney', 'midswap', 'miga', 'mightywatcher', 'miingl-social', 'milkyway-chat', 'mime', 'mimzie', 'mina', 'minaco', 'mindpal-mcp', 'mindwiki', 'mindwise', 'mindyone', 'mingent', 'minidesk-ai', 'minimax-code', 'minimind-ai', 'minotauris', 'mira', 'mira-skill', 'miradge', 'miredo', 'mirra-ai', 'mister-blocks', 'mixos', 'moat-daily', 'mobile-agent-testers', 'mockif', 'mockuplabs', 'mode-agent', 'model-citizens-studio', 'modelflare', 'modelfold-geo', 'modelpeers', 'modem', 'modeqa', 'modern-computer', 'moderntechlap', 'mogup', 'momentic', 'monid', 'monish', 'monity', 'monodesk', 'moonbird', 'moonbooth', 'morrow', 'most-loved-product', 'motionrepo', 'motium', 'motn', 'mova', 'movalune-ai', 'movelume', 'movo-ai', 'mozhi-live-offline-translator', 'mtg-agents', 'multifate', 'multivoice', 'mumoo', 'munito-ai', 'murer-ai', 'musicproductionai', 'musicvideo-app', 'musikalis', 'mvgenerator', 'my-professional-headshot', 'mypip', 'n8n-werk', 'nachuan', 'nameshot', 'namova', 'nanoapi', 'nanobanana3-com', 'narrascout', 'narwal', 'nasiko', 'nav-vera', 'nedzo', 'needlevox', 'needps', 'nekt', 'nepvox', 'nestdaddy', 'netgenuine', 'netzen-ai', 'neui', 'neura-hq', 'neuralis', 'nevermind', 'newsbound', 'newsology', 'nexscope', 'next3d', 'nexuro-ai', 'nicescribe', 'nico', 'nightcafe', 'ningal-app-generator', 'niori', 'niro', 'nistivo', 'nitidea', 'niveau7', 'nod', 'nodeslate', 'non-ai-hacker-news', 'not24get', 'notchbee', 'notra', 'nova-by-vybe', 'nova-creative', 'novatek-book-publishing', 'novatoken', 'ntsh', 'numen', 'nutri-ai', 'nuwtonic', 'nuxa', 'nykma', 'obeya', 'objify', 'obvious', 'octocheck', 'oculon', 'ody-ai-phone', 'ofeliqa', 'offhand', 'offiai', 'officebats', 'offlaneai', 'offstage-cloud', 'offthread', 'ofintech-desk', 'ohhai', 'ohmymv', 'oide', 'olbrain-alchemist', 'oll-e', 'ollav', 'olympus-coder', 'omi-cli', 'omi-teamup', 'omi-work', 'omnigraph', 'omnistax', 'omnitome', 'omphalis', 'onair', 'one', 'onmode', 'onset', 'oodle-ai', 'ootto', 'oovi', 'oozh-x-riff', 'opaline', 'open-comet', 'open-deal-kit', 'open-stanley', 'openbot', 'opencheap', 'opencomputer', 'opencrawl', 'opendesign', 'openeight', 'openenvoy', 'openlotus', 'openmail', 'openpencil', 'openqodex', 'openshorts', 'openstate', 'openvibecut', 'openvorld', 'openwaka', 'opikey', 'opsfloor', 'opstether', 'optimator', 'opttab', 'opul', 'opus-rank', 'oqirra', 'or4cl3', 'oraculum', 'orama-lake', 'oraton', 'orbit-pro', 'orbit-x', 'orbs', 'orbyte-labs', 'orchestra', 'orchestraml', 'orgos', 'origintracer', 'orpheus', 'orthogonal', 'orviqa', 'oscova-agents', 'othor-ai', 'otobiz', 'ottimo-ai', 'outclass', 'outfitgen', 'outfitrating', 'outlina', 'outmcp', 'outshot', 'overads', 'overdrive', 'overmind', 'oversia', 'ovren', 'owlmark', 'ownbox', 'oya-browser', 'ozzybot', 'pablit', 'pagecrit', 'pageindex', 'pammy', 'pan-ai', 'pandaprobe', 'pandasees', 'pangea', 'pantheon', 'papaya', 'papergarden', 'papermark', 'parallel-ai', 'parsnip-writing', 'partgenie', 'partnerme-ai', 'pastepile', 'pastequill', 'pauta', 'payagent', 'peerband', 'pencil', 'penelope', 'people-s-court', 'percia', 'perfos', 'period-tracker', 'periscope', 'perit-marketplace', 'phanera', 'pharen-hub', 'phlisting-write-and-submit-product-hunt-listings-with-ai', 'photo2vector', 'photodoc', 'phototosticker-maker', 'picbrisk', 'pickskill', 'picraft', 'pictokit', 'pictowalk', 'piercingfilter', 'piero', 'pilotdeck', 'pinecall', 'pinodub', 'piper-budgets', 'pipod', 'pippin', 'pitchlight', 'pitchline-ai', 'pivot-your-career', 'pixel-finrow', 'pixelab', 'pixelup', 'pizza-agent', 'plan-chat', 'plango', 'play-policy-checker', 'playlingo', 'plexis', 'plinth-cloud', 'ploid', 'plotbird', 'plotix', 'plumbline', 'plurai', 'pocket-clear', 'pogclip', 'pointsman', 'polipoll-surveys', 'polylane', 'polyroom', 'pomela', 'pomerado', 'ponder', 'pontia', 'portfolio-times', 'portime', 'postatron', 'postcapy', 'prates', 'precedent-ai', 'prefy', 'prep-me', 'presto', 'primio', 'prism-css', 'problembot', 'prodofoto', 'profittriage-ai', 'prohostings', 'project-m', 'prompt-upgrader', 'promptblox', 'promptfix', 'promptjury', 'promptlook', 'promptvise', 'proofable', 'propello', 'prosed-ai', 'proskill', 'protojoint', 'provance', 'proxtart', 'puffin-agents', 'pugsoda', 'pulsedev', 'purple-flow', 'pushary', 'pwr-build', 'pyxa-ai', 'qa-tech', 'qbit-elixir-labs', 'qittari', 'qodecheck', 'qoder', 'qorqbot', 'qoves-ai', 'qpilot', 'qrompt', 'quaia', 'quantmarketai', 'qube', 'querynza', 'quest-advisor', 'quetzal', 'quicklegalcheck', 'quickvoc', 'quiksignal', 'quillbot', 'quinsql', 'quizbot-ai', 'quizwhiz', 'quotient', 'r3-hyperlogue', 'racecut', 'radar', 'rage-bait', 'railcall', 'rainbowsay', 'rainbrand', 'rakazo', 'rally-ai', 'rankfender', 'rankhog', 'rankitect', 'rankspot', 'rankthesearch', 'raomusic', 'rapid-indexer', 'rapvid', 'rasvu', 'rate-my-essay', 'raterdesk', 'raven', 'raylight', 're-i', 'reachpilot', 'reads-me', 'readywhen', 'rebillion', 'recall-agents-api', 'recastpro', 'receit', 'recommendgap', 'recpix', 'recupra', 'recursive-flint', 'recus', 'redact-btp', 'redcat', 'redflag-ai', 'reelhatch', 'reeloop', 'reeltopus', 'reeval-a', 'referat', 'reflex', 'regentis', 'regga', 'rehearsalbuddy', 'relay-ai', 'relic-ai', 'remio', 'remipop', 'remora', 'removebg-studio', 'ren-ai', 'render-sandboxes', 'rendergrid', 'rendro', 'renewal360', 'repcabin', 'repic', 'replay-mac', 'replume', 'replyful', 'replyraven', 'replysecretary', 'reprise-app', 'reprowise', 'rerun', 'research-gap-finder', 'researchtodeck', 'resumark', 'retainiq', 'retirementneuron', 'retriever-app', 'returnmd', 'revenuebee', 'revern', 'review-companion', 'reviewkind', 'revix-ai', 'revnox', 'revternal', 'rezora-io', 'rhebok', 'ridian', 'rift-ds', 'ringbot', 'ringvia', 'ringzee', 'rising-tide-digital', 'ritemark', 'riverside-agents', 'rizz-my-fit', 'rocky', 'rod-os', 'rokan', 'roma', 'rootscan', 'roque', 'rowtidy', 'rox-ai', 'rumio-assets', 'runbook-ai', 'runetranslate', 'runseo', 'runtimo', 'rystic', 's-space', 'saas-toolkit-mcp', 'saetta', 'sai', 'sambacloud', 'sandscale', 'santa-hat-pet-ai', 'sarthisetu', 'saturnsql-context', 'savedring', 'savings-layer', 'saypix', 'scafli', 'scalekit-agentkit', 'scaloom', 'scanaris', 'scanlane', 'scape', 'scatter-study', 'scolast', 'screen-studio', 'screenpa', 'scribase', 'scroogefrog', 'seahelm', 'sealdeal', 'seam-notch', 'search2o', 'searcherries', 'second-slice', 'securethread', 'seira', 'seldon-wren', 'selects-cutback', 'selecttranslate', 'selenia', 'selfsia', 'sellto-us', 'semanticos', 'semchat', 'semdex', 'senaste', 'sendhour', 'sendr', 'sensorhub', 'seo-ai-pro', 'seoai', 'setgo', 'setterwise', 'shareofask', 'shhots-ai-for-ios', 'shogunai', 'shopify-store-ai-visibility-self-check-f', 'shoppilot', 'shorli', 'shortlistd', 'shot-video', 'shotoku', 'sidechime', 'sidedoor', 'sidekick-code-ai', 'sideos', 'signal-by-vouch', 'signal-harbor', 'sigship', 'sikemux', 'silixon', 'silversafe-ai', 'silvr', 'simple-unmark', 'simpleton', 'simular-box', 'singing-pet', 'sitebrain-ai', 'sixwings', 'skanna', 'skillbox', 'skillland', 'skillsmcp', 'skillyo', 'skincare-ai', 'skinify', 'skope', 'sku-slate', 'skuggi', 'skv-network', 'skymind-travel', 'slash-anywhere', 'slashforms', 'slashobserve', 'slatekb', 'slay', 'slidesland', 'smooth-ai', 'snag', 'snap-by-brila', 'snapdub', 'snibl', 'sniffy', 'sodium', 'softspoken', 'softsync', 'solarian', 'soldek', 'solid', 'solid-labs', 'solipsist', 'sollestro', 'soloriff', 'solvr', 'sonafold', 'sondia', 'song-ai-studio', 'sonilo-lab', 'sonomidi', 'sonomos-locke', 'sonura', 'soreqen', 'soreqen-code', 'soreqen-platform', 'source-attribution', 'sourceseo', 'spacefast', 'spacesheep', 'sparda', 'spark-site', 'sparrowcrm', 'speakapp', 'specsight', 'spectra', 'spectrale', 'speechless', 'speedhumanizer', 'spendgap', 'spendifique', 'spiritual-origin', 'spoken-reviews', 'spokendocs', 'spot-deemwar', 'spotyum', 'spreadkit', 'spriteskin', 'squadmind', 'squint', 'sriti', 'stack-overflow-for-agents', 'stacktrace-ai', 'stairtop', 'starbright', 'starvessel', 'statefold', 'statementflow', 'stateweave', 'stationz-free-ai-radio-dj-for-youtube-mu', 'statyx', 'steercamp', 'steerify', 'stellarfirm', 'stet', 'stickery-ai', 'stickfigure-ai', 'stiro', 'storetoads', 'storewalk', 'storiara', 'stormi', 'storybook-ai', 'streaker-app', 'strokes', 'strong-ai-prompts', 'strongly-cloud', 'studypdf', 'sturdy-automation', 'sub-ai-employees', 'subgrow', 'subora', 'subq-savant', 'subtone', 'sujin-ai', 'sum', 'sume-api', 'summarizedocs', 'summit-ai-notes', 'sumora-people-api', 'sunflower-mail', 'sungvo', 'suno-cam', 'sunzu', 'supercedric', 'superfluid', 'superframes', 'superfunnel', 'superhands', 'superlog', 'supermailbox', 'supero', 'superscore-ai-content-factory', 'superserve', 'superspace', 'surgeshorts', 'sweprep', 'switch-ai', 'symbiocit', 'symphony', 'synapser', 'syniru', 'synkrow', 'synter', 'synthetic-consumer-research', 'syrev', 'sysdesignprep-com', 't-scriptor', 'tabifai', 'tably', 'tabprune', 'tabsh', 'tacie', 'tadayoo-wishes-generator', 'tag', 'tailwing', 'takecraft', 'takehound', 'talira', 'talk2post', 'talkify', 'talknative', 'talkto', 'talkty', 'tallbell', 'talyn', 'tamekoshi', 'tanwen-ai', 'tarry', 'taskgalaxy', 'taskless', 'taskthread', 'tavern-scribe', 'taxsnap-ai', 'tday-com', 'teachme-business-english', 'teaflask', 'teamily-ai', 'teams-facilitator', 'teaserkit', 'tecla', 'telesma', 'tellfold', 'tembo-bots', 'tendeck', 'tendergenie', 'tendor', 'tengochat', 'terminvox', 'tesseract-eightcell', 'testaix', 'testee', 'testifly', 'tewago', 'text-to-cad-studio', 'text-to-gif', 'textend', 'texter-mess', 'the-alpha-secrets', 'the-good-wine-guide', 'thea', 'thebold', 'thegeopot', 'thegitai', 'theysaid', 'thirddraft', 'threadloom', 'threadwright', 'three-dev', 'thrive', 'thrpy-chat', 'thrum', 'thunderphone', 'tickabee', 'tilen', 'timeloop', 'tinct-ai', 'tinocall-ai-receptionist', 'tintloom', 'tinypivot-mcp', 'tinytldr', 'tinytranscript', 'tixsight', 'tk-medium', 'tnuki', 'to3d', 'tobira', 'toeflscorer', 'tohd', 'tokenguard-os', 'tokenmargin-dev', 'toolifyhub-tools', 'toolmaker-agent', 'toone', 'toozi', 'tote', 'tower-of-hn', 'trading-agents', 'train-my-ai', 'trainn', 'transcript-dock', 'transept-ai', 'transinaut', 'translatevideo-ai', 'travcozy', 'treehouse', 'trial-commander', 'trieste', 'trigger-dev', 'trinkets', 'tripmojo', 'triporganize', 'trippacket', 'trix', 'trnrt', 'trophy', 'tropic-arts', 'trovebrief', 'truce', 'truinttrip', 'trunk-dynamic-ci', 'trustsniffer', 'tsewuk-resume-cv-builder', 'tulu', 'tulvo', 'turbogen', 'turnstone', 'tutorbee', 'tutorials-kit', 'twin-ai', 'tyche-interface', 'uagents8', 'ugcshape', 'ui-domains', 'ui-ux-workflow-for-claude-code', 'ui-verify', 'ulika', 'underthesea', 'unfraimed', 'unite-ai', 'unleashx', 'unmerge', 'upgig', 'upreap-equity', 'urun', 'vaiyah', 'valin', 'valueiq', 'vanira', 'vantera', 'vaprix-ai', 'vaticin', 'vb-notes', 'velohire-ai', 'vemio', 'verifai', 'verix', 'versine', 'verspa', 'vesily', 'vetoo', 'vevos', 'vezapi', 'vi-engine', 'viaastro', 'vibe-kids', 'vibecode-surf', 'vibeide', 'vibepilot', 'videco', 'videoprompt', 'videosi', 'vidjoy', 'vidoveli', 'vidpixa', 'vidza-ai', 'viewtower', 'viggle-jst-2', 'vigil', 'vigilbase-os', 'viktor-code', 'vinc', 'vindex', 'virales-ai', 'viralguy', 'viralhunt', 'visibilityos', 'visicite', 'visionflick', 'visiongrep', 'visionry', 'visualci', 'vixa', 'vizstack', 'vocabhang', 'vocal-remover', 'vocaler', 'vocci', 'vocelle', 'voice-greeting-studio', 'voicebid', 'voicehook', 'voltscribe', 'vondet', 'voozai', 'voplica-studio', 'voxclient-ai', 'voxfusion', 'voxnotes-ai', 'voyager-fm', 'voyager-studio', 'voyalys', 'vuneli', 'vyb', 'wafflenote', 'waggle', 'wakel', 'waldo-wherobots', 'wana-labs', 'wandeo', 'warmprose', 'warmy', 'wasd-engine', 'watari', 'watch-reader', 'waveframe', 'waxframe', 'waycurve-icons', 'weardemo', 'weather-report-09-ai', 'weave', 'weaver', 'webbrain', 'webcraft-ai-builzi', 'webese', 'webless-agents', 'weekmate-ai-notetaker', 'weft', 'well-ai', 'wenya', 'wetria', 'whalesync', 'what-brandon-thinks', 'whatsales', 'whipdesk', 'whiz-pub', 'whoiscooking', 'wideband', 'widefleet', 'wikivectors', 'willo', 'wink-agents', 'wiredesk', 'wispim', 'wispos', 'witness', 'wiyomi', 'wizardnote', 'wizstar-r1', 'wizzx', 'wonderblok', 'wondercast', 'woomool', 'workflou', 'workllm', 'worldfoundry', 'wowenhance', 'wrap', 'wrenchlane', 'writeninja', 'wron', 'wthumb', 'wysebee', 'xalgorix-cloud', 'xeek-sites', 'xmind', 'xplaind', 'xpost', 'xsquads', 'xuanseal', 'yakafa', 'yantra-app', 'yapshelf', 'year-of-travel', 'yofluent', 'yogurt', 'youart', 'your-ai-presence', 'yourcast', 'youxr', 'yuzugrow', 'zanbots-ai-sdr', 'zapmatte', 'zapyso', 'zcad-ai', 'zealel', 'zealoop', 'zethos', 'zettaverse-agent-hub', 'zeus-agent', 'zinn-ai-chat-agent', 'ziora', 'zizkadb', 'zode', 'zots', 'zuse',
]
const LOW_RES = ['clearscope', 'clipdrop', 'cutbay', 'hailuo', 'jules', 'letsenhance', 'neuronwriter', 'tldv', 'wolfram-alpha']
const HOSTED = 191
const monogramOverrides = new Set<string>(MONOGRAM_OVERRIDES)

function sourceFiles(directory: string): string[] {
  const found: string[] = []
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) found.push(...sourceFiles(full))
    else if (/\.(ts|tsx)$/.test(entry.name)) found.push(full)
  }
  return found
}

describe('tool logos', () => {
  it('resolves every catalog slug to a local file or the monogram', () => {
    const files = new Set(
      readdirSync(path.join(process.cwd(), LOGO_PUBLIC_DIR))
        .filter((name) => name.endsWith('.webp'))
        .map((name) => name.slice(0, -'.webp'.length)),
    )
    expect(toolSeeds.length).toBeGreaterThan(0)
    for (const tool of toolSeeds) {
      const logo = resolveToolLogo(tool.slug, tool.name)
      expect(logo.alt).toBe(`${tool.name} logo`)
      expect(logo.width).toBe(TOOL_LOGO_SIZE)
      expect(logo.height).toBe(TOOL_LOGO_SIZE)
      if (logo.kind === 'file') {
        expect(logo.src).toBe(`/logos/${tool.slug}.webp`)
        expect(logo.src.startsWith('https://')).toBe(false)
        expect(logo.src.startsWith('http://')).toBe(false)
        expect(files.has(tool.slug)).toBe(true)
      } else {
        expect(logo.letter).toBe(monogramLetter(tool.name))
        expect(files.has(tool.slug)).toBe(false)
      }
    }
    const resolved = new Set(toolSeeds.map((tool) => tool.slug))
    for (const slug of files) expect(resolved.has(slug)).toBe(true)
  })

  it('follows the verified list and keeps the manifest off the page', async () => {
    const sources = await readSources()
    const bySlug = new Map(sources.map((row) => [row.slug, row]))
    expect(sources).toHaveLength(toolSeeds.length)
    expect(sources.filter((row) => row.status === 'ok')).toHaveLength(192)
    expect(sources.filter((row) => row.status === 'low_res')).toHaveLength(9)
    const missing = sources.filter((row) => row.status === 'missing').map((row) => row.slug).sort()
    expect(missing).toEqual(MISSING)
    const lowRes = sources.filter((row) => row.status === 'low_res').map((row) => row.slug).sort()
    expect(lowRes).toEqual(LOW_RES)
    expect([...MONOGRAM_OVERRIDES]).toEqual(['playground'])
    expect([...NEUTRAL_TILE_SLUGS]).toEqual(['deepgram'])

    const manifestSlugs = manifest.map((entry) => entry.slug)
    expect(new Set(manifestSlugs).size).toBe(manifest.length)
    expect(logoSlugsJson).toEqual(manifestSlugs)
    expect(manifest).toHaveLength(HOSTED)
    for (const entry of manifest) {
      const row = bySlug.get(entry.slug)
      expect(row?.status).toBe('ok')
      expect(entry.sourceUrl).toBe(row?.logoUrl)
      expect(entry.fetchedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      const tool = toolSeeds.find((item) => item.slug === entry.slug)
      expect(tool, entry.slug).toBeTruthy()
      if (!tool) continue
      expect(resolveToolLogo(tool.slug, tool.name).kind).toBe('file')
      expect(monogramOverrides.has(entry.slug)).toBe(false)
    }
    for (const tool of toolSeeds) {
      const row = bySlug.get(tool.slug)
      const logo = resolveToolLogo(tool.slug, tool.name)
      const usesFile = row?.status === 'ok' && !monogramOverrides.has(tool.slug)
      expect(logo.kind === 'file').toBe(usesFile)
      expect(manifestSlugs.includes(tool.slug)).toBe(usesFile)
    }

    const disclosure = readFileSync(path.join(process.cwd(), 'src/app/disclosure/page.tsx'), 'utf8')
    expect(disclosure).toContain('identification only')

    const roots = ['src/app', 'src/components', 'src/lib'].map((dir) => path.join(process.cwd(), dir))
    const rendered = roots.flatMap((dir) => sourceFiles(dir)).filter((file) => !file.endsWith('tool-logo.test.ts') && !file.endsWith(`${path.sep}logo-source.ts`))
    for (const file of rendered) {
      const text = readFileSync(file, 'utf8')
      expect(text.includes('logo-manifest'), path.relative(process.cwd(), file)).toBe(false)
    }
  })

  it('normalizes every saved tile to a square 128 webp', async () => {
    const directory = path.join(process.cwd(), LOGO_PUBLIC_DIR)
    const names = readdirSync(directory).filter((name) => name.endsWith('.webp'))
    expect(names.length).toBe(manifest.length)
    for (const name of names) {
      const meta = await sharp(path.join(directory, name)).metadata()
      expect(meta.format).toBe('webp')
      expect(meta.width).toBe(128)
      expect(meta.height).toBe(128)
    }
  })

  it('pads a full mark to about 80% of the tile', async () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" fill="#111111"/></svg>'
    const tile = await normalizeLogo(Buffer.from(svg))
    expect(tile).not.toBeNull()
    if (!tile) return
    const fill = await markLongSideFill(tile)
    expect(fill).toBeGreaterThanOrEqual(TOOL_LOGO_MARK_FILL - 0.03)
    expect(fill).toBeLessThanOrEqual(TOOL_LOGO_MARK_FILL + 0.03)

    const saved = await markLongSideFill(readFileSync(path.join(process.cwd(), LOGO_PUBLIC_DIR, 'activepieces.webp')))
    expect(saved).toBeGreaterThanOrEqual(TOOL_LOGO_MARK_FILL - 0.03)
    expect(saved).toBeLessThanOrEqual(TOOL_LOGO_MARK_FILL + 0.03)
    expect(monogramFontSize(TOOL_LOGO_SIZE)).toBe(23)
  })

  it('strips scripts, event handlers, external refs, and foreignObject before tiling', async () => {
    const dirty = [
      '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">',
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="128" height="128" onload="alert(1)">',
      '<script>alert(1)</script>',
      '<foreignObject width="10" height="10"><iframe src="https://evil.example/x"></iframe></foreignObject>',
      '<image href="https://evil.example/a.png" width="10" height="10"/>',
      '<rect width="128" height="128" fill="#111111"/>',
      '<circle cx="64" cy="64" r="40" fill="url(#grad)" style="fill:url(https://evil.example/a.png)"/>',
      '</svg>',
    ].join('')
    const clean = sanitizeSvg(dirty)
    const lower = clean.toLowerCase()
    expect(lower).not.toContain('<script')
    expect(lower).not.toContain('<foreignobject')
    expect(lower).not.toContain('<iframe')
    expect(lower).not.toContain('<!doctype')
    expect(lower).not.toContain('https:')
    expect(lower).not.toContain('javascript:')
    expect(clean).not.toMatch(/\son[a-z]+\s*=/i)
    expect(clean).toContain('<circle')
    expect(clean).toContain('url(#grad)')
    const tile = await normalizeLogo(Buffer.from(dirty))
    expect(tile).not.toBeNull()
    const meta = await sharp(tile!).metadata()
    expect(meta.format).toBe('webp')
    expect(meta.width).toBe(128)
    expect(meta.height).toBe(128)
  })

  it('draws a single-colour mark on the neutral tile and keeps other tiles white', async () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" fill="#000000"/></svg>'
    const neutral = await normalizeLogo(Buffer.from(svg), NEUTRAL_TILE_FILL)
    const white = await normalizeLogo(Buffer.from(svg))
    expect(neutral).not.toBeNull()
    expect(white).not.toBeNull()
    if (!neutral || !white) return
    const neutralEdge = await pixel(neutral, 6, 64)
    const whiteEdge = await pixel(white, 6, 64)
    expect(neutralEdge).toEqual(hexRgb(NEUTRAL_TILE_FILL))
    expect(whiteEdge).toEqual([255, 255, 255, 255])
    const saved = await pixel(readFileSync(path.join(process.cwd(), LOGO_PUBLIC_DIR, 'deepgram.webp')), 6, 64)
    expect(saved).toEqual(hexRgb(NEUTRAL_TILE_FILL))
  })
})

async function pixel(input: Buffer, x: number, y: number): Promise<number[]> {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const index = (y * info.width + x) * info.channels
  return [data[index] ?? 0, data[index + 1] ?? 0, data[index + 2] ?? 0, data[index + 3] ?? 0]
}

function hexRgb(hex: string): number[] {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16), 255]
}
