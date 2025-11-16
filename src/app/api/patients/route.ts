import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

const schema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  plan: z.string().default("Private"),
});

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(parsed.error.flatten(), { status: 400 });
  }

  const supabase = createServerSupabaseClient();
  const { data: patient, error } = await supabase
    .from("patients")
    .insert({
      full_name: parsed.data.fullName,
      email: parsed.data.email,
      plan: parsed.data.plan,
      tags: [],
      focus_areas: [],
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({
    status: "created",
    patient,
  });
}
