"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Star, MessageCircle } from "lucide-react";

const FEEDBACK_IMG =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/Post-do-instagram-feedback-de-cliente-sobre-dedetizacao-moderno-verde-1.png";

const testimonials = [
  {
    name: "Rodrigo Mendes",
    role: "Empresário",
    company: "Loja Mendes Materiais",
    rating: 5,
    content:
      "Gravei meu primeiro vídeo institucional aqui. A equipe me orientou em tudo — da postura ao roteiro. O resultado foi muito melhor do que eu esperava. Clientes começaram a me chamar de referência na região.",
  },
  {
    name: "Dra. Camila Freitas",
    role: "Médica e Especialista",
    company: "Clínica Freitas Dermatologia",
    rating: 5,
    content:
      "Nunca tinha gravado nada antes. A Propagare me deixou completamente à vontade. Gravamos 8 vídeos em uma tarde e hoje meu Instagram tem uma audiência fiel que confia nas minhas dicas.",
  },
  {
    name: "Marcos Vinícius",
    role: "Treinador",
    company: "Academia Force Fit",
    rating: 5,
    content:
      "Produção completa do início ao fim: roteiro, gravação e cortes para redes. Os 10 shorts que entregaram viralizaram no TikTok. Resultado real, equipe comprometida.",
  },
  {
    name: "Fernanda Saraiva",
    role: "Comunicadora e Influenciadora",
    company: "@fernanda.saraiva",
    rating: 5,
    content:
      "Meu podcast ganhou um upgrade absurdo de qualidade. 3 câmeras, som impecável e ambiente cinematográfico. Minha audiência percebeu a diferença na primeira semana.",
  },
  {
    name: "Lucas Teixeira",
    role: "Arquiteto",
    company: "LT Projetos Inteligentes",
    rating: 5,
    content:
      "Gravei meu portfólio em vídeo aqui. A apresentação ficou tão profissional que fechei dois contratos grandes logo depois de publicar. Valeu muito o investimento.",
  },
  {
    name: "Juliana Costa",
    role: "Coach e Mentora",
    company: "Escola Impacto Feminino",
    rating: 5,
    content:
      "Quem grava com a Propagare, recomenda. Fui indicada por outra cliente e já voltei 4 vezes. Atendimento humano, resultado profissional. Simplesmente perfeito.",
  },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="testimonials" className="section-padding relative bg-studio-surface/20 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <MessageCircle className="w-3.5 h-3.5" />
            Depoimentos
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Quem grava com a gente,
            <br />
            <span className="text-gradient-blue">recomenda.</span>
          </h2>
          <p className="text-white/40">
            Veja o que nossos clientes falam sobre a experiência no estúdio.
          </p>
        </motion.div>

        {/* Feedback screenshot from real client */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="flex justify-center mb-12"
        >
          <div className="relative max-w-sm w-full rounded-2xl overflow-hidden border border-white/[0.06] shadow-card">
            <Image
              src={FEEDBACK_IMG}
              alt="Feedback real de cliente — Propagare PRO Mídia"
              width={400}
              height={400}
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Testimonials grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.06 * idx }}
              className="card-premium p-6 break-inside-avoid"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                ))}
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-5 italic">
                "{t.content}"
              </p>

              <div className="flex items-center gap-3 border-t border-white/[0.05] pt-4">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role} · {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
