import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KhoaMatGoc — Học tiếng Anh từ gốc",
  description: "Khóa học tiếng Anh miễn phí: từ vựng, ngữ pháp, phát âm theo 3 cấp độ.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
