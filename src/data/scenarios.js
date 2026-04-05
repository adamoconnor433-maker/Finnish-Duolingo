/**
 * Scenarios & Lessons — SISU Finnish
 *
 * Learning is organised into real-world scenarios.
 * Each scenario contains ordered lessons.
 * Each lesson contains phrase IDs and exercise configs.
 *
 * Exercise types:
 *   'intro'          — Show phrase card; user taps to reveal meaning
 *   'listen_select'  — Hear audio; choose correct translation (4 options)
 *   'build_sentence' — Arrange word tiles in correct order
 *   'translate_type' — Read Finnish; type English translation
 *   'match_pairs'    — Match Finnish ↔ English pairs
 *   'pronunciation'  — See phrase; tap to hear; repeat slowly
 */

export const scenarios = [
  {
    id: 'greetings',
    title: 'Greetings',
    subtitle: 'Your first words',
    icon: '👋',
    color: '#1B5E8A',
    description: 'Learn how to say hello, goodbye, and ask how someone is doing.',
    unlocked: true,
    order: 1,
    lessons: [
      {
        id: 'greet_l1',
        scenarioId: 'greetings',
        title: 'Hello & Goodbye',
        subtitle: 'Start every conversation',
        phraseIds: ['greet_01', 'greet_02', 'greet_07', 'greet_06'],
        exercises: [
          { type: 'intro', phraseId: 'greet_01' },
          { type: 'intro', phraseId: 'greet_02' },
          { type: 'listen_select', phraseId: 'greet_01', distractors: ['greet_02', 'greet_07', 'ess_01'] },
          { type: 'intro', phraseId: 'greet_07' },
          { type: 'intro', phraseId: 'greet_06' },
          { type: 'listen_select', phraseId: 'greet_07', distractors: ['greet_06', 'greet_01', 'greet_02'] },
          { type: 'build_sentence', phraseId: 'greet_06', words: ['Nähdään', '!', 'Hei', 'hei'], answer: ['Hei', 'hei'] },
          { type: 'match_pairs', phraseIds: ['greet_01', 'greet_02', 'greet_07', 'greet_06'] },
        ],
        order: 1,
        xp: 15,
      },
      {
        id: 'greet_l2',
        scenarioId: 'greetings',
        title: 'Time of Day',
        subtitle: 'Morning, afternoon, evening',
        phraseIds: ['greet_03', 'greet_04', 'greet_05'],
        exercises: [
          { type: 'intro', phraseId: 'greet_03' },
          { type: 'intro', phraseId: 'greet_04' },
          { type: 'intro', phraseId: 'greet_05' },
          { type: 'listen_select', phraseId: 'greet_03', distractors: ['greet_04', 'greet_05', 'greet_01'] },
          { type: 'listen_select', phraseId: 'greet_05', distractors: ['greet_03', 'greet_04', 'greet_02'] },
          { type: 'build_sentence', phraseId: 'greet_03', words: ['huomenta', 'Hyvää', 'iltaa', 'päivää'], answer: ['Hyvää', 'huomenta'] },
          { type: 'build_sentence', phraseId: 'greet_05', words: ['Hyvää', 'iltaa', 'huomenta', 'päivää'], answer: ['Hyvää', 'iltaa'] },
          { type: 'match_pairs', phraseIds: ['greet_03', 'greet_04', 'greet_05'] },
        ],
        order: 2,
        xp: 15,
      },
      {
        id: 'greet_l3',
        scenarioId: 'greetings',
        title: 'How Are You?',
        subtitle: 'Ask and answer',
        phraseIds: ['greet_08', 'greet_09'],
        exercises: [
          { type: 'intro', phraseId: 'greet_08' },
          { type: 'intro', phraseId: 'greet_09' },
          { type: 'listen_select', phraseId: 'greet_08', distractors: ['greet_09', 'intro_01', 'ess_07'] },
          { type: 'build_sentence', phraseId: 'greet_09', words: ['kiitos', 'Olen', 'hyvin', 'voit'], answer: ['Olen', 'hyvin', 'kiitos'] },
          { type: 'translate_type', phraseId: 'greet_08' },
          { type: 'match_pairs', phraseIds: ['greet_08', 'greet_09', 'greet_01', 'greet_07'] },
        ],
        order: 3,
        xp: 20,
      },
    ],
  },

  {
    id: 'introductions',
    title: 'Introductions',
    subtitle: 'Meet someone new',
    icon: '🤝',
    color: '#27AE60',
    description: 'Say your name, ask where someone is from, make a great first impression.',
    unlocked: false,
    unlockAfter: 'greetings',
    order: 2,
    lessons: [
      {
        id: 'intro_l1',
        scenarioId: 'introductions',
        title: 'What is Your Name?',
        subtitle: 'The basics of meeting',
        phraseIds: ['intro_01', 'intro_02', 'intro_03'],
        exercises: [
          { type: 'intro', phraseId: 'intro_01' },
          { type: 'intro', phraseId: 'intro_02' },
          { type: 'intro', phraseId: 'intro_03' },
          { type: 'listen_select', phraseId: 'intro_01', distractors: ['intro_02', 'greet_08', 'ess_07'] },
          { type: 'build_sentence', phraseId: 'intro_02', words: ['nimeni', 'on', 'Minun', 'sinun'], answer: ['Minun', 'nimeni', 'on'] },
          { type: 'translate_type', phraseId: 'intro_03' },
          { type: 'match_pairs', phraseIds: ['intro_01', 'intro_02', 'intro_03', 'greet_06'] },
        ],
        order: 1,
        xp: 20,
      },
      {
        id: 'intro_l2',
        scenarioId: 'introductions',
        title: 'Where Are You From?',
        subtitle: 'Countries and origins',
        phraseIds: ['intro_04', 'intro_05'],
        exercises: [
          { type: 'intro', phraseId: 'intro_04' },
          { type: 'intro', phraseId: 'intro_05' },
          { type: 'listen_select', phraseId: 'intro_05', distractors: ['intro_01', 'greet_08', 'ess_07'] },
          { type: 'build_sentence', phraseId: 'intro_04', words: ['Olen', 'suomalainen', 'nimeni', 'kotoisin'], answer: ['Olen', 'suomalainen'] },
          { type: 'translate_type', phraseId: 'intro_05' },
        ],
        order: 2,
        xp: 20,
      },
    ],
  },

  {
    id: 'cafe',
    title: 'At a Café',
    subtitle: 'Order like a local',
    icon: '☕',
    color: '#8B4513',
    description: 'Order coffee, ask prices, and navigate everyday café situations in Finnish.',
    unlocked: false,
    unlockAfter: 'introductions',
    order: 3,
    lessons: [
      {
        id: 'cafe_l1',
        scenarioId: 'cafe',
        title: 'Ordering',
        subtitle: 'Coffee and basics',
        phraseIds: ['cafe_01', 'cafe_02', 'ess_01'],
        exercises: [
          { type: 'intro', phraseId: 'ess_01' },
          { type: 'intro', phraseId: 'cafe_01' },
          { type: 'intro', phraseId: 'cafe_02' },
          { type: 'listen_select', phraseId: 'cafe_01', distractors: ['cafe_02', 'cafe_03', 'ess_01'] },
          { type: 'build_sentence', phraseId: 'cafe_01', words: ['kiitos', 'kahvi', 'Yksi', 'kaksi'], answer: ['Yksi', 'kahvi', 'kiitos'] },
          { type: 'translate_type', phraseId: 'cafe_02' },
          { type: 'match_pairs', phraseIds: ['cafe_01', 'cafe_02', 'ess_01', 'ess_02'] },
        ],
        order: 1,
        xp: 25,
      },
      {
        id: 'cafe_l2',
        scenarioId: 'cafe',
        title: 'Finding Your Way',
        subtitle: 'Polite requests',
        phraseIds: ['cafe_03', 'cafe_04', 'ess_03'],
        exercises: [
          { type: 'intro', phraseId: 'ess_03' },
          { type: 'intro', phraseId: 'cafe_03' },
          { type: 'intro', phraseId: 'cafe_04' },
          { type: 'listen_select', phraseId: 'cafe_04', distractors: ['cafe_03', 'ess_03', 'intro_05'] },
          { type: 'build_sentence', phraseId: 'cafe_04', words: ['Anteeksi', 'on', 'WC?', 'missä'], answer: ['Anteeksi', 'missä', 'on', 'WC?'] },
          { type: 'translate_type', phraseId: 'cafe_03' },
        ],
        order: 2,
        xp: 25,
      },
    ],
  },

  {
    id: 'essentials',
    title: 'Essential Phrases',
    subtitle: 'Survive anywhere',
    icon: '🔑',
    color: '#8E44AD',
    description: 'Yes, no, sorry, I don\'t understand — the phrases every beginner needs immediately.',
    unlocked: false,
    unlockAfter: 'greetings',
    order: 4,
    lessons: [
      {
        id: 'ess_l1',
        scenarioId: 'essentials',
        title: 'Yes, No & Thank You',
        subtitle: 'The foundation',
        phraseIds: ['ess_01', 'ess_02', 'ess_03', 'ess_04', 'ess_05'],
        exercises: [
          { type: 'intro', phraseId: 'ess_04' },
          { type: 'intro', phraseId: 'ess_05' },
          { type: 'intro', phraseId: 'ess_01' },
          { type: 'intro', phraseId: 'ess_02' },
          { type: 'intro', phraseId: 'ess_03' },
          { type: 'listen_select', phraseId: 'ess_04', distractors: ['ess_05', 'ess_01', 'greet_01'] },
          { type: 'listen_select', phraseId: 'ess_01', distractors: ['ess_02', 'ess_03', 'ess_04'] },
          { type: 'match_pairs', phraseIds: ['ess_01', 'ess_02', 'ess_03', 'ess_04', 'ess_05'] },
        ],
        order: 1,
        xp: 15,
      },
      {
        id: 'ess_l2',
        scenarioId: 'essentials',
        title: "When You're Lost",
        subtitle: 'Communication lifelines',
        phraseIds: ['ess_06', 'ess_07', 'ess_08'],
        exercises: [
          { type: 'intro', phraseId: 'ess_06' },
          { type: 'intro', phraseId: 'ess_07' },
          { type: 'intro', phraseId: 'ess_08' },
          { type: 'listen_select', phraseId: 'ess_06', distractors: ['ess_07', 'ess_08', 'greet_08'] },
          { type: 'translate_type', phraseId: 'ess_07' },
          { type: 'build_sentence', phraseId: 'ess_06', words: ['En', 'ymmärrä', 'puhutko', 'kiitos'], answer: ['En', 'ymmärrä'] },
          { type: 'match_pairs', phraseIds: ['ess_06', 'ess_07', 'ess_08', 'ess_03'] },
        ],
        order: 2,
        xp: 20,
      },
    ],
  },
];

