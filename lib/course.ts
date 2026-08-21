import rawCourseData from "@/data/course-data.json";
import type {
  Category,
  CourseData,
  Lesson,
  Level,
  PublicCategory,
  PublicLesson,
  Section,
  Skill,
} from "@/data/types";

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

export interface PlanItem {
  step: number;
  category: Category;
  lesson: Lesson;
}

/** Interleaves each level's categories lesson-by-lesson (vocab 1, grammar 1, pronunciation 1, vocab 2, ...). */
export function getLearningPlan(categories: Category[]): PlanItem[] {
  const sorted = [...categories].sort((a, b) => a.order - b.order);
  const lessonLists = sorted.map((c) => [...c.lessons].sort((a, b) => a.order - b.order));
  const maxLen = Math.max(0, ...lessonLists.map((l) => l.length));

  const plan: PlanItem[] = [];
  let step = 1;
  for (let i = 0; i < maxLen; i++) {
    for (let ci = 0; ci < sorted.length; ci++) {
      const lesson = lessonLists[ci][i];
      if (lesson) plan.push({ step: step++, category: sorted[ci], lesson });
    }
  }
  return plan;
}

export interface PublicPlanItem {
  step: number;
  category: PublicCategory;
  lesson: PublicLesson;
}

/** Same interleaving as getLearningPlan, for the Drive-ID-free public tree. */
export function getPublicLearningPlan(categories: PublicCategory[]): PublicPlanItem[] {
  const sorted = [...categories].sort((a, b) => a.order - b.order);
  const lessonLists = sorted.map((c) => [...c.lessons].sort((a, b) => a.order - b.order));
  const maxLen = Math.max(0, ...lessonLists.map((l) => l.length));

  const plan: PublicPlanItem[] = [];
  let step = 1;
  for (let i = 0; i < maxLen; i++) {
    for (let ci = 0; ci < sorted.length; ci++) {
      const lesson = lessonLists[ci][i];
      if (lesson) plan.push({ step: step++, category: sorted[ci], lesson });
    }
  }
  return plan;
}

export function countSections(lessons: Lesson[]): number {
  return lessons.reduce((sum, lesson) => sum + lesson.sections.length, 0);
}

/** Progress-tracking key — deliberately NOT the Drive file id, so it's safe to send to the browser everywhere. */
export function sectionKey(categorySlug: string, lessonSlug: string, sectionSlug: string): string {
  return `${categorySlug}/${lessonSlug}/${sectionSlug}`;
}

export function getAllSectionKeys(categorySlug: string, lessons: Lesson[]): string[] {
  return lessons.flatMap((lesson) =>
    lesson.sections.map((s) => sectionKey(categorySlug, lesson.slug, s.slug))
  );
}

/** Drive-ID-free course tree, safe to pass into client components on every page (e.g. the nav sidebar). */
export function getPublicNavGroups(): { level: Level; categories: PublicCategory[] }[] {
  return groupCategoriesByLevel().map((group) => ({
    level: group.level,
    categories: group.categories.map((category) => ({
      slug: category.slug,
      title: category.title,
      order: category.order,
      level: category.level,
      skill: category.skill,
      lessons: category.lessons.map((lesson) => ({
        slug: lesson.slug,
        title: lesson.title,
        order: lesson.order,
        sections: lesson.sections.map((section) => ({
          slug: section.slug,
          title: section.title,
          order: section.order,
          key: sectionKey(category.slug, lesson.slug, section.slug),
        })),
      })),
    })),
  }));
}
