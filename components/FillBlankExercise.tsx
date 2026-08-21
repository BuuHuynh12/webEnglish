"use client";

import { useState } from "react";
import type { FillBlankExercise as FBExercise } from "@/data/exercises";

export default function FillBlankExercise({ exercise }: { exercise: FBExercise }) {
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);

  const isCorrect = value.trim().toLowerCase() === exercise.answer.trim().toLowerCase();
  const parts = exercise.prompt.split("___");

  function check() {
    if (value.trim().length === 0) return;
    setChecked(true);
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="font-medium text-foreground">
        {parts[0]}
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setChecked(false);
          }}
          onKeyDown={(e) => e.key === "Enter" && check()}
          disabled={checked && isCorrect}
          className={`mx-1 w-32 rounded-md border px-2 py-1 text-sm ${
            checked
              ? isCorrect
                ? "border-success/40 bg-success-soft text-success"
                : "border-red-300 bg-red-50 text-red-700"
              : "border-border"
          }`}
        />
        {parts[1]}
      </p>
      {exercise.hint && !checked && (
        <p className="text-xs text-muted-foreground">Gợi ý: {exercise.hint}</p>
      )}
      {checked && !isCorrect && (
        <p className="text-xs text-muted-foreground">
          Đáp án đúng: <span className="font-medium text-foreground">{exercise.answer}</span>
        </p>
      )}
      {!checked && (
        <button
          type="button"
          onClick={check}
          className="w-fit rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-surface"
        >
          Kiểm tra
        </button>
      )}
    </div>
  );
}
