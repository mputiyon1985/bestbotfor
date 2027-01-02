import { describe, expect, it } from 'vitest'
import { catalogFromSeeds } from '@/test/catalog-from-seeds'
import { createTestDatabase } from '@/test/db'
import { tasks, toolScores, toolTasks, tools } from './db/schema'
import { readTaskCandidates, readToolPage, scoreLoadedQuiz } from './catalog-read'
import { listMatches, matchBudgets } from './matches'
import { recommend } from './recommend'
import { isQuizMatchable, selectQuizPicks } from './scoring'
import { ratingRequiredSlugs } from './quiz-gate'

const catalog = catalogFromSeeds()
const skills = ['beginner', 'intermediate', 'pro'] as const

describe('unrated tools and the quiz', () => {
  it('marks exactly the tools added in #138, the #142 expansion and addendum, and the 2026-10-24, 2026-10-25, 2026-10-26, 2026-10-30, 2026-11-03, 2026-11-04, 2026-11-05, 2026-11-06, 2026-11-07, 2026-11-08, 2026-11-09, 2026-11-10, 2026-11-11, 2026-11-12, 2026-11-13, 2026-11-14, 2026-11-15, 2026-11-16, 2026-11-17 and 2026-11-18, 2026-11-21, 2026-11-22 and 2026-11-30 scouts, the 2026-12-01 scout, the 2026-12-05 scout (rating band 3.8+), the 2026-12-10 scout, the 2026-12-11 scout, the 2026-12-12 scout, the 2026-12-13 scout, the 2026-12-14 scout, the 2026-12-15 scout, the 2026-12-16 scout, the 2026-12-17 scout, the 2026-12-18 scout, the 2026-12-19 scout, the 2026-12-20 scout, the 2026-12-21 scout, and the 2026-12-22 scout, plus the 2026-11-09 and 2026-11-16 freshness batches', () => {
    expect([...ratingRequiredSlugs].sort()).toEqual(
      [
        'twinmind', 'useit-studio', 'cutbay', 'dadan', 'sponkly', 'playad', 'fastlane', 'radaric', 'mistral-voxtral',
        'mercury-inception', 'composio', 'mintlify', 'runinfra', 'band', 'needle', 'tend', 'omnara', 'opposable',
        'notif', 'causo', 'supercmo', 'bits',
        // #142 expansion
        'amp', 'factory', 'aider', 'jetbrains-ai', 'napkin-ai', 'copy-ai', 'getimg', 'magnific', 'd-id', 'kling',
        'hailuo', 'tldv', 'krisp', 'voiceflow',
        // expansion addendum
        'genspark', 'gamma', 'quillbot', 'manus', 'nightcafe', 'consensus',
        // bot scout 2026-10-24
        'deepcell', 'heal-dev', 'movo-ai', 'monid', 'ovren', 'shogunai', 'context-engine', 'klaussy-review', 'polylane',
        'plango', 'sideos', 'sellto-us', 'zcad-ai', 'monish',
        // bot scout 2026-10-25
        'llama-app', 'papermark', '1password-for-agents', 'kimi', 'instant-search', 'agentgrid', 'corgi',
        'witness', 'candor', 'mypip', 'lexmount', 'clips-by-plastic', 'sume-api', 'major', 'inyon', 'agentvalley',
        'specsight', 'eardub', 'yourcast', 'linkintel', 'futureproof', 'agensh',
        // bot scout 2026-10-26
        'claude-duet', 'kiwi', 'pomerado', 'manyagents', 'vibeide', 'tabsh', 'avp', 'whoiscooking', 'loqui',
        'jobmate-ai', 'chatacademia', 'bidhelm', 'agentranked', 'rapid-indexer', 'auteo', 'hurston-1', 'casecite',
        'rainbowsay', 'dessa', 'aws-continuum',
        // freshness 2026-10-26
        'recursive-flint', 'gradium', 'gemini-api-cli', 'agentspot', 'sai', 'higgsfield', 'adobe-firefly',
        // bot scout 2026-10-30
        'empacer', 'scape', 'floot', 'gologin-cloud-browser', 'radar', 'viggle-jst-2', 'tulu', 'hob',
        'theysaid', 'overmind', 'spacesheep', 'notra', 'pulsedev',
        // bot scout 2026-11-03
        'beacon-sh', 'unleashx', 'xmind', 'cedric-ai', 'hera', 'clayzo', 'screen-studio',
        'clawsgo-science', 'riverside-agents', 'embage', 'hyperresearch', 'momentic', 'greta-sh',
        'display-dev', 'agent-inbox',
        // bot scout 2026-11-04
        'scalekit-agentkit', 'teamily-ai', 'testifly', 'synter', 'videco', 'machinemail', 'context-dev', 'modelpeers',
        // bot scout 2026-11-05
        'openmail', 'krev-ai', 'cinnamon', 'mailbox-bot', 'rendro',
        // bot scout 2026-11-06
        'glasshand', 'rerun', 'maritime', 'living-brain', 'shareofask', 'kosa8', 'rainbrand', 'transcript-dock',
        // bot scout 2026-11-07
        'tobira', 'turnstone', 'rankfender', 'crystl', 'nico', 'glass-editor', 'pauta', 'infinity-chat',
        // bot scout 2026-11-08
        'livereview', 'quest-advisor', 'vondet', 'keycontain', 'codend', 'seam-notch', 'churnproof', 'spot-deemwar',
        // freshness 2026-11-09
        'qoder', 'boltai', 'thunderphone', 'cosyra', 'host0', 'ponder',
        // bot scout 2026-11-09
        'docsalot',
        // bot scout 2026-11-10
        'dageno-ai', 'databox', 'cardboard-ai', 'arcjet', 'mcp1', 'thrum', 'voyager-fm',
        // bot scout 2026-11-11
        'alsona', 'latch-ai', 'seldon-wren', 'maxma', 'lottiefiles', 'rystic', 'mimzie', 'monity', 'obeya', 'co-review',
        // bot scout 2026-11-12
        'call-e', 'scroogefrog', 'sendr', 'shot-video', 'skillbox', 'stiro', 'kippy-ai', 'plurai', 'three-dev', 'relay-ai', 'foxpit', 'mister-blocks', 'neura-hq', 'valin',
        // bot scout 2026-11-13
        'yogurt', 'spacefast', 'youart', 'offstage-cloud', 'harnessrouter', 'omnigraph', 'letter-command-l', 'insight7-voice-agents', 'agentteams', 'render-sandboxes', 'wizardnote', 'nameshot', 'burnstate', 'willo', 'qorqbot',
        // bot scout 2026-11-14
        'caveman-code', 'antelog', 'snapdub', 'hiringnow', 'exmergo-dex', 'trainn', 'gatrends', 'gamma-pdf', 'holp', 'adflame', 'problembot', 'aven-app-agent', 'thrive', 'miingl-social', 'talkify', 'anvil',
        // bot scout 2026-11-15
        'talyn', 'rakazo', 'enzo', 'tesseract-eightcell', 'cobrain', 'tulvo', 'sendhour', 'geohats', 'tacie', 'spark-site', 'corply', 'akked', 'replay-mac', 'mindwiki', 'makethemcode', 'cuedis', 'shotoku', 'get-shouting', 'leda', 'vb-notes', 'olbrain-alchemist', 'constor', 'dori',
        // bot scout 2026-11-16
        'zode', 'stateweave', 'glifa', 'openbot', 'byteask', 'codecaine', 'journzy', 'maptake', 'kugelaudio-fluid', 'celesto', 'bytevoice', 'lingomic', 'xeek-sites', 'pharen-hub', 'flamigo', 'farside-research', 'sonomos-locke', 'syrev', 'testaix', 'cliedesk', 'silversafe-ai', 'puffin-agents', 'designugc', 'lexicad', 'hemle', 'folklore-hq', 'offiai', 'readywhen', 'simpleton', 'perit-marketplace', 'labby', 'yofluent', 'formulate-ai', 'dimensionkit', 'newsology', 'widefleet', 'prodofoto', 'agency-makors', 'graphtia', 'brainmate', 'pammy', 'moonbird',
        // freshness 2026-11-16
        'raven', 'beeble', 'nod', 'captureflow', 'tk-medium',
        // bot scout 2026-11-17
        'rankspot', 'coral-gateway', 'superhands', 'zeus-agent', 'haris', 'wiyomi', 'vezapi', 'motionrepo', 'fonazo', 'novatoken', 'artie', 'link-bio', 'recall-agents-api', 'arvak', 'faros-desktop', 'oll-e', 'ollav', 'contactai-desk', 'chat-cx', 'simular-box', 'pizza-agent', 'eqvesta', 'longformly', 'vinc', 'glass-page', 'ballet', 'keybrum', 'design-lounge', 'elco-console', 'human-in-circuit', 'delightful-click', 'nova-creative', 'coderbaba', 'nasiko', 'quiksignal', 'cloudish', 'inbox-hero', 'acta-ai', 'scatter-study', 'oraculum', 'darkcrate', 'arcroom', 'askprobe', 'goaltree', 'uagents8', 'ivibe', 'text-to-cad-studio', 'skillsmcp', 'mightywatcher', 'nestdaddy', 'turbogen', 'securethread', 'backplane', 'circles-whatsapp', 'marsell', 'ivycraft', 'hako', 'base-studio', 'archseed', 'speakapp', 'narwal', 'storewalk', 'blushadow', 'next3d', 'codela', 'deeepspace', 'tallbell', 'versine', 'superlog', 'lasso-mac', 'wispos', 'trading-agents', 'sondia', 'kira-id', 'syniru', 'semdex', 'wakel', 'senaste', 'buzzmark', 'unmerge', 'thebold', 'pinecall', 'strokes', 'vigilbase-os', 'habakkuk', 'dravik', 'omnitome', 'trial-commander', 'crawlito', 'agent-capability-contract', 'lectio', 'interviewengine', 'designforge', 'plan-chat', 'wron', 'retriever-app', 'descant', 'boomship', 'chalkie', 'hexta-ai', 'greenci', 'ringzee', 'youxr', 'al-narjis-ai', 'orama-lake', 'astral-homeschool', 'attest-agents', 'botora', 'aidealy', 'talknative', 'clamor', 'gatherhq-agent-research', 'ai-visibility-by-trulata', 'infaiw', 'hotline-computer', 'deep-agnt', 'dearinside', 'reachpilot', 'cadreen-model-training', 'precedent-ai', 'engine7', 'apertrue-witness', 'corpfinai', 'kino-ai', 'mova',
        // bot scout 2026-11-18
        'ridian', 'vetoo', 'revix-ai', 'foxplug', 'openstate', 'textend', 'klipa-ai', 'atlas-compiler', 'plinth-cloud', 'ui-verify', 'polyroom', 'machinence', 'ai-canvas', 'arcade-ai-video', 'anyimg', 'mermaid-flow', 's-space', 'incredible-agents', 'trustsniffer', 'dusk-bot', 'agent-co-founder', 'profittriage-ai', 'novatek-book-publishing', 'cleanbleep', 'text-to-gif', 'opendesign', 'dippr', 'waldo-wherobots', 'model-citizens-studio', 'ringvia', 'letterslot', 'citewing', 'marketing-decks', 'regga', 'helpwing', 'docup', 'quantmarketai', 'qbit-elixir-labs', 'storybook-ai', 'tengochat', 'scanaris', 'toozi', 'face-shape-haircut-ai', 'ai-music-maker', 'rally-ai', 'crosshead', 'sikemux', 'aktor', 'spokendocs', 'college-essay-grader', 'liveswap-ai', 'mirra-ai', 'transinaut', 'editedimage', 'hostbloom', 'ody-ai-phone', 'saas-toolkit-mcp', 'orbit-x', 'nutri-ai', 'polipoll-surveys', 'spiritual-origin', 'fefou', 'truinttrip', 'fardesk', 'search2o', 'toone', 'confidential-ai-cloud', 'voplica-studio', 'tinocall-ai-receptionist', 'yakafa', 'inferbase-ai', 'mixos', 'baylo', 'to3d', 'warmprose', 'pugsoda', 'whiz-pub', 'takehound', 'toolmaker-agent', 'soreqen-code', 'kadeep-ai', 'flashjini', 'makemidas', 'firsttake', 'waggle', 'verspa', 'signal-harbor', 'authentify', 'lally-ai', 'lyra-labs', 'agentready-mcp', 'vocelle', 'rapvid', 'caughtthemagic', 'mdkit', 'qpilot', 'vanira', 'urun', 'idressy', 'modern-computer', 'my-professional-headshot', 'pablit', 'trnrt', 'solipsist', 'tutorbee', 'debo-ai', 'dynos-work', 'basellm', 'archon-ai', 'opstether', 'rising-tide-digital', 'niveau7', 'tokenguard-os', 'streaker-app', 'agav', 'solarian', 'r3-hyperlogue', 'yantra-app', 'murer-ai', 'ai-spar', 'bysicle', 'docdost-ai',
        // bot scout 2026-11-21
        'teaflask', 'nova-by-vybe', 'agentdrive', 'annotate', 'mode-agent', 'vi-engine', '2speech-ai', 'aiteam-space', 'stormi', 'manufact', 'memanto-cloud', 'greatai-review', 'interaone', 'explorbot', 'shoppilot', 'selects-cutback', 'gridline-gpu', 'wasd-engine', 'ade', 'holly-os', 'identitas', 'simple-unmark', 'gitseed', 'quizwhiz', 'blazly-ai', 'sandscale', 'iceshore', 'reprise-app', 'raylight', 'casttake', 'ayven', 'ai-call', 'pitchline-ai', 'fuzz-puppy-background-remover', 'maglev', 'timeloop', 'fecto', 'coinversa-pulse', 'brandlio-mcp', 'tintloom', 'clipsonic', 'zuse', 'burncaps', 'what-brandon-thinks', 'duly-invoicing', 'wink-agents', 'railcall', 'rox-ai', 'altercontacts', 'nexuro-ai', 'wondercast', 'cerebellum-cloud', 'voxclient-ai', 'talkto', 'adversarypr', 'wthumb', 'ai-rap-forge', 'estim8-pro', 'ai-manga-translator', 'tecla', 'tamekoshi', 'storiara', 'ai-context-flow', 'motium', 'dial-local-ai', 'cornerhold', 'haira', 'kepler-by-rubixkube', 'qrompt', 'athollus', 'loop-gtm-agents', 'rasvu', 'minimind-ai', 'narrascout', 'locant', 'outclass', 'saturnsql-context', 'arkviz', 'bot-inator', 'taskthread', 'ai-kitchen-design', 'goldcrest', 'klistra', 'storetoads', 'custom-song-gift', 'supermailbox', 'vigil', 'vindex', 'launch-script-by-cinemaai', 'interview-ai-assistant', 'jinglelark', 'vocabhang', 'fieldwork-code', 'tripmojo', 'bestboy', 'partnerme-ai', 'lynxient', 'kira-ai', 'flur-commerce', 'orchestraml', 'aliza', 'upreap-equity', 'pangea', 'vaticin', 'billet', 'epivoke', 'racecut', 'agentkit', 'adside', 'source-attribution', 'rezora-io', 'earthsort', 'badya', 'cup-of-sugar', 'openvorld', 'rage-bait', 'sourceseo', 'foundly-seo', 'busymail', 'whatsales', 'elixiary-ai', 'astro-weights', 'instant-redesign', 'loreve', 'glot-translate', 'clipinai', 'sniffy', 'thegeopot', 'dorbit-pr-labeler', 'relic-ai', 'project-m', 'flip-ads', 'kiravu', 'videosi', 'opttab', 'reprowise', 'every-signal', 'ableten-hybrid-ai-travel-planner', 'compass-os', 'interview-coach', 'zethos', 'd-waste', 'croon', 'oodle-ai', 'wana-labs', 'maya-by-pizi', 'visibilityos', 'vaprix-ai', 'intriq', 'gateweave', 'slidesland', 'binadesk', 'skinify', 'clothify', 'skanna', 'xsquads', 'opencomputer', 'voxnotes-ai', 'decks', 'daksha', 'purple-flow', 'aeo-action', 'runetranslate', 'conversaflex', 'columns-ai', 'fitdiary', 'ayk-maps', 'clutterbuster', 'querynza', 'agentproof', 'tyche-interface', 'ezvoice-ai', 'ofintech-desk', 'ai-gateway', 'groundwork', 'tinytldr', 'mailpipe', 'mesh-api', 'anya-imai', 'nav-vera', 'esgenix', 'sub-ai-employees', 'ownbox', 'manwe', 'compagnion', 'grumbic', 'ankhet', 'pictowalk', 'subtone', 'faceless-kit', 'skv-network', 'starbright', 'fizzler', 'cyravo-securebuild-ai', 'disposable', 'intrusive-ai', 'redcat', 'sidekick-code-ai', 'ilion-v5-public-lab', 'shhots-ai-for-ios',
        // bot scout 2026-11-22
        'summit-ai-notes', 'groundbox', 'screenpa', 'minidesk-ai', 'nistivo', 'cited-lens', 'stellarfirm', 'kaabist', 'kk', 'wonderblok', 'your-ai-presence', 'eazyrender', 'eden-gen', 'suno-cam', 'supero', 'wispim', 'contentskeeper', 'voice-greeting-studio', 'orbit-pro', 'takecraft', 'applysparrow', 'asgardhire', 'cheapest-imagen', 'b2b-buying-intent-signals', 'fanficwizard', 'intoslides', 'squint', 'cona', 'houseexterior', 'litescribe', 'removebg-studio', 'skillyo', 'busabase', 'pilotdeck', 'spendifique', 'redact-btp', 'athenion', 'omi-cli', 'clearbrief', 'creatend', 'summarizedocs', 'kreovar', 'clientforge-ai-os', 'mazee-ai', 'brydepth', 'keepplain', 'sku-slate', 'blogcrew', 'huxly', 'alyn', 'fenna-crew', 'sysdesignprep-com', 'brisano', 'netzen-ai', 'elysia-ai', 'air', 'analyzeit', 'aidify-world', 'massal-stories', 'vidpixa', 'levellens', 'verix', 'hairstyle-changer', 'openlotus', 'autoghost', 'ai-photoshoot', 'research-gap-finder', 'chatlume', 'rankhog', 'zapyso', 'vidza-ai', 'viralguy', 'metrion', 'inspection-ready', 'objify', 'needps', 'e3lani', 'taxsnap-ai', 'cocomusic', 'customermates', 'tropic-arts', 'helloaisearch', 'eevi', 'asgard-learn', 'clawsecure', 'prompt-upgrader', 'xplaind', 'h3-image', 'ringbot', 'teaserkit', 'lernelle', 'launchpat', 'statementflow', 'ai-md', 'ui-ux-workflow-for-claude-code', 'oqirra', 'flowood', 'agentest', 'minaco', 'mockif', 'jobcatch-ai', 'longtermemory', 'calmly-ai', 'modeqa', 'taskgalaxy', 'bibgenie', 'oovi', 'recus', 'outfitrating', 'talkty', 'ezytoon', 'reviewkind', 'initialed-ai', 'buddy-day-planner', 'agent-mcts', 'searcherries', 'fromflow', 'owlmark', 'period-tracker', 'triporganize', 'aveyx', 'revnox', 'latte-calendar', 'flowctl', 'experimentlab', 'koi-launch', 'buildcraft-ai', 'bolqan', 'webless-agents', 'eigen', 'keytally', 'goheather', 'nuwtonic', 'abrobot', 'skincare-ai', 'hopfix', 'ai-mechanic', 'botforbizz-ai', 're-i', 'membrick', 'agent-doctor', 'ansvisor', 'threadwright', 'memolio', 'ui-domains', 'worldfoundry', 'merrin', 'aeo-growth', 'milkyway-chat', 'dawnroom', 'auditio', 'junction', 'llmbase', 'wetria', 'miradge', 'askhooman', 'synthetic-consumer-research', 'chalcack', 'hesabdar-ai', 'voyalys', 'twin-ai', 'reeloop', 'canvaslab-ai-photo-editor', 'aizeum', 'qoves-ai', 'promptlook', 'sitebrain-ai', 'mozhi-live-offline-translator', 'inference-stack', 'pencil', 'ai-minecraft-skin-generator', 'modelflare', 'ootto', 'quaia', 'air-office', 'tabprune', 'oscova-agents', 'easy-lens-cli', 'zanbots-ai-sdr', 'photodoc', 'reelhatch', 'lynxcatai', 'kovax', 'vesily', 'burnie-by-geilstekerze', 'sparda', 'circuitai', 'sodium', 'makla', 'zettaverse-agent-hub', 'diskwarden', 'facemirror-ai', 'lingonibble', 'cattle-ai-weight-herd', 'holofame', 'virales-ai', 'weather-report-09-ai', 'humanai-date',
        // bot scout 2026-11-30
        'aiva-your-ai-salesperson', 'argus', 'brandvideos', 'candilyt', 'catchmeet', 'contentin', 'contral', 'gutcheck', 'hydrilla', 'img2-video', 'launch-shots', 'maverick-builds', 'mcbot-studio', 'nitidea', 'nykma', 'omphalis', 'open-comet', 'openshorts', 'percia', 'pixelab', 'qube', 'researchtodeck', 'sigship', 'softspoken', 'stacktrace-ai', 'sum', 'trix', 'vemio', 'ashuteacher', 'asterism-ai', 'astor', 'authoric-ai', 'beepop', 'blueping', 'cohear', 'coslash-hub', 'dayora', 'deed-page', 'deskmagic', 'eluna-ai-period-cycle-tracker-for-couples-pms-mood-diary', 'figmamcp', 'flashbox', 'folio', 'harny', 'hyference-studio', 'jobbee', 'lightscale-ai', 'linkedinrank', 'local-bakery', 'modem', 'monodesk', 'musicproductionai', 'nodeslate', 'officebats', 'orgos', 'phlisting-write-and-submit-product-hunt-listings-with-ai', 'pogclip', 'presto', 'redflag-ai', 'repcabin', 'selenia', 'snibl', 'spendgap', 'sunzu', 'superframes', 'sweprep', 'tday-com', 'tendeck', 'vocaler', 'voicebid', 'whipdesk', '1designtool', 'agentde', 'astrolabio', 'bechosenby', 'blobby', 'clam', 'cybershield-studio', 'datafluxor', 'image-to-image', 'leadgennie', 'm84-patch', 'notchbee', 'ofeliqa', 'onair', 'prism-css', 'skillland', 'tote', 'transept-ai', 'voltscribe', 'wikivectors', 'wizstar-r1', 'zealoop', 'ai-code-review-gpt-claude-gemini-deepseek-ollama', 'ai-detect', 'archbeagle', 'brainchain-mcp', 'capcap', 'costpertoken', 'crocode', 'dash', 'daydream', 'dex', 'does-ai-recommend-me', 'doodle', 'dreamwork', 'episode', 'flurra', 'freddy-health-data-server', 'juncts', 'lantern-promos', 'levelup', 'niro', 'opikey', 'optimator', 'peerband', 'provance', 'rankitect', 'scolast', 'trippacket', 'adject', 'adkrill', 'afterrushes', 'agentdesign', 'agentkey', 'ai-sticker-maker-online', 'ai-usage-tracker', 'ai-voice-remover', 'arivaanai-chat', 'avenlo', 'bifura', 'bounce-sessions', 'brokecrm', 'cdx-code-booster', 'chat-with-work', 'checkmyapp', 'clarifybro', 'clearfills', 'cutroom', 'decorai', 'depost-ai', 'dubduck', 'explainmint', 'extraorbital', 'finseo', 'fleetify', 'flowmaps', 'foxylab', 'free-ai-essay-grader', 'get-your-lawyers', 'halovoice', 'heavano', 'hitoby-ai', 'hypeclip', 'iwantmy-app', 'jigward', 'joonoo-art', 'kinetik', 'lanes', 'lotusq', 'magi2-ai-video-generator', 'metic-beauty-personal-color-test', 'miredo', 'moderntechlap', 'multifate', 'nexscope', 'ningal-app-generator', 'niori', 'olympus-coder', 'omi-work', 'opencrawl', 'overads', 'oya-browser', 'partgenie', 'people-s-court', 'prosed-ai', 'revern', 'rhebok', 'runseo', 'scribase', 'seira', 'sensorhub', 'spectra', 'steercamp', 'strongly-cloud', 'symphony', 'tendor', 'terminvox', 'texter-mess', 'thrpy-chat', 'tokenmargin-dev', 'train-my-ai', 'underthesea', 'valueiq', 'vizstack', 'vuneli', 'waveframe', 'wiredesk', 'ziora', 'ants', 'bob', 'braintasia', 'clickthumb', 'fastn', 'foliogen', 'granular', 'inboundy', 'inclamo', 'magi-2-ai-video-generator', 'mergelock', 'mobile-agent-testers', 'modelfold-geo', 'munito-ai', 'ohhai', 'primio', 'rebillion', 'reeltopus', 'savings-layer', 'sealdeal', 'thegitai', 'thirddraft', 'viewtower', 'adchestra', 'aeosome', 'airoom', 'atlon', 'bloque', 'bulkimg-flow', 'calyban', 'clary', 'codesignflo', 'cotypist', 'criticly', 'cutfac', 'fencio-cli', 'folkscale', 'genvibe', 'getintel', 'gregale', 'ifx-optimizer', 'image-to-3d', 'kafkai', 'kogvio', 'lathoa', 'makemods', 'marmalade', 'mediapostai', 'octocheck', 'onmode', 'onset', 'periscope', 'pomela', 'remora', 'replysecretary', 'sarthisetu', 'spectrale', 't-scriptor', 'telesma', 'the-good-wine-guide', 'thea', 'velohire-ai', 'webese', 'woomool', 'writeninja', '3way-social', 'acctbot', 'agent-flock', 'ai-video-expander', 'apply-ready', 'ar-workflow', 'arbitrica', 'audivise-ai-voice-to-text', 'bannerswipe', 'bobble', 'brelato', 'calladhere', 'chartsense-ai', 'clawdtime', 'cullman', 'dingdo', 'ecomeye', 'exact-3d-video', 'fleo', 'free-ai-recipe-generator', 'frwrd-to', 'graine-qui-pousse', 'growpython', 'hala-ai', 'ide-tea-idetea', 'issen', 'k-stra', 'kodare', 'kwave', 'l-eco-di-turing', 'linger', 'loop-social', 'midswap', 'mingent', 'mtg-agents', 'nedzo', 'offthread', 'othor-ai', 'ottimo-ai', 'overdrive', 'pan-ai', 'perfos', 'play-policy-checker', 'ploid', 'portfolio-times', 'prates', 'proofable', 'proxtart', 'pyxa-ai', 'qa-tech', 'rankthesearch', 'reeval-a', 'replyraven', 'rokan', 'savedring', 'slay', 'soreqen', 'sriti', 'statefold', 'steerify', 'stickery-ai', 'subgrow', 'superserve', 'surgeshorts', 'talira', 'tanwen-ai', 'taskless', 'tilen', 'vaiyah', 'viaastro', 'viktor-code', 'visionflick', 'warmy', 'watch-reader', 'clipflux', 'clothesmorph', 'deskfit', 'flow-ai-studio', 'hey-holly', 'orpheus', 'statyx', 'adanotch', 'adsgroom', 'aisma', 'alineo', 'answeredchat', 'apollox', 'audjust-ai-creative-workspace', 'backdoor', 'bookybara', 'byname', 'cadyam', 'car-roast', 'chameleon-icons', 'character-jam', 'chess-journal', 'cinemation', 'contrl', 'copilot-trips', 'deskfleet', 'district-assurance', 'dunoya', 'dx-code', 'forge-sec', 'freshstore', 'genkite-ai-ad-generator', 'get1pct', 'gistbox', 'gistsmith', 'gpyou', 'heydot', 'hitsi', 'hrthroo', 'iboomto-ai', 'interview-cop', 'koed', 'mangapage', 'manovella', 'mcpfolio', 'microfeed', 'mindyone', 'multivoice', 'namova', 'not24get', 'ohmymv', 'oide', 'oozh-x-riff', 'open-deal-kit', 'openeight', 'orbyte-labs', 'origintracer', 'outshot', 'parallel-ai', 'penelope', 'pipod', 'pitchlight', 'pushary', 'receit', 'rendergrid', 'runtimo', 'setgo', 'soreqen-platform', 'symbiocit', 'tavern-scribe', 'teachme-business-english', 'tellfold', 'trieste', 'trovebrief', 'truce', 'ulika', 'vibecode-surf', 'vidoveli', 'webbrain', 'wrenchlane', 'xuanseal', 'almma-s-pii-guard', 'beardstyles-formen', 'botric', 'brim-js', 'cc-harness-studio', 'chromeping', 'deskhall', 'draftmux', 'fere-ai', 'fleetlayer', 'flourish', 'growfyt', 'hilbase', 'lanepost', 'linkedin-post-composer', 'lopaw', 'mellow-ai', 'memora', 'memory-fit', 'mindpal-mcp', 'moonbooth', 'playlingo', 'plexis', 'quetzal', 'remio', 'replume', 'retainiq', 'rowtidy', 'tag', 'trophy', 'adctrl', 'aegisdatastra', 'agent-starter', 'agora-ai-developer-toolkit', 'animama', 'animateme-ai', 'animg', 'avva', 'bel', 'beluga', 'booksfly', 'compunity', 'confetto', 'contextslicer', 'continual-arc', 'dearbuddy', 'dekho', 'echo', 'ecomup-ai', 'frank', 'hashfor', 'heycube', 'hireme', 'hooop', 'inyourdreams', 'ladybird-agentic', 'learnxops-debug-coach', 'legal-touch-ai', 'magi-2', 'melodious', 'mesakem', 'mime', 'moat-daily', 'nachuan', 'neui', 'non-ai-hacker-news', 'oculon', 'otobiz', 'payagent', 'pippin', 'pontia', 'runbook-ai', 'saetta', 'scaloom', 'seahelm', 'sidedoor', 'slashobserve', 'snag', 'soldek', 'squadmind', 'stairtop', 'superfluid', 'superscore-ai-content-factory', 'synapser', 'tendergenie', 'travcozy', 'tutorials-kit', 'voicehook', 'weardemo', 'weekmate-ai-notetaker', 'well-ai', 'wideband', 'lara-enterprise', 'airbot', 'botza', 'graypass', 'linguashield', 'slash-anywhere',
        // bot scout 2026-12-01
        'one',
        'retirementneuron',
        'fortyfivelab',
        'tohd',
        'recpix',
        'watari',
        'xalgorix-cloud',
        'cachesurgeon',
        'gen-new',
        'localinbox',
        'kcap',
        'wrap',
        'hiresome',
        'orthogonal',
        'opsfloor',
        'visicite',
        'recastpro',
        'clearmyclip',
        'papaya',
        'jinko',
        'besydr',
        'adlab-ai',
        'prep-me',
        'pagecrit',
        'voozai',
        'echonic',
        'inkhammy',
        'vantera',
        'upgig',
        'sujin-ai',
        'fliq',
        'baanzon-chat',
        'code-slowmo',
        'nevermind',
        'aul-polis',
        'hyperorbs',
        'promptblox',
        'pivot-your-career',
        'colix',
        'open-stanley',
        'a-few-paws',
        'minotauris',
        'wysebee',
        'the-alpha-secrets',
        'falcon-tms',
        'orchestra',
        'quickvoc',
        'tably',
        'dripraven',
        'quinsql',
        'silvr',
        'augnix-ai',
        'stationz-free-ai-radio-dj-for-youtube-mu',
        'dney',
        'glossbeam',
        'magi-ai-video-generator',
        'ai-fanfic',
        'obvious',
        'rod-os',
        'talk2post',
        'hasmord',
        'conviction',
        'promptfix',
        'agi-one-realtime-playground',
        'strong-ai-prompts',
        'healthsutra',
        'ai-brain',
        'el-analyzer',
        'emote-studio',
        'churchtranslation-com-au',
        'crowela',
        'cleartape',
        'echobloom-foundation',
        'spoken-reviews',
        'solvr',
        'bg-be-gone',
        'agent-layover',
        'inba',
        'audiont',
        'qittari',
        'mentionbuddy',
        'ai-cool-talks',
        'opencheap',
        'santa-hat-pet-ai',
        'kipt',
        'derrick-cpp',
        'returnmd',
        'gander',
        'agent-eval-loop',
        'mira-skill',
        'verifai',
        'greeftforu',
        'hotbutton',
        'journeybuddy-ai',
        'douxia-app',
        'llpro',
        'instly-quote',
        'dauphinia',
        'builderpro-ai',
        'imzala-net',
        'longmemory',
        'brokerai',
        'pantheon',
        // bot scout 2026-12-05 (rating band 3.8+)
        'actual-ai',
        'ai-object-remover',
        'askdoozy',
        'atelier',
        'caelario',
        'distill-by-neuralyn',
        'dolcenota',
        'draftlikeyou',
        'easy-write',
        'elkdesk',
        'eqlo',
        'flowloop',
        'free-ai-image-editor',
        'fridgefree',
        'funding-flow',
        'gaple',
        'generaition-headshots',
        'gitdb',
        'gpt-image-playground',
        'litmus-nvr',
        'lookerpulse-ai',
        'mcpapi',
        'mevvcrew',
        'nepvox',
        'nicescribe',
        'omnistax',
        'opul',
        'pastepile',
        'phanera',
        'photo2vector',
        'phototosticker-maker',
        'pickskill',
        'pixelup',
        'promptjury',
        'propello',
        'quizbot-ai',
        'resumark',
        'second-slice',
        'semanticos',
        'semchat',
        'skymind-travel',
        'tewago',
        'toolifyhub-tools',
        'vocal-remover',
        'wafflenote',
        'workllm',
        'zealel',
        'actor-studio',
        'ai-citation-tracker',
        'ai-mic-quality-checker',
        'ai-texture',
        'aifetchly',
        'airbin',
        'auditmatic',
        'aupply',
        'bigvu',
        'boom-design',
        'chatmakky',
        'cliche-killer',
        'clip-vuno',
        'code-carta',
        'compilecraft-code',
        'core-loop',
        'cute-outfits-ai',
        'dockito',
        'dualx-ai',
        'efortis-ai',
        'even',
        'ferrow',
        'finer-split',
        'frisbi',
        'gableplan',
        'gozy',
        'gvid',
        'hopleads',
        'ilovegpt',
        'inclipp',
        'ivory',
        'jobclip-ai',
        'kove',
        'kuriko',
        'langtown',
        'linkedai',
        'localhero-ai',
        'lyricfast',
        'mai-transcribe-2-5',
        'megabrain',
        'meshmind',
        'mockuplabs',
        'movalune-ai',
        'nuxa',
        'openenvoy',
        'orbs',
        'outmcp',
        'pageindex',
        'promptvise',
        'qodecheck',
        'raomusic',
        'referat',
        'regentis',
        'renewal360',
        'rift-ds',
        'seo-ai-pro',
        'seoai',
        'shopify-store-ai-visibility-self-check-f',
        'shortlistd',
        'silixon',
        'slashforms',
        'sollestro',
        'stet',
        'subora',
        'tailwing',
        'tinypivot-mcp',
        'tinytranscript',
        'tsewuk-resume-cv-builder',
        'visualci',
        'voxfusion',
        'vyb',
        'webcraft-ai-builzi',
        'weft',
        // bot scout 2026-12-10
        'lenz',
        'switch-ai',
        'vevos',
        'mina',
        'whalesync',
        'fencer-intel',
        'career-visibility-report-by-trove',
        'amnify',
        'context-link',
        'citable',
        'solid',
        'freebuff',
        'agnost-ai',
        'concourse',
        'magic-patterns',
        'trigger-dev',
        'makelead',
        'artie-catalog',
        'weave',
        'exaflop',
        'postatron',
        'signal-by-vouch',
        'reflex',
        'openpencil',
        'motn',
        'subq-savant',
        'index-for-mac',
        'morrow',
        'cruise',
        'alesia',
        'miga',
        'opaline',
        'numen',
        'mira',
        'pandaprobe',
        'sixwings',
        'human-required',
        'dl-new',
        'tixsight',
        // bot scout 2026-12-11
        'bond',
        'encore',
        'ink',
        'smooth-ai',
        'minimax-code',
        'trunk-dynamic-ci',
        'meridian',
        'arkweaver',
        'adal',
        'offlaneai',
        'faceless-reels-ai',
        // bot scout 2026-12-12
        'lumo-code',
        'selecttranslate',
        'clarify',
        'altertable',
        'koyal-tts',
        'vibe-kids',
        'aipost-social',
        'studypdf',
        'leadalf',
        'hronika',
        'frugl',
        'portime',
        'musikalis',
        'anjin-media',
        'eggapi',
        'lessai',
        'linexa',
        // bot scout 2026-12-13
        'weaver',
        'tabifai',
        'tickabee',
        'sonura',
        'roma',
        'soloriff',
        'echoes',
        'pocket-clear',
        'wenya',
        'grove',
        'dray',
        'waxframe',
        'spriteskin',
        'freetcf',
        'foxleaf',
        'orviqa',
        'hawky-singularity',
        'aussie-ai-voice',
        // bot scout 2026-12-14
        'softsync',
        'artifactkit',
        'treehouse',
        'free-ai-mastering',
        'encoded-brands',
        'cantdetect',
        'audioclear',
        'editphototext',
        'zapmatte',
        'saypix',
        'revenuebee',
        'ritemark',
        'hirescoot',
        'sambacloud',
        // bot scout 2026-12-15
        'dfirst',
        'filament',
        'lumier',
        'croct-audit',
        'brandy',
        'voyager-studio',
        'doc2doodle',
        'teams-facilitator',
        'clearwatermark',
        'viralhunt',
        'attackerview',
        'atlantic-ai',
        'reads-me',
        'most-loved-product',
        'aimangatranslator-online',
        'imagecombiner',
        'tadayoo-wishes-generator',
        'aisantavideo',
        'cyera-dspm',
        // bot scout 2026-12-16
        'supercedric',
        'nekt',
        'unite-ai',
        'stack-overflow-for-agents',
        'yuzugrow',
        'wizzx',
        'loyalty-cards',
        'repic',
        'vixa',
        'protojoint',
        'ren-ai',
        'ai-voice-agent-malaysia',
        'videoprompt',
        'handshakr',
        'cactorial',
        'loops-ads',
        'louez',
        'builddu',
        // bot scout 2026-12-17
        'g-mos',
        'kea-heard-labs',
        'sparrowcrm',
        'sunflower-mail',
        'solid-labs',
        'zots',
        'artifactry',
        'hostomatic',
        'humanizegpt',
        'newsbound',
        'chophub',
        'digital-maker-ai',
        'skuggi',
        'raterdesk',
        'tnuki',
        'dataford',
        'erpclimb',
        'opus-rank',
        'headbop-maker',
        'askjeevanguru',
        'papergarden',
        'lin-says',
        'astrocartographymap',
        'rehearsalbuddy',
        'superfunnel',
        'pastequill',
        'oraton',
        'easelpaw',
        'pwr-build',
        'character-turnaround-ai',
        'quotient',
        'contenttosocial',
        'makealbum',
        // bot scout 2026-12-18
        'layerpx',
        'ateve',
        'vocci',
        'evalrouter',
        'plumbline',
        'sidechime',
        'block-dreamer',
        'enrichly',
        'recommendgap',
        'ai-fruit-drama-generator',
        'selfsia',
        'remipop',
        'plotbird',
        'lumiying',
        'netgenuine',
        'postcapy',
        'interweave',
        'xpost',
        'testee',
        'adrate',
        'mvgenerator',
        'dark-studio',
        'scafli',
        'calibracall',
        'grumpy-frenchie',
        'ai-m-fine',
        'de-ai-text',
        'buy-and-charter',
        'macswarm',
        'plotix',
        'picraft',
        'audibloom',
        'landscapecraft',
        'speedhumanizer',
        'movelume',
        'coauthor',
        'fixture',
        'dijitalikiz',
        'wowenhance',
        'piper-budgets',
        'fasil-ai',
        'kwizai',
        'sonomidi',
        'imagetopsd',
        'replyful',
        'anychat',
        'ai-short-drama',
        // bot scout 2026-12-19
        'agentcall',
        'wandeo',
        'openqodex',
        'snap-by-brila',
        'hintora',
        'copostr',
        'kads',
        'revternal',
        'b8grid',
        'mindwise',
        'sonilo-lab',
        'lookhatch',
        'mumoo',
        'agentmsgr',
        'cadcraft',
        'intragpt',
        'geckodub',
        'arsel',
        // bot scout 2026-12-20
        'botato',
        'helix-gtm',
        'agentrail',
        'abbyy-fineparser',
        'needlevox',
        'ai-alex',
        'or4cl3',
        'offhand',
        'meetini',
        'backstage',
        'zinn-ai-chat-agent',
        'graphon',
        'pinodub',
        'kdp-folio',
        'vidjoy',
        'pointsman',
        'visionry',
        // bot scout 2026-12-21
        'zizkadb',
        'aureum',
        'codetik',
        'hue',
        'tarry',
        'rocky',
        'maxhumanizer',
        'littlenod',
        'oversia',
        'threadloom',
        'casttranscript',
        'piercingfilter',
        'synkrow',
        // bot scout 2026-12-22
        'boski',
        'elyx',
        'tembo-bots',
        'year-of-travel',
        'openwaka',
        'cape',
        'hairshapely',
        'crisp-caption',
        'focallab',
        'image-text-editor',
        'agentivity',
        'unfraimed',
        'aria-voice',
        'cadabra-ai',
        'instibrain',
        'dashpad',
        'vibepilot',
        'cotton',
        'dubsync',
        'recupra',
        'tinct-ai',
        'proskill',
        'call-md',
        'prohostings',
        'flowhow',
        'rumio-assets',
        'clipping-ai',
        'luna-by-gambix',
        'toeflscorer',
        'chatlongs',
        'aimoviefinder',
        'pictokit',
        'iconking-ai',
        'ai-clip-generator',
        'labtool-ai',
        'clipbun',
        'speechless',
        'hnpeek',
        'imagetexteditor-io',
        'sonafold',
        'alloop',
        'clipbeat',
        'quicklegalcheck',
        'nanoapi',
        'rizz-my-fit',
        'rootscan',
        'singing-pet',
        'make-music-ai',
        'n8n-werk',
        'fastdive',
        'pandasees',
        'shorli',
        'setterwise',
        'astra-3d',
        'christmas-ai',
        'keepoe-ai',
        'comilla',
        'hey-mint',
        'airgen',
        'diffkind',
        'picbrisk',
        'ntsh',
        'sungvo',
        'superspace',
        'rate-my-essay',
        'ozzybot',
        'outfitgen',
        'clipilot',
        'hithora',
        'dubmeet',
        'avasight',
        'spreadkit',
        'translatevideo-ai',
        'musicvideo-app',
        'metabody24',
        'edgekit',
        'tower-of-hn',
        'pixel-finrow',
        'ai-svg-converter',
        'prefy',
        'geotune',
        'anime-studio',
        'piero',
        'review-companion',
        'aicopal',
        'custom-song-for-you',
        'conjuro',
        'visiongrep',
        'be-outside',
        'blurt-mac',
        'openvibecut',
        'chapterbind',
        'izzzy-ai',
        '7daystyle',
        'latent-mac',
        '3dbuilds',
        'hakucel',
        'ask-before-you-tap',
        'slatekb',
        'scanlane',
        'ai-search-guru',
        'outlina',
        'ai-imagetovideo-org',
        'roque',
        'neuralis',
        'trinkets',
        'clipstyles',
        'mogup',
        'song-ai-studio',
        'workflou',
        'fumadocs-factory',
        'cpm-o-desktop',
        'anvil-ide',
        'yapshelf',
        'nanobanana3-com',
        'aremu',
        'idiary',
        'waycurve-icons',
        'clipanda',
        'sumora-people-api',
        'stickfigure-ai',
        'mad-ronin',
        'ai-sticker-maker-org',
        'faive',
        'ugcshape',
        'ai-anime-fights',
        'parsnip-writing',
        'skope',
        'metal-computers',
        'spotyum',
        'hum-does-rest',
        'omi-teamup',
        'autumn-voice',
        'sturdy-automation',
        'dotell',
        'starvessel',
        'glowscript'
      ].sort(),
    )
    for (const slug of ['perplexity', 'soundraw', 'canva', 'surfer']) expect(ratingRequiredSlugs.has(slug), slug).toBe(false)
  })

  it('gates only new unrated tools in the quiz logic itself', () => {
    expect(isQuizMatchable({ slug: 'dadan', fitScore: 99, quizEligible: true, editorial: null })).toBe(false)
    expect(isQuizMatchable({ slug: 'twinmind', fitScore: 80, quizEligible: true, editorial: { overall: 4 } })).toBe(true)
    expect(isQuizMatchable({ slug: 'perplexity', fitScore: 96, quizEligible: true, editorial: null })).toBe(true)
    const base = { skillLevel: 'beginner' as const, pricingModel: 'free' as const, hasFreeTier: true, priceFromUsd: 0, notes: 'n' }
    const picks = selectQuizPicks(
      [
        { ...base, slug: 'dadan', name: 'Dadan', fitScore: 99, editorial: null },
        { ...base, slug: 'perplexity', name: 'Perplexity', fitScore: 90, editorial: null },
        { ...base, slug: 'rated', name: 'Rated', fitScore: 60, editorial: { overall: 3 } },
      ],
      { budget: 'any', skill: 'beginner' },
    )
    expect(picks.map((pick) => pick.slug)).toEqual(['perplexity', 'rated'])
    expect(listMatches([{ ...base, slug: 'dadan', name: 'Dadan', fitScore: 99, editorial: null }], 'any')).toEqual([])
  })

  it('never returns a new unrated tool for any task, budget or skill', () => {
    const newUnrated = new Set(catalog.tools.filter((tool) => tool.editorial === null && ratingRequiredSlugs.has(tool.slug)).map((tool) => tool.slug))
    expect(newUnrated.size).toBe(2083) // 18 unrated scout tools minus unlisted Mercury 3, plus 14 unrated expansion tools minus Aider (rated in ratings backlog batch 01) and D-ID and Kling (rated in batch 03), plus 6 addendum tools minus Consensus (batch 02) and QuillBot (batch 03), plus 14 scout 2026-10-24 tools, plus 22 scout 2026-10-25 tools minus Kimi (Consensus and Kimi rated in ratings backlog batch 02), plus 20 scout 2026-10-26 tools minus unlisted Dessa, plus 7 freshness 2026-10-26 tools, plus 13 scout 2026-10-30 tools, plus 15 scout 2026-11-03 tools, plus 8 scout 2026-11-04 tools, plus 5 scout 2026-11-05 tools, plus 8 scout 2026-11-06 tools, plus 8 scout 2026-11-07 tools, plus 8 scout 2026-11-08 tools, plus 6 freshness 2026-11-09 tools, plus 1 scout 2026-11-09 tool, plus 7 scout 2026-11-10 tools, plus 10 scout 2026-11-11 tools, plus 14 scout 2026-11-12 tools, plus 15 scout 2026-11-13 tools, plus 16 scout 2026-11-14 tools, plus 23 scout 2026-11-15 tools, plus 42 scout 2026-11-16 tools, plus 5 freshness 2026-11-16 tools, plus 125 scout 2026-11-17 tools, plus 122 scout 2026-11-18 tools, plus 200 scout 2026-11-21 tools, plus 198 scout 2026-11-22 tools, plus 259 scout 2026-11-30 tools, plus 258 scout 2026-11-30 part B tools, plus 103 scout 2026-12-01 tools, plus 120 scout 2026-12-05 tools (rating band 3.8+), plus 39 scout 2026-12-10 tools, plus 11 scout 2026-12-11 tools, plus 17 scout 2026-12-12 tools, plus 18 scout 2026-12-13 tools, plus 14 scout 2026-12-14 tools, plus 19 scout 2026-12-15 tools, plus 18 scout 2026-12-16 tools, plus 33 scout 2026-12-17 tools, plus 47 scout 2026-12-18 tools, plus 18 scout 2026-12-19 tools, plus 17 scout 2026-12-20 tools, plus 13 scout 2026-12-21 tools, plus 19 scout 2026-12-22 tools, plus 17 scout 2026-12-23 tools, plus 12 scout 2026-12-24 tools, plus 8 scout 2026-12-25 tools, plus 9 scout 2026-12-26 tools, plus 3 scout 2026-12-27 tools, plus 11 scout 2026-12-28 tools, plus 16 scout 2026-12-29 tools, plus 13 scout 2026-12-30 tools, plus 9 scout 2026-12-31 tools, plus 10 scout 2027-01-01 tools, plus 10 scout 2027-01-02 tools
    for (const task of catalog.tasks) {
      for (const budget of matchBudgets) {
        for (const skill of skills) {
          const result = recommend(catalog, { task: task.slug, budget, skill })
          for (const pick of result?.picks ?? []) expect(newUnrated.has(pick.slug), `${task.slug}/${budget}/${skill}: ${pick.slug}`).toBe(false)
        }
      }
    }
  })

  it('returns Aider for coding and backend once it is rated and has fits, without changing any top pick (#156)', () => {
    const aider = catalog.tools.find((tool) => tool.slug === 'aider')!
    expect(aider.editorial).not.toBeNull()
    expect(aider.fits.map((fit) => [fit.taskSlug, fit.score])).toEqual([['coding', 78], ['backend', 60]])
    const coding = recommend(catalog, { task: 'coding', budget: 'free', skill: 'pro' })!
    expect(coding.picks.map((pick) => pick.slug).slice(0, 2)).toEqual(['opencode', 'aider'])
    const backend = recommend(catalog, { task: 'backend', budget: 'free', skill: 'pro' })!
    expect(backend.picks.map((pick) => pick.slug).slice(0, 2)).toEqual(['supabase', 'aider'])
    for (const task of catalog.tasks) {
      for (const budget of matchBudgets) {
        for (const skill of skills) {
          const result = recommend(catalog, { task: task.slug, budget, skill })
          expect(result?.picks[0]?.slug, `${task.slug}/${budget}/${skill}`).not.toBe('aider')
        }
      }
    }
  })

  it('returns Kimi (chat) and Consensus (research) once rated with Forge\'s fits, without changing any top pick (batch 02)', () => {
    const kimi = catalog.tools.find((tool) => tool.slug === 'kimi')!
    const consensus = catalog.tools.find((tool) => tool.slug === 'consensus')!
    expect(kimi.editorial).not.toBeNull()
    expect(consensus.editorial).not.toBeNull()
    expect(kimi.fits.map((fit) => [fit.taskSlug, fit.score])).toEqual([['chat', 78], ['research', 76]])
    expect(consensus.fits.map((fit) => [fit.taskSlug, fit.score])).toEqual([['research', 88]])
    const chat = recommend(catalog, { task: 'chat', budget: 'free', skill: 'beginner' })!
    expect(chat.picks.map((pick) => pick.slug).indexOf('kimi')).toBe(4)
    expect(chat.picks[0]?.slug).toBe('chatgpt')
    const research = recommend(catalog, { task: 'research', budget: 'free', skill: 'beginner' })!
    expect(research.picks.map((pick) => pick.slug).indexOf('consensus')).toBe(1)
    expect(research.picks[0]?.slug).toBe('perplexity')
    for (const task of catalog.tasks) {
      for (const budget of matchBudgets) {
        for (const skill of skills) {
          const top = recommend(catalog, { task: task.slug, budget, skill })?.picks[0]?.slug
          expect(['kimi', 'consensus'], `${task.slug}/${budget}/${skill}`).not.toContain(top)
        }
      }
    }
  })

  it('leaves pre-existing unrated tools in the quiz (Perplexity in Research)', () => {
    const perplexity = catalog.tools.find((tool) => tool.slug === 'perplexity')
    expect(perplexity?.editorial?.overall).toBe(3.9)
    expect(catalog.tools.find((tool) => tool.slug === 'soundraw')?.editorial).toBeNull()
    for (const slug of ['canva', 'surfer']) expect(ratingRequiredSlugs.has(slug), slug).toBe(false)
    const research = recommend(catalog, { task: 'research', budget: 'any', skill: 'beginner' })
    expect(research?.picks.some((pick) => pick.slug === 'perplexity')).toBe(true)
    const chat = recommend(catalog, { task: 'chat', budget: 'any', skill: 'beginner' })
    expect(chat?.picks.some((pick) => pick.slug === 'perplexity')).toBe(true)
    const music = recommend(catalog, { task: 'music', budget: 'low', skill: 'beginner' })
    expect(music?.picks.find((pick) => pick.slug === 'soundraw')?.budgetFit).toBe('within')
  })

  it('keeps the four rated scout tools in the quiz at overall x20', () => {
    for (const slug of ['twinmind', 'mistral-voxtral', 'composio', 'omnara']) {
      const tool = catalog.tools.find((item) => item.slug === slug)
      expect(tool?.editorial, slug).not.toBeNull()
      const fit = tool?.fits[0]
      expect(fit?.score, slug).toBe(Math.round((tool?.editorial?.overall ?? 0) * 20))
      const result = recommend(catalog, { task: fit?.taskSlug ?? '', budget: 'any', skill: 'pro' })
      const matches = listMatches(
        catalog.tools.flatMap((item) => {
          const f = item.fits.find((x) => x.taskSlug === fit?.taskSlug)
          return f ? [{ ...item, fitScore: f.score, notes: f.notes }] : []
        }),
        'any',
      )
      expect(matches.some((item) => item.slug === slug), slug).toBe(true)
      expect(result).toBeTruthy()
    }
  })

  it('drops a new unrated tool from the DB quiz, keeps an old one, and labels both Unrated on the tools index', async () => {
    const { db, close } = await createTestDatabase()
    await db.insert(tasks).values({ slug: 'chat', name: 'Chat and brainstorm', category: 'General', description: 'Talk.' })
    const row = (id: number, slug: string) => ({
      id, slug, name: slug, vendor: slug, url: `https://${slug}.example`, category: 'Chat', shortDesc: 's', longDesc: 'l',
      pricingModel: 'freemium', priceFromUsd: 0, hasFreeTier: true, skillLevel: 'beginner', platforms: '["Web"]',
      lastVerifiedAt: '2026-10-22', status: 'active',
    })
    await db.insert(tools).values([row(1, 'rated'), row(2, 'dadan'), row(3, 'perplexity')])
    await db.insert(toolTasks).values([
      { toolId: 1, taskId: 1, fitScore: 70, notes: 'Rated.' },
      { toolId: 2, taskId: 1, fitScore: 95, notes: 'New and unrated.' },
      { toolId: 3, taskId: 1, fitScore: 60, notes: 'Old and unrated.' },
    ])
    await db.insert(toolScores).values({
      toolId: 1, features: 3.5, value: 3.5, ease: 3.5, quality: 3.5, overall: 3.5, rationale: 'r', sources: '[]', reviewedAt: '2026-10-22', quizEligible: true,
    })
    const loaded = await readTaskCandidates(db, 'chat')
    expect(loaded?.tools.map((tool) => tool.slug).sort()).toEqual(['dadan', 'perplexity', 'rated'])
    const quiz = scoreLoadedQuiz(loaded!, { task: 'chat', budget: 'any', skill: 'beginner' })
    expect(quiz.picks.map((pick) => pick.slug)).toEqual(['rated', 'perplexity'])
    expect(quiz.matchCount).toBe(2)
    const page = await readToolPage(db, 1, 'Chat')
    expect(page.tools.map((tool) => [tool.slug, tool.rated])).toEqual([
      ['dadan', false],
      ['perplexity', false],
      ['rated', true],
    ])
    await close()
  })
})
