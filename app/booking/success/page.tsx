export const dynamic = "force-dynamic";
import Link from "next/link";
import { CheckCircle2, Calendar, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate, formatCurrency } from "@/lib/utils";

async function getBooking(bookingId: string) {
  return prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      service: { select: { name: true } },
      user: { select: { name: true, email: true } },
      payment: { select: { amount: true, status: true } },
    },
  });
}

export default async function BookingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ booking_id?: string }>;
}) {
  const params = await searchParams;
  const booking = params.booking_id ? await getBooking(params.booking_id) : null;

  return (
    <div className="min-h-screen bg-studio-darker flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-hero-gradient opacity-50" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative max-w-md w-full text-center">
        {/* Success icon */}
        <div className="relative inline-flex mb-8">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
          <div className="absolute inset-0 rounded-full bg-emerald-500/5 blur-xl" />
        </div>

        <h1 className="text-3xl font-bold text-white mb-3">Reserva confirmada!</h1>
        <p className="text-white/40 mb-8">
          Sua sessão no Studio Nexus foi reservada com sucesso.
          Você receberá a confirmação por e-mail em instantes.
        </p>

        {booking && (
          <div className="card-premium p-6 mb-8 text-left space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Serviço</span>
              <span className="text-white font-medium">{booking.service.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Data</span>
              <span className="text-white">{formatDate(booking.date)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/40">Horário</span>
              <span className="text-white">{booking.startTime} – {booking.endTime}</span>
            </div>
            <div className="flex justify-between text-sm border-t border-white/[0.06] pt-4">
              <span className="text-white font-semibold">Total pago</span>
              <span className="text-white font-bold">
                {formatCurrency(booking.payment?.amount ?? booking.finalPrice)}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow"
          >
            <Calendar className="w-4 h-4" />
            Ver minhas reservas
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl glass border border-white/10 text-white/60 hover:text-white font-medium text-sm transition-all"
          >
            Voltar ao início
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
