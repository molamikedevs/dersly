import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div
      aria-busy
      className="mx-auto flex w-full max-w-xl flex-col gap-7 pb-14"
    >
      <span role="status" className="sr-only">
        Loading your result
      </span>

      <div className="flex flex-col gap-2">
        <Skeleton className="h-3.5 w-28" />
        <Skeleton className="h-14 w-64 max-w-full sm:h-16" />
        <Skeleton className="h-4 w-56" />
      </div>

      {/* Score & 3-Skill Breakdown Card */}
      <div className="surface-card flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-5 w-28 rounded-full" />
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <Skeleton className="h-1.5 rounded-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border-subtle pt-4">
          <Skeleton className="h-3.5 w-24" />
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-3"
            >
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-1.5 rounded-full" />
              <Skeleton className="ml-auto h-3.5 w-10" />
            </div>
          ))}
        </div>
      </div>

      {/* What you can do now */}
      <div className="flex flex-col gap-3">
        <Skeleton className="h-6 w-44" />
        <div className="surface-card flex flex-col overflow-hidden">
          {['w-4/5', 'w-3/4'].map((width) => (
            <div key={width} className="surface-row px-5 py-3.5">
              <Skeleton className={`h-4 ${width}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pt-2">
        <Skeleton className="h-12 w-full rounded-xl" />
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
    </div>
  );
}
