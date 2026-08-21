import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import VideoEmbed from "@/components/VideoEmbed";
import CompleteToggle from "@/components/CompleteToggle";
import CourseSidebar from "@/components/CourseSidebar";
import { getAdjacentSections, getAllCategories, getSection } from "@/lib/course";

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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-6">
          <h1 className="text-2xl font-semibold tracking-tight">{section.title}</h1>

          <VideoEmbed driveFileId={section.driveFileId} title={section.title} />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <CompleteToggle sectionId={section.id} />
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
        </div>

        <CourseSidebar categorySlug={category.slug} lesson={lesson} activeSectionSlug={section.slug} />
      </div>
    </div>
  );
}
