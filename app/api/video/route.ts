import { auth, isSessionActive } from "@/auth";
import { getSection } from "@/lib/course";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = await auth();
  if (!isSessionActive(session)) {
    return new Response("Chưa đăng nhập hoặc tài khoản đã hết hạn.", { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const course = searchParams.get("course");
  const category = searchParams.get("category");
  const lesson = searchParams.get("lesson");
  const section = searchParams.get("section");
  const apiKey = process.env.GOOGLE_DRIVE_API_KEY;

  if (!course || !category || !lesson || !section) {
    return new Response("Thiếu tham số.", { status: 400 });
  }
  if (!apiKey) {
    return new Response("Server chưa cấu hình API key.", { status: 500 });
  }

  const found = getSection(course, category, lesson, section);
  if (!found) {
    return new Response("Không tìm thấy video.", { status: 404 });
  }

  const driveUrl = `https://www.googleapis.com/drive/v3/files/${found.section.driveFileId}?alt=media&key=${apiKey}`;
  const range = request.headers.get("range");

  const driveResponse = await fetch(driveUrl, {
    headers: range ? { Range: range } : {},
  });

  if (!driveResponse.ok && driveResponse.status !== 206) {
    return new Response("Không tải được video từ Drive.", { status: 502 });
  }

  const headers = new Headers();
  const passthroughHeaders = ["content-type", "content-length", "content-range", "accept-ranges"];
  for (const h of passthroughHeaders) {
    const value = driveResponse.headers.get(h);
    if (value) headers.set(h, value);
  }
  if (!headers.has("accept-ranges")) headers.set("accept-ranges", "bytes");
  headers.set("cache-control", "private, max-age=3600");

  return new Response(driveResponse.body, {
    status: driveResponse.status,
    headers,
  });
}
