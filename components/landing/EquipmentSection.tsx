"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const COLLAGE_IMG =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/Green-Natural-Forest-Photo-Collage-1-682x1024.jpg";

const equipment = [
  {
    category: "Vídeo",
    items: ["3 câmeras profissionais em 4K", "Switcher de câmeras", "Gravação simultânea multi-ângulo", "Suporte para teleprompter"],
  },
  {
    category: "Áudio",
    items: ["Microfones profissionais de estúdio", "Mesa de som digital", "Mixagem em tempo real", "Cancelamento de ruído"],
  },
  {
    category: "Iluminação",
    items: ["Setup de iluminação de cinema", "Soft boxes profissionais", "Luz de fundo e preenchimento", "Correção de cor no set"],
  },
  {
    category: "Entrega",
    items: ["Arquivo bruto completo", "Episódio editado final", "10 cortes para redes sociais", "Legendas automáticas estilizadas"],
  },
];

export function EquipmentSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="equipment" className="section-padding relative">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-brand-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
              Equipamentos
            </div>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Estrutura moderna
              <br />
              <span className="text-gradient-blue">pronta para o seu conteúdo.</span>
            </h2>

            <p className="text-white/40 text-lg leading-relaxed mb-8">
              Cada equipamento foi escolhido para garantir que sua produção
              tenha qualidade de agência profissional — seja um podcast, uma videoaula,
              um vídeo institucional ou conteúdo para redes sociais.
            </p>

            <div className="p-5 rounded-2xl bg-brand-600/5 border border-brand-500/10 mb-6">
              <div className="text-sm text-brand-400 font-semibold mb-1">Nossa promessa</div>
              <div className="text-white/50 text-sm leading-relaxed">
                Você chega, você grava, você sai com o conteúdo pronto.
                20+ anos de experiência em jornalismo e audiovisual a seu favor.
              </div>
            </div>

            <a
              href="https://wa.me/554330160201"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow"
            >
              Agendar visita ao estúdio
            </a>
          </motion.div>

          {/* Equipment grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {equipment.map((cat, idx) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className="card-premium p-5"
              >
                <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-400 mb-3">
                  {cat.category}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
