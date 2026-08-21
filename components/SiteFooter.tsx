export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto max-w-[1400px] px-4 py-6 text-sm text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} KhoaMatGoc — Khóa học tiếng Anh miễn phí.
      </div>
    </footer>
  );
}
