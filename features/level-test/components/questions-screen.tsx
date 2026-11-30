'use client';

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  LayoutGrid,
  Loader2,
  X,
} from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';

import { useDerslyActions } from '@/features/app/actions-context';
import { useAppRouter } from '@/features/app/app-mode';
import { saveProgress, useSavedProgress } from '@/features/level-test/progress';
import { cn } from '@/lib/utils';
import ListeningPlayer from './listening-player';
import QuestionMap from './question-map';
import QuitTestDialog from './quit-test-dialog';
import ReviewScreen from './review-screen';
import WordBankInput from './word-bank-input';

interface Props {
  quizId: string;
  questions: TestQuestion[];
  sectionGroups: QuestionSectionGroup[];
  storageKey: string;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const ADVANCE_DELAY = 260;

const SECTION_LABELS: Record<TestSection, string> = {
  grammar: 'Part 1 · Grammar & Vocabulary',
  reading: 'Part 2 · Reading Comprehension',
  listening: 'Part 3 · Listening Comprehension',
};

const SECTION_ORDER: readonly TestSection[] = [
  'grammar',
  'reading',
  'listening',
];

function isQuestionAnswered(question: TestQuestion, answer?: StoredAnswer) {
  if (!answer) return false;
  if (question.questionType === 'word_bank') {
    return Array.isArray(answer.tokens) && answer.tokens.length > 0;
  }
  return Boolean(answer.optionId);
}

export default function QuestionsScreen({
  quizId,
  questions,
  sectionGroups,
  storageKey,
}: Props) {
  const { submitAttempt } = useDerslyActions();
  const router = useAppRouter();
  const searchParams = useSearchParams();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const saved = useSavedProgress(storageKey);
  const [mobileMapOpen, setMobileMapOpen] = useState(false);
  const [quitDialogOpen, setQuitDialogOpen] = useState(false);
  const [finished, setFinished] = useState(false);
  const [advancing, setAdvancing] = useState(false);
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const answers: Record<string, StoredAnswer> = {};
  if (saved && saved.quizId === quizId) {
    for (const question of questions) {
      const entry = saved.answers[question.id];
      if (entry && isQuestionAnswered(question, entry)) {
        answers[question.id] = entry;
      }
    }
  }

  const total = questions.length;
  const answeredIds = new Set(Object.keys(answers));
  const firstUnanswered = questions.findIndex((q) => !answeredIds.has(q.id));

  const rawParam = searchParams.get('q');
  const isReview = rawParam === 'review';
  const defaultIndex = firstUnanswered === -1 ? 0 : firstUnanswered;
  const parsed = Number(rawParam) - 1;
  const index =
    !isReview && Number.isInteger(parsed)
      ? Math.min(Math.max(parsed, 0), Math.max(total - 1, 0))
      : defaultIndex;

  if (total === 0) {
    return (
      <p className="mx-auto w-full max-w-lg text-base text-muted-foreground">
        The test has no questions yet. Ask your teacher.
      </p>
    );
  }

  if (finished) {
    return (
      <p
        role="status"
        className="mx-auto flex min-h-[70svh] w-full max-w-lg items-center justify-center gap-2 text-base text-muted-foreground"
      >
        <Loader2 className="size-4 animate-spin" aria-hidden />
        Working out your level
      </p>
    );
  }

  if (saved === undefined) {
    return (
      <div
        aria-busy
        className="mx-auto min-h-[70svh] w-full max-w-4xl"
        role="status"
      >
        <span className="sr-only">Loading your answers</span>
      </div>
    );
  }

  function stopAudio() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function navigateTo(step: string) {
    if (timer.current) clearTimeout(timer.current);
    stopAudio();
    setAdvancing(false);
    setMobileMapOpen(false);
    window.history.pushState({ levelTestStep: step }, '', `?q=${step}`);
    if (window.scrollY > 0) window.scrollTo({ top: 0 });
  }

  function handleConfirmQuit() {
    if (timer.current) clearTimeout(timer.current);
    stopAudio();
    saveProgress(storageKey, null);
    setQuitDialogOpen(false);
    router.replace('/');
  }

  const question = questions[index];
  const currentAnswer = question ? answers[question.id] : undefined;
  const isAnswered = question ? answeredIds.has(question.id) : false;
  const isLast = index === total - 1;

  function handleSelectOption(optionId: string) {
    if (!question || advancing || pending) return;

    setSubmitError(null);
    saveProgress(storageKey, {
      quizId,
      answers: { ...answers, [question.id]: { optionId } },
    });

    setAdvancing(true);
    timer.current = setTimeout(() => {
      setAdvancing(false);
      navigateTo(isLast ? 'review' : String(index + 2));
    }, ADVANCE_DELAY);
  }

  function handleTokensChange(tokens: string[]) {
    if (!question || pending) return;
    setSubmitError(null);
    const nextAnswers = { ...answers };
    if (tokens.length === 0) {
      delete nextAnswers[question.id];
    } else {
      nextAnswers[question.id] = { tokens };
    }
    saveProgress(storageKey, { quizId, answers: nextAnswers });
  }

  async function handleFinish() {
    if (answeredIds.size === 0 || pending) return;

    setPending(true);
    setSubmitError(null);

    const payload: TestAnswer[] = [];
    for (const q of questions) {
      const ans = answers[q.id];
      if (!ans) continue;
      if (q.questionType === 'word_bank' && ans.tokens?.length) {
        payload.push({ questionId: q.id, textAnswer: ans.tokens.join(' ') });
      } else if (ans.optionId) {
        payload.push({ questionId: q.id, optionId: ans.optionId });
      }
    }

    const result = await submitAttempt({ quizId, answers: payload });

    if (!result.success) {
      setPending(false);
      setSubmitError(
        'Your level could not be saved. Your answers are kept, so try again.',
      );
      return;
    }

    stopAudio();
    setFinished(true);
    saveProgress(storageKey, null);
    router.replace('/level-test/result');
  }

  const mapPanel = (
    <QuestionMap
      sectionGroups={sectionGroups}
      answeredIds={answeredIds}
      total={total}
      currentIndex={isReview ? null : index}
      onSelectQuestion={(targetIdx) => navigateTo(String(targetIdx + 1))}
    />
  );

  if (isReview) {
    const unansweredItems = questions
      .map((q, idx) => ({ question: q, index: idx }))
      .filter(({ question: q }) => !answeredIds.has(q.id));

    return (
      <>
        <ReviewScreen
          total={total}
          answeredCount={answeredIds.size}
          unansweredItems={unansweredItems}
          pending={pending}
          submitError={submitError}
          questionMap={mapPanel}
          onBack={() => navigateTo(String(total))}
          onJumpTo={(idx) => navigateTo(String(idx + 1))}
          onFinish={handleFinish}
          onRequestQuit={() => setQuitDialogOpen(true)}
        />
        <QuitTestDialog
          open={quitDialogOpen}
          onCancel={() => setQuitDialogOpen(false)}
          onConfirmQuit={handleConfirmQuit}
        />
      </>
    );
  }

  if (!question) return null;

  return (
    <div className="mx-auto flex min-h-[70svh] w-full max-w-4xl flex-col gap-6 pb-16">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setQuitDialogOpen(true)}
          disabled={pending}
          className="text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
        >
          Quit test
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground tabular-nums">
            Question <span className="text-foreground">{index + 1}</span> of{' '}
            {total}
          </span>

          <button
            type="button"
            onClick={() => setMobileMapOpen(true)}
            aria-label="All questions"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-input-border/80 bg-secondary/75 px-2.5 text-xs font-semibold text-foreground lg:hidden"
          >
            <LayoutGrid className="size-3.5 text-primary" aria-hidden />
            <span>Map</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {SECTION_ORDER.map((sec) => (
          <div
            key={sec}
            className={cn(
              'flex items-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors',
              question.section === sec
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border-subtle bg-card text-muted-foreground',
            )}
          >
            <span className="truncate">{SECTION_LABELS[sec]}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
        <div
          key={question.id}
          className="flex animate-in flex-col duration-200 ease-out fade-in-0"
        >
          <p className="text-xs font-semibold text-primary">
            {SECTION_LABELS[question.section]} · Question {index + 1}
          </p>

          {question.section === 'reading' && question.passage && (
            <div className="surface-card mt-3 flex flex-col gap-2 p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <BookOpen className="size-3.5 text-primary" aria-hidden />
                Read the passage
              </div>
              <p className="text-[15px] leading-relaxed text-foreground">
                {question.passage}
              </p>
            </div>
          )}

          {question.section === 'listening' && (
            <ListeningPlayer
              key={question.id}
              audioUrl={question.audioUrl}
              transcript={question.passage || question.prompt}
            />
          )}

          <h1 className="mt-4 font-serif text-3xl leading-tight font-medium tracking-tight text-balance wrap-break-word text-foreground sm:text-4xl">
            {question.prompt}
          </h1>

          {question.questionType === 'word_bank' ? (
            <WordBankInput
              wordBank={question.wordBank}
              selectedTokens={currentAnswer?.tokens ?? []}
              disabled={pending}
              onChange={handleTokensChange}
            />
          ) : (
            <div className="mt-7 flex flex-col gap-3">
              {question.options.map((option, optionIndex) => {
                const isChosen = currentAnswer?.optionId === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isChosen}
                    disabled={pending}
                    onClick={() => handleSelectOption(option.id)}
                    className={cn(
                      'flex min-h-14 w-full touch-manipulation items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left select-none',
                      'transition-[scale,background-color,border-color,color] duration-150 ease-out active:scale-[0.98]',
                      isChosen
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border-subtle bg-card text-foreground hover:border-primary/45',
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'flex size-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold',
                        isChosen
                          ? 'bg-primary-foreground/15 text-primary-foreground'
                          : 'bg-secondary text-muted-foreground',
                      )}
                    >
                      {LETTERS[optionIndex]}
                    </span>
                    <span className="min-w-0 text-base leading-snug font-medium wrap-break-word sm:text-lg">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-7 flex items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <button
              type="button"
              onClick={() => navigateTo(String(index))}
              disabled={index === 0 || pending}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Previous
            </button>

            <div className="flex items-center gap-2.5">
              {question.questionType === 'word_bank' &&
              isAnswered &&
              !isLast ? (
                <button
                  type="button"
                  onClick={() => navigateTo(String(index + 2))}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Next question
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    navigateTo(isLast ? 'review' : String(index + 2))
                  }
                  className="inline-flex h-10 items-center rounded-xl px-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {isAnswered ? (isLast ? 'Review' : 'Next') : 'Skip for now'}
                </button>
              )}

              {isLast && (
                <button
                  type="button"
                  onClick={() => navigateTo('review')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Review & finish
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              )}
            </div>
          </div>
        </div>

        <aside className="surface-card hidden p-5 lg:block">{mapPanel}</aside>
      </div>

      {mobileMapOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All questions"
          className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMapOpen(false)}
        >
          <div
            className="surface-card w-full rounded-t-2xl rounded-b-none border-x-0 border-b-0 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setMobileMapOpen(false)}
                aria-label="Close question map"
                className="flex size-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
            {mapPanel}
          </div>
        </div>
      )}

      <QuitTestDialog
        open={quitDialogOpen}
        onCancel={() => setQuitDialogOpen(false)}
        onConfirmQuit={handleConfirmQuit}
      />
    </div>
  );
}
