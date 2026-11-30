'use client';

import { AlertTriangle } from 'lucide-react';

type Props = {
  open: boolean;
  onCancel: () => void;
  onConfirmQuit: () => void;
};

export default function QuitTestDialog({
  open,
  onCancel,
  onConfirmQuit,
}: Props) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quit-test-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="surface-card flex w-full max-w-md flex-col gap-5 p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-destructive-subtle text-destructive-subtle-foreground">
            <AlertTriangle className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col gap-1.5">
            <h2
              id="quit-test-title"
              className="text-base font-semibold text-foreground"
            >
              Are you sure you want to quit?
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              If you leave now, your answers and progress will{' '}
              <span className="font-semibold text-foreground">not</span> be
              saved, and you will have to start the test over from the
              beginning.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-input-border/80 bg-secondary px-4 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Continue test
          </button>
          <button
            type="button"
            onClick={onConfirmQuit}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-destructive px-4 text-sm font-semibold text-destructive-foreground transition-colors hover:bg-destructive/90"
          >
            Yes, quit test
          </button>
        </div>
      </div>
    </div>
  );
}
