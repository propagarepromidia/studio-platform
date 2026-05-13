"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Lock, Loader2, ExternalLink, FileText } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { formatCurrency, formatDate, addMinutesToTime } from "@/lib/utils";
import type { ServiceWithAddons, BookingFormData } from "@/types";

const authSchema = z.object({
  name: z.string().min(3, "Nome completo obrigatório"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(11, "Telefone inválido"),
});

type AuthFields = z.infer<typeof authSchema>;

interface BookingConfirmationProps {
  service: ServiceWithAddons;
  formData: BookingFormData;
  onBack: () => void;
}

export function BookingConfirmation({ service, formData, onBack }: BookingConfirmationProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const onSubmit = async (auth: AuthFields) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/stripe/checkout", {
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

      if (!res.ok) throw new Error("Erro ao criar sessão de pagamento");

      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setError("Ocorreu um erro. Tente novamente.");
      setLoading(false);
    }
  };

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
        Quase lá! Insira seus dados para confirmar a reserva.
      </p>

      <div className="grid lg:grid-cols-5 gap-6">
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 space-y-4">
          {/* Auth form */}
          <div className="card-premium p-6 space-y-4">
            <h3 className="font-semibold text-white">Dados pessoais</h3>

            <div>
              <label className="block text-xs text-white/40 mb-1.5">Nome completo</label>
              <input
                {...register("name")}
                placeholder="Seu nome completo"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
              />
              {errors.name && (
                <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-white/40 mb-1.5">E-mail</label>
              <input
                {...register("email")}
                type="email"
                placeholder="seu@email.com"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
              />
              {errors.email && (
                <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-white/40 mb-1.5">Telefone / WhatsApp</label>
              <input
                {...register("phone")}
                placeholder="(43) 99999-9999"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-brand-500/50"
              />
              {errors.phone && (
                <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>
              )}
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
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                Ir para pagamento — {formatCurrency(total)}
                <ExternalLink className="w-4 h-4 opacity-60" />
              </>
            )}
          </motion.button>

          <div className="flex items-center justify-center gap-2 text-xs text-white/25">
            <Lock className="w-3.5 h-3.5" />
            Pagamento seguro via Stripe com criptografia SSL
          </div>
        </form>

        {/* Order summary */}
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
                <span className="text-white">{durationHours}h ({durationMinutes} min)</span>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">{formatCurrency(service.price)} × {durationHours}h</span>
                <span className="text-white">{formatCurrency(basePrice)}</span>
              </div>
              {formData.addonIds.length > 0 && (
                <>
                  {service.addons
                    .filter((a) => formData.addonIds.includes(a.id))
                    .map((a) => (
                      <div key={a.id} className="flex justify-between text-sm">
                        <span className="text-white/40">{a.name}</span>
                        <span className="text-white">+ {formatCurrency(a.price)}</span>
                      </div>
                    ))}
                </>
              )}
              {formData.generatedScript && (
                <div className="flex justify-between text-sm">
                  <span className="text-white/40 flex items-center gap-1">
                    <FileText className="w-3 h-3" /> Roteiro IA
                  </span>
                  <span className="text-brand-400 font-medium">Grátis</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/[0.06] pt-4 flex justify-between">
              <span className="font-semibold text-white">Total</span>
              <span className="text-xl font-bold text-white">{formatCurrency(total)}</span>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-brand-600/5 border border-brand-500/10 text-xs text-white/30 leading-relaxed">
              Após o pagamento, você receberá a confirmação por e-mail com todos
              os detalhes da sua reserva.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
