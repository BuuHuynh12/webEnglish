export type Level = "co-ban" | "trung-cap" | "nang-cao";
export type Skill =
  | "tu-vung"
  | "ngu-phap"
  | "phat-am"
  | "listening"
  | "reading"
  | "speaking"
  | "writing";

export type Language = "tieng-anh" | "tieng-trung";
export type Track = "ielts" | "toeic";

export interface CourseMeta {
  slug: string;
  title: string;
  language: Language;
  track: Track;
}

export interface Section {
  id: string;
  slug: string;
  title: string;
  order: number;
  driveFileId: string;
}

export interface Lesson {
  slug: string;
  title: string;
  order: number;
  sections: Section[];
}

export interface Category {
  slug: string;
  title: string;
  order: number;
  level: Level;
  skill: Skill;
  driveFolderId: string;
  lessons: Lesson[];
}

export interface CourseData {
  categories: Category[];
}

/** Drive-ID-free versions used for anything sent to the browser that isn't the active video page. */
export interface PublicSection {
  slug: string;
  title: string;
  order: number;
  key: string;
}

export interface PublicLesson {
  slug: string;
  title: string;
  order: number;
  sections: PublicSection[];
}

export interface PublicCategory {
  slug: string;
  title: string;
  order: number;
  level: Level;
  skill: Skill;
  lessons: PublicLesson[];
}
