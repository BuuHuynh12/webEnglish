import { LEVEL_LABELS, groupCategoriesByLevel } from "@/lib/course";
import CategoryCard from "@/components/CategoryCard";

export default function HomePage() {
  const groups = groupCategoriesByLevel();

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">KhoaMatGoc</h1>
        <p className="mt-2 text-black/60 dark:text-white/60">
          Khóa học tiếng Anh miễn phí — từ vựng, ngữ pháp, phát âm, chia theo 3 cấp độ.
        </p>
      </div>

      {groups.map(({ level, categories }) => (
        <section key={level} className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">{LEVEL_LABELS[level]}</h2>
          {categories.length === 0 ? (
            <p className="text-sm text-black/50 dark:text-white/50">Đang cập nhật...</p>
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
