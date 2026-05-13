"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Zap, TrendingUp } from "lucide-react";

const stats = [
  { label: "Anos de experiência", value: "20+", icon: Award },
  { label: "Clientes atendidos", value: "200+", icon: Users },
  { label: "Vídeos produzidos", value: "1.000+", icon: Zap },
  { label: "Satisfação dos clientes", value: "100%", icon: TrendingUp },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
              Quem somos
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
              Mais que um estúdio,
              <br />
              <span className="text-gradient-blue">uma produção completa.</span>
            </motion.h2>

            <motion.p variants={fadeInUp} className="text-white/50 text-lg leading-relaxed mb-6">
              A <strong className="text-white/80">Propagare PRO Mídia</strong> nasceu de mais de 20 anos de experiência
              em jornalismo, marketing e produção audiovisual. Somos o espaço onde profissionais
              e empresas aparecem com credibilidade e qualidade — <em>sem precisar entender de câmera,
              luz ou edição.</em>
            </motion.p>

            <motion.p variants={fadeInUp} className="text-white/40 leading-relaxed mb-8">
              Transformamos ideias em conteúdos que inspiram, vendem e geram autoridade.
              Nossa estrutura foi projetada para que você chegue, grave e saia com seu
              material pronto — do roteiro à entrega final.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <a
                href="/book"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold transition-all duration-200 btn-glow text-sm"
              >
                Reservar horário
              </a>
              <a
                href="https://wa.me/554330160201"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 hover:text-white transition-colors font-medium"
              >
                Falar no WhatsApp →
              </a>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  className="card-premium p-6 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center mb-4 group-hover:bg-brand-600/20 transition-colors">
                    <Icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/40">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
