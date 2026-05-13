import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ClientDashboard } from "@/components/client/ClientDashboard";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata = { title: "Minha Conta — Propagare PRO Mídia" };

export default async function ClientDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.id },
    include: {
      bookings: {
        include: {
          service: { select: { name: true, thumbnail: true, duration: true } },
          payment: { select: { status: true, amount: true, paidAt: true, receiptUrl: true } },
        },
        orderBy: { date: "desc" },
        take: 20,
      },
      notifications: {
        where: { isRead: false },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!user) redirect("/login");

  return <ClientDashboard user={user} />;
}
