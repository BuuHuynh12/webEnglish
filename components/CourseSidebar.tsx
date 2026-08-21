import type { Lesson } from "@/data/types";
import ProgressBadge from "@/components/ProgressBadge";
import SectionListItem from "@/components/SectionListItem";

export default function CourseSidebar({
  categorySlug,
  lesson,
  activeSectionSlug,
}: {
  categorySlug: string;
  lesson: Lesson;
  activeSectionSlug: string;
}) {
  return (
    <aside className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 lg:sticky lg:top-20 lg:self-start">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-medium text-foreground">{lesson.title}</h2>
        <ProgressBadge sectionIds={lesson.sections.map((s) => s.id)} />
      </div>
      <div className="flex flex-col gap-2">
        {lesson.sections.map((section) => (
          <SectionListItem
            key={section.slug}
            categorySlug={categorySlug}
            lessonSlug={lesson.slug}
            section={section}
            active={section.slug === activeSectionSlug}
          />
        ))}
      </div>
    </aside>
  );
}
