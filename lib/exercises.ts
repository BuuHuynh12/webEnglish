import rawExerciseData from "@/data/exercises-data.json";
import type { LessonExerciseSet } from "@/data/exercises";

const exerciseData = rawExerciseData as LessonExerciseSet[];

export function getExercisesForLesson(
  courseSlug: string,
  categorySlug: string,
  lessonSlug: string
): LessonExerciseSet | undefined {
  return exerciseData.find(
    (set) =>
      set.courseSlug === courseSlug &&
      set.categorySlug === categorySlug &&
      set.lessonSlug === lessonSlug
  );
}
