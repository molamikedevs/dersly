'use client';

import { Headphones, Pause, Play, Volume2 } from 'lucide-react';
import { useRef, useState } from 'react';

import { cn } from '@/lib/utils';

type Props = {
  audioUrl: string | null;
  transcript: string;
};

export default function ListeningPlayer({ audioUrl, transcript }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slowSpeed, setSlowSpeed] = useState(false);
  const [playCount, setPlayCount] = useState(0);

  function handleToggle() {
    if (audioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.playbackRate = slowSpeed ? 0.8 : 1;
        void audioRef.current.play();
        setIsPlaying(true);
        setPlayCount((c) => c + 1);
      }
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(transcript);
      utterance.lang = 'en-US';
      utterance.rate = slowSpeed ? 0.78 : 0.98;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
      setPlayCount((c) => c + 1);
    }
  }

  function handleToggleSpeed() {
    const nextSlow = !slowSpeed;
    setSlowSpeed(nextSlow);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSlow ? 0.8 : 1;
    }
  }

  return (
    <div className="surface-card mt-3 flex flex-wrap items-center justify-between gap-3 p-4">
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onEnded={() => setIsPlaying(false)}
          preload="metadata"
        />
      )}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleToggle}
          className="flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {isPlaying ? (
            <>
              <Pause className="size-4" aria-hidden />
              Pause audio
            </>
          ) : (
            <>
              <Play className="size-4" aria-hidden />
              {playCount > 0 ? 'Play again' : 'Listen to clip'}
            </>
          )}
        </button>

        <div className="flex flex-col">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
            <Headphones className="size-3.5 text-primary" aria-hidden />
            Audio clip
          </span>
          <span className="text-[11px] text-muted-foreground">
            {playCount === 0
              ? 'Tap play and listen carefully'
              : `Played ${playCount} ${playCount === 1 ? 'time' : 'times'}`}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleToggleSpeed}
        className={cn(
          'inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors',
          slowSpeed
            ? 'border-primary/40 bg-primary/10 text-primary'
            : 'border-border-subtle bg-secondary text-muted-foreground hover:text-foreground',
        )}
      >
        <Volume2 className="size-3.5" aria-hidden />
        {slowSpeed ? '0.8× Slow' : '1.0× Normal'}
      </button>
    </div>
  );
}
