export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const count = await prisma.service.count();
    const services = await prisma.service.findMany({ where: { isActive: true }, select: { name: true, isActive: true } });
    return NextResponse.json({ ok: true, count, services, db: process.env.DATABASE_URL?.slice(0, 60) });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
