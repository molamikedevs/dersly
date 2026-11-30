type TestLevel = 'beginner' | 'elementary' | 'intermediate' | 'advanced';
type TestSection = 'grammar' | 'reading' | 'listening';
type TestQuestionType = 'mcq' | 'word_bank';

type LevelCopy = {
  name: string;
  cefr: string;
  summary: string;
  canDo: string[];
  next: string;
};

type TestQuestion = {
  id: string;
  prompt: string;
  level: TestLevel;
  section: TestSection;
  questionType: TestQuestionType;
  passage: string | null;
  audioUrl: string | null;
  wordBank: string[];
  options: { id: string; text: string }[];
};

type StoredAnswer = {
  optionId?: string;
  tokens?: string[];
};

type TestAnswer = {
  questionId: string;
  optionId?: string;
  textAnswer?: string;
};

type SectionBreakdown = {
  section: TestSection;
  label: string;
  correct: number;
  total: number;
};

type RecommendedMaterial = {
  id: string;
  title: string;
  kind: string;
  level: string | null;
};

type QuestionSectionGroup = {
  section: TestSection;
  label: string;
  items: { question: TestQuestion; index: number }[];
};
