import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-semibold">Không tìm thấy trang</h1>
      <p className="text-black/60 dark:text-white/60">
        Nội dung bạn tìm không tồn tại hoặc đã bị di chuyển.
      </p>
      <Link href="/" className="text-sm font-medium underline">
        Về trang chủ
      </Link>
    </div>
  );
}
