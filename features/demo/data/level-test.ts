import { ID } from './ids';

type Item = {
  prompt: string;
  level: TestLevel;
  section: TestSection;
  questionType?: TestQuestionType;
  passage?: string | null;
  audioUrl?: string | null;
  wordBank?: string[];
  correctSentence?: string;
  options?: string[];
  correct?: number;
};

const SECTION_ORDER: readonly TestSection[] = [
  'grammar',
  'reading',
  'listening',
];

const SECTION_LABELS: Record<TestSection, string> = {
  grammar: 'Grammar & Vocabulary',
  reading: 'Reading Comprehension',
  listening: 'Listening Comprehension',
};

const ITEMS: Item[] = [
  {
    prompt: 'She ___ a teacher.',
    level: 'beginner',
    section: 'grammar',
    options: ['is', 'are', 'am', 'be'],
    correct: 0,
  },
  {
    prompt: 'Put the words in the right order to make a question.',
    level: 'beginner',
    section: 'grammar',
    questionType: 'word_bank',
    wordBank: ['you', 'Where', 'live', 'do', '?'],
    correctSentence: 'Where do you live ?',
  },
  {
    prompt: 'There ___ two cafés on my street.',
    level: 'beginner',
    section: 'grammar',
    options: ['is', 'be', 'are', 'has'],
    correct: 2,
  },
  {
    prompt: 'We ___ to Gəncə last summer.',
    level: 'elementary',
    section: 'grammar',
    options: ['go', 'gone', 'have gone', 'went'],
    correct: 3,
  },
  {
    prompt: 'This bag is ___ than that one.',
    level: 'elementary',
    section: 'grammar',
    options: ['heavier', 'more heavy', 'heavyer', 'most heavy'],
    correct: 0,
  },
  {
    prompt: "I've lived here ___ 2019.",
    level: 'intermediate',
    section: 'grammar',
    options: ['for', 'since', 'from', 'during'],
    correct: 1,
  },
  {
    prompt: 'If it rains, we ___ at home.',
    level: 'intermediate',
    section: 'grammar',
    options: ['stayed', 'would stay', 'will stay', 'stay will'],
    correct: 2,
  },
  {
    prompt: 'Had I known, I ___ earlier.',
    level: 'advanced',
    section: 'grammar',
    options: ['would come', 'will have come', 'would have come', 'came'],
    correct: 2,
  },
  {
    prompt: 'When does the library close on Saturday?',
    level: 'beginner',
    section: 'reading',
    passage:
      'Notice: The library is open Monday to Friday from 9:00 AM to 6:00 PM. On Saturdays it closes at 2:00 PM. It is closed on Sundays.',
    options: ['At 2:00 PM', 'At 6:00 PM', 'At 9:00 AM', 'It is closed all day'],
    correct: 0,
  },
  {
    prompt: 'Why did David continue cycling to work?',
    level: 'intermediate',
    section: 'reading',
    passage:
      'Last summer, David decided to cycle to work instead of driving. At first, the twenty-minute ride felt tiring. After two weeks, however, he noticed he had more energy and saved money on fuel.',
    options: [
      'He felt more energetic and spent less on fuel.',
      'His car broke down permanently.',
      'The ride took less than five minutes.',
      'His office moved closer to his house.',
    ],
    correct: 0,
  },
  {
    prompt: 'How much does the blue notebook cost?',
    level: 'beginner',
    section: 'listening',
    passage:
      'Excuse me, how much is this blue notebook? It is four dollars and fifty cents.',
    options: ['$4.50', '$5.40', '$14.50', '$4.15'],
    correct: 0,
  },
  {
    prompt: 'When will the website launch now?',
    level: 'intermediate',
    section: 'listening',
    passage:
      'We originally planned to launch the website on Monday, but the design team asked for two extra days to test it on mobile screens.',
    options: ['Wednesday', 'Monday', 'Saturday', 'Next month'],
    correct: 0,
  },
];

const QUESTIONS: TestQuestion[] = ITEMS.map((item, q) => ({
  id: ID.question(q + 1),
  prompt: item.prompt,
  level: item.level,
  section: item.section,
  questionType: item.questionType ?? 'mcq',
  passage: item.passage ?? null,
  audioUrl: item.audioUrl ?? null,
  wordBank: item.wordBank ?? [],
  options: (item.options ?? []).map((text, o) => ({
    id: ID.option(q + 1, o + 1),
    text,
  })),
}));

const SECTION_GROUPS: QuestionSectionGroup[] = SECTION_ORDER.map((sec) => ({
  section: sec,
  label: SECTION_LABELS[sec],
  items: QUESTIONS.map((question, index) => ({ question, index })).filter(
    ({ question }) => question.section === sec,
  ),
})).filter((group) => group.items.length > 0);

export const DEMO_QUIZ: {
  quizId: string;
  questions: TestQuestion[];
  sectionGroups: QuestionSectionGroup[];
} = {
  quizId: ID.quiz,
  questions: QUESTIONS,
  sectionGroups: SECTION_GROUPS,
};

const CORRECT_OPTIONS = new Set(
  ITEMS.flatMap((item, q) =>
    typeof item.correct === 'number'
      ? [ID.option(q + 1, item.correct + 1)]
      : [],
  ),
);

const CORRECT_SENTENCES = new Map(
  ITEMS.flatMap((item, q) =>
    item.correctSentence
      ? [[ID.question(q + 1), item.correctSentence.trim().toLowerCase()]]
      : [],
  ),
);

function normalizeSentence(value: string) {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

// The same bands the database uses for the real test
export function scoreDemoTest(answers: TestAnswer[]) {
  const answered = new Map(answers.map((a) => [a.questionId, a]));
  const total = DEMO_QUIZ.questions.length;
  const score = DEMO_QUIZ.questions.filter((question) => {
    const ans = answered.get(question.id);
    if (!ans) return false;
    if (question.questionType === 'word_bank') {
      const expected = CORRECT_SENTENCES.get(question.id);
      return Boolean(
        expected &&
        ans.textAnswer &&
        normalizeSentence(ans.textAnswer) === expected,
      );
    }
    return CORRECT_OPTIONS.has(ans.optionId ?? '');
  }).length;

  const ratio = score / total;
  const level: TestLevel =
    ratio < 0.3
      ? 'beginner'
      : ratio < 0.55
        ? 'elementary'
        : ratio < 0.8
          ? 'intermediate'
          : 'advanced';

  return { score, total, level };
}
