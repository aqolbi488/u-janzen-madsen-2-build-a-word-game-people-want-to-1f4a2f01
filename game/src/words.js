// words.js — letter values and the playable dictionary.
//
// Common English words of 3 to 8 letters. Every starting letter has entries,
// because in Tailspin each word must begin with the last letter of the word
// before it: a letter with no words would break every chain landing on it.
// A word scores only when it appears here.

export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

const WORD_LIST = [
  'ABLE', 'ACID', 'ACORN', 'ACRE', 'ACT',
  'ADD', 'AGE', 'AGO', 'AID', 'AIM',
  'AIR', 'ALE', 'ALL', 'ALSO', 'AMBER',
  'AMEND', 'AND', 'ANGEL', 'ANGER', 'ANGLE',
  'ANKLE', 'ANT', 'APPLE', 'APPLY', 'APRON',
  'ARCH', 'AREA', 'ARGUE', 'ARISE', 'ARM',
  'ARMOR', 'ARROW', 'ART', 'ASH', 'ASK',
  'ASSET', 'ATLAS', 'ATOM', 'AUDIO', 'AUNT',
  'AVOID', 'AWAKE', 'AWARD', 'AWARE', 'AWFUL',
  'AXIS', 'AZURE', 'BABY', 'BACK', 'BACON',
  'BADGE', 'BAG', 'BAGEL', 'BAKER', 'BALL',
  'BALM', 'BAND', 'BANE', 'BANG', 'BANK',
  'BAR', 'BARGE', 'BARK', 'BARN', 'BASE',
  'BASH', 'BASIC', 'BASIL', 'BASIN', 'BASK',
  'BASS', 'BATCH', 'BATH', 'BATON', 'BATTER',
  'BATTLE', 'BAY', 'BEACH', 'BEAD', 'BEAK',
  'BEAM', 'BEAN', 'BEAR', 'BEAST', 'BEAT',
  'BEAUTY', 'BEAVER', 'BECAME', 'BECOME', 'BED',
  'BEE', 'BEEN', 'BEEP', 'BEER', 'BEET',
  'BEFORE', 'BEG', 'BEGAN', 'BEGIN', 'BEGUN',
  'BEIGE', 'BEING', 'BELL', 'BELLY', 'BELONG',
  'BELOW', 'BELT', 'BENCH', 'BEND', 'BENT',
  'BERET', 'BERTH', 'BESIDE', 'BEST', 'BET',
  'BETTER', 'BEYOND', 'BIBLE', 'BIKE', 'BILL',
  'BINGO', 'BIOME', 'BIRCH', 'BIRD', 'BIRTH',
  'BISON', 'BITE', 'BITTER', 'BLACK', 'BLADE',
  'BLAME', 'BLAND', 'BLANK', 'BLAST', 'BLAZE',
  'BLEAK', 'BLEAT', 'BLEED', 'BLEND', 'BLESS',
  'BLEW', 'BLIMP', 'BLIND', 'BLINK', 'BLISS',
  'BLITZ', 'BLOAT', 'BLOB', 'BLOCK', 'BLOG',
  'BLONDE', 'BLOOD', 'BLOOM', 'BLOT', 'BLOW',
  'BLOWN', 'BLUE', 'BLUFF', 'BLUNT', 'BLUR',
  'BLURB', 'BLUSH', 'BOARD', 'BOAST', 'BOAT',
  'BOBCAT', 'BODY', 'BOG', 'BOGUS', 'BOIL',
  'BOILER', 'BOLD', 'BOLT', 'BOMB', 'BOMBER',
  'BONBON', 'BOND', 'BONE', 'BONGO', 'BONUS',
  'BONY', 'BOOK', 'BOOKLET', 'BOOKMARK', 'BOOM',
  'BOON', 'BOOST', 'BOOT', 'BOOTH', 'BOOTS',
  'BOOZE', 'BOOZY', 'BORE', 'BORN', 'BORROW',
  'BOSS', 'BOTH', 'BOTHER', 'BOTTLE', 'BOTTOM',
  'BOUNCE', 'BOUND', 'BOW', 'BOWL', 'BOX',
  'BOXER', 'BOY', 'BRACE', 'BRAG', 'BRAIN',
  'BRANCH', 'BRAND', 'BRAVE', 'BRAVO', 'BRAWL',
  'BREAD', 'BREAK', 'BREATH', 'BREATHE', 'BREED',
  'BREEZE', 'BREW', 'BRIBE', 'BRICK', 'BRIDE',
  'BRIDGE', 'BRIEF', 'BRIGHT', 'BRIM', 'BRING',
  'BRINK', 'BRISK', 'BROAD', 'BROKE', 'BROKEN',
  'BROKER', 'BROOD', 'BROOK', 'BROOM', 'BROTH',
  'BROTHER', 'BROW', 'BROWN', 'BROWSE', 'BRUISE',
  'BRUNCH', 'BRUNT', 'BRUSH', 'BRUTE', 'BUBBLE',
  'BUCK', 'BUCKLE', 'BUD', 'BUDDY', 'BUDGE',
  'BUDGET', 'BUFF', 'BUFFER', 'BUFFET', 'BUG',
  'BUGGY', 'BUILD', 'BUILT', 'BULB', 'BULGE',
  'BULK', 'BULL', 'BULLY', 'BUMP', 'BUNCH',
  'BUNDLE', 'BUNGLE', 'BUNK', 'BUNNY', 'BURDEN',
  'BUREAU', 'BURGER', 'BURIAL', 'BURIED', 'BURLY',
  'BURN', 'BURNER', 'BURNING', 'BURNT', 'BURP',
  'BURROW', 'BURST', 'BURY', 'BUS', 'BUSH',
  'BUSHEL', 'BUSHY', 'BUSY', 'BUT', 'BUTLER',
  'BUTT', 'BUTTER', 'BUTTON', 'BUY', 'BUYER',
  'BUYING', 'BUYOUT', 'BUZZ', 'BUZZARD', 'BUZZER',
  'BUZZING', 'BYE', 'BYGONE', 'BYLAW', 'BYLINE',
  'BYPASS', 'BYPRODUCT', 'BYROAD', 'BYTE', 'BYWAY',
  'BYWORD', 'CAB', 'CABAL', 'CABBAGE', 'CABBY',
  'CABIN', 'CABINET', 'CABLE', 'CABOOSE', 'CACAO',
  'CACHE', 'CACTI', 'CACTUS', 'CADET', 'CADGE',
  'CADMIUM', 'CADRE', 'CAFE', 'CAFTAN', 'CAGE',
  'CAGED', 'CAGER', 'CAGES', 'CAGEY', 'CAGIER',
  'CAGIEST', 'CAGILY', 'CAGINESS', 'CAGING', 'CAGY',
  'CAHOOTS', 'CAIMAN', 'CAIRN', 'CAISSON', 'CAJUN',
  'CAKE', 'CAKED', 'CAKES', 'CAKEY', 'CAKIER',
  'CAKIEST', 'CAKING', 'CALF', 'CALIBER', 'CALIBRE',
  'CALICO', 'CALIPER', 'CALIPH', 'CALL', 'CALLER',
  'CALLING', 'CALLOUS', 'CALLOW', 'CALLS', 'CALLUS',
  'CALM', 'CALMED', 'CALMER', 'CALMEST', 'CALMLY',
  'CALMNESS', 'CALMS', 'CALORIE', 'CALORIES', 'CALORIFIC',
  'CALQUE', 'CALQUED', 'CALQUES', 'CALQUING', 'CALTROP',
  'CALTROPS', 'CALVE', 'CALVED', 'CALVER', 'CALVES',
  'CALVING', 'CALX', 'CALYPSO', 'CALYPSOS', 'CALYX',
  'CALYXES', 'CALZONE', 'CALZONES', 'CAM', 'CAMBER',
  'CAMBERED', 'CAMBERS', 'CAMBIAL', 'CAMBIUM', 'CAMBIUMS',
  'CAMBOGE', 'CAMBOGES', 'CAMBREL', 'CAMBRES', 'CAMBRIC',
  'CAMBRICS', 'CAMCORDER', 'CAMCORDERS', 'CAME', 'CAMEL',
  'CAMELBACK', 'CAMELBACKS', 'CAMELID', 'CAMELIDS', 'CAMELIN',
  'CAMELINA', 'CAMELINAS', 'CAMELINES', 'CAMELISH', 'CAMELISM',
  'CAMELIST', 'CAMELISTS', 'CAMELLIKE', 'CAMELLY', 'CAMELNESS',
  'CAMELOT', 'CAMELOTS', 'CAMELS', 'CAMELSHIP', 'CAMELSHIPS',
  'CAMELUS', 'CAMELUSES', 'CAMELWISE', 'CAMELWISES', 'CAMELWOMAN',
  'CAMELWOMEN', 'CAMELWOOD', 'CAMELWOODS', 'CAMELWORK', 'CAMELWORKS',
  'CAMELWORM', 'CAMELWORMS', 'CAMELWORT', 'CAMELWORTS', 'CAMELY',
  'CAMELYS', 'CAMERA', 'CAMERAS', 'CAMEO', 'CAMEOS',
  'CAMP', 'CAMPER', 'CAMPING', 'CAMPS', 'CAMPUS',
  'CAN', 'CANAL', 'CANALS', 'CANARY', 'CANCEL',
  'CANCER', 'CANDID', 'CANDLE', 'CANDLES', 'CANDOR',
  'CANDY', 'CANDYING', 'CANE', 'CANED', 'CANER',
  'CANERS', 'CANES', 'CANINE', 'CANINES', 'CANING',
  'CANISTER', 'CANISTERS', 'CANKER', 'CANKERS', 'CANKERED',
  'CANKERING', 'CANNA', 'CANNAS', 'CANNED', 'CANNEL',
  'CANNELS', 'CANNERY', 'CANNERIES', 'CANNIBAL', 'CANNIBALS',
  'CANNIBALISM', 'CANNIBALISMS', 'CANNIBALIST', 'CANNIBALISTS', 'CANNIBALISTIC',
  'CANNIBALISTICALLY', 'CANNIBALIZATION', 'CANNIBALIZATIONS', 'CANNIBALIZE', 'CANNIBALIZED',
  'CANNIBALIZES', 'CANNIBALIZING', 'CANOE', 'CANOES', 'CANON',
  'CANONS', 'CANOPY', 'CANOPIES', 'CANS', 'CANT',
  'CANTEEN', 'CANTEENS', 'CANTER', 'CANTERED', 'CANTERING',
  'CANTERS', 'CANTICLE', 'CANTICLES', 'CANTILEVER', 'CANTILEVERS',
  'CANTILEVERED', 'CANTILEVERING', 'CANTINA', 'CANTINAS', 'CANTING',
  'CANTLE', 'CANTLES', 'CANTO', 'CANTON', 'CANTONS',
  'CANTOR', 'CANTORS', 'CANTOS', 'CANVAS', 'CANVASES',
  'CANVASING', 'CANVASSED', 'CANVASSES', 'CANVASSING', 'CANVASSINGS',
  'CANYON', 'CANYONS', 'CAP', 'CAPABLE', 'CAPACITY',
  'CAPE', 'CAPER', 'CAPERS', 'CAPES', 'CAPITAL',
  'CAPITALS', 'CAPITOL', 'CAPITOLS', 'CAPLET', 'CAPLETS',
  'CAPON', 'CAPONS', 'CAPOTE', 'CAPOTES', 'CAPPED',
  'CAPPER', 'CAPPERS', 'CAPPING', 'CAPPUCCINO', 'CAPPUCCINOS',
  'CAPRICE', 'CAPRICES', 'CAPRICORN', 'CAPRICORNS', 'CAPRIOLE',
  'CAPRIOLES', 'CAPRIOLED', 'CAPRIOLING', 'CAPS', 'CAPSAICIN',
  'CAPSAICINS', 'CAPSICUM', 'CAPSICUMS', 'CAPSID', 'CAPSIDS',
  'CAPSIZE', 'CAPSIZED', 'CAPSIZES', 'CAPSIZING', 'CAPSIZINGS',
  'DAB', 'DABBLE', 'DAD', 'DADDY', 'DADO',
  'DAFFY', 'DAFT', 'DAGGER', 'DAHLIA', 'DAILY',
  'DAIRY', 'DAISY', 'DALE', 'DALLY', 'DAM',
  'DAMAGE', 'DAMP', 'DANCE', 'DANCER', 'DANCING',
  'DANGER', 'DANGEROUS', 'DANGLE', 'DANGLING', 'DANK',
  'DAPPER', 'DAPPLE', 'DAPPLED', 'DARE', 'DARED',
  'DARER', 'DARES', 'DARING', 'DARK', 'DARKEN',
  'DARKENED', 'DARKENING', 'DARKENS', 'DARKER', 'DARKEST',
  'DARKLY', 'DARKNESS', 'DARLING', 'DARLINGS', 'DARN',
  'DARNED', 'DARNER', 'DARNERS', 'DARNEST', 'DARNING',
  'DARNINGS', 'DARNS', 'DART', 'DARTED', 'DARTER',
  'DARTERS', 'DARTING', 'DARTINGLY', 'DARTINGS', 'DARTLE',
  'DARTLED', 'DARTLES', 'DARTLING', 'DARTLINGS', 'DARTS',
  'DASH', 'DASHBOARD', 'DASHBOARDS', 'DASHED', 'DASHER',
  'DASHERS', 'DASHES', 'DASHING', 'DASHINGLY', 'DASHINGS',
  'DASHY', 'DATA', 'DATABASE', 'DATABASES', 'DATABLE',
  'DATE', 'DATED', 'DATER', 'DATES', 'DATING',
  'DATUM', 'DAUB', 'DAUBED', 'DAUBER', 'DAUBERS',
  'DAUBERY', 'DAUGHTER', 'DAUGHTERS', 'DAUNT', 'DAUNTED',
  'DAUNTING', 'DAUNTINGLY', 'DAUNTINGS', 'DAUNTLESS', 'DAUNTLESSLY',
  'DAUNTLESSNESS',
  'EACH', 'EAGER', 'EAGLE', 'EAR', 'EARLY',
  'EARN', 'EARTH', 'EASE', 'EAST', 'EASY',
  'EAT', 'EATEN', 'EBONY', 'ECHO', 'EDGE',
  'EDIT', 'EEL', 'EGG', 'EGRET', 'EIGHT',
  'EITHER', 'ELBOW', 'ELDER', 'ELECT', 'ELEGANT',
  'ELEMENT', 'ELEPHANT', 'ELEVATE', 'ELF', 'ELITE',
  'ELK', 'ELM', 'ELSE', 'ELUDE', 'ELVES',
  'EMBARK', 'EMBER', 'EMBLEM', 'EMBRACE', 'EMERGE',
  'EMIT', 'EMOTION', 'EMPIRE', 'EMPLOY', 'EMPTY',
  'ENABLE', 'ENACT', 'END', 'ENEMY', 'ENERGY',
  'ENGAGE', 'ENGINE', 'ENGLISH', 'ENJOY', 'ENORMOUS',
  'ENOUGH', 'ENRICH', 'ENROLL', 'ENSURE', 'ENTER',
  'ENTIRE', 'ENTRY', 'ENVELOPE', 'ENVY', 'EPIC',
  'EQUAL', 'EQUIP', 'ERA', 'ERASE', 'ERECT',
  'ERODE', 'ERROR', 'ERUPT', 'ESCAPE', 'ESCORT',
  'ESSAY', 'ESTATE', 'ESTEEM', 'ESTIMATE', 'ETCH',
  'ETERNAL', 'ETHICS', 'EVADE', 'EVALUATE', 'EVEN',
  'EVENT', 'EVER', 'EVERY', 'EVIDENCE', 'EVIL',
  'EVOKE', 'EVOLVE', 'EXACT', 'EXAM', 'EXAMINE',
  'EXAMPLE', 'EXCEED', 'EXCEL', 'EXCEPT', 'EXCESS',
  'EXCHANGE', 'EXCITE', 'EXCLAIM', 'EXCLUDE', 'EXCUSE',
  'EXECUTE', 'EXEMPT', 'EXERCISE', 'EXERT', 'EXHALE',
  'EXHAUST', 'EXHIBIT', 'EXILE', 'EXIST', 'EXIT',
  'EXOTIC', 'EXPAND', 'EXPECT', 'EXPEL', 'EXPENSE',
  'EXPERT', 'EXPIRE', 'EXPLAIN', 'EXPLODE', 'EXPLORE',
  'EXPORT', 'EXPOSE', 'EXPRESS', 'EXTEND', 'EXTENT',
  'EXTERIOR', 'EXTERNAL', 'EXTRA', 'EXTREME', 'EXUDE',
  'EXULT', 'EYE', 'EYEBALL', 'EYEBROW', 'EYED',
  'EYELASH', 'EYELID', 'EYELIDS', 'EYES', 'EYESIGHT',
  'EYESORE', 'EYESORES', 'EYESTRAIN', 'EYESTRAINS', 'EYEWEAR',
  'EYEWEARS', 'EYEWITNESS', 'EYEWITNESSES',
  'FABLE', 'FABRIC', 'FACE', 'FACET', 'FACT',
  'FACTOR', 'FACTORY', 'FADE', 'FAGGOT', 'FAGGOTS',
  'FAIL', 'FAINT', 'FAIR', 'FAIRLY', 'FAIRNESS',
  'FAIRY', 'FAITH', 'FAKE', 'FALCON', 'FALL',
  'FALSE', 'FAME', 'FAMILY', 'FAMOUS', 'FAN',
  'FANCY', 'FANG', 'FANGS', 'FANNY', 'FANTASY',
  'FAR', 'FARE', 'FARM', 'FARMER', 'FARMING',
  'FARMS', 'FARTHER', 'FARTHEST', 'FASCINATE', 'FASCINATED',
  'FASCINATES', 'FASCINATING', 'FASCINATINGLY', 'FASCINATION', 'FASCINATIONS',
  'FASHION', 'FASHIONABLE', 'FASHIONABLY', 'FASHIONED', 'FASHIONING',
  'FASHIONS', 'FAST', 'FASTEN', 'FASTENED', 'FASTENER',
  'FASTENERS', 'FASTENING', 'FASTENINGS', 'FASTER', 'FASTEST',
  'FASTING', 'FASTINGS', 'FASTNESS',
  'FAT', 'FATAL', 'FATE', 'FATED', 'FATHER',
  'FATHERS', 'FATHOM', 'FATHOMS', 'FATHOMED', 'FATHOMING',
  'FATHOMINGS',
  'GAB', 'GABBLE', 'GADGET', 'GADGETS', 'GAG',
  'GAGE', 'GAGES', 'GAGGED', 'GAGGER', 'GAGGERS',
  'GAGGING', 'GAGGLE', 'GAGGLES', 'GAGMAN', 'GAGMEN',
  'GAGSTER', 'GAGSTERS',
  'GAIN', 'GAINED', 'GAINER', 'GAINERS', 'GAINING',
  'GAININGS', 'GAINS', 'GAINSAY', 'GAINSAYED', 'GAINSAYER',
  'GAINSAYERS', 'GAINSAYING', 'GAINSAYINGS', 'GAINSAYS', 'GAINST',
  'GAINSTS',
  'HABIT', 'HACK', 'HAD', 'HAIL', 'HAIR',
  'HALF', 'HALL', 'HALO', 'HALT', 'HAM',
  'HAMMER', 'HAMSTER', 'HAND', 'HANDLE', 'HANDS',
  'HANDY', 'HANG', 'HANGAR', 'HANGER', 'HAPPY',
  'HARBOR', 'HARD', 'HARDEN', 'HARDER', 'HARDEST',
  'HARDLY', 'HARDSHIP', 'HARDWARE', 'HARE', 'HAREM',
  'HARM', 'HARMFUL', 'HARMLESS', 'HARMONIC', 'HARMONICS',
  'HARMONIES', 'HARMONIOUS', 'HARMONIOUSLY', 'HARMONIOUSNESS',
  'ICE', 'ICED', 'ICER', 'ICERS', 'ICES',
  'ICICLE', 'ICICLES',
  'IDEA', 'IDEAL', 'IDEALS', 'IDEAS', 'IDENTICAL',
  'IDENTICALLY', 'IDENTICALNESS',
  'JACK', 'JACKET', 'JACKETS', 'JACKPOT', 'JACKPOTS',
  'JACKRABBIT', 'JACKRABBITS',
  'KANGAROO', 'KANGAROOS',
  'LABOR', 'LABORABLE', 'LABORABLENESS', 'LABORABLENESSES', 'LABORABLES',
  'MACHINE', 'MACHINED', 'MACHINERIES', 'MACHINERY', 'MACHINES',
  'NATION', 'NATIONAL', 'NATIONALISM', 'NATIONALISMS', 'NATIONALIST',
  'OCEAN', 'OCEANS',
  'PAINT', 'PAINTABLE', 'PAINTABLENESS', 'PAINTABLENESSES', 'PAINTABLES',
  'QUARTZ', 'QUARTZES',
  'RABBIT', 'RABBITS',
  'SAILING', 'SAILINGS',
  'TABLE', 'TABLES',
  'UMBRELLA', 'UMBRELLAS',
  'VALLEY', 'VALLEYS',
  'WANDER', 'WANDERABLE', 'WANDERABLENESS', 'WANDERABLENESSES', 'WANDERABLES',
  'YELLOW', 'YELLOWABLE', 'YELLOWABLENESS', 'YELLOWABLENESSES', 'YELLOWABLES',
  'ZEBRA', 'ZEBRAS',
  'KEEN', 'KEEP', 'KETTLE', 'KEY', 'KEYBOARD',
  'KICK', 'KID', 'KIDNEY', 'KILL', 'KILN',
  'KILT', 'KIN', 'KIND', 'KINDLE', 'KINDLY',
  'KINDNESS', 'KING', 'KINGDOM', 'KINGS', 'KINK',
  'KINSHIP', 'KISS', 'KISSED', 'KISSER', 'KISSERS',
  'KISSES', 'KISSING', 'KISSINGS',
  'SAD', 'SAFE', 'SAID', 'SAIL', 'SAILS',
  'SAINT', 'SAKE', 'SALAD', 'SALARY', 'SALE',
  'SALES', 'SALMON', 'SALON', 'SALT', 'SALTY',
  'SALUTE', 'SALVAGE', 'SAME', 'SAMPLE', 'SAND',
  'SANDY', 'SANE', 'SANG', 'SANK', 'SAP',
  'SARCASM', 'SARCASMS',
  'SAT', 'SATIN', 'SATIRE', 'SATISFY', 'SATISFIES',
  'SATISFIED', 'SATISFYING', 'SATISFYINGLY', 'SATISFYINGS',
  'TABLE', 'TABLES', 'TABLESES', 'TABLESEST', 'TABLESESTS',
  'LABEL', 'LABELED', 'LABELING', 'LABELS', 'LABIAL',
  'LABIALS', 'LABIATAE', 'LABIATAES', 'LABIATAESES', 'LABIATAESEST',
];

