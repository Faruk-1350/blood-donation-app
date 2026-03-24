import { db } from "@/lib/mysql";

export async function POST(req: Request) {
  const data = await req.json();

  const { user_id, blood_group, location, phone } = data;

  await db.query(
    "INSERT INTO donors (user_id, blood_group, location, phone) VALUES (?, ?, ?, ?)",
    [user_id, blood_group, location, phone]
  );

  return Response.json({ message: "Donor added" });
}

export async function GET() {
  const [rows] = await db.query("SELECT * FROM donors");
  return Response.json(rows);
}