import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

const payloadSchema = z.object({
  event: z.string(),
  source: z.string().default("n8n"),
  appointment: z
    .object({
      patientId: z.string().optional(),
      start: z.string().optional(),
      status: z.string().optional(),
    })
    .optional(),
  invoice: z
    .object({
      id: z.string(),
      amount: z.number(),
      method: z.string().optional(),
    })
    .optional(),
  payload: z.record(z.any()).optional(),
});

type RouteContext = {
  params: { resource: string };
};

export async function GET(_: Request, { params }: RouteContext) {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("automation_hooks")
    .select("*")
    .eq("resource", params.resource)
    .order("path", { ascending: true });
  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
  return NextResponse.json({ resource: params.resource, hooks: data ?? [] });
}

export async function POST(request: Request, { params }: RouteContext) {
  const data = await request.json();
  const result = payloadSchema.safeParse(data);

  if (!result.success) {
    return NextResponse.json(
      { error: result.error.flatten() },
      { status: 400 },
    );
  }

  // Placeholder for Supabase writes or n8n dispatching.
  console.info(`[hook:${params.resource}]`, result.data);

  return NextResponse.json({ status: "accepted", resource: params.resource });
}
