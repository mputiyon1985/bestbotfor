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
  '1designtool', '1password-for-agents', 'ableten-hybrid-ai-travel-planner', 'abrobot', 'acta-ai', 'adchestra', 'adflame', 'adject', 'adkrill', 'adobe-firefly', 'adside', 'adversarypr', 'aeo-action', 'aeo-growth', 'aeosome', 'afterrushes', 'agav', 'agency-makors', 'agensh', 'agent-capability-contract', 'agent-co-founder', 'agent-doctor', 'agent-inbox', 'agent-mcts', 'agentde', 'agentdesign', 'agentdrive', 'agentest', 'agentgrid', 'agentkey', 'agentkit', 'agentproof', 'agentranked', 'agentready-mcp', 'agentspot', 'agentteams', 'agentvalley', 'ai-call', 'ai-code-review-gpt-claude-gemini-deepseek-ollama', 'ai-context-flow', 'ai-detect', 'ai-gateway', 'ai-kitchen-design', 'ai-manga-translator', 'ai-md', 'ai-mechanic', 'ai-minecraft-skin-generator', 'ai-photoshoot', 'ai-rap-forge', 'ai-sticker-maker-online', 'ai-usage-tracker', 'ai-visibility-by-trulata', 'ai-voice-remover', 'aidealy', 'aider', 'aidify-world', 'air', 'air-office', 'airoom', 'aiteam-space', 'aiva-your-ai-salesperson', 'aizeum', 'akked', 'aktor', 'al-narjis-ai', 'aliza', 'alsona', 'altercontacts', 'alyn', 'analyzeit', 'ankhet', 'annotate', 'ansvisor', 'antelog', 'ants', 'anvil', 'anya-imai', 'anyimg', 'apertrue-witness', 'applysparrow', 'arcade-ai-video', 'archbeagle', 'archon-ai', 'archseed', 'arcjet', 'arcroom', 'argus', 'arivaanai-chat', 'arkviz', 'artie', 'arvak', 'asgard-learn', 'asgardhire', 'ashuteacher', 'askhooman', 'askprobe', 'asterism-ai', 'astor', 'astral-homeschool', 'astro-weights', 'astrolabio', 'athenion', 'athollus', 'atlas-compiler', 'atlon', 'attest-agents', 'auditio', 'auteo', 'authentify', 'authoric-ai', 'autoghost', 'aven-app-agent', 'avenlo', 'aveyx', 'avp', 'aws-continuum', 'ayk-maps', 'ayven', 'b2b-buying-intent-signals', 'backplane', 'badya', 'ballet', 'base-studio', 'basellm', 'baylo', 'beacon-sh', 'bechosenby', 'beeble', 'beepop', 'bestboy', 'bibgenie', 'bidhelm', 'bifura', 'billet', 'binadesk', 'blazly-ai', 'blobby', 'blogcrew', 'bloque', 'blueping', 'blushadow', 'bob', 'bolqan', 'boltai', 'boomship', 'bot-inator', 'botforbizz-ai', 'botora', 'bounce-sessions', 'brainchain-mcp', 'brainmate', 'braintasia', 'brandlio-mcp', 'brandvideos', 'brisano', 'brokecrm', 'brydepth', 'buddy-day-planner', 'buildcraft-ai', 'bulkimg-flow', 'burncaps', 'burnie-by-geilstekerze', 'burnstate', 'busabase', 'busymail', 'buzzmark', 'bysicle', 'byteask', 'bytevoice', 'cadreen-model-training', 'call-e', 'calmly-ai', 'calyban', 'candilyt', 'candor', 'canvaslab-ai-photo-editor', 'capcap', 'captureflow', 'cardboard-ai', 'casecite', 'casttake', 'catchmeet', 'cattle-ai-weight-herd', 'caughtthemagic', 'caveman-code', 'cdx-code-booster', 'cedric-ai', 'celesto', 'cerebellum-cloud', 'chalcack', 'chalkie', 'chat-cx', 'chat-with-work', 'chatacademia', 'chatlume', 'cheapest-imagen', 'checkmyapp', 'churnproof', 'cinnamon', 'circles-whatsapp', 'circuitai', 'cited-lens', 'citewing', 'clam', 'clamor', 'clarifybro', 'clary', 'claude-duet', 'clawsecure', 'clawsgo-science', 'clayzo', 'cleanbleep', 'clearbrief', 'clearfills', 'clickthumb', 'cliedesk', 'clientforge-ai-os', 'clipinai', 'clips-by-plastic', 'clipsonic', 'clothify', 'cloudish', 'clutterbuster', 'co-review', 'cobrain', 'cocomusic', 'codecaine', 'codela', 'codend', 'coderbaba', 'codesignflo', 'cohear', 'coinversa-pulse', 'college-essay-grader', 'columns-ai', 'compagnion', 'compass-os', 'cona', 'confidential-ai-cloud', 'constor', 'contactai-desk', 'contentin', 'contentskeeper', 'context-dev', 'context-engine', 'contral', 'conversaflex', 'coral-gateway', 'corgi', 'cornerhold', 'corpfinai', 'corply', 'coslash-hub', 'costpertoken', 'cosyra', 'cotypist', 'crawlito', 'creatend', 'criticly', 'crocode', 'croon', 'crosshead', 'crystl', 'cuedis', 'cup-of-sugar', 'custom-song-gift', 'customermates', 'cutfac', 'cutroom', 'cybershield-studio', 'cyravo-securebuild-ai', 'd-waste', 'dageno-ai', 'daksha', 'darkcrate', 'dash', 'databox', 'datafluxor', 'dawnroom', 'daydream', 'dayora', 'dearinside', 'debo-ai', 'decks', 'decorai', 'deed-page', 'deeepspace', 'deep-agnt', 'deepcell', 'delightful-click', 'depost-ai', 'descant', 'design-lounge', 'designforge', 'designugc', 'deskmagic', 'dessa', 'dex', 'dial-local-ai', 'dimensionkit', 'dippr', 'diskwarden', 'display-dev', 'disposable', 'docdost-ai', 'docsalot', 'docup', 'does-ai-recommend-me', 'doodle', 'dorbit-pr-labeler', 'dori', 'dravik', 'dreamwork', 'dubduck', 'duly-invoicing', 'dusk-bot', 'dynos-work', 'e3lani', 'eardub', 'earthsort', 'easy-lens-cli', 'eazyrender', 'eden-gen', 'editedimage', 'eevi', 'eigen', 'elco-console', 'elixiary-ai', 'eluna-ai-period-cycle-tracker-for-couples-pms-mood-diary', 'elysia-ai', 'embage', 'empacer', 'engine7', 'enzo', 'episode', 'epivoke', 'eqvesta', 'esgenix', 'estim8-pro', 'every-signal', 'exmergo-dex', 'experimentlab', 'explainmint', 'explorbot', 'extraorbital', 'ezvoice-ai', 'ezytoon', 'face-shape-haircut-ai', 'faceless-kit', 'facemirror-ai', 'fanficwizard', 'fardesk', 'faros-desktop', 'farside-research', 'fastn', 'fecto', 'fefou', 'fencio-cli', 'fenna-crew', 'fieldwork-code', 'figmamcp', 'finseo', 'firsttake', 'fitdiary', 'fizzler', 'flamigo', 'flashbox', 'flashjini', 'fleetify', 'flip-ads', 'floot', 'flowctl', 'flowmaps', 'flowood', 'flur-commerce', 'flurra', 'folio', 'foliogen', 'folklore-hq', 'folkscale', 'fonazo', 'formulate-ai', 'foundly-seo', 'foxpit', 'foxplug', 'foxylab', 'freddy-health-data-server', 'free-ai-essay-grader', 'fromflow', 'futureproof', 'fuzz-puppy-background-remover', 'gamma', 'gamma-pdf', 'gateweave', 'gatherhq-agent-research', 'gatrends', 'gemini-api-cli', 'genvibe', 'geohats', 'get-shouting', 'get-your-lawyers', 'getintel', 'gitseed', 'glass-editor', 'glass-page', 'glasshand', 'glifa', 'glot-translate', 'goaltree', 'goheather', 'goldcrest', 'gologin-cloud-browser', 'gradium', 'granular', 'graphtia', 'greatai-review', 'greenci', 'gregale', 'greta-sh', 'gridline-gpu', 'groundbox', 'groundwork', 'grumbic', 'gutcheck', 'h3-image', 'habakkuk', 'haira', 'hairstyle-changer', 'hako', 'halovoice', 'haris', 'harnessrouter', 'harny', 'heal-dev', 'heavano', 'helloaisearch', 'helpwing', 'hemle', 'hera', 'hesabdar-ai', 'hexta-ai', 'higgsfield', 'hiringnow', 'hitoby-ai', 'hob', 'holly-os', 'holofame', 'holp', 'hopfix', 'host0', 'hostbloom', 'hotline-computer', 'houseexterior', 'human-in-circuit', 'humanai-date', 'hurston-1', 'huxly', 'hydrilla', 'hyference-studio', 'hypeclip', 'hyperresearch', 'iceshore', 'identitas', 'idressy', 'ifx-optimizer', 'ilion-v5-public-lab', 'image-to-3d', 'image-to-image', 'img2-video', 'inboundy', 'inbox-hero', 'inclamo', 'incredible-agents', 'infaiw', 'inferbase-ai', 'inference-stack', 'infinity-chat', 'initialed-ai', 'insight7-voice-agents', 'inspection-ready', 'instant-redesign', 'instant-search', 'interaone', 'interview-ai-assistant', 'interview-coach', 'interviewengine', 'intoslides', 'intriq', 'intrusive-ai', 'inyon', 'ivibe', 'ivycraft', 'iwantmy-app', 'jigward', 'jinglelark', 'jobbee', 'jobcatch-ai', 'jobmate-ai', 'joonoo-art', 'journzy', 'junction', 'juncts', 'kaabist', 'kadeep-ai', 'kafkai', 'keepplain', 'kepler-by-rubixkube', 'keybrum', 'keycontain', 'keytally', 'kimi', 'kinetik', 'kino-ai', 'kippy-ai', 'kira-ai', 'kira-id', 'kiravu', 'kiwi', 'kk', 'klaussy-review', 'klipa-ai', 'klistra', 'kogvio', 'koi-launch', 'kosa8', 'kovax', 'kreovar', 'krev-ai', 'kugelaudio-fluid', 'labby', 'lally-ai', 'lanes', 'lantern-promos', 'lasso-mac', 'latch-ai', 'lathoa', 'latte-calendar', 'launch-script-by-cinemaai', 'launch-shots', 'launchpat', 'leadgennie', 'lectio', 'leda', 'lernelle', 'letter-command-l', 'letterslot', 'levellens', 'levelup', 'lexicad', 'lexmount', 'lightscale-ai', 'lingomic', 'lingonibble', 'link-bio', 'linkedinrank', 'linkintel', 'litescribe', 'livereview', 'liveswap-ai', 'living-brain', 'llama-app', 'llmbase', 'local-bakery', 'locant', 'longformly', 'longtermemory', 'loop-gtm-agents', 'loqui', 'loreve', 'lottiefiles', 'lotusq', 'lynxcatai', 'lynxient', 'lyra-labs', 'm84-patch', 'machinemail', 'machinence', 'magi-2-ai-video-generator', 'magi2-ai-video-generator', 'maglev', 'mailbox-bot', 'mailpipe', 'major', 'makemidas', 'makemods', 'makethemcode', 'makla', 'manufact', 'manwe', 'manyagents', 'maptake', 'maritime', 'marketing-decks', 'marmalade', 'marsell', 'massal-stories', 'maverick-builds', 'maxma', 'maya-by-pizi', 'mazee-ai', 'mcbot-studio', 'mcp1', 'mdkit', 'mediapostai', 'memanto-cloud', 'membrick', 'memolio', 'mergelock', 'mermaid-flow', 'merrin', 'mesh-api', 'metic-beauty-personal-color-test', 'metrion', 'midjourney', 'mightywatcher', 'miingl-social', 'milkyway-chat', 'mimzie', 'minaco', 'mindwiki', 'minidesk-ai', 'minimind-ai', 'miradge', 'miredo', 'mirra-ai', 'mister-blocks', 'mixos', 'mobile-agent-testers', 'mockif', 'mode-agent', 'model-citizens-studio', 'modelflare', 'modelfold-geo', 'modelpeers', 'modem', 'modeqa', 'modern-computer', 'moderntechlap', 'momentic', 'monid', 'monish', 'monity', 'monodesk', 'moonbird', 'motionrepo', 'motium', 'mova', 'movo-ai', 'mozhi-live-offline-translator', 'multifate', 'munito-ai', 'murer-ai', 'musicproductionai', 'my-professional-headshot', 'mypip', 'nameshot', 'narrascout', 'narwal', 'nasiko', 'nav-vera', 'needps', 'nestdaddy', 'netzen-ai', 'neura-hq', 'newsology', 'nexscope', 'next3d', 'nexuro-ai', 'nico', 'nightcafe', 'ningal-app-generator', 'niori', 'niro', 'nistivo', 'nitidea', 'niveau7', 'nod', 'nodeslate', 'notchbee', 'notra', 'nova-by-vybe', 'nova-creative', 'novatek-book-publishing', 'novatoken', 'nutri-ai', 'nuwtonic', 'nykma', 'obeya', 'objify', 'octocheck', 'ody-ai-phone', 'ofeliqa', 'offiai', 'officebats', 'offstage-cloud', 'ofintech-desk', 'ohhai', 'olbrain-alchemist', 'oll-e', 'ollav', 'olympus-coder', 'omi-cli', 'omi-work', 'omnigraph', 'omnitome', 'omphalis', 'onair', 'onmode', 'onset', 'oodle-ai', 'ootto', 'oovi', 'open-comet', 'openbot', 'opencomputer', 'opencrawl', 'opendesign', 'openlotus', 'openmail', 'openshorts', 'openstate', 'openvorld', 'opikey', 'opstether', 'optimator', 'opttab', 'oqirra', 'oraculum', 'orama-lake', 'orbit-pro', 'orbit-x', 'orchestraml', 'orgos', 'oscova-agents', 'outclass', 'outfitrating', 'overads', 'overmind', 'ovren', 'owlmark', 'ownbox', 'oya-browser', 'pablit', 'pammy', 'pangea', 'papermark', 'partgenie', 'partnerme-ai', 'pauta', 'peerband', 'pencil', 'people-s-court', 'percia', 'period-tracker', 'periscope', 'perit-marketplace', 'pharen-hub', 'phlisting-write-and-submit-product-hunt-listings-with-ai', 'photodoc', 'pictowalk', 'pilotdeck', 'pinecall', 'pitchline-ai', 'pixelab', 'pizza-agent', 'plan-chat', 'plango', 'plinth-cloud', 'plurai', 'pogclip', 'polipoll-surveys', 'polylane', 'polyroom', 'pomela', 'pomerado', 'ponder', 'precedent-ai', 'presto', 'primio', 'prism-css', 'problembot', 'prodofoto', 'profittriage-ai', 'project-m', 'prompt-upgrader', 'promptlook', 'prosed-ai', 'provance', 'puffin-agents', 'pugsoda', 'pulsedev', 'purple-flow', 'qbit-elixir-labs', 'qoder', 'qorqbot', 'qoves-ai', 'qpilot', 'qrompt', 'quaia', 'quantmarketai', 'qube', 'querynza', 'quest-advisor', 'quiksignal', 'quillbot', 'quizwhiz', 'r3-hyperlogue', 'racecut', 'radar', 'rage-bait', 'railcall', 'rainbowsay', 'rainbrand', 'rakazo', 'rally-ai', 'rankfender', 'rankhog', 'rankitect', 'rankspot', 'rapid-indexer', 'rapvid', 'rasvu', 'raven', 'raylight', 're-i', 'reachpilot', 'readywhen', 'rebillion', 'recall-agents-api', 'recursive-flint', 'recus', 'redact-btp', 'redcat', 'redflag-ai', 'reelhatch', 'reeloop', 'reeltopus', 'regga', 'relay-ai', 'relic-ai', 'remora', 'removebg-studio', 'render-sandboxes', 'rendro', 'repcabin', 'replay-mac', 'replysecretary', 'reprise-app', 'reprowise', 'rerun', 'research-gap-finder', 'researchtodeck', 'retriever-app', 'revern', 'reviewkind', 'revix-ai', 'revnox', 'rezora-io', 'rhebok', 'ridian', 'ringbot', 'ringvia', 'ringzee', 'rising-tide-digital', 'riverside-agents', 'rox-ai', 'runetranslate', 'runseo', 'rystic', 's-space', 'saas-toolkit-mcp', 'sai', 'sandscale', 'sarthisetu', 'saturnsql-context', 'savings-layer', 'scalekit-agentkit', 'scanaris', 'scape', 'scatter-study', 'scolast', 'screen-studio', 'screenpa', 'scribase', 'scroogefrog', 'sealdeal', 'seam-notch', 'search2o', 'searcherries', 'securethread', 'seira', 'seldon-wren', 'selects-cutback', 'selenia', 'sellto-us', 'semdex', 'senaste', 'sendhour', 'sendr', 'sensorhub', 'shareofask', 'shhots-ai-for-ios', 'shogunai', 'shoppilot', 'shot-video', 'shotoku', 'sidekick-code-ai', 'sideos', 'signal-harbor', 'sigship', 'sikemux', 'silversafe-ai', 'simple-unmark', 'simpleton', 'simular-box', 'sitebrain-ai', 'skanna', 'skillbox', 'skillland', 'skillsmcp', 'skillyo', 'skincare-ai', 'skinify', 'sku-slate', 'skv-network', 'slidesland', 'snapdub', 'snibl', 'sniffy', 'sodium', 'softspoken', 'solarian', 'solipsist', 'sondia', 'sonomos-locke', 'soreqen-code', 'source-attribution', 'sourceseo', 'spacefast', 'spacesheep', 'sparda', 'spark-site', 'speakapp', 'specsight', 'spectra', 'spectrale', 'spendgap', 'spendifique', 'spiritual-origin', 'spokendocs', 'spot-deemwar', 'squint', 'stacktrace-ai', 'starbright', 'statementflow', 'stateweave', 'steercamp', 'stellarfirm', 'stiro', 'storetoads', 'storewalk', 'storiara', 'stormi', 'storybook-ai', 'streaker-app', 'strokes', 'strongly-cloud', 'sub-ai-employees', 'subtone', 'sum', 'sume-api', 'summarizedocs', 'summit-ai-notes', 'suno-cam', 'sunzu', 'superframes', 'superhands', 'superlog', 'supermailbox', 'supero', 'sweprep', 'symphony', 'syniru', 'synter', 'synthetic-consumer-research', 'syrev', 'sysdesignprep-com', 't-scriptor', 'tabprune', 'tabsh', 'tacie', 'takecraft', 'takehound', 'talkify', 'talknative', 'talkto', 'talkty', 'tallbell', 'talyn', 'tamekoshi', 'taskgalaxy', 'taskthread', 'taxsnap-ai', 'tday-com', 'teaflask', 'teamily-ai', 'teaserkit', 'tecla', 'telesma', 'tendeck', 'tendor', 'tengochat', 'terminvox', 'tesseract-eightcell', 'testaix', 'testifly', 'text-to-cad-studio', 'text-to-gif', 'textend', 'texter-mess', 'the-good-wine-guide', 'thebold', 'thegeopot', 'thegitai', 'theysaid', 'thirddraft', 'threadwright', 'three-dev', 'thrive', 'thrpy-chat', 'thrum', 'thunderphone', 'timeloop', 'tinocall-ai-receptionist', 'tintloom', 'tinytldr', 'tk-medium', 'to3d', 'tobira', 'tokenguard-os', 'tokenmargin-dev', 'toolmaker-agent', 'toone', 'toozi', 'tote', 'trading-agents', 'train-my-ai', 'trainn', 'transcript-dock', 'transept-ai', 'transinaut', 'trial-commander', 'tripmojo', 'triporganize', 'trippacket', 'trix', 'trnrt', 'tropic-arts', 'truinttrip', 'trustsniffer', 'tulu', 'tulvo', 'turbogen', 'turnstone', 'tutorbee', 'twin-ai', 'tyche-interface', 'uagents8', 'ui-domains', 'ui-ux-workflow-for-claude-code', 'ui-verify', 'underthesea', 'unleashx', 'unmerge', 'upreap-equity', 'urun', 'valin', 'valueiq', 'vanira', 'vaprix-ai', 'vaticin', 'vb-notes', 'vemio', 'verix', 'versine', 'verspa', 'vesily', 'vetoo', 'vezapi', 'vi-engine', 'vibeide', 'videco', 'videosi', 'vidpixa', 'vidza-ai', 'viewtower', 'viggle-jst-2', 'vigil', 'vigilbase-os', 'vinc', 'vindex', 'virales-ai', 'viralguy', 'visibilityos', 'vizstack', 'vocabhang', 'vocaler', 'vocelle', 'voice-greeting-studio', 'voicebid', 'voltscribe', 'vondet', 'voplica-studio', 'voxclient-ai', 'voxnotes-ai', 'voyager-fm', 'voyalys', 'vuneli', 'waggle', 'wakel', 'waldo-wherobots', 'wana-labs', 'warmprose', 'wasd-engine', 'waveframe', 'weather-report-09-ai', 'webless-agents', 'wetria', 'what-brandon-thinks', 'whatsales', 'whipdesk', 'whiz-pub', 'whoiscooking', 'widefleet', 'wikivectors', 'willo', 'wink-agents', 'wiredesk', 'wispim', 'wispos', 'witness', 'wiyomi', 'wizardnote', 'wizstar-r1', 'wonderblok', 'wondercast', 'worldfoundry', 'wron', 'wthumb', 'xeek-sites', 'xmind', 'xplaind', 'xsquads', 'yakafa', 'yantra-app', 'yofluent', 'yogurt', 'youart', 'your-ai-presence', 'yourcast', 'youxr', 'zanbots-ai-sdr', 'zapyso', 'zcad-ai', 'zealoop', 'zethos', 'zettaverse-agent-hub', 'zeus-agent', 'ziora', 'zode', 'zuse',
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
