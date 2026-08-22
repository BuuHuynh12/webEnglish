import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionListItem from "@/components/SectionListItem";
import ProgressBadge from "@/components/ProgressBadge";
import { getLesson, sectionKey } from "@/lib/course";
import { getExercisesForLesson } from "@/lib/exercises";
import { getCourseMeta } from "@/lib/courses-registry";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string; category: string; lesson: string }>;
}): Promise<Metadata> {
  const { course, category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(course, categorySlug, lessonSlug);
  if (!found) return {};
  return { title: `${found.lesson.title} — ${found.category.title} — KhoaMatGoc` };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ language: string; track: string; course: string; category: string; lesson: string }>;
}) {
  const { language, track, course, category: categorySlug, lesson: lessonSlug } = await params;
  const found = getLesson(course, categorySlug, lessonSlug);
  const courseMeta = getCourseMeta(course);
  if (!found || !courseMeta) notFound();
  const { category, lesson } = found;
  const exerciseSet = getExercisesForLesson(course, categorySlug, lessonSlug);

  const basePath = `/${language}/${track}/${course}`;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: courseMeta.title, href: basePath },
          { label: category.title, href: `${basePath}/${category.slug}` },
          { label: lesson.title },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <h1 className="text-2xl font-semibold tracking-tight">{lesson.title}</h1>
        <div className="flex items-center gap-3">
          <ProgressBadge
            sectionIds={lesson.sections.map((s) =>
              sectionKey(course, category.slug, lesson.slug, s.slug)
            )}
          />
          {exerciseSet && (
            <Link
              href={`${basePath}/${category.slug}/${lesson.slug}/luyen-tap`}
              className="rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent-soft"
            >
              Luyện tập
            </Link>
          )}
          {lesson.sections.length > 0 && (
            <Link
              href={`${basePath}/${category.slug}/${lesson.slug}/${lesson.sections[0].slug}`}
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
              basePath={basePath}
              courseSlug={course}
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
