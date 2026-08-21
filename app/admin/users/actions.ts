"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { clearExpiry, createUser, deleteUser, renewUser } from "@/lib/users";

async function requireAdmin() {
  const session = await auth();
  if (!session || session.user.role !== "admin") {
    throw new Error("Không có quyền thực hiện thao tác này.");
  }
}

export interface ActionState {
  error?: string;
}

export async function createUserAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const role = formData.get("role") === "admin" ? "admin" : "student";
  const expiresInDaysRaw = String(formData.get("expiresInDays") ?? "").trim();
  const expiresInDays = expiresInDaysRaw ? Number(expiresInDaysRaw) : null;

  if (!username) {
    return { error: "Vui lòng nhập tài khoản." };
  }
  if (password.length < 6) {
    return { error: "Mật khẩu cần tối thiểu 6 ký tự." };
  }
  if (expiresInDaysRaw && (!Number.isFinite(expiresInDays) || expiresInDays! <= 0)) {
    return { error: "Số ngày sử dụng không hợp lệ." };
  }

  try {
    await createUser(username, password, role, expiresInDays);
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message.includes("duplicate") || message.includes("unique")) {
      return { error: "Tài khoản này đã tồn tại." };
    }
    return { error: "Không tạo được tài khoản, thử lại." };
  }

  revalidatePath("/admin/users");
  return {};
}

export async function deleteUserAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (Number.isFinite(id)) {
    await deleteUser(id);
    revalidatePath("/admin/users");
  }
}

export async function renewUserAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const days = Number(formData.get("days"));
  if (Number.isFinite(id) && Number.isFinite(days) && days > 0) {
    await renewUser(id, days);
    revalidatePath("/admin/users");
  }
}

export async function clearExpiryAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  if (Number.isFinite(id)) {
    await clearExpiry(id);
    revalidatePath("/admin/users");
  }
}
