import { countSections, groupCategoriesByLevel } from "@/lib/course";

export default function HomePage() {
  const groups = groupCategoriesByLevel();
  const totalCategories = groups.reduce((sum, g) => sum + g.categories.length, 0);
  const totalLessons = groups.reduce(
    (sum, g) => sum + g.categories.reduce((s, c) => s + c.lessons.length, 0),
    0
  );
  const totalSections = groups.reduce(
    (sum, g) => sum + g.categories.reduce((s, c) => s + countSections(c.lessons), 0),
    0
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Học tiếng Anh từ gốc, đi từng bước một
      </h1>
      <p className="max-w-2xl text-muted-foreground">
        Từ vựng, ngữ pháp và phát âm — chia theo 3 cấp độ. Chọn một chủ đề và bài học ở danh sách
        bên trái để bắt đầu xem video.
      </p>
      <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
        <span>
          <strong className="text-foreground">{totalCategories}</strong> chủ đề
        </span>
        <span>
          <strong className="text-foreground">{totalLessons}</strong> bài học
        </span>
        <span>
          <strong className="text-foreground">{totalSections}</strong> video
        </span>
      </div>
    </div>
  );
}
