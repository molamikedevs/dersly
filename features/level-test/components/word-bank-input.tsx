'use client';

import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

type Props = {
  wordBank: string[];
  selectedTokens: string[];
  disabled?: boolean;
  onChange: (tokens: string[]) => void;
};

export default function WordBankInput({
  wordBank,
  selectedTokens,
  disabled = false,
  onChange,
}: Props) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const remainingTokens = [...wordBank];
  for (const used of selectedTokens) {
    const pos = remainingTokens.indexOf(used);
    if (pos !== -1) remainingTokens.splice(pos, 1);
  }

  function addToken(word: string) {
    if (disabled) return;
    onChange([...selectedTokens, word]);
  }

  function removeTokenAt(idx: number) {
    if (disabled) return;
    const next = [...selectedTokens];
    next.splice(idx, 1);
    onChange(next);
  }

  return (
    <div className="mt-6 flex flex-col gap-4">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (dragIndex === null) return;
          const token = remainingTokens[dragIndex];
          if (token) addToken(token);
          setDragIndex(null);
        }}
        className="flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-border bg-secondary/40 p-4 transition-colors"
      >
        {selectedTokens.length === 0 ? (
          <span className="text-sm text-muted-foreground">
            Drag words here or tap them below to build your sentence
          </span>
        ) : (
          selectedTokens.map((word, idx) => (
            <button
              key={`${word}-${idx}`}
              type="button"
              disabled={disabled}
              onClick={() => removeTokenAt(idx)}
              className="inline-flex h-10 items-center rounded-xl border border-primary bg-primary px-3.5 text-sm font-semibold text-primary-foreground shadow-xs transition-transform active:scale-95"
            >
              {word}
            </button>
          ))
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {remainingTokens.map((word, idx) => (
          <button
            key={`${word}-${idx}`}
            type="button"
            disabled={disabled}
            draggable={!disabled}
            onDragStart={() => setDragIndex(idx)}
            onDragEnd={() => setDragIndex(null)}
            onClick={() => addToken(word)}
            className="inline-flex h-10 cursor-grab items-center rounded-xl border border-border-subtle bg-card px-3.5 text-sm font-medium text-foreground shadow-2xs transition-colors hover:border-primary/50 active:scale-95 active:cursor-grabbing"
          >
            {word}
          </button>
        ))}
      </div>

      {selectedTokens.length > 0 && (
        <div>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onChange([])}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Clear sentence
          </button>
        </div>
      )}
    </div>
  );
}
