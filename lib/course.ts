import rawCourseData from "@/data/course-data.json";
import type { Category, CourseData, Lesson, Level, Section, Skill } from "@/data/types";

const courseData = rawCourseData as CourseData;

export const LEVEL_ORDER: Level[] = ["co-ban", "trung-cap", "nang-cao"];

export const LEVEL_LABELS: Record<Level, string> = {
  "co-ban": "Cơ bản",
  "trung-cap": "Trung cấp",
  "nang-cao": "Nâng cao",
};

export const SKILL_LABELS: Record<Skill, string> = {
  "tu-vung": "Từ vựng",
  "ngu-phap": "Ngữ pháp",
  "phat-am": "Phát âm",
};

export function getAllCategories(): Category[] {
  return courseData.categories;
}

export function getCategory(categorySlug: string): Category | undefined {
  return courseData.categories.find((c) => c.slug === categorySlug);
}

export function getLesson(
  categorySlug: string,
  lessonSlug: string
): { category: Category; lesson: Lesson } | undefined {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const lesson = category.lessons.find((l) => l.slug === lessonSlug);
  if (!lesson) return undefined;
  return { category, lesson };
}

export function getSection(
  categorySlug: string,
  lessonSlug: string,
  sectionSlug: string
): { category: Category; lesson: Lesson; section: Section } | undefined {
  const found = getLesson(categorySlug, lessonSlug);
  if (!found) return undefined;
  const section = found.lesson.sections.find((s) => s.slug === sectionSlug);
  if (!section) return undefined;
  return { ...found, section };
}

export function getAdjacentSections(
  categorySlug: string,
  lessonSlug: string,
  sectionSlug: string
): { prev: Section | null; next: Section | null } {
  const found = getLesson(categorySlug, lessonSlug);
  if (!found) return { prev: null, next: null };
  const index = found.lesson.sections.findIndex((s) => s.slug === sectionSlug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? found.lesson.sections[index - 1] : null,
    next: index < found.lesson.sections.length - 1 ? found.lesson.sections[index + 1] : null,
  };
}

export function groupCategoriesByLevel(): { level: Level; categories: Category[] }[] {
  return LEVEL_ORDER.map((level) => ({
    level,
    categories: courseData.categories
      .filter((c) => c.level === level)
      .sort((a, b) => a.order - b.order),
  }));
}

export function countSections(lessons: Lesson[]): number {
  return lessons.reduce((sum, lesson) => sum + lesson.sections.length, 0);
}

export function getAllSectionIds(lessons: Lesson[]): string[] {
  return lessons.flatMap((lesson) => lesson.sections.map((s) => s.id));
}
