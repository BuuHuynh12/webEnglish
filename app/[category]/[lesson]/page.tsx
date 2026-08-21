import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionListItem from "@/components/SectionListItem";
import ProgressBadge from "@/components/ProgressBadge";
import { getAllCategories, getLesson, sectionKey } from "@/lib/course";
import { getExercisesForLesson } from "@/lib/exercises";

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
  const exerciseSet = getExercisesForLesson(categorySlug, lessonSlug);

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: category.title, href: `/${category.slug}` },
          { label: lesson.title },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <h1 className="text-2xl font-semibold tracking-tight">{lesson.title}</h1>
        <div className="flex items-center gap-3">
          <ProgressBadge
            sectionIds={lesson.sections.map((s) => sectionKey(category.slug, lesson.slug, s.slug))}
          />
          {exerciseSet && (
            <Link
              href={`/${category.slug}/${lesson.slug}/luyen-tap`}
              className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent-soft"
            >
              Luyện tập
            </Link>
          )}
          {lesson.sections.length > 0 && (
            <Link
              href={`/${category.slug}/${lesson.slug}/${lesson.sections[0].slug}`}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Bắt đầu học
            </Link>
          )}
        </div>
      </div>

      {lesson.sections.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Bài học này chưa có video, tài liệu sẽ được cập nhật sau.
        </p>
      ) : (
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
      )}
    </div>
  );
}
