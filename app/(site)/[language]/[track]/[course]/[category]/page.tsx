import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import LessonListItem from "@/components/LessonListItem";
import ProgressBadge from "@/components/ProgressBadge";
import SkillIcon from "@/components/SkillIcon";
import { LEVEL_LABELS, SKILL_LABELS, getAllSectionKeys, getCategory } from "@/lib/course";
import { getCourseMeta } from "@/lib/courses-registry";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string; category: string }>;
}): Promise<Metadata> {
  const { course, category: categorySlug } = await params;
  const category = getCategory(course, categorySlug);
  if (!category) return {};
  return { title: `${category.title} — KhoaMatGoc` };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ language: string; track: string; course: string; category: string }>;
}) {
  const { language, track, course, category: categorySlug } = await params;
  const category = getCategory(course, categorySlug);
  const courseMeta = getCourseMeta(course);
  if (!category || !courseMeta) notFound();

  const basePath = `/${language}/${track}/${course}`;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: courseMeta.title, href: basePath },
          { label: category.title },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-primary">
            <SkillIcon skill={category.skill} className="h-5.5 w-5.5" />
          </span>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {LEVEL_LABELS[category.level]} · {SKILL_LABELS[category.skill]}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">
              {category.title.replace(/^\d+\.\s*/, "")}
            </h1>
          </div>
        </div>
        <ProgressBadge sectionIds={getAllSectionKeys(course, category.slug, category.lessons)} />
      </div>

      <div className="flex flex-col gap-3">
        {category.lessons.map((lesson) => (
          <LessonListItem
            key={lesson.slug}
            basePath={basePath}
            courseSlug={course}
            categorySlug={category.slug}
            lesson={lesson}
          />
        ))}
      </div>
    </div>
  );
}
