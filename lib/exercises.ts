import rawExerciseData from "@/data/exercises-data.json";
import type { LessonExerciseSet } from "@/data/exercises";

const exerciseData = rawExerciseData as LessonExerciseSet[];

export function getExercisesForLesson(
  categorySlug: string,
  lessonSlug: string
): LessonExerciseSet | undefined {
  return exerciseData.find(
    (set) => set.categorySlug === categorySlug && set.lessonSlug === lessonSlug
  );
}

export function getAllExerciseLessonKeys(): { categorySlug: string; lessonSlug: string }[] {
  return exerciseData.map(({ categorySlug, lessonSlug }) => ({ categorySlug, lessonSlug }));
}
