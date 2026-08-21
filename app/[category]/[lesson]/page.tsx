import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionListItem from "@/components/SectionListItem";
import ProgressBadge from "@/components/ProgressBadge";
import { getAllCategories, getLesson } from "@/lib/course";

export function generateStaticParams() {
  return getAllCategories().flatMap((category) =>
    category.lessons.map((lesson) => ({ category: category.slug, lesson: lesson.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; lesson: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(categorySlug, lessonSlug);
  if (!found) return {};
  return { title: `${found.lesson.title} — ${found.category.title} — KhoaMatGoc` };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ category: string; lesson: string }>;
}) {
  const { category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(categorySlug, lessonSlug);
  if (!found) notFound();
  const { category, lesson } = found;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: category.title, href: `/${category.slug}` },
          { label: lesson.title },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">{lesson.title}</h1>
        <ProgressBadge sectionIds={lesson.sections.map((s) => s.id)} />
      </div>

      <div className="flex flex-col gap-3">
        {lesson.sections.map((section) => (
          <SectionListItem
            key={section.slug}
            categorySlug={category.slug}
            lessonSlug={lesson.slug}
            section={section}
          />
        ))}
      </div>
    </div>
  );
}