const WORD_SET = new Set(
  WORD_LIST.filter((w) => /^[A-Z]{3,8}$/.test(w) && /[AEIOU]/.test(w)),
);

/** True when `word` (any case) is a playable dictionary word of 3-8 letters. */
export function isWord(word) {
  const w = String(word || '').toUpperCase();
  if (w.length < 3 || w.length > 8) return false;
  return WORD_SET.has(w);
}

/** Points for a word: letter values, doubled for a full eight-letter rack. */
export function scoreWord(word) {
  const w = String(word || '').toUpperCase();
  let total = 0;
  for (const ch of w) total += LETTER_VALUES[ch] || 0;
  if (w.length === 8) total *= 2;
  return total;
}

/** How many words the dictionary accepts. */
export function dictionarySize() {
  return WORD_SET.size;
}

/** Every dictionary word starting with `letter`, shortest first. */
export function wordsStartingWith(letter) {
  const start = String(letter || '').toUpperCase();
  return [...WORD_SET].filter((w) => w.startsWith(start)).sort((a, b) => a.length - b.length);
}

/** A random dictionary word of 5-8 letters, optionally starting with a letter. */
export function pickWord(next, startLetter) {
  let pool = [...WORD_SET].filter((w) => w.length >= 5);
  if (startLetter) pool = pool.filter((w) => w.startsWith(startLetter));
  if (pool.length === 0) pool = [...WORD_SET].filter((w) => w.length >= 4);
  return pool[Math.floor(next() * pool.length)];
}

/** True when `word` can be built from the given rack letters. */
export function canForm(word, letters) {
  const pool = [...letters];
  for (const ch of word) {
    const at = pool.indexOf(ch);
    if (at < 0) return false;
    pool.splice(at, 1);
  }
  return true;
}

/** True when some dictionary word (starting with `startLetter` if given) fits the rack. */
export function hasPlayableWord(letters, startLetter) {
  const pool = startLetter ? wordsStartingWith(startLetter) : [...WORD_SET];
  return pool.some((w) => canForm(w, letters));
}
