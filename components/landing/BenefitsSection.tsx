"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Clock, CreditCard, ShieldCheck, Headphones,
  FileVideo, UserCheck,
} from "lucide-react";

const benefits = [
  {
    icon: UserCheck,
    title: "Você não precisa saber de câmera",
    description: "Nossa equipe opera todos os equipamentos. Você foca em falar bem, a gente garante que você apareça bem.",
    color: "from-blue-500/20 to-blue-600/10",
    borderColor: "border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: FileVideo,
    title: "Produção completa inclusa",
    description: "Roteiro, gravação, edição, cortes para redes e entrega final. Tudo em um único lugar, sem precisar terceirizar.",
    color: "from-emerald-500/20 to-emerald-600/10",
    borderColor: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: ShieldCheck,
    title: "20+ anos de experiência",
    description: "Jornalismo, marketing e audiovisual na prática. Nós sabemos o que funciona na câmera e o que converte nas redes.",
    color: "from-violet-500/20 to-violet-600/10",
    borderColor: "border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: Clock,
    title: "Reserve online em minutos",
    description: "Sem WhatsApp, sem espera, sem burocracia. Escolha a data, o horário e confirme o pagamento pelo site.",
    color: "from-amber-500/20 to-amber-600/10",
    borderColor: "border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Headphones,
    title: "Atendimento humanizado",
    description: "Nossa equipe está presente em toda a sessão para garantir que você se sinta confortável e confiante na gravação.",
    color: "from-rose-500/20 to-rose-600/10",
    borderColor: "border-rose-500/20",
    iconColor: "text-rose-400",
  },
  {
    icon: CreditCard,
    title: "Pagamento seguro e flexível",
    description: "Pague via cartão, Pix ou parcelado. Processamento 100% seguro com confirmação instantânea da sua reserva.",
    color: "from-cyan-500/20 to-cyan-600/10",
    borderColor: "border-cyan-500/20",
    iconColor: "text-cyan-400",
  },
];

export function BenefitsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="services" className="section-padding relative bg-studio-surface/20">
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            Por que escolher a Propagare
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Simples para você.
            <br />
            <span className="text-gradient-blue">Profissional para o seu público.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Cada detalhe do nosso processo foi pensado para eliminar a fricção
            e garantir que você saia com conteúdo de qualidade toda vez.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 * idx }}
                className={`relative p-6 rounded-2xl bg-gradient-to-br ${benefit.color} border ${benefit.borderColor} group hover:scale-[1.02] transition-all duration-300`}
              >
                <div className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 ${benefit.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-white mb-2 leading-snug">{benefit.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
