import type { Exercise } from "@/data/exercises";
import MultipleChoiceExercise from "@/components/MultipleChoiceExercise";
import FillBlankExercise from "@/components/FillBlankExercise";
import SpeakingExercise from "@/components/SpeakingExercise";

export default function ExerciseList({ exercises }: { exercises: Exercise[] }) {
  return (
    <div className="flex flex-col gap-4">
      {exercises.map((exercise, index) => (
        <div key={index} className="rounded-xl border border-border bg-background p-4">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Câu {index + 1}</p>
          {exercise.type === "multiple-choice" && <MultipleChoiceExercise exercise={exercise} />}
          {exercise.type === "fill-blank" && <FillBlankExercise exercise={exercise} />}
          {exercise.type === "speaking" && <SpeakingExercise exercise={exercise} />}
        </div>
      ))}
    </div>
  );
}
