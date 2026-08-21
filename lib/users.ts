import bcrypt from "bcryptjs";
import { getSql } from "@/lib/db";

export type UserRole = "admin" | "student";

export interface User {
  id: number;
  username: string;
  role: UserRole;
  created_at: string;
  expires_at: string | null;
}

export interface UserWithHash extends User {
  password_hash: string;
}

export async function getUserByUsername(username: string): Promise<UserWithHash | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, username, password_hash, role, created_at, expires_at
    FROM users
    WHERE username = ${username}
    LIMIT 1
  `;
  return (rows[0] as UserWithHash) ?? null;
}

export async function listUsers(): Promise<User[]> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, username, role, created_at, expires_at
    FROM users
    ORDER BY created_at DESC
  `;
  return rows as User[];
}

export async function createUser(
  username: string,
  password: string,
  role: UserRole,
  expiresInDays: number | null
): Promise<User> {
  const passwordHash = await bcrypt.hash(password, 10);
  const expiresAt = expiresInDays
    ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
    : null;
  const sql = getSql();
  const rows = await sql`
    INSERT INTO users (username, password_hash, role, expires_at)
    VALUES (${username}, ${passwordHash}, ${role}, ${expiresAt})
    RETURNING id, username, role, created_at, expires_at
  `;
  return rows[0] as User;
}

export async function deleteUser(id: number): Promise<void> {
  const sql = getSql();
  await sql`DELETE FROM users WHERE id = ${id}`;
}

/** Gia hạn thêm N ngày, tính từ thời điểm muộn hơn giữa hiện tại và hạn cũ. */
export async function renewUser(id: number, extendByDays: number): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE users
    SET expires_at = GREATEST(now(), COALESCE(expires_at, now())) + make_interval(days => ${extendByDays})
    WHERE id = ${id}
  `;
}

export async function clearExpiry(id: number): Promise<void> {
  const sql = getSql();
  await sql`UPDATE users SET expires_at = NULL WHERE id = ${id}`;
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function isExpired(user: Pick<User, "expires_at">): boolean {
  return !!user.expires_at && new Date(user.expires_at).getTime() < Date.now();
}
