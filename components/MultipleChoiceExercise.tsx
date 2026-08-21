"use client";

import { useState } from "react";
import type { MultipleChoiceExercise as MCExercise } from "@/data/exercises";

export default function MultipleChoiceExercise({ exercise }: { exercise: MCExercise }) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      <p className="font-medium text-foreground">{exercise.question}</p>
      <div className="flex flex-col gap-2">
        {exercise.options.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = index === exercise.answerIndex;
          let stateClass = "border-border hover:border-primary/40 hover:bg-surface";
          if (selected !== null) {
            if (isCorrect) stateClass = "border-success/40 bg-success-soft text-success";
            else if (isSelected) stateClass = "border-red-300 bg-red-50 text-red-700";
            else stateClass = "border-border opacity-60";
          }
          return (
            <button
              key={index}
              type="button"
              disabled={selected !== null}
              onClick={() => setSelected(index)}
              className={`rounded-md border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default ${stateClass}`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
