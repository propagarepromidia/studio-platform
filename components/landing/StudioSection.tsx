"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Mic, Camera, Volume2, Monitor, Lightbulb, Wifi } from "lucide-react";

const STUDIO_IMG_1 =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/WhatsApp-Image-2025-10-15-at-16.22.31-1024x576.jpeg";
const STUDIO_IMG_2 =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/WhatsApp-Image-2025-10-15-at-16.18.32-1024x576.jpeg";

const features = [
  {
    icon: Camera,
    title: "3 Câmeras em 4K",
    description: "Captação simultânea com até 3 câmeras profissionais em 4K, garantindo ângulos dinâmicos para qualquer formato.",
  },
  {
    icon: Mic,
    title: "Microfones Profissionais",
    description: "Áudio de alta definição com microfones profissionais calibrados para eliminar ruídos e capturar a voz com clareza.",
  },
  {
    icon: Lightbulb,
    title: "Iluminação de Cinema",
    description: "Setup de iluminação cinematográfica para deixar o ambiente e os participantes com aparência impecável em câmera.",
  },
  {
    icon: Volume2,
    title: "Mixagem e Áudio HD",
    description: "Mesa de som digital com processamento em tempo real, mixagem e correção de áudio entregues no arquivo final.",
  },
  {
    icon: Monitor,
    title: "Direção e Suporte Técnico",
    description: "Nossa equipe opera todos os equipamentos durante a gravação. Você foca apenas no conteúdo — a gente cuida do resto.",
  },
  {
    icon: Wifi,
    title: "Live Streaming",
    description: "Transmissão ao vivo com suporte completo para YouTube, Facebook ou Instagram. Tudo estável e em alta qualidade.",
  },
];

export function StudioSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="studio" className="section-padding relative bg-studio-surface/30">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            Estrutura do Estúdio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Estúdio completo.
            <br />
            <span className="text-gradient-blue">Você só precisa aparecer.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Não precisa entender de câmera, luz ou edição. Nossa estrutura profissional
            cuida de tudo para que seu conteúdo tenha qualidade de emissora.
          </p>
        </motion.div>

        {/* Studio Photos */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-4 mb-16"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/[0.06] group">
            <Image
              src={STUDIO_IMG_1}
              alt="Estúdio Propagare PRO Mídia — ambiente de gravação"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-darker/60 to-transparent" />

            {/* Live badge */}
            <div className="absolute top-4 left-4 glass-strong rounded-xl px-3 py-2 border border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-semibold text-white">Ambiente de Gravação</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/[0.06] group">
            <Image
              src={STUDIO_IMG_2}
              alt="Estúdio Propagare PRO Mídia — setup de câmeras"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-studio-darker/60 to-transparent" />

            <div className="absolute top-4 left-4 glass-strong rounded-xl px-3 py-2 border border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Camera className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-xs font-semibold text-white">3 Câmeras 4K</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features grid */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="card-premium p-6 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-600/10 border border-brand-500/20 flex items-center justify-center mb-4 group-hover:bg-brand-600/20 transition-colors">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
