import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div
      aria-busy
      className="mx-auto flex min-h-[70svh] w-full max-w-4xl flex-col gap-6 pb-16"
    >
      <span role="status" className="sr-only">
        Loading the test
      </span>

      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-28" />
      </div>

      {/* 3-Part Section Strip */}
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((index) => (
          <Skeleton key={index} className="h-9 rounded-xl" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
        {/* Question Area */}
        <div className="flex flex-col">
          <Skeleton className="h-3.5 w-44" />
          <Skeleton className="mt-3 h-9 w-full" />
          <Skeleton className="mt-2 h-9 w-2/3" />

          <div className="mt-7 flex flex-col gap-3">
            {['w-2/5', 'w-1/3', 'w-1/2', 'w-1/4'].map((width) => (
              <div
                key={width}
                className="flex min-h-14 items-center gap-3.5 rounded-2xl border border-border-subtle bg-card px-4 py-3.5"
              >
                <Skeleton className="size-7 shrink-0 rounded-lg" />
                <Skeleton className={`h-5 ${width}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Sidebar Map */}
        <div className="surface-card hidden flex-col gap-4 p-5 lg:flex">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: 15 }, (_, idx) => (
              <Skeleton key={idx} className="h-9 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
