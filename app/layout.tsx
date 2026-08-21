import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNav from "@/components/CourseNav";
import { getPublicNavGroups } from "@/lib/course";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KhoaMatGoc — Học tiếng Anh từ gốc",
  description: "Khóa học tiếng Anh miễn phí: từ vựng, ngữ pháp, phát âm theo 3 cấp độ.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const groups = getPublicNavGroups();

  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-4 lg:items-start">
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border bg-surface p-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
              <CourseNav groups={groups} />
            </div>
          </div>
          <main className="min-w-0 lg:col-span-3">{children}</main>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
