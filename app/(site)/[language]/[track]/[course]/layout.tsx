import { notFound } from "next/navigation";
import CourseNav from "@/components/CourseNav";
import ProgressProvider from "@/components/ProgressProvider";
import { getPublicNavGroups } from "@/lib/course";
import { getCourseMeta } from "@/lib/courses-registry";

export default async function CourseLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ language: string; track: string; course: string }>;
}) {
  const { language, track, course } = await params;
  const meta = getCourseMeta(course);
  if (!meta || meta.language !== language || meta.track !== track) notFound();

  const groups = getPublicNavGroups(course);
  const basePath = `/${language}/${track}/${course}`;

  return (
    <ProgressProvider>
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-4 lg:items-start">
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-border bg-surface p-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
            <CourseNav basePath={basePath} groups={groups} />
          </div>
        </div>
        <div className="min-w-0 lg:col-span-3">{children}</div>
      </div>
    </ProgressProvider>
  );
}
