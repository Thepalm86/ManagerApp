import { addMinutes } from "date-fns";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

const schema = z.object({
  patientId: z.string().min(1),
  start: z.string().min(1),
  duration: z.number().int().min(10).max(120),
  location: z.string().min(3),
  mode: z.enum(["telehealth", "in-person"]),
});

export async function POST(request: Request) {
  const data = await request.json();
  const parsed = schema.safeParse({
    ...data,
    duration: Number(data.duration),
  });

  if (!parsed.success) {
    return NextResponse.json(parsed.error.flatten(), { status: 400 });
  }

  const supabase = createServerSupabaseClient();
  const { patientId, start, duration, location, mode } = parsed.data;
  const end = addMinutes(new Date(start), duration).toISOString();

  const { data: appointment, error } = await supabase
    .from("appointments")
    .insert({
      patient_id: patientId,
      focus: "",
      location,
      mode,
      status: "confirmed",
      start_time: new Date(start).toISOString(),
      end_time: end,
    })
    .select("id, patient_id, focus, location, mode, status, start_time, end_time")
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({
    status: "scheduled",
    appointment,
  });
}