// Flat list of all lessons
export const allLessons = scenarios.flatMap((s) => s.lessons);

// Get a scenario by ID
export function getScenario(id) {
  return scenarios.find((s) => s.id === id);
}

// Get a lesson by ID
export function getLesson(id) {
  return allLessons.find((l) => l.id === id);
}

// Get all lessons for a scenario
export function getLessonsForScenario(scenarioId) {
  return allLessons.filter((l) => l.scenarioId === scenarioId);
}

// Compute which scenarios should be unlocked based on completed lessons
export function computeUnlockedScenarios(completedLessonIds) {
  const completedScenarioIds = new Set(
    allLessons
      .filter((l) => completedLessonIds.includes(l.id))
      .map((l) => l.scenarioId)
  );

  // A scenario is unlocked if ALL its lessons have been completed
  const fullyCompleted = scenarios
    .filter((s) => s.lessons.every((l) => completedLessonIds.includes(l.id)))
    .map((s) => s.id);

  return scenarios.map((s) => ({
    ...s,
    unlocked:
      s.unlocked ||
      (s.unlockAfter ? fullyCompleted.includes(s.unlockAfter) : false),
    completed: s.lessons.every((l) => completedLessonIds.includes(l.id)),
    progress: s.lessons.filter((l) => completedLessonIds.includes(l.id)).length / s.lessons.length,
  }));
}
