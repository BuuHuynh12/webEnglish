import { LEVEL_LABELS, countSections, groupCategoriesByLevel } from "@/lib/course";
import CategoryCard from "@/components/CategoryCard";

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
    <div className="flex flex-col gap-14">
      <section className="flex flex-col gap-4 border-b border-border pb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Học tiếng Anh từ gốc, đi từng bước một
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Từ vựng, ngữ pháp và phát âm — chia theo 3 cấp độ, học theo đúng lộ trình, theo dõi tiến
          độ ngay trên trình duyệt.
        </p>
        <div className="flex flex-wrap gap-6 pt-2 text-sm text-muted-foreground">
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
      </section>

      {groups.map(({ level, categories }) => (
        <section key={level} className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-foreground">{LEVEL_LABELS[level]}</h2>
          {categories.length === 0 ? (
            <p className="text-sm text-muted-foreground">Đang cập nhật...</p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.slug} category={category} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
