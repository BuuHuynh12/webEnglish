"use client";

import { useSectionComplete } from "@/hooks/useProgress";

export default function CompleteToggle({ sectionId }: { sectionId: string }) {
  const { complete, toggle, loaded } = useSectionComplete(sectionId);

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!loaded}
      className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
        complete
          ? "border-success/30 bg-success-soft text-success"
          : "border-border bg-background text-foreground hover:bg-surface"
      }`}
    >
      <span aria-hidden="true">{complete ? "✓" : "○"}</span>
      {complete ? "Đã hoàn thành" : "Đánh dấu đã học"}
    </button>
  );
}
