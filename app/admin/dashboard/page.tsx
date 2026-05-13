import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { isGoogleConnected } from "@/lib/google-calendar";
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from "date-fns";

async function getDashboardData() {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(now, { weekStartsOn: 1 });

  const [
    totalBookings,
    confirmedBookings,
    pendingBookings,
    cancelledBookings,
    totalClients,
    monthPayments,
    weekBookings,
    recentBookings,
    upcomingBookings,
  ] = await Promise.all([
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "CONFIRMED" } }),
    prisma.booking.count({ where: { status: "PENDING" } }),
    prisma.booking.count({ where: { status: "CANCELLED" } }),
    prisma.user.count({ where: { role: "CLIENT" } }),
    prisma.payment.aggregate({
      where: {
        createdAt: { gte: monthStart, lte: monthEnd },
        status: "PAID",
      },
      _sum: { amount: true },
    }),
    prisma.booking.findMany({
      where: {
        date: { gte: weekStart, lte: weekEnd },
        status: { in: ["CONFIRMED", "PENDING"] },
      },
      include: {
        user: { select: { name: true, email: true, avatar: true } },
        service: { select: { name: true, thumbnail: true } },
        payment: { select: { status: true, amount: true } },
      },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
    }),
    prisma.booking.findMany({
      where: { status: { in: ["CONFIRMED", "PENDING"] } },
      include: {
        user: { select: { name: true, email: true, avatar: true } },
        service: { select: { name: true, duration: true } },
        payment: { select: { status: true, amount: true, paidAt: true } },
      },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
      take: 8,
    }),
    prisma.booking.findMany({
      where: {
        date: { gte: now },
        status: "CONFIRMED",
      },
      include: {
        user: { select: { name: true, avatar: true } },
        service: { select: { name: true } },
      },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
      take: 5,
    }),
  ]);

  // Monthly revenue last 6 months
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    return { start: startOfMonth(d), end: endOfMonth(d), label: format(d, "MMM") };
  }).reverse();

  const monthlyRevenue = await Promise.all(
    months.map(async (m) => {
      const agg = await prisma.payment.aggregate({
        where: { createdAt: { gte: m.start, lte: m.end }, status: "PAID" },
        _sum: { amount: true },
      });
      return { month: m.label, revenue: agg._sum.amount ?? 0 };
    })
  );

  return {
    stats: {
      totalRevenue: monthPayments._sum.amount ?? 0,
      totalBookings,
      confirmedBookings,
      pendingBookings,
      cancelledBookings,
      totalClients,
      revenueThisMonth: monthPayments._sum.amount ?? 0,
      bookingsThisMonth: weekBookings.length,
    },
    recentBookings,
    upcomingBookings,
    monthlyRevenue,
    weekBookings,
  };
}

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard Admin — Propagare PRO Mídia" };

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ google?: string }>;
}) {
  const [data, googleConnected, params] = await Promise.all([
    getDashboardData(),
    isGoogleConnected(),
    searchParams,
  ]);

  return (
    <AdminDashboard
      {...data}
      googleConnected={googleConnected}
      googleParam={params.google}
    />
  );
}
