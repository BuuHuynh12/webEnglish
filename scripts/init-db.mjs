import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { readFileSync } from "node:fs";

function loadEnvLocal() {
  const content = readFileSync(new URL("../.env.local", import.meta.url), "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx);
    const value = trimmed.slice(idx + 1);
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadEnvLocal();

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;
await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ`;
console.log("Bảng users: OK");

await sql`
  CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    section_key TEXT NOT NULL,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, section_key)
  )
`;
console.log("Bảng progress: OK");

const [, , username, password] = process.argv;
if (username && password) {
  const passwordHash = await bcrypt.hash(password, 10);
  const existing = await sql`SELECT id FROM users WHERE username = ${username}`;

  if (existing.length > 0) {
    await sql`UPDATE users SET password_hash = ${passwordHash}, role = 'admin', expires_at = NULL WHERE username = ${username}`;
    console.log(`Đã cập nhật lại tài khoản admin "${username}" (mật khẩu mới, không giới hạn hạn dùng).`);
  } else {
    await sql`INSERT INTO users (username, password_hash, role, expires_at) VALUES (${username}, ${passwordHash}, 'admin', NULL)`;
    console.log(`Đã tạo tài khoản admin "${username}" (không giới hạn hạn dùng).`);
  }
}
