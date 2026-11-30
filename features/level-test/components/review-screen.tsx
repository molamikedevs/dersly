import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

type Props = {
  total: number;
  answeredCount: number;
  unansweredItems: { question: TestQuestion; index: number }[];
  pending: boolean;
  submitError: string | null;
  questionMap: ReactNode;
  onBack: () => void;
  onJumpTo: (index: number) => void;
  onFinish: () => void;
  onRequestQuit: () => void;
};

const SECTION_SHORT: Record<TestSection, string> = {
  grammar: 'Grammar & Vocabulary',
  reading: 'Reading',
  listening: 'Listening',
};

export default function ReviewScreen({
  total,
  answeredCount,
  unansweredItems,
  pending,
  submitError,
  questionMap,
  onBack,
  onJumpTo,
  onFinish,
  onRequestQuit,
}: Props) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-7 pb-16">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          disabled={pending}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to questions
        </button>

        <button
          type="button"
          onClick={onRequestQuit}
          disabled={pending}
          className="text-xs font-medium text-muted-foreground transition-colors hover:text-destructive"
        >
          Quit test
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold text-primary">Review</p>
            <h1 className="font-serif text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl">
              Check before you finish
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              You answered {answeredCount} of {total} questions. Empty answers
              count as wrong, so a guess is better than nothing.
            </p>
          </header>

          {unansweredItems.length > 0 && (
            <section className="surface-card flex flex-col overflow-hidden">
              <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3.5">
                <h2 className="text-sm font-semibold text-foreground">
                  Still empty
                </h2>
                <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-semibold text-warning tabular-nums">
                  {unansweredItems.length}
                </span>
              </div>

              <ul className="flex flex-col">
                {unansweredItems.map(({ question, index }) => (
                  <li
                    key={question.id}
                    className="surface-row flex items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Question {index + 1} · {SECTION_SHORT[question.section]}
                      </p>
                      <p className="mt-0.5 truncate font-serif text-base font-medium text-foreground">
                        {question.prompt}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpTo(index)}
                      className="inline-flex h-9 shrink-0 items-center rounded-lg border border-input-border/80 bg-secondary/75 px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/45 hover:bg-accent"
                    >
                      Answer it
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {submitError && (
            <p
              role="alert"
              className="flex gap-3 rounded-xl bg-destructive-subtle px-4 py-3 text-sm text-destructive-subtle-foreground"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
              {submitError}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={onFinish}
              disabled={pending || answeredCount === 0}
              className="flex h-12 w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground transition-[scale,background-color] duration-150 hover:bg-primary/90 active:scale-[0.97] disabled:opacity-50"
            >
              {pending && (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              )}
              {pending ? 'Working out your level…' : 'See my level'}
            </button>

            <p className="text-center text-xs text-muted-foreground">
              After this, your answers are final.
            </p>
          </div>
        </div>

        <aside className="surface-card p-5">{questionMap}</aside>
      </div>
    </div>
  );
}
