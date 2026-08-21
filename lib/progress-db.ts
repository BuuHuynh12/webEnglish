import { getSql } from "@/lib/db";

export async function getCompletedKeys(userId: number): Promise<string[]> {
  const sql = getSql();
  const rows = await sql`SELECT section_key FROM progress WHERE user_id = ${userId}`;
  return (rows as { section_key: string }[]).map((r) => r.section_key);
}

export async function setCompleted(userId: number, key: string, completed: boolean): Promise<void> {
  const sql = getSql();
  if (completed) {
    await sql`
      INSERT INTO progress (user_id, section_key)
      VALUES (${userId}, ${key})
      ON CONFLICT (user_id, section_key) DO NOTHING
    `;
  } else {
    await sql`DELETE FROM progress WHERE user_id = ${userId} AND section_key = ${key}`;
  }
}
