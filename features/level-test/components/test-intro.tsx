import { BookOpen, Headphones, ShieldAlert, SpellCheck } from 'lucide-react';

import BackLink from '@/components/common/back-link';
import { AppLink } from '@/features/app/app-mode';
import TestStart from '@/features/level-test/components/test-start';
import { isLevel, LEVEL_ORDER, LEVELS } from '@/features/level-test/levels';
import { cn } from '@/lib/utils';

type Props = {
  level: string | null;
  questionCount: number;
  storageKey: string;
};

const PARTS = [
  {
    icon: SpellCheck,
    title: 'Part 1 · Grammar & Vocabulary',
    detail: 'Multiple choice and drag-and-drop word bank questions.',
  },
  {
    icon: BookOpen,
    title: 'Part 2 · Reading Comprehension',
    detail: 'Short passages with questions on meaning and detail.',
  },
  {
    icon: Headphones,
    title: 'Part 3 · Listening Comprehension',
    detail: 'Short spoken clips you can replay before answering.',
  },
];

export default function TestIntro({ level, questionCount, storageKey }: Props) {
  const currentLevel = isLevel(level) ? level : null;
  const current = currentLevel ? LEVELS[currentLevel] : null;
  const currentIndex = currentLevel ? LEVEL_ORDER.indexOf(currentLevel) : -1;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-7 pb-14">
      <BackLink href="/" label="Home" />

      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold text-primary">
          Step 1 of 3 · Overview
        </p>
        <h1 className="font-serif text-4xl leading-tight font-medium tracking-tight text-balance text-foreground sm:text-5xl">
          {current ? 'Check your level' : 'Find your English level'}
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground">
          {current ? (
            <>
              Your level now is{' '}
              <span className="font-semibold text-foreground">
                {current.name} ({current.cefr})
              </span>
              . Complete the three parts below to see how far you have come.
            </>
          ) : (
            `${questionCount} questions across three parts, about 15 minutes. Make sure your sound is turned on for Part 3.`
          )}
        </p>
      </header>

      <ul className="surface-card flex flex-col overflow-hidden">
        {PARTS.map(({ icon: Icon, title, detail }) => (
          <li
            key={title}
            className="surface-row flex items-center gap-3.5 px-5 py-4"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-secondary text-primary">
              <Icon className="size-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{detail}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Bilingual No-AI Honesty Warning */}
      <section
        aria-label="Important test rule"
        className="flex flex-col gap-3 rounded-2xl border border-warning/35 bg-warning/10 p-5"
      >
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-warning uppercase">
          <ShieldAlert className="size-4 shrink-0" aria-hidden />
          Important · Vacib Qeyd
        </div>

        <p className="text-sm leading-relaxed text-foreground">
          <strong>Take this test completely on your own.</strong> Do not use AI,
          translators, or outside help. If you use AI, your result will reflect
          the AI&apos;s level—not yours—and you will miss the chance to know
          your true level and get the right study materials.
        </p>

        <p className="border-t border-warning/20 pt-3 text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">
            Testi tamamilə özünüz, heç bir kömək olmadan işləyin.
          </strong>{' '}
          Süni intellekt (AI), tərcüməçi və ya kənar köməkdən istifadə etməyin.
          Əks halda nəticə sizin yox, AI-ın səviyyəsini göstərəcək və həqiqi
          səviyyənizi öyrənə bilməyəcəksiniz.
        </p>
      </section>

      {currentLevel && (
        <section className="surface-card flex flex-col gap-3.5 p-5">
          <p className="text-xs font-semibold text-muted-foreground">
            Where you are now
          </p>

          <ol className="grid grid-cols-4 gap-2">
            {LEVEL_ORDER.map((lvl, idx) => {
              const info = LEVELS[lvl];
              const isCurrent = idx === currentIndex;
              const isPassed = idx < currentIndex;

              return (
                <li key={lvl} className="flex min-w-0 flex-col gap-1.5">
                  <span
                    aria-hidden
                    className={cn(
                      'h-1.5 rounded-full',
                      isCurrent || isPassed ? 'bg-primary' : 'bg-muted',
                    )}
                  />
                  <span
                    className={cn(
                      'truncate text-xs',
                      isCurrent
                        ? 'font-semibold text-foreground'
                        : 'text-muted-foreground',
                    )}
                  >
                    {info.name}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {info.cefr}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <div className="flex flex-col gap-2.5 pt-1">
        <TestStart storageKey={storageKey} isRetake={Boolean(current)} />

        <AppLink
          href="/"
          className="flex h-11 w-full touch-manipulation items-center justify-center rounded-xl px-6 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          Not now
        </AppLink>
      </div>
    </div>
  );
}
