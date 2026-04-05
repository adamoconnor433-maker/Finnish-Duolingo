/**
 * Finnish phrase library — SISU
 *
 * Pronunciation guide conventions:
 *   ä  = like 'a' in "cat"
 *   ö  = like 'u' in "burn" (rounded)
 *   Double vowels (aa, ee, ii, oo, uu, ää, öö) = held longer (~twice as long)
 *   Double consonants (tt, kk, pp, ll, ss) = held longer
 *   Stress is ALWAYS on the first syllable
 *   Syllable breaks shown with · dots
 *   Stressed syllable shown in CAPS in phonetic guide
 */

export const phrases = {
  // ─── SCENARIO 1: Greetings ──────────────────────────────────────────────────
  greet_01: {
    id: 'greet_01',
    finnish: 'Hei',
    english: 'Hi / Hello',
    pronunciation: 'HEY',
    phonetic: '[hey]',
    syllables: ['Hei'],
    audioKey: 'hei',
    category: 'greetings',
    difficulty: 1,
    notes: 'The most universal Finnish greeting. Used in any situation.',
    wordBreakdown: [{ word: 'Hei', meaning: 'Hi' }],
  },

  greet_02: {
    id: 'greet_02',
    finnish: 'Moi',
    english: 'Hey (informal)',
    pronunciation: 'MOY',
    phonetic: '[moy]',
    syllables: ['Moi'],
    audioKey: 'moi',
    category: 'greetings',
    difficulty: 1,
    notes: 'Casual and friendly. Common among friends and in shops.',
    wordBreakdown: [{ word: 'Moi', meaning: 'Hey' }],
  },

  greet_03: {
    id: 'greet_03',
    finnish: 'Hyvää huomenta',
    english: 'Good morning',
    pronunciation: 'HÜ·vää HUO·men·ta',
    phonetic: '[hüh-vää hoo-oh-men-ta]',
    syllables: ['Hy', 'vää', 'huo', 'men', 'ta'],
    audioKey: 'hyvaa_huomenta',
    category: 'greetings',
    difficulty: 2,
    notes: '"Hyvää" means "good" (in this grammatical form). "Huomenta" means morning.',
    wordBreakdown: [
      { word: 'Hyvää', meaning: 'good' },
      { word: 'huomenta', meaning: 'morning' },
    ],
  },

  greet_04: {
    id: 'greet_04',
    finnish: 'Hyvää päivää',
    english: 'Good day / Good afternoon',
    pronunciation: 'HÜ·vää PÄI·vää',
    phonetic: '[hüh-vää pay-vää]',
    syllables: ['Hy', 'vää', 'päi', 'vää'],
    audioKey: 'hyvaa_paivaa',
    category: 'greetings',
    difficulty: 2,
    notes: 'Slightly formal greeting for daytime. "Päivää" means day.',
    wordBreakdown: [
      { word: 'Hyvää', meaning: 'good' },
      { word: 'päivää', meaning: 'day' },
    ],
  },

  greet_05: {
    id: 'greet_05',
    finnish: 'Hyvää iltaa',
    english: 'Good evening',
    pronunciation: 'HÜ·vää IL·taa',
    phonetic: '[hüh-vää il-taa]',
    syllables: ['Hy', 'vää', 'il', 'taa'],
    audioKey: 'hyvaa_iltaa',
    category: 'greetings',
    difficulty: 2,
    notes: '"Iltaa" means evening. Notice the pattern: Hyvää + time of day.',
    wordBreakdown: [
      { word: 'Hyvää', meaning: 'good' },
      { word: 'iltaa', meaning: 'evening' },
    ],
  },

  greet_06: {
    id: 'greet_06',
    finnish: 'Nähdään!',
    english: 'See you!',
    pronunciation: 'NÄH·dään',
    phonetic: '[näh-dään]',
    syllables: ['Näh', 'dään'],
    audioKey: 'nahdaan',
    category: 'greetings',
    difficulty: 2,
    notes: 'Lit: "We will be seen." The double ä and double n are held longer.',
    wordBreakdown: [{ word: 'Nähdään', meaning: 'we will see each other' }],
  },

  greet_07: {
    id: 'greet_07',
    finnish: 'Hei hei',
    english: 'Bye bye',
    pronunciation: 'HEY hey',
    phonetic: '[hey hey]',
    syllables: ['Hei', 'hei'],
    audioKey: 'hei_hei',
    category: 'greetings',
    difficulty: 1,
    notes: 'The most natural way to say goodbye in Finnish. Friendly and warm.',
    wordBreakdown: [{ word: 'Hei hei', meaning: 'bye bye' }],
  },

  greet_08: {
    id: 'greet_08',
    finnish: 'Kuinka voit?',
    english: 'How are you?',
    pronunciation: 'KUIN·ka VOIT',
    phonetic: '[koo-in-ka voit]',
    syllables: ['Kuin', 'ka', 'voit'],
    audioKey: 'kuinka_voit',
    category: 'greetings',
    difficulty: 3,
    notes: '"Kuinka" = how. "Voit" = you feel/can (from verb voida).',
    wordBreakdown: [
      { word: 'Kuinka', meaning: 'how' },
      { word: 'voit', meaning: 'you are / you feel' },
    ],
  },

  greet_09: {
    id: 'greet_09',
    finnish: 'Olen hyvin, kiitos',
    english: "I'm fine, thank you",
    pronunciation: 'O·len HÜ·vin, KII·tos',
    phonetic: '[oh-len hüh-vin, kee-tos]',
    syllables: ['O', 'len', 'hy', 'vin', 'kii', 'tos'],
    audioKey: 'olen_hyvin_kiitos',
    category: 'greetings',
    difficulty: 2,
    notes: '"Olen" = I am. "Hyvin" = well. "Kiitos" = thank you.',
    wordBreakdown: [
      { word: 'Olen', meaning: 'I am' },
      { word: 'hyvin', meaning: 'well / fine' },
      { word: 'kiitos', meaning: 'thank you' },
    ],
  },

  // ─── SCENARIO 2: Introductions ──────────────────────────────────────────────
  intro_01: {
    id: 'intro_01',
    finnish: 'Mikä sinun nimesi on?',
    english: 'What is your name?',
    pronunciation: 'MI·kä SI·nun NI·me·si on',
    phonetic: '[mee-kä see-noon nee-meh-see on]',
    syllables: ['Mi', 'kä', 'si', 'nun', 'ni', 'me', 'si', 'on'],
    audioKey: 'mika_sinun_nimesi_on',
    category: 'introductions',
    difficulty: 3,
    notes: '"Mikä" = what. "Sinun nimesi" = your name. "On" = is.',
    wordBreakdown: [
      { word: 'Mikä', meaning: 'what' },
      { word: 'sinun', meaning: 'your' },
      { word: 'nimesi', meaning: 'name' },
      { word: 'on', meaning: 'is' },
    ],
  },

  intro_02: {
    id: 'intro_02',
    finnish: 'Minun nimeni on…',
    english: 'My name is…',
    pronunciation: 'MI·nun NI·me·ni on',
    phonetic: '[mee-noon nee-meh-nee on]',
    syllables: ['Mi', 'nun', 'ni', 'me', 'ni', 'on'],
    audioKey: 'minun_nimeni_on',
    category: 'introductions',
    difficulty: 3,
    notes: '"Minun" = my. "Nimeni" = my name. Pattern mirrors "your name" — just swap minun/sinun.',
    wordBreakdown: [
      { word: 'Minun', meaning: 'my' },
      { word: 'nimeni', meaning: 'my name' },
      { word: 'on', meaning: 'is' },
    ],
  },

  intro_03: {
    id: 'intro_03',
    finnish: 'Hauska tutustua!',
    english: 'Nice to meet you!',
    pronunciation: 'HAUS·ka TU·tus·tua',
    phonetic: '[hows-ka too-toos-too-ah]',
    syllables: ['Haus', 'ka', 'tu', 'tus', 'tu', 'a'],
    audioKey: 'hauska_tutustua',
    category: 'introductions',
    difficulty: 3,
    notes: 'Lit: "Fun to get acquainted." A warm, natural response after introductions.',
    wordBreakdown: [
      { word: 'Hauska', meaning: 'fun / nice' },
      { word: 'tutustua', meaning: 'to get acquainted' },
    ],
  },

  intro_04: {
    id: 'intro_04',
    finnish: 'Olen suomalainen',
    english: "I'm Finnish",
    pronunciation: 'O·len SUO·ma·lai·nen',
    phonetic: '[oh-len soo-oh-ma-lai-nen]',
    syllables: ['O', 'len', 'suo', 'ma', 'lai', 'nen'],
    audioKey: 'olen_suomalainen',
    category: 'introductions',
    difficulty: 3,
    notes: '"Olen" = I am. "-lainen" suffix creates nationalities in Finnish.',
    wordBreakdown: [
      { word: 'Olen', meaning: 'I am' },
      { word: 'suomalainen', meaning: 'Finnish (person)' },
    ],
  },

  intro_05: {
    id: 'intro_05',
    finnish: 'Mistä olet kotoisin?',
    english: 'Where are you from?',
    pronunciation: 'MIS·tä O·let KO·toi·sin',
    phonetic: '[mis-tä oh-let koh-toy-sin]',
    syllables: ['Mis', 'tä', 'o', 'let', 'ko', 'toi', 'sin'],
    audioKey: 'mista_olet_kotoisin',
    category: 'introductions',
    difficulty: 4,
    notes: '"Mistä" = from where. "Olet" = you are. "Kotoisin" = originally from.',
    wordBreakdown: [
      { word: 'Mistä', meaning: 'from where' },
      { word: 'olet', meaning: 'you are' },
      { word: 'kotoisin', meaning: 'originally from' },
    ],
  },

  // ─── SCENARIO 3: At a café ──────────────────────────────────────────────────
  cafe_01: {
    id: 'cafe_01',
    finnish: 'Yksi kahvi, kiitos',
    english: 'One coffee, please',
    pronunciation: 'ÜK·si KAH·vi, KII·tos',
    phonetic: '[üh-k-see kah-vee, kee-tos]',
    syllables: ['Yk', 'si', 'kah', 'vi', 'kii', 'tos'],
    audioKey: 'yksi_kahvi_kiitos',
    category: 'cafe',
    difficulty: 2,
    notes: '"Yksi" = one. "Kahvi" = coffee. "Kiitos" = please/thank you. K is common in Finnish numbers and items.',
    wordBreakdown: [
      { word: 'Yksi', meaning: 'one' },
      { word: 'kahvi', meaning: 'coffee' },
      { word: 'kiitos', meaning: 'please / thank you' },
    ],
  },

  cafe_02: {
    id: 'cafe_02',
    finnish: 'Paljonko se maksaa?',
    english: 'How much does it cost?',
    pronunciation: 'PAL·jon·ko se MAK·saa',
    phonetic: '[pal-yon-koh seh mak-saa]',
    syllables: ['Pal', 'jon', 'ko', 'se', 'mak', 'saa'],
    audioKey: 'paljonko_se_maksaa',
    category: 'cafe',
    difficulty: 3,
    notes: '"Paljonko" = how much. "Se" = it. "Maksaa" = costs.',
    wordBreakdown: [
      { word: 'Paljonko', meaning: 'how much' },
      { word: 'se', meaning: 'it' },
      { word: 'maksaa', meaning: 'costs' },
    ],
  },

  cafe_03: {
    id: 'cafe_03',
    finnish: 'Haluaisin vettä, kiitos',
    english: "I'd like some water, please",
    pronunciation: 'HA·lu·ai·sin VET·tä, KII·tos',
    phonetic: '[ha-loo-ai-sin vet-tä, kee-tos]',
    syllables: ['Ha', 'lu', 'ai', 'sin', 'vet', 'tä', 'kii', 'tos'],
    audioKey: 'haluaisin_vetta_kiitos',
    category: 'cafe',
    difficulty: 4,
    notes: '"Haluaisin" = I would like (polite conditional). "Vettä" = water (partitive case — small amount).',
    wordBreakdown: [
      { word: 'Haluaisin', meaning: 'I would like' },
      { word: 'vettä', meaning: 'water (some)' },
      { word: 'kiitos', meaning: 'please' },
    ],
  },

  cafe_04: {
    id: 'cafe_04',
    finnish: 'Anteeksi, missä on WC?',
    english: 'Excuse me, where is the toilet?',
    pronunciation: 'AN·teek·si, MIS·sä on VEH·SEH',
    phonetic: '[an-teek-see, mis-sä on veh-seh]',
    syllables: ['An', 'teek', 'si', 'mis', 'sä', 'on', 'WC'],
    audioKey: 'anteeksi_missa_on_wc',
    category: 'cafe',
    difficulty: 3,
    notes: '"Anteeksi" = excuse me / sorry. "Missä on" = where is.',
    wordBreakdown: [
      { word: 'Anteeksi', meaning: 'excuse me' },
      { word: 'missä on', meaning: 'where is' },
      { word: 'WC', meaning: 'toilet / bathroom' },
    ],
  },

  // ─── SCENARIO 4: Essentials ──────────────────────────────────────────────────
  ess_01: {
    id: 'ess_01',
    finnish: 'Kiitos',
    english: 'Thank you',
    pronunciation: 'KII·tos',
    phonetic: '[kee-tos]',
    syllables: ['Kii', 'tos'],
    audioKey: 'kiitos',
    category: 'essentials',
    difficulty: 1,
    notes: 'The long "ii" sound distinguishes this from a similar shorter sound. Essential word!',
    wordBreakdown: [{ word: 'Kiitos', meaning: 'thank you' }],
  },

  ess_02: {
    id: 'ess_02',
    finnish: 'Ole hyvä',
    english: "You're welcome",
    pronunciation: 'O·le HÜ·vä',
    phonetic: '[oh-leh hüh-vä]',
    syllables: ['O', 'le', 'hy', 'vä'],
    audioKey: 'ole_hyva',
    category: 'essentials',
    difficulty: 2,
    notes: '"Ole" = be (imperative). "Hyvä" = good. Lit: "Be good." Also means "here you go" when handing something.',
    wordBreakdown: [
      { word: 'Ole', meaning: 'be' },
      { word: 'hyvä', meaning: 'good' },
    ],
  },

  ess_03: {
    id: 'ess_03',
    finnish: 'Anteeksi',
    english: 'Sorry / Excuse me',
    pronunciation: 'AN·teek·si',
    phonetic: '[an-teek-see]',
    syllables: ['An', 'teek', 'si'],
    audioKey: 'anteeksi',
    category: 'essentials',
    difficulty: 2,
    notes: 'Doubles as both "sorry" and "excuse me." Double k is held a beat longer.',
    wordBreakdown: [{ word: 'Anteeksi', meaning: 'sorry / excuse me' }],
  },

  ess_04: {
    id: 'ess_04',
    finnish: 'Kyllä',
    english: 'Yes',
    pronunciation: 'KÜL·lä',
    phonetic: '[küh-llä]',
    syllables: ['Kyl', 'lä'],
    audioKey: 'kylla',
    category: 'essentials',
    difficulty: 1,
    notes: 'Formal "yes." In speech, Finns also use "joo" (like English "yeah").',
    wordBreakdown: [{ word: 'Kyllä', meaning: 'yes' }],
  },

  ess_05: {
    id: 'ess_05',
    finnish: 'Ei',
    english: 'No',
    pronunciation: 'EI',
    phonetic: '[ay]',
    syllables: ['Ei'],
    audioKey: 'ei',
    category: 'essentials',
    difficulty: 1,
    notes: '"Ei" also functions as the negation verb. "Ei ole" = is not.',
    wordBreakdown: [{ word: 'Ei', meaning: 'no / not' }],
  },

  ess_06: {
    id: 'ess_06',
    finnish: 'En ymmärrä',
    english: "I don't understand",
    pronunciation: 'EN ÜM·mär·rä',
    phonetic: '[en üm-mär-rä]',
    syllables: ['En', 'ym', 'mär', 'rä'],
    audioKey: 'en_ymmarra',
    category: 'essentials',
    difficulty: 3,
    notes: '"En" = I don\'t (negation). "Ymmärrä" = understand. Double m and double r both held longer.',
    wordBreakdown: [
      { word: 'En', meaning: "I don't" },
      { word: 'ymmärrä', meaning: 'understand' },
    ],
  },

  ess_07: {
    id: 'ess_07',
    finnish: 'Puhutko englantia?',
    english: 'Do you speak English?',
    pronunciation: 'PU·hut·ko ENG·lan·ti·a',
    phonetic: '[poo-hoot-koh eng-lan-tee-ah]',
    syllables: ['Pu', 'hut', 'ko', 'eng', 'lan', 'ti', 'a'],
    audioKey: 'puhutko_englantia',
    category: 'essentials',
    difficulty: 4,
    notes: '"Puhutko" = do you speak (from puhua = to speak). "-ko" turns a statement into a yes/no question.',
    wordBreakdown: [
      { word: 'Puhutko', meaning: 'do you speak' },
      { word: 'englantia', meaning: 'English (partitive)' },
    ],
  },

  ess_08: {
    id: 'ess_08',
    finnish: 'Apua!',
    english: 'Help!',
    pronunciation: 'A·pu·a',
    phonetic: '[ah-poo-ah]',
    syllables: ['A', 'pu', 'a'],
    audioKey: 'apua',
    category: 'essentials',
    difficulty: 2,
    notes: 'Emergency word. Clear, easy to remember.',
    wordBreakdown: [{ word: 'Apua', meaning: 'help (partitive — "some help")' }],
  },
};

// Convenience export: array form
export const phraseList = Object.values(phrases);

// Get phrases by category
export function getPhrasesByCategory(category) {
  return phraseList.filter((p) => p.category === category);
}

// Get phrases by IDs
export function getPhrasesByIds(ids) {
  return ids.map((id) => phrases[id]).filter(Boolean);
}
