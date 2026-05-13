import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { format, parseISO } from "date-fns";
import { generateTimeSlots, addMinutesToTime } from "@/lib/utils";
import { getGoogleBusySlots } from "@/lib/google-calendar";
import type { TimeSlot } from "@/types";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const serviceId = searchParams.get("serviceId");
  const dateStr   = searchParams.get("date"); // "yyyy-MM-dd"

  if (!serviceId || !dateStr) {
    return NextResponse.json({ error: "Missing params" }, { status: 400 });
  }

  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service) return NextResponse.json({ error: "Service not found" }, { status: 404 });

  const date       = parseISO(dateStr);
  const dayOfWeek  = date.getDay();

  // 1. Check studio availability rules for this weekday
  const availability = await prisma.availability.findFirst({
    where: { dayOfWeek, isActive: true },
  });
  if (!availability) return NextResponse.json([] as TimeSlot[]);

  // 2. Check if full day is manually blocked
  const blockedFullDay = await prisma.blockedDate.findFirst({
    where: {
      date: { gte: new Date(dateStr), lt: new Date(`${dateStr}T23:59:59`) },
      startTime: null,
    },
  });
  if (blockedFullDay) return NextResponse.json([] as TimeSlot[]);

  // 3. Get existing platform bookings for this date
  const platformBookings = await prisma.booking.findMany({
    where: {
      date: { gte: new Date(dateStr), lt: new Date(`${dateStr}T23:59:59`) },
      status: { in: ["PENDING", "CONFIRMED"] },
    },
    select: { startTime: true, endTime: true },
  });

  // 4. Get partial manual blocks
  const partialBlocks = await prisma.blockedDate.findMany({
    where: {
      date: { gte: new Date(dateStr), lt: new Date(`${dateStr}T23:59:59`) },
      startTime: { not: null },
    },
  });

  // 5. Fetch Google Calendar busy slots (runs in parallel-friendly try/catch)
  const googleBusy = await getGoogleBusySlots(dateStr).catch(() => []);

  // 6. Generate all possible time slots
  const rawSlots = generateTimeSlots(
    availability.startTime,
    availability.endTime,
    service.duration,
    30
  );

  // 7. For each slot, check all conflict sources
  const slots: TimeSlot[] = rawSlots.map((time) => {
    const endTime = addMinutesToTime(time, service.duration);

    // Platform bookings conflict
    const platformConflict = platformBookings.some(
      (b) => time < b.endTime && endTime > b.startTime
    );

    // Manual block conflict
    const manualConflict = partialBlocks.some((b) => {
      if (!b.startTime || !b.endTime) return false;
      return time < b.endTime && endTime > b.startTime;
    });

    // Google Calendar conflict
    const googleConflict = googleBusy.some(
      (b) => time < b.end && endTime > b.start
    );

    return {
      time,
      endTime,
      available: !platformConflict && !manualConflict && !googleConflict,
      blockedBy: platformConflict ? "booking"
               : manualConflict   ? "manual"
               : googleConflict   ? "calendar"
               : undefined,
    };
  });

  return NextResponse.json(slots);
}
