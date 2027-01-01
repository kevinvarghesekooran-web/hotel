import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";

export async function GET() {
  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY);
  let dbConnected = false;
  let dbError: string | null = null;

  try {
    const pool = getDbPool();
    await pool.query("SELECT 1");
    dbConnected = true;
  } catch (err) {
    dbError = err instanceof Error ? err.message : "Database connection failed";
  }

  const status = dbConnected && geminiConfigured ? 200 : 503;
  return NextResponse.json(
    {
      ok: dbConnected && geminiConfigured,
      database: { connected: dbConnected, error: dbError },
      gemini: { configured: geminiConfigured },
    },
    { status }
  );
}
