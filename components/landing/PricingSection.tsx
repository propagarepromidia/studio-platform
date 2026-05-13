"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Zap, Star, ExternalLink } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const PRICING_IMG =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/Post-Instagram-Tabela-de-Valores-Academia-Chamativo-Verde-2-819x1024.jpg";

const plans = [
  {
    id: "oferta-especial",
    name: "Oferta Especial",
    badge: "Mais Popular",
    description: "Tudo que você precisa para lançar seu conteúdo com qualidade profissional.",
    priceOriginal: 550,
    price: 350,
    duration: 60,
    features: [
      "1 hora de gravação em estúdio",
      "3 câmeras simultâneas em 4K",
      "Áudio profissional (microfone de estúdio)",
      "Iluminação de cinema",
      "Suporte técnico completo",
      "Episódio editado pronto para publicar",
      "10 cortes otimizados para redes sociais",
      "Arquivo bruto completo",
    ],
    cta: "Quero essa oferta",
    popular: true,
    whatsapp: true,
  },
  {
    id: "podcast-premium",
    name: "Gravação Premium",
    badge: undefined,
    description: "Para quem precisa de mais tempo ou quer recursos extras de pós-produção.",
    priceOriginal: undefined,
    price: 790,
    duration: 240,
    features: [
      "4 horas de gravação em estúdio",
      "3 câmeras simultâneas em 4K",
      "Áudio profissional",
      "Iluminação de cinema",
      "Roteiro personalizado",
      "Operador de câmera incluso",
      "Edição completa do episódio",
      "20 cortes para redes sociais",
      "Legendas automáticas e estilizadas",
      "Entrega em até 48h",
    ],
    cta: "Reservar online",
    popular: false,
    whatsapp: false,
  },
  {
    id: "producao-externa",
    name: "Gravação Externa",
    badge: undefined,
    description: "Levamos toda a nossa estrutura até a sua loja, empresa ou evento.",
    priceOriginal: undefined,
    price: null,
    duration: null,
    features: [
      "Gravação na sua locação",
      "Equipamento profissional deslocado",
      "Câmeras em 4K",
      "Áudio profissional",
      "Iluminação portátil",
      "Padrão Propagare de qualidade",
      "Ideal para eventos e lojas",
      "Orçamento sob consulta",
    ],
    cta: "Solicitar orçamento",
    popular: false,
    whatsapp: true,
  },
];

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="pricing" className="section-padding relative">
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            Planos & Valores
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Pacotes profissionais
            <br />
            <span className="text-gradient-blue">com valores acessíveis.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Escolha o pacote ideal para o seu projeto.
            Todos incluem suporte técnico completo e entrega profissional.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-4 items-start mb-12">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * idx }}
              className={`relative rounded-3xl p-8 border transition-all duration-300 ${
                plan.popular
                  ? "bg-brand-600/10 border-brand-500/40 shadow-glow-sm"
                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/10"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-600 text-white text-xs font-semibold">
                    <Star className="w-3 h-3 fill-current" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.price ? (
                  <div>
                    {plan.priceOriginal && (
                      <div className="text-sm text-white/30 line-through mb-0.5">
                        {formatCurrency(plan.priceOriginal)}
                      </div>
                    )}
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-white tracking-tight">
                        {formatCurrency(plan.price)}
                      </span>
                    </div>
                    {plan.duration && (
                      <div className="text-sm text-white/40 mt-1">
                        {plan.duration >= 60 ? `${plan.duration / 60}h` : `${plan.duration}min`} de estúdio
                      </div>
                    )}
                    {plan.priceOriginal && (
                      <div className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-semibold">
                        Economia de {formatCurrency(plan.priceOriginal - plan.price)}
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <div className="text-2xl font-bold text-white">Sob consulta</div>
                    <div className="text-sm text-white/40 mt-1">Orçamento personalizado</div>
                  </div>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      plan.popular
                        ? "bg-brand-600/20 border border-brand-500/30"
                        : "bg-white/5 border border-white/10"
                    }`}>
                      <Check className={`w-3 h-3 ${plan.popular ? "text-brand-400" : "text-white/50"}`} />
                    </div>
                    <span className="text-white/60">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.whatsapp ? (
                <a
                  href="https://wa.me/554330160201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 ${
                    plan.popular
                      ? "bg-brand-600 hover:bg-brand-500 text-white btn-glow"
                      : "bg-white/[0.06] hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  {plan.cta}
                </a>
              ) : (
                <Link
                  href={`/book?plan=${plan.id}`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 bg-white/[0.06] hover:bg-white/10 text-white border border-white/10"
                >
                  <Zap className="w-4 h-4" />
                  {plan.cta}
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Pricing table image from real site */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-sm text-white/30 text-center">Tabela de valores completa</p>
          <div className="relative max-w-xs w-full rounded-2xl overflow-hidden border border-white/[0.06]">
            <Image
              src={PRICING_IMG}
              alt="Tabela de valores Propagare PRO Mídia"
              width={400}
              height={500}
              className="w-full h-auto"
            />
          </div>

          <p className="text-sm text-white/30 text-center mt-2">
            Dúvidas sobre valores?{" "}
            <a
              href="https://wa.me/554330160201"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-brand-400 transition-colors underline underline-offset-4"
            >
              Fale pelo WhatsApp (43) 3016-0201
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
