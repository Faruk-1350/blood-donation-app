import { db } from "@/lib/mysql";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM users");
  return Response.json(rows);
}