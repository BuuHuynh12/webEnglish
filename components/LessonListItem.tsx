import Link from "next/link";
import type { Lesson } from "@/data/types";
import { sectionKey } from "@/lib/course";
import ProgressBadge from "@/components/ProgressBadge";

export default function LessonListItem({
  basePath,
  courseSlug,
  categorySlug,
  lesson,
}: {
  basePath: string;
  courseSlug: string;
  categorySlug: string;
  lesson: Lesson;
}) {
  return (
    <Link
      href={`${basePath}/${categorySlug}/${lesson.slug}`}
      className="group flex items-center gap-4 rounded-lg border border-border bg-background px-4 py-3.5 transition-colors hover:border-primary/40 hover:bg-surface"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-sm font-medium text-muted-foreground group-hover:bg-accent-soft group-hover:text-primary">
        {lesson.order}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-medium text-foreground">{lesson.title}</h3>
        <p className="text-sm text-muted-foreground">
          {lesson.sections.length > 0 ? `${lesson.sections.length} video` : "Chưa có video"}
        </p>
      </div>
      <ProgressBadge
        sectionIds={lesson.sections.map((s) =>
          sectionKey(courseSlug, categorySlug, lesson.slug, s.slug)
        )}
      />
      <span aria-hidden="true" className="shrink-0 text-muted-foreground">
        →
      </span>
    </Link>
  );
}
