"use client";

import type { SpeakingExercise as SpeakExercise } from "@/data/exercises";

export default function SpeakingExercise({ exercise }: { exercise: SpeakExercise }) {
  function playSample() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(exercise.targetText);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">{exercise.instruction}</p>
      <div className="flex items-center gap-2">
        <p className="text-lg font-semibold text-foreground">{exercise.targetText}</p>
        <button
          type="button"
          onClick={playSample}
          aria-label="Nghe phát âm mẫu"
          title="Nghe phát âm mẫu"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-primary hover:bg-accent-soft"
        >
          🔊
        </button>
      </div>
      <p className="text-xs text-muted-foreground">Bấm loa để nghe mẫu, sau đó tự đọc theo và so sánh.</p>
    </div>
  );
}
