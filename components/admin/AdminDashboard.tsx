"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, Calendar, Users, DollarSign,
  Clock, CheckCircle, XCircle, AlertCircle, LayoutDashboard,
  Settings, Package, UserCheck, BarChart3, LogOut
} from "lucide-react";
import { GoogleCalendarWidget } from "./GoogleCalendarWidget";
import Link from "next/link";
import { formatCurrency, formatDate, STATUS_LABELS, STATUS_COLORS } from "@/lib/utils";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

interface DashboardProps {
  googleConnected?: boolean;
  googleParam?: string;
  stats: {
    totalRevenue: number;
    totalBookings: number;
    confirmedBookings: number;
    pendingBookings: number;
    cancelledBookings: number;
    totalClients: number;
    revenueThisMonth: number;
    bookingsThisMonth: number;
  };
  recentBookings: any[];
  upcomingBookings: any[];
  monthlyRevenue: { month: string; revenue: number }[];
  weekBookings: any[];
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard", active: true },
  { icon: Calendar, label: "Agenda", href: "/admin/bookings" },
  { icon: Package, label: "Serviços", href: "/admin/services" },
  { icon: UserCheck, label: "Clientes", href: "/admin/clients" },
  { icon: BarChart3, label: "Relatórios", href: "/admin/reports" },
  { icon: Settings, label: "Configurações", href: "/admin/settings" },
];

function StatCard({
  icon: Icon, label, value, sub, color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className="card-premium p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="text-2xl font-bold text-white tracking-tight mb-0.5">{value}</div>
      <div className="text-xs text-white/40">{label}</div>
      {sub && <div className="text-xs text-brand-400 mt-1">{sub}</div>}
    </div>
  );
}

export function AdminDashboard({ stats, recentBookings, upcomingBookings, monthlyRevenue, googleConnected, googleParam }: DashboardProps) {
  return (
    <div className="min-h-screen bg-studio-darker flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-60 flex-col fixed inset-y-0 left-0 border-r border-white/[0.06] bg-studio-dark">
        <div className="p-6 border-b border-white/[0.06]">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white tracking-tight">Studio Nexus</span>
          </Link>
          <div className="mt-1 text-xs text-white/30 pl-9">Admin</div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                  item.active
                    ? "bg-brand-600/15 text-brand-300 border border-brand-500/20"
                    : "text-white/40 hover:text-white hover:bg-white/[0.04]"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.06]">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/30 hover:text-white hover:bg-white/[0.04] w-full transition-colors">
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 lg:pl-60">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-white/[0.06] bg-studio-darker/80 backdrop-blur-xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Dashboard</h1>
              <p className="text-sm text-white/30">Visão geral do estúdio</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/[0.06] text-sm text-white/50">
                <Clock className="w-4 h-4" />
                <span className="hidden sm:block">
                  {new Date().toLocaleDateString("pt-BR", { dateStyle: "long" })}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <StatCard
              icon={DollarSign}
              label="Receita este mês"
              value={formatCurrency(stats.revenueThisMonth)}
              color="bg-emerald-500/10 text-emerald-400"
            />
            <StatCard
              icon={Calendar}
              label="Total de reservas"
              value={String(stats.totalBookings)}
              sub={`${stats.pendingBookings} pendentes`}
              color="bg-brand-500/10 text-brand-400"
            />
            <StatCard
              icon={CheckCircle}
              label="Confirmadas"
              value={String(stats.confirmedBookings)}
              color="bg-green-500/10 text-green-400"
            />
            <StatCard
              icon={Users}
              label="Clientes"
              value={String(stats.totalClients)}
              color="bg-violet-500/10 text-violet-400"
            />
          </motion.div>

          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-premium p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-white">Receita mensal</h2>
                <p className="text-sm text-white/30">Últimos 6 meses</p>
              </div>
              <div className="text-2xl font-bold text-white">
                {formatCurrency(stats.totalRevenue)}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", color: "#fff" }}
                  formatter={(v: number) => [formatCurrency(v), "Receita"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fill="url(#revenueGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Google Calendar widget */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <GoogleCalendarWidget initialConnected={!!googleConnected} googleParam={googleParam} />
          </motion.div>

          {/* Upcoming + Recent */}
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Upcoming */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card-premium p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-white">Próximas sessões</h2>
                <Link href="/admin/bookings" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                  Ver todas →
                </Link>
              </div>
              <div className="space-y-3">
                {upcomingBookings.length === 0 ? (
                  <p className="text-sm text-white/30 text-center py-6">Nenhuma sessão agendada</p>
                ) : (
                  upcomingBookings.map((b: any) => (
                    <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                      <div className="w-9 h-9 rounded-xl bg-brand-600/15 border border-brand-500/20 flex items-center justify-center text-xs font-bold text-brand-400 flex-shrink-0">
                        {b.user.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">{b.user.name}</div>
                        <div className="text-xs text-white/30 truncate">{b.service.name} · {b.startTime}</div>
                      </div>
                      <div className="text-xs text-white/40 flex-shrink-0">
                        {formatDate(b.date, "dd/MM")}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            {/* Recent bookings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="card-premium p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-white">Reservas recentes</h2>
                <Link href="/admin/bookings" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                  Ver todas →
                </Link>
              </div>
              <div className="space-y-3">
                {recentBookings.slice(0, 5).map((b: any) => (
                  <div key={b.id} className="flex items-center justify-between gap-3 py-2 border-b border-white/[0.04] last:border-0">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white truncate">{b.user.name}</div>
                      <div className="text-xs text-white/30">{b.service.name} · {formatDate(b.date)} {b.startTime}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-xs font-medium border",
                        STATUS_COLORS[b.status]
                      )}>
                        {STATUS_LABELS[b.status]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
