export interface MultipleChoiceExercise {
  type: "multiple-choice";
  question: string;
  options: string[];
  answerIndex: number;
}

export interface FillBlankExercise {
  type: "fill-blank";
  prompt: string;
  answer: string;
  hint?: string;
}

export interface SpeakingExercise {
  type: "speaking";
  instruction: string;
  targetText: string;
}

export type Exercise = MultipleChoiceExercise | FillBlankExercise | SpeakingExercise;

export interface LessonExerciseSet {
  courseSlug: string;
  categorySlug: string;
  lessonSlug: string;
  exercises: Exercise[];
}
