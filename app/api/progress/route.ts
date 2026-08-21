import { NextResponse } from "next/server";
import { auth, isSessionActive } from "@/auth";
import { getCompletedKeys, setCompleted } from "@/lib/progress-db";

export async function GET() {
  const session = await auth();
  if (!isSessionActive(session)) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }
  const keys = await getCompletedKeys(Number(session!.user.id));
  return NextResponse.json({ keys });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!isSessionActive(session)) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const key = body?.key;
  const completed = body?.completed;
  if (typeof key !== "string" || typeof completed !== "boolean") {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  await setCompleted(Number(session!.user.id), key, completed);
  return NextResponse.json({ ok: true });
}
