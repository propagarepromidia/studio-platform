"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, CreditCard, Lock, Loader2, ExternalLink,
  FileText, QrCode, Copy, CheckCircle2, Smartphone,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { formatCurrency, formatDate, addMinutesToTime } from "@/lib/utils";
import type { ServiceWithAddons, BookingFormData } from "@/types";

const authSchema = z.object({
  name: z.string().min(3, "Nome completo obrigatório"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone inválido"),
  cpfCnpj: z.string().optional(),
});

type AuthFields = z.infer<typeof authSchema>;

interface PixData {
  image: string;
  payload: string;
  expiration: string;
}

interface CheckoutResponse {
  bookingId: string;
  invoiceUrl: string;
  pixQrCode: PixData | null;
  successUrl: string;
  total: number;
}

interface BookingConfirmationProps {
  service: ServiceWithAddons;
  formData: BookingFormData;
  onBack: () => void;
}

export function BookingConfirmation({ service, formData, onBack }: BookingConfirmationProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkout, setCheckout] = useState<CheckoutResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<AuthFields>({
    resolver: zodResolver(authSchema),
  });

  const durationHours = formData.durationHours ?? 1;
  const durationMinutes = durationHours * 60;
  const endTime = addMinutesToTime(formData.startTime, durationMinutes);
  const basePrice = service.price * durationHours;
  const addonsPrice = service.addons
    .filter((a) => formData.addonIds.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);
  const total = basePrice + addonsPrice;

  const copyPix = async () => {
    if (!checkout?.pixQrCode?.payload) return;
    await navigator.clipboard.writeText(checkout.pixQrCode.payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const onSubmit = async (auth: AuthFields) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/asaas/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: formData.serviceId,
          date: formData.date,
          startTime: formData.startTime,
          guests: formData.guests,
          notes: formData.notes,
          addonIds: formData.addonIds,
          couponCode: formData.couponCode,
          durationHours,
          generatedScript: formData.generatedScript,
          customer: auth,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erro ao gerar cobrança.");

      setCheckout(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ocorreu um erro. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  // ── Tela de pagamento (pós-checkout) ──────────────────────────────────────
  if (checkout) {
    return (
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mx-auto mb-4">
            <QrCode className="w-8 h-8 text-brand-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Escolha como pagar</h2>
          <p className="text-white/50 text-sm">Sua reserva está reservada por 30 minutos</p>
        </div>

        <div className="space-y-4">
          {/* PIX */}
          {checkout.pixQrCode && (
            <div className="card-premium p-6">
              <div className="flex items-center gap-2 mb-4">
                <Smartphone className="w-5 h-5 text-brand-400" />
                <h3 className="font-semibold text-white">Pagar com PIX</h3>
                <span className="ml-auto text-xs bg-green-500/20 border border-green-500/30 text-green-400 px-2 py-0.5 rounded-full font-medium">
                  Confirmação instantânea
                </span>
              </div>

              {/* QR Code */}
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white rounded-2xl">
                  <img
                    src={`data:image/png;base64,${checkout.pixQrCode.image}`}
                    alt="QR Code PIX"
                    className="w-44 h-44"
                  />
                </div>
              </div>

              <p className="text-xs text-white/40 text-center mb-3">
                Ou copie o código PIX abaixo
              </p>

              <button
                onClick={copyPix}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium transition-all ${
                  copied
                    ? "bg-green-500/20 border-green-500/40 text-green-400"
                    : "bg-white/[0.04] border-white/10 text-white/70 hover:text-white hover:border-white/20"
                }`}
              >
                {copied ? (
                  <><CheckCircle2 className="w-4 h-4" /> Copiado!</>
                ) : (
                  <><Copy className="w-4 h-4" /> Copiar código PIX</>
                )}
              </button>
            </div>
          )}

          {/* Cartão / Outro */}
          <div className="card-premium p-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-white/50" />
              <h3 className="font-semibold text-white">Pagar com cartão de crédito</h3>
            </div>
            <p className="text-sm text-white/40 mb-4">
              Clique abaixo para acessar a página de pagamento segura.
            </p>
            <a
              href={checkout.invoiceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow"
            >
              <CreditCard className="w-4 h-4" />
              Pagar com cartão — {formatCurrency(total)}
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>

          {/* Aguardando */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center">
            <p className="text-xs text-white/30">
              Após o pagamento, sua reserva será confirmada automaticamente e você receberá um e-mail de confirmação.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── Formulário de dados ───────────────────────────────────────────────────
  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar
      </button>

      <h2 className="text-2xl font-bold text-white mb-2">Seus dados e pagamento</h2>
      <p className="text-white/40 mb-8">
        Quase lá! Insira seus dados para gerar a cobrança.
      </p>

      <div className="grid lg:grid-cols-5 gap-6">
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 space-y-4">
          <div className="card-premium p-6 space-y-4">
            <h3 className="font-semibold text-white">Dados pessoais</h3>

            <div>
              <label className="block text-xs text-white/40 mb-1.5">Nome completo</label>
              <input
                {...register("name")}
                placeholder="Seu nome completo"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-xs text-white/40 mb-1.5">E-mail</label>
              <input
                {...register("email")}
                type="email"
                placeholder="seu@email.com"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-white/40 mb-1.5">WhatsApp</label>
                <input
                  {...register("phone")}
                  placeholder="(43) 99999-9999"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
                />
                {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5">CPF (opcional)</label>
                <input
                  {...register("cpfCnpj")}
                  placeholder="000.000.000-00"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
              {error}
            </div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={!loading ? { scale: 1.01 } : {}}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-semibold transition-all duration-200 btn-glow disabled:opacity-60"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Gerando cobrança...</>
            ) : (
              <><QrCode className="w-5 h-5" /> Gerar PIX e opções de pagamento</>
            )}
          </motion.button>

          <div className="flex items-center justify-center gap-2 text-xs text-white/25">
            <Lock className="w-3.5 h-3.5" />
            Pagamento seguro via Asaas · PIX e Cartão de crédito
          </div>
        </form>

        {/* Resumo */}
        <div className="lg:col-span-2">
          <div className="card-premium p-6">
            <h3 className="font-semibold text-white mb-5">Resumo final</h3>

            <div className="space-y-3 mb-5 text-sm">
              <div className="flex justify-between">
                <span className="text-white/40">Serviço</span>
                <span className="text-white font-medium">{service.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Data</span>
                <span className="text-white">{formatDate(formData.date)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Horário</span>
                <span className="text-white">{formData.startTime} – {endTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Duração</span>
                <span className="text-white">{durationHours}h</span>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">{formatCurrency(service.price)} × {durationHours}h</span>
                <span className="text-white">{formatCurrency(basePrice)}</span>
              </div>
              {service.addons.filter((a) => formData.addonIds.includes(a.id)).map((a) => (
                <div key={a.id} className="flex justify-between text-sm">
                  <span className="text-white/40">{a.name}</span>
                  <span className="text-white">+ {formatCurrency(a.price)}</span>
                </div>
              ))}
              {formData.generatedScript && (
                <div className="flex justify-between text-sm">
                  <span className="text-white/40 flex items-center gap-1">
                    <FileText className="w-3 h-3" /> Roteiro IA
                  </span>
                  <span className="text-brand-400 font-medium">Grátis</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/[0.06] pt-4 flex justify-between mb-4">
              <span className="font-semibold text-white">Total</span>
              <span className="text-xl font-bold text-white">{formatCurrency(total)}</span>
            </div>

            <div className="p-3 rounded-xl bg-brand-600/5 border border-brand-500/10 text-xs text-white/30 leading-relaxed">
              Aceita PIX (confirmação imediata) e cartão de crédito.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
