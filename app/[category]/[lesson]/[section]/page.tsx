import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import VideoEmbed from "@/components/VideoEmbed";
import CompleteToggle from "@/components/CompleteToggle";
import { getAdjacentSections, getAllCategories, getSection, sectionKey } from "@/lib/course";
import { getExercisesForLesson } from "@/lib/exercises";

export function generateStaticParams() {
  return getAllCategories().flatMap((category) =>
    category.lessons.flatMap((lesson) =>
      lesson.sections.map((section) => ({
        category: category.slug,
        lesson: lesson.slug,
        section: section.slug,
      }))
    )
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; lesson: string; section: string }>;
}): Promise<Metadata> {
  const { category: categorySlug, lesson: lessonSlug, section: sectionSlug } = await params;
  const found = getSection(categorySlug, lessonSlug, sectionSlug);
  if (!found) return {};
  return { title: `${found.section.title} — ${found.lesson.title} — KhoaMatGoc` };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ category: string; lesson: string; section: string }>;
}) {
  const { category: categorySlug, lesson: lessonSlug, section: sectionSlug } = await params;
  const found = getSection(categorySlug, lessonSlug, sectionSlug);
  if (!found) notFound();
  const { category, lesson, section } = found;
  const { prev, next } = getAdjacentSections(categorySlug, lessonSlug, sectionSlug);
  const exerciseSet = getExercisesForLesson(categorySlug, lessonSlug);
  const isLastSection = !next;

  // Thử nghiệm: chỉ 1 video dùng server proxy (ẩn hẳn icon Drive) để kiểm tra độ ổn định trước khi áp dụng toàn site.
  const isProxyPilot =
    categorySlug === "1-tu-vung-co-ban" &&
    lessonSlug === "lesson-1-mo-dau" &&
    sectionSlug === "section-1-quoc-gia-va-quoc-tich";

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: category.title, href: `/${category.slug}` },
          { label: lesson.title, href: `/${category.slug}/${lesson.slug}` },
          { label: section.title },
        ]}
      />

      <h1 className="text-2xl font-semibold tracking-tight">{section.title}</h1>

      <VideoEmbed
        categorySlug={category.slug}
        lessonSlug={lesson.slug}
        sectionSlug={section.slug}
        title={section.title}
        useProxy={isProxyPilot}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <CompleteToggle sectionId={sectionKey(category.slug, lesson.slug, section.slug)} />
        <div className="flex gap-2 text-sm font-medium">
          {prev ? (
            <Link
              href={`/${category.slug}/${lesson.slug}/${prev.slug}`}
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
              href={`/${category.slug}/${lesson.slug}/${next.slug}`}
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
            href={`/${category.slug}/${lesson.slug}/luyen-tap`}
            className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
          >
            Làm bài tập
          </Link>
        </div>
      )}
    </div>
  );
}
