import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

const schema = z.object({
  patientId: z.string().min(1),
  amount: z.number().min(10),
  method: z.string().default("Card"),
});

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = schema.safeParse({
    ...payload,
    amount: Number(payload.amount),
  });

  if (!parsed.success) {
    return NextResponse.json(parsed.error.flatten(), { status: 400 });
  }

  const supabase = createServerSupabaseClient();
  const { data: invoice, error } = await supabase
    .from("invoices")
    .insert({
      patient_id: parsed.data.patientId,
      amount: parsed.data.amount,
      method: parsed.data.method,
      status: "pending",
      issued_on: new Date().toISOString(),
      due_on: new Date().toISOString(),
    })
    .select("id, patient_id, amount, method, status, issued_on, due_on")
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({
    status: "created",
    invoice,
  });
}
