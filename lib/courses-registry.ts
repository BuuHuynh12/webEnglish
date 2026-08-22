import type { CourseData, CourseMeta } from "@/data/types";
import khoaMatGoc from "@/data/courses/khoa-mat-goc.json";
import khoaCoBan from "@/data/courses/khoa-co-ban.json";
import khoaTrungCap from "@/data/courses/khoa-trung-cap.json";
import khoaChuyenSau from "@/data/courses/khoa-chuyen-sau.json";

export const COURSES: CourseMeta[] = [
  { slug: "khoa-mat-goc", title: "Khóa Mất Gốc", language: "tieng-anh", track: "ielts" },
  { slug: "khoa-co-ban", title: "Khóa IELTS Cơ bản", language: "tieng-anh", track: "ielts" },
  { slug: "khoa-trung-cap", title: "Khóa IELTS Trung cấp", language: "tieng-anh", track: "ielts" },
  { slug: "khoa-chuyen-sau", title: "Khóa IELTS Chuyên sâu", language: "tieng-anh", track: "ielts" },
];

const COURSE_DATA: Record<string, CourseData> = {
  "khoa-mat-goc": khoaMatGoc as CourseData,
  "khoa-co-ban": khoaCoBan as CourseData,
  "khoa-trung-cap": khoaTrungCap as CourseData,
  "khoa-chuyen-sau": khoaChuyenSau as CourseData,
};

export function getCourseMeta(courseSlug: string): CourseMeta | undefined {
  return COURSES.find((c) => c.slug === courseSlug);
}

export function getCoursesForTrack(language: string, track: string): CourseMeta[] {
  return COURSES.filter((c) => c.language === language && c.track === track);
}

export function getCourseData(courseSlug: string): CourseData | undefined {
  return COURSE_DATA[courseSlug];
}
