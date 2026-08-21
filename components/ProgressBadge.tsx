"use client";

import { useProgressCount } from "@/hooks/useProgress";

export default function ProgressBadge({ sectionIds }: { sectionIds: string[] }) {
  const { completed, total, loaded } = useProgressCount(sectionIds);

  if (!loaded || total === 0) return null;

  return (
    <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-black/70 dark:bg-white/10 dark:text-white/70">
      {completed}/{total} hoàn thành
    </span>
  );
}
