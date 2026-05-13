"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, Clock, CreditCard, Download, Bell, LogOut, Zap, Plus, ArrowRight } from "lucide-react";
import { formatCurrency, formatDate, formatDateTime, STATUS_LABELS, STATUS_COLORS } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ClientDashboardProps {
  user: {
    name: string;
    email: string;
    avatar?: string | null;
    bookings: any[];
    notifications: any[];
  };
}

export function ClientDashboard({ user }: ClientDashboardProps) {
  const upcoming = user.bookings.filter(
    (b) => new Date(b.date) >= new Date() && ["CONFIRMED", "PENDING"].includes(b.status)
  );
  const past = user.bookings.filter(
    (b) => new Date(b.date) < new Date() || b.status === "COMPLETED"
  );

  const totalSpent = user.bookings
    .filter((b) => b.payment?.status === "PAID")
    .reduce((sum, b) => sum + (b.payment?.amount ?? 0), 0);

  return (
    <div className="min-h-screen bg-studio-darker">
      {/* Header */}
      <header className="border-b border-white/[0.06] bg-studio-dark/50 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white tracking-tight hidden sm:block">
              Studio <span className="text-brand-400">Nexus</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-xl glass border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white transition-colors">
              <Bell className="w-4 h-4" />
              {user.notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {user.notifications.length}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/[0.06]">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-xs font-bold text-white">
                {user.name[0]}
              </div>
              <span className="text-sm text-white/70 hidden sm:block">{user.name.split(" ")[0]}</span>
            </div>

            <button className="w-9 h-9 rounded-xl glass border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-white">
            Olá, {user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-white/40 mt-1">Gerencie suas reservas e acompanhe seus projetos.</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8"
        >
          {[
            { label: "Próximas sessões", value: String(upcoming.length), icon: Calendar, color: "text-brand-400" },
            { label: "Sessões realizadas", value: String(past.length), icon: Clock, color: "text-emerald-400" },
            { label: "Total investido", value: formatCurrency(totalSpent), icon: CreditCard, color: "text-violet-400" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card-premium p-5">
                <Icon className={cn("w-5 h-5 mb-3", s.color)} />
                <div className="text-xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-white/30 mt-0.5">{s.label}</div>
              </div>
            );
          })}
        </motion.div>

        {/* New booking CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 p-6 rounded-2xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-between gap-4"
        >
          <div>
            <h3 className="font-semibold text-white mb-1">Pronto para a próxima gravação?</h3>
            <p className="text-sm text-white/40">Reserve seu horário online em menos de 2 minutos.</p>
          </div>
          <Link
            href="/book"
            className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow"
          >
            <Plus className="w-4 h-4" />
            Nova reserva
          </Link>
        </motion.div>

        {/* Upcoming bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white">Próximas sessões</h2>
          </div>

          {upcoming.length === 0 ? (
            <div className="card-premium p-10 text-center">
              <Calendar className="w-10 h-10 text-white/15 mx-auto mb-3" />
              <p className="text-white/30 text-sm">Nenhuma sessão agendada</p>
              <Link href="/book" className="inline-flex items-center gap-1 text-sm text-brand-400 hover:text-brand-300 mt-3 transition-colors">
                Agendar agora <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map((b) => (
                <div key={b.id} className="card-premium p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-white">{b.service.name}</span>
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[11px] font-medium border",
                        STATUS_COLORS[b.status]
                      )}>
                        {STATUS_LABELS[b.status]}
                      </span>
                    </div>
                    <div className="text-sm text-white/40">
                      {formatDate(b.date, "EEEE, dd 'de' MMMM")} · {b.startTime} – {b.endTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-semibold text-white">{formatCurrency(b.finalPrice)}</div>
                      <div className="text-xs text-white/30">
                        {b.payment?.status === "PAID" ? "Pago" : "Pendente"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Past bookings */}
        {past.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-semibold text-white mb-4">Histórico</h2>
            <div className="card-premium divide-y divide-white/[0.04]">
              {past.slice(0, 6).map((b) => (
                <div key={b.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{b.service.name}</div>
                    <div className="text-xs text-white/30">{formatDate(b.date)} · {b.startTime}</div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[11px] font-medium border",
                      STATUS_COLORS[b.status]
                    )}>
                      {STATUS_LABELS[b.status]}
                    </span>
                    {b.payment?.receiptUrl && (
                      <a href={b.payment.receiptUrl} target="_blank" rel="noopener noreferrer"
                        className="w-7 h-7 rounded-lg glass flex items-center justify-center text-white/30 hover:text-white transition-colors">
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
