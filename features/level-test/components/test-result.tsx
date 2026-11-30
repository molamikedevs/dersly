import { ArrowUpRight, BookOpen, Check, ChevronRight } from 'lucide-react';

import { AppLink } from '@/features/app/app-mode';
import { isLevel, LEVEL_ORDER, LEVELS } from '@/features/level-test/levels';
import { cn } from '@/lib/utils';

type Props = {
  score: number;
  total: number;
  level: TestLevel;
  previousLevel?: string | null;
  breakdown?: SectionBreakdown[];
  materials?: RecommendedMaterial[];
};

export default function TestResult({
  score,
  total,
  level,
  previousLevel,
  breakdown = [],
  materials = [],
}: Props) {
  const copy = LEVELS[level];
  const position = LEVEL_ORDER.indexOf(level);
  const prevLevel = isLevel(previousLevel) ? previousLevel : null;
  const improved =
    prevLevel !== null && LEVEL_ORDER.indexOf(prevLevel) < position;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-7 pb-14">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold text-primary">
          Step 3 of 3 · Result
        </p>
        <h1 className="font-serif text-5xl leading-none font-medium tracking-tight wrap-break-word text-foreground sm:text-6xl">
          {copy.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          Roughly {copy.cefr} on the European scale (CEFR)
        </p>
      </header>

      {/* Score & 3-Skill Breakdown Card */}
      <section className="surface-card flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-muted-foreground tabular-nums">
            Your score ·{' '}
            <span className="font-semibold text-foreground">
              {score} of {total} correct
            </span>
          </p>

          {improved && prevLevel && (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <ArrowUpRight className="size-3.5" aria-hidden />
              Up from {LEVELS[prevLevel].name}
            </span>
          )}
        </div>

        <ol aria-label="The four levels" className="grid grid-cols-4 gap-2">
          {LEVEL_ORDER.map((name, index) => (
            <li key={name} className="flex min-w-0 flex-col gap-1.5">
              <span
                aria-hidden
                className={cn(
                  'h-1.5 rounded-full',
                  index <= position ? 'bg-primary' : 'bg-muted',
                )}
              />
              <span
                className={cn(
                  'truncate text-xs',
                  index === position
                    ? 'font-semibold text-foreground'
                    : 'text-muted-foreground',
                )}
              >
                {LEVELS[name].name}
              </span>
            </li>
          ))}
        </ol>

        {breakdown.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-border-subtle pt-4">
            <p className="text-xs font-semibold text-muted-foreground">
              Skill breakdown
            </p>
            {breakdown.map((row) => {
              const pct = row.total > 0 ? (row.correct / row.total) * 100 : 0;

              return (
                <div
                  key={row.section}
                  className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-3 text-xs"
                >
                  <span className="truncate font-medium text-foreground">
                    {row.label}
                  </span>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-right font-semibold text-foreground tabular-nums">
                    {row.correct} of {row.total}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* What you can do now */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          What you can do now
        </h2>
        <ul className="surface-card flex flex-col overflow-hidden">
          {copy.canDo.map((item) => (
            <li
              key={item}
              className="surface-row flex items-start gap-3 px-5 py-3.5"
            >
              <Check
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden
              />
              <span className="text-sm leading-snug text-foreground">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* What to work on next + Recommended materials */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          What to work on next
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {copy.next}
        </p>

        {materials.length > 0 && (
          <ul className="surface-card mt-1 flex flex-col overflow-hidden">
            {materials.map((item) => (
              <li key={item.id} className="surface-row">
                <AppLink
                  href={`/materials?level=${level}`}
                  className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-accent/35"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-secondary text-primary">
                      <BookOpen className="size-3.5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {item.kind} · {copy.name}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                </AppLink>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex flex-col gap-2.5 pt-2">
        <AppLink
          href={`/materials?level=${level}`}
          className="flex h-12 w-full touch-manipulation items-center justify-center rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground transition-[scale,background-color] duration-150 hover:bg-primary/90 active:scale-[0.97]"
        >
          See materials for your level
        </AppLink>
        <AppLink
          href="/"
          className="flex h-11 w-full touch-manipulation items-center justify-center rounded-xl px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Back to home
        </AppLink>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Your teacher sees this result. You can take the test again any time.
      </p>
    </div>
  );
}
