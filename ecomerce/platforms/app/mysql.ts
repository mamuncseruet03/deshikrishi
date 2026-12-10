"use server";
import { db } from "@/lib/db";

export async function getUsers() {
  const [rows] = await db.query("SELECT * FROM users");
  return rows;
}
