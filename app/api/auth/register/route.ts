import { NextRequest, NextResponse } from "next/server";
import { signUp } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const user = await signUp(data);
    return NextResponse.json({ user });
  } catch (err: any) {
    const msg = err?.message ?? "Erro ao criar conta.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
