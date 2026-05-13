"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Users, Tag, Plus, Minus, Clock } from "lucide-react";
import { formatCurrency, formatDate, addMinutesToTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { ScriptGenerator } from "./ScriptGenerator";
import type { ServiceWithAddons, BookingFormData } from "@/types";

const schema = z.object({
  notes: z.string().max(500).optional(),
  couponCode: z.string().optional(),
});

interface BookingDetailsProps {
  service: ServiceWithAddons;
  formData: BookingFormData;
  onUpdate: (data: Partial<BookingFormData>) => void;
  onBack: () => void;
  onNext: (data: Partial<BookingFormData>) => void;
}

const DURATION_OPTIONS = [
  { hours: 1, label: "1 hora" },
  { hours: 2, label: "2 horas" },
  { hours: 3, label: "3 horas" },
  { hours: 4, label: "4 horas" },
  { hours: 6, label: "6 horas" },
  { hours: 8, label: "8 horas (dia inteiro)" },
];

export function BookingDetails({ service, formData, onUpdate, onBack, onNext }: BookingDetailsProps) {
  const [guests, setGuests] = useState(formData.guests || 1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(formData.addonIds || []);
  const [coupon, setCoupon] = useState(formData.couponCode || "");
  const [durationHours, setDurationHours] = useState(formData.durationHours || 1);
  const [generatedScript, setGeneratedScript] = useState(formData.generatedScript || "");

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { notes: formData.notes, couponCode: formData.couponCode },
  });

  const durationMinutes = durationHours * 60;
  const endTime = addMinutesToTime(formData.startTime, durationMinutes);

  const addonsPrice = service.addons
    .filter((a) => selectedAddons.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  // Price = base × number of hours
  const basePrice = service.price * durationHours;
  const total = basePrice + addonsPrice;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const onSubmit = (data: z.infer<typeof schema>) => {
    onNext({
      ...data,
      guests,
      addonIds: selectedAddons,
      couponCode: coupon,
      durationHours,
      generatedScript,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar
      </button>

      <h2 className="text-2xl font-bold text-white mb-2">Detalhes da reserva</h2>
      <p className="text-white/40 mb-8">Personalize sua sessão e receba seu roteiro grátis.</p>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-4">

          {/* Duration selector */}
          <div className="card-premium p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-brand-400" />
              <h3 className="font-medium text-white">Duração da sessão</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {DURATION_OPTIONS.map((opt) => {
                const isSelected = durationHours === opt.hours;
                return (
                  <button
                    key={opt.hours}
                    type="button"
                    onClick={() => setDurationHours(opt.hours)}
                    className={cn(
                      "flex flex-col items-center justify-center py-3 px-2 rounded-xl border text-sm transition-all duration-200",
                      isSelected
                        ? "bg-brand-600/20 border-brand-500 text-white font-semibold shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                        : "bg-white/[0.02] border-white/[0.08] text-white/50 hover:border-white/20 hover:text-white/80"
                    )}
                  >
                    <span className={cn("font-bold text-base", isSelected ? "text-white" : "")}>
                      {opt.hours}h
                    </span>
                    <span className="text-[10px] mt-0.5 text-white/40">
                      {formatCurrency(service.price * opt.hours)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-white/30 mt-3">
              Preço base: {formatCurrency(service.price)}/hora · Sessão de {durationHours}h ={" "}
              {formatCurrency(basePrice)}
            </p>
          </div>

          {/* Guests */}
          <div className="card-premium p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-white/40" />
                <h3 className="font-medium text-white">Número de pessoas</h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-white font-semibold w-4 text-center">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests(Math.min(service.maxGuests, guests + 1))}
                  className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-xs text-white/30">Máximo: {service.maxGuests} pessoas</p>
          </div>

          {/* Addons */}
          {service.addons.length > 0 && (
            <div className="card-premium p-6">
              <h3 className="font-medium text-white mb-4">Adicionais</h3>
              <div className="space-y-3">
                {service.addons.map((addon) => {
                  const selected = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left",
                        selected
                          ? "bg-brand-600/10 border-brand-500/40"
                          : "bg-white/[0.02] border-white/[0.06] hover:border-white/15"
                      )}
                    >
                      <div>
                        <div className="text-sm font-medium text-white">{addon.name}</div>
                        {addon.description && (
                          <div className="text-xs text-white/40 mt-0.5">{addon.description}</div>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-white">
                          + {formatCurrency(addon.price)}
                        </span>
                        <div className={cn(
                          "w-5 h-5 rounded-full border flex items-center justify-center transition-all",
                          selected ? "bg-brand-600 border-brand-600" : "border-white/20"
                        )}>
                          {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Notes */}
          <div className="card-premium p-6">
            <h3 className="font-medium text-white mb-3">Observações (opcional)</h3>
            <textarea
              {...register("notes")}
              rows={3}
              placeholder="Configuração especial, necessidades técnicas, etc."
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white/70 placeholder:text-white/20 focus:outline-none focus:border-brand-500/50 resize-none"
            />
          </div>

          {/* Coupon */}
          <div className="card-premium p-6">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-white/40" />
              <h3 className="font-medium text-white">Cupom de desconto</h3>
            </div>
            <div className="flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                placeholder="NEXUS20"
                className="flex-1 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white/70 placeholder:text-white/20 focus:outline-none focus:border-brand-500/50 uppercase"
              />
              <button
                type="button"
                className="px-5 py-3 rounded-xl glass border border-white/10 text-sm text-white/60 hover:text-white transition-colors"
              >
                Aplicar
              </button>
            </div>
          </div>

          {/* AI Script Generator */}
          <ScriptGenerator
            durationMinutes={durationMinutes}
            onScriptGenerated={(s) => setGeneratedScript(s)}
          />
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="card-premium p-6 sticky top-24">
            <h3 className="font-semibold text-white mb-5">Resumo</h3>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Serviço</span>
                <span className="text-white font-medium">{service.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Data</span>
                <span className="text-white">{formatDate(formData.date)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Horário</span>
                <span className="text-white">
                  {formData.startTime} – {endTime}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Duração</span>
                <span className="text-white">{durationHours}h ({durationMinutes} min)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Pessoas</span>
                <span className="text-white">{guests}</span>
              </div>
            </div>

            <div className="border-t border-white/[0.06] pt-4 space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">
                  {formatCurrency(service.price)} × {durationHours}h
                </span>
                <span className="text-white">{formatCurrency(basePrice)}</span>
              </div>
              {addonsPrice > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Adicionais</span>
                  <span className="text-white">+ {formatCurrency(addonsPrice)}</span>
                </div>
              )}
              {generatedScript && (
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Roteiro IA</span>
                  <span className="text-brand-400 font-medium">Grátis ✓</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/[0.06] pt-4 flex justify-between mb-6">
              <span className="font-semibold text-white">Total</span>
              <span className="text-xl font-bold text-white">{formatCurrency(total)}</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all duration-200 btn-glow"
            >
              Continuar para pagamento
            </button>

            <p className="text-xs text-white/25 text-center mt-3">
              Pagamento 100% seguro via Stripe
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
