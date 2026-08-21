"use client";

import { useProgressCount } from "@/hooks/useProgress";

export default function ProgressBadge({ sectionIds }: { sectionIds: string[] }) {
  const { completed, total, loaded } = useProgressCount(sectionIds);

  if (!loaded || total === 0) return null;

  const done = completed === total;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${
        done
          ? "border-success/30 bg-success-soft text-success"
          : "border-border bg-surface text-muted-foreground"
      }`}
    >
      {completed}/{total} hoàn thành
    </span>
  );
}
