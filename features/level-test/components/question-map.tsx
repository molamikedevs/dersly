import { cn } from '@/lib/utils';

type Props = {
  sectionGroups: QuestionSectionGroup[];
  answeredIds: Set<string>;
  total: number;
  currentIndex: number | null;
  onSelectQuestion: (index: number) => void;
};

export default function QuestionMap({
  sectionGroups,
  answeredIds,
  total,
  currentIndex,
  onSelectQuestion,
}: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-foreground">All questions</h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {answeredIds.size} of {total} answered
        </span>
      </div>

      <div className="flex flex-col gap-4">
        {sectionGroups.map((group) => (
          <div key={group.section} className="flex flex-col gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              {group.label}
            </p>

            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
              {group.items.map(({ question, index }) => {
                const done = answeredIds.has(question.id);
                const isCurrent = currentIndex === index;

                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => onSelectQuestion(index)}
                    aria-label={`Question ${index + 1}${done ? ', answered' : ''}`}
                    className={cn(
                      'flex h-9 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors',
                      isCurrent
                        ? 'border-primary bg-background text-primary ring-2 ring-primary/35'
                        : done
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border-subtle bg-secondary/60 text-muted-foreground hover:border-primary/45 hover:text-foreground',
                    )}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-border-subtle pt-3 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-xs bg-primary" aria-hidden />
          Answered
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-xs border border-border bg-secondary"
            aria-hidden
          />
          Not yet
        </span>
        {currentIndex !== null && (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-xs border-2 border-primary bg-background"
              aria-hidden
            />
            You are here
          </span>
        )}
      </div>
    </div>
  );
}
