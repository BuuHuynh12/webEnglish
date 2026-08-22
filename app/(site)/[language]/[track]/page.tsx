import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { countSections } from "@/lib/course";
import { getCourseData, getCoursesForTrack } from "@/lib/courses-registry";

const LANGUAGE_TITLES: Record<string, string> = {
  "tieng-anh": "Tiếng Anh",
  "tieng-trung": "Tiếng Trung",
};

const TRACK_TITLES: Record<string, string> = {
  ielts: "IELTS",
  toeic: "TOEIC",
};

export default async function CoursePickerPage({
  params,
}: {
  params: Promise<{ language: string; track: string }>;
}) {
  const { language, track } = await params;
  const languageTitle = LANGUAGE_TITLES[language];
  const trackTitle = TRACK_TITLES[track];
  if (!languageTitle || !trackTitle) notFound();

  const courses = getCoursesForTrack(language, track);

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: languageTitle, href: `/${language}` },
          { label: trackTitle },
        ]}
      />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Chọn khóa học {trackTitle}</h1>
      </div>

      {courses.length === 0 ? (
        <p className="text-sm text-muted-foreground">Đang cập nhật nội dung cho {trackTitle}...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {courses.map((course) => {
            const data = getCourseData(course.slug);
            const lessonCount =
              data?.categories.reduce((sum, c) => sum + c.lessons.length, 0) ?? 0;
            const sectionCount = data ? countSections(data.categories.flatMap((c) => c.lessons)) : 0;
            const isEmpty = sectionCount === 0;

            return isEmpty ? (
              <div
                key={course.slug}
                className="flex cursor-not-allowed flex-col gap-1 rounded-xl border border-border bg-surface p-6 opacity-50"
              >
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-foreground">{course.title}</h2>
                  <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    Sắp ra mắt
                  </span>
                </div>
              </div>
            ) : (
              <Link
                key={course.slug}
                href={`/${language}/${track}/${course.slug}`}
                className="flex flex-col gap-1 rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/40 hover:shadow-md"
              >
                <h2 className="text-lg font-semibold text-foreground">{course.title}</h2>
                <p className="text-sm text-muted-foreground">
                  {lessonCount} bài học · {sectionCount} video
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
