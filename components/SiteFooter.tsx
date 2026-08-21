export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-4xl px-4 py-6 text-sm text-black/50 dark:text-white/50">
        © {new Date().getFullYear()} KhoaMatGoc — Khóa học tiếng Anh miễn phí.
      </div>
    </footer>
  );
}
