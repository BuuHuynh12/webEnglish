import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import VideoEmbed from "@/components/VideoEmbed";
import CompleteToggle from "@/components/CompleteToggle";
import { getAdjacentSections, getSection, sectionKey } from "@/lib/course";
import { getExercisesForLesson } from "@/lib/exercises";
import { getCourseMeta } from "@/lib/courses-registry";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string; category: string; lesson: string; section: string }>;
}): Promise<Metadata> {
  const { course, category: categorySlug, lesson: lessonSlug, section: sectionSlug } = await params;
  const found = getSection(course, categorySlug, lessonSlug, sectionSlug);
  if (!found) return {};
  return { title: `${found.section.title} — ${found.lesson.title} — KhoaMatGoc` };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{
    language: string;
    track: string;
    course: string;
    category: string;
    lesson: string;
    section: string;
  }>;
}) {
  const {
    language,
    track,
    course,
    category: categorySlug,
    lesson: lessonSlug,
    section: sectionSlug,
  } = await params;
  const found = getSection(course, categorySlug, lessonSlug, sectionSlug);
  const courseMeta = getCourseMeta(course);
  if (!found || !courseMeta) notFound();
  const { category, lesson, section } = found;
  const { prev, next } = getAdjacentSections(course, categorySlug, lessonSlug, sectionSlug);
  const exerciseSet = getExercisesForLesson(course, categorySlug, lessonSlug);
  const isLastSection = !next;

  const basePath = `/${language}/${track}/${course}`;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: courseMeta.title, href: basePath },
          { label: category.title, href: `${basePath}/${category.slug}` },
          { label: lesson.title, href: `${basePath}/${category.slug}/${lesson.slug}` },
          { label: section.title },
        ]}
      />

      <h1 className="text-2xl font-semibold tracking-tight">{section.title}</h1>

      <VideoEmbed
        courseSlug={course}
        categorySlug={category.slug}
        lessonSlug={lesson.slug}
        sectionSlug={section.slug}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <CompleteToggle sectionId={sectionKey(course, category.slug, lesson.slug, section.slug)} />
        <div className="flex gap-2 text-sm font-medium">
          {prev ? (
            <Link
              href={`${basePath}/${category.slug}/${lesson.slug}/${prev.slug}`}
              className="rounded-md border border-border px-3 py-2 text-foreground hover:bg-surface"
            >
              ← Video trước
            </Link>
          ) : (
            <span className="rounded-md border border-border px-3 py-2 text-muted-foreground/50">
              ← Video trước
            </span>
          )}
          {next ? (
            <Link
              href={`${basePath}/${category.slug}/${lesson.slug}/${next.slug}`}
              className="rounded-md border border-border px-3 py-2 text-foreground hover:bg-surface"
            >
              Video tiếp theo →
            </Link>
          ) : (
            <span className="rounded-md border border-border px-3 py-2 text-muted-foreground/50">
              Video tiếp theo →
            </span>
          )}
        </div>
      </div>

      {exerciseSet && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
            isLastSection ? "border-primary/30 bg-accent-soft" : "border-border bg-surface"
          }`}
        >
          <div>
            <p className="font-medium text-foreground">
              {isLastSection ? "Xong video rồi — luyện tập ngay!" : "Đã có bài tập cho bài học này"}
            </p>
            <p className="text-sm text-muted-foreground">
              {exerciseSet.exercises.length} câu hỏi trắc nghiệm, điền từ và luyện nói.
            </p>
          </div>
          <Link
            href={`${basePath}/${category.slug}/${lesson.slug}/luyen-tap`}
            className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Làm bài tập
          </Link>
        </div>
      )}
    </div>
  );
}
