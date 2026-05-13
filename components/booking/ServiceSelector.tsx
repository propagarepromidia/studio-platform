"use client";

import { motion } from "framer-motion";
import { Check, Clock, Users, Star, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { ServiceWithAddons } from "@/types";

interface ServiceSelectorProps {
  services: ServiceWithAddons[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function ServiceSelector({ services, selectedId, onSelect }: ServiceSelectorProps) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-1">Escolha o serviço</h2>
        <p className="text-white/50">Clique no pacote que melhor atende sua produção.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, idx) => {
          const isSelected = selectedId === service.id;
          return (
            <motion.button
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * idx }}
              onClick={() => onSelect(service.id)}
              className={`relative w-full text-left rounded-2xl border-2 transition-all duration-200 overflow-hidden group ${
                isSelected
                  ? "bg-brand-600/20 border-brand-500 shadow-[0_0_30px_rgba(59,130,246,0.25)]"
                  : "bg-white/[0.05] border-white/20 hover:border-brand-500/60 hover:bg-white/[0.08]"
              }`}
            >
              {/* Popular badge */}
              {service.isFeatured && (
                <div className="absolute top-0 left-0 right-0 bg-brand-600 py-1.5 text-center text-[11px] font-bold uppercase tracking-widest text-white">
                  <Star className="w-3 h-3 inline mr-1 fill-current" />
                  Mais Popular — Melhor Custo-Benefício
                </div>
              )}

              <div className={`p-6 ${service.isFeatured ? "pt-10" : ""}`}>
                {/* Selected check */}
                {isSelected && (
                  <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center shadow-glow-sm">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Category */}
                <div className="text-[11px] font-bold uppercase tracking-widest text-brand-400 mb-2">
                  {service.category === "podcast" ? "🎙️ Podcast / Vídeo" :
                   service.category === "social"   ? "📱 Redes Sociais" :
                   service.category === "corporate"? "🏢 Corporativo" : service.category}
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4">{service.description}</p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-white/50 mb-4">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand-400" />
                    {service.duration >= 60 ? `${service.duration / 60}h` : `${service.duration}min`}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-brand-400" />
                    até {service.maxGuests} pessoas
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-5">
                  {service.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                      <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                  {service.features.length > 5 && (
                    <li className="text-xs text-white/40 pl-5">
                      + {service.features.length - 5} recursos inclusos
                    </li>
                  )}
                </ul>

                {/* Price + CTA */}
                <div className={`flex items-center justify-between pt-4 border-t ${
                  isSelected ? "border-brand-500/30" : "border-white/10"
                }`}>
                  <div>
                    <div className="text-2xl font-bold text-white tracking-tight">
                      {formatCurrency(service.price)}
                    </div>
                    <div className="text-xs text-white/40">por sessão</div>
                  </div>
                  <div className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-brand-600 text-white"
                      : "bg-white/10 text-white/80 group-hover:bg-brand-600 group-hover:text-white"
                  }`}>
                    {isSelected ? "Selecionado" : "Escolher"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <p className="text-center text-sm text-white/30 mt-6">
        Todos os planos incluem suporte técnico completo.
        Dúvidas?{" "}
        <a href="https://wa.me/554330160201" target="_blank" rel="noopener noreferrer"
           className="text-brand-400 hover:text-brand-300 transition-colors underline underline-offset-2">
          Fale no WhatsApp
        </a>
      </p>
    </div>
  );
}
