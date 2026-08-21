import { NextResponse } from "next/server";
import { getSection } from "@/lib/course";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const lesson = searchParams.get("lesson");
  const section = searchParams.get("section");

  if (!category || !lesson || !section) {
    return NextResponse.json({ error: "Thiếu tham số." }, { status: 400 });
  }

  const found = getSection(category, lesson, section);
  if (!found) {
    return NextResponse.json({ error: "Không tìm thấy video." }, { status: 404 });
  }

  return NextResponse.json({ driveFileId: found.section.driveFileId });
}
