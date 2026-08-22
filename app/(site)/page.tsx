import Link from "next/link";

const LANGUAGES = [
  { slug: "tieng-anh", title: "Tiếng Anh", description: "IELTS, TOEIC...", available: true },
  { slug: "tieng-trung", title: "Tiếng Trung", description: "Sắp ra mắt", available: false },
];

export default function LanguagePickerPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Bạn muốn học ngôn ngữ nào?</h1>
        <p className="mt-1 text-sm text-muted-foreground">Chọn một ngôn ngữ để bắt đầu.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {LANGUAGES.map((lang) =>
          lang.available ? (
            <Link
              key={lang.slug}
              href={`/${lang.slug}`}
              className="flex flex-col gap-1 rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/40 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold text-foreground">{lang.title}</h2>
              <p className="text-sm text-muted-foreground">{lang.description}</p>
            </Link>
          ) : (
            <div
              key={lang.slug}
              className="flex cursor-not-allowed flex-col gap-1 rounded-xl border border-border bg-surface p-6 opacity-50"
            >
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-foreground">{lang.title}</h2>
                <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  Sắp ra mắt
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{lang.description}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
