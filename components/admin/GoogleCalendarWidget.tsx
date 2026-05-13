"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, XCircle, ExternalLink, Loader2, Unlink } from "lucide-react";

interface Props {
  initialConnected: boolean;
  googleParam?: string; // from URL ?google=connected|error
}

export function GoogleCalendarWidget({ initialConnected, googleParam }: Props) {
  const [connected, setConnected] = useState(initialConnected);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">(
    googleParam === "connected" ? "success"
    : googleParam === "error"   ? "error"
    : "idle"
  );

  const handleConnect = () => {
    setLoading(true);
    window.location.href = "/api/google/auth";
  };

  const handleDisconnect = async () => {
    setLoading(true);
    const res = await fetch("/api/google/disconnect", { method: "POST" });
    if (res.ok) { setConnected(false); setStatus("idle"); }
    setLoading(false);
  };

  return (
    <div className="card-premium p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Google Calendar icon */}
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" fill="#4285F4"/>
              <rect x="3" y="9" width="18" height="6" fill="#1A73E8"/>
              <rect x="8" y="3" width="8" height="6" fill="#EA4335"/>
              <rect x="3" y="15" width="18" height="6" rx="2" fill="#34A853"/>
              <rect x="3" y="15" width="8" height="6" fill="#FBBC04"/>
              <text x="12" y="22" textAnchor="middle" fontSize="7" fill="white" fontWeight="bold">G</text>
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Google Calendar</h3>
            <p className="text-xs text-white/40">
              {connected ? "Conectado — bloqueio automático ativo" : "Não conectado"}
            </p>
          </div>
        </div>

        {connected ? (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Ativo
          </span>
        ) : (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/40">
            <XCircle className="w-3 h-3" />
            Inativo
          </span>
        )}
      </div>

      {/* Status messages */}
      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400"
        >
          Google Calendar conectado com sucesso! Seus eventos serão sincronizados automaticamente.
        </motion.div>
      )}
      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400"
        >
          Erro ao conectar. Verifique as credenciais GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET no .env.local.
        </motion.div>
      )}

      {connected ? (
        <div className="space-y-3">
          <div className="text-xs text-white/40 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              Horários ocupados no seu Google Calendar bloqueiam o agendamento online
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              Novas reservas são criadas automaticamente como eventos no calendário
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
              Lembretes por e-mail 24h antes e popup 1h e 15min antes
            </div>
          </div>

          <button
            onClick={handleDisconnect}
            disabled={loading}
            className="flex items-center gap-2 text-xs text-white/30 hover:text-red-400 transition-colors"
          >
            {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Unlink className="w-3 h-3" />}
            Desconectar Google Calendar
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-white/40 leading-relaxed">
            Conecte sua conta Google para sincronizar sua agenda. Quando você tiver compromissos,
            esses horários serão automaticamente bloqueados para novos agendamentos.
          </p>

          <button
            onClick={handleConnect}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm text-white font-medium transition-all disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Calendar className="w-4 h-4 text-brand-400" />
                Conectar Google Calendar
                <ExternalLink className="w-3 h-3 text-white/30" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
