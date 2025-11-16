import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  includePast: z.boolean().optional().default(false),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => ({}));
  const { includePast } = bodySchema.parse(json);
  const synced = Math.floor(Math.random() * (includePast ? 8 : 4)) + 1;

  return NextResponse.json({
    status: "ok",
    synced,
    includePast,
    timestamp: new Date().toISOString(),
  });
}
