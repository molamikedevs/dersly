import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div
      aria-busy
      className="mx-auto flex w-full max-w-xl flex-col gap-7 pb-14"
    >
      <span role="status" className="sr-only">
        Loading the level test
      </span>

      <Skeleton className="h-4 w-16" />

      <div className="flex flex-col gap-2">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-11 w-72 max-w-full sm:h-12" />
        <Skeleton className="mt-1 h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>

      <div className="surface-card flex flex-col overflow-hidden">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="surface-row flex items-center gap-3.5 px-5 py-4"
          >
            <Skeleton className="size-9 shrink-0 rounded-xl" />
            <div className="flex flex-1 flex-col gap-1.5">
              <Skeleton className="h-4 w-48 max-w-full" />
              <Skeleton className="h-3 w-64 max-w-full" />
            </div>
          </div>
        ))}
      </div>

      <Skeleton className="h-4 w-5/6" />

      <div className="flex flex-col gap-2.5 pt-1">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="mx-auto h-9 w-24 rounded-xl" />
      </div>
    </div>
  );
}
