"use client";

import Link from "next/link";
import type { Section } from "@/data/types";
import { useSectionComplete } from "@/hooks/useProgress";

export default function SectionListItem({
  categorySlug,
  lessonSlug,
  section,
  active,
}: {
  categorySlug: string;
  lessonSlug: string;
  section: Section;
  active?: boolean;
}) {
  const { complete, loaded } = useSectionComplete(section.id);

  return (
    <Link
      href={`/${categorySlug}/${lessonSlug}/${section.slug}`}
      className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
        active
          ? "border-black/30 bg-black/5 dark:border-white/30 dark:bg-white/10"
          : "border-black/10 hover:border-black/30 dark:border-white/10 dark:hover:border-white/30"
      }`}
    >
      <span
        aria-hidden="true"
        className={`shrink-0 ${loaded && complete ? "text-green-600" : "text-black/30 dark:text-white/30"}`}
      >
        {loaded && complete ? "✓" : "○"}
      </span>
      <span className="font-medium">{section.title}</span>
    </Link>
  );
}
