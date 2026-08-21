import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import LessonListItem from "@/components/LessonListItem";
import ProgressBadge from "@/components/ProgressBadge";
import { LEVEL_LABELS, SKILL_LABELS, getAllCategories, getAllSectionIds, getCategory } from "@/lib/course";

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) return {};
  return { title: `${category.title} — KhoaMatGoc` };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: category.title },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-black/60 dark:text-white/60">
            {LEVEL_LABELS[category.level]} · {SKILL_LABELS[category.skill]}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            {category.title.replace(/^\d+\.\s*/, "")}
          </h1>
        </div>
        <ProgressBadge sectionIds={getAllSectionIds(category.lessons)} />
      </div>

      <div className="flex flex-col gap-3">
        {category.lessons.map((lesson) => (
          <LessonListItem key={lesson.slug} categorySlug={category.slug} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
