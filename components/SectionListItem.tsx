"use client";

import Link from "next/link";
import type { Section } from "@/data/types";
import { sectionKey } from "@/lib/course";
import { useSectionComplete } from "@/hooks/useProgress";

export default function SectionListItem({
  basePath,
  courseSlug,
  categorySlug,
  lessonSlug,
  section,
  active,
}: {
  basePath: string;
  courseSlug: string;
  categorySlug: string;
  lessonSlug: string;
  section: Section;
  active?: boolean;
}) {
  const { complete, loaded } = useSectionComplete(
    sectionKey(courseSlug, categorySlug, lessonSlug, section.slug)
  );

  return (
    <Link
      href={`${basePath}/${categorySlug}/${lessonSlug}/${section.slug}`}
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
        active
          ? "border-primary/40 bg-accent-soft"
          : "border-border bg-background hover:border-primary/40 hover:bg-surface"
      }`}
    >
      <span
        aria-hidden="true"
        className={`shrink-0 ${loaded && complete ? "text-success" : "text-muted-foreground/50"}`}
      >
        {loaded && complete ? "✓" : "○"}
      </span>
      <span className={`font-medium ${active ? "text-primary" : "text-foreground"}`}>
        {section.title}
      </span>
    </Link>
  );
}
