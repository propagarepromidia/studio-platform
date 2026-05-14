"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Star, MessageCircle, Play, Users, Video, Award } from "lucide-react";

// Feedback real de cliente (screenshot do Instagram)
const FEEDBACK_IMG =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/Post-do-instagram-feedback-de-cliente-sobre-dedetizacao-moderno-verde-1.png";

// Amostras de trabalhos realizados (conteúdo produzido para clientes)
const WORK_SAMPLES = [
  "https://propagarepromidia.com.br/wp-content/uploads/2025/12/Retrato-instagram-seguranca-eletronica-simples-branco-e-azul-819x1024.png",
  "https://propagarepromidia.com.br/wp-content/uploads/2025/12/Retrato-instagram-seguranca-eletronica-simples-branco-e-azul-1-819x1024.png",
  "https://propagarepromidia.com.br/wp-content/uploads/2025/12/Retrato-instagram-seguranca-eletronica-simples-branco-e-azul-8-819x1024.png",
  "https://propagarepromidia.com.br/wp-content/uploads/2025/12/Retrato-instagram-seguranca-eletronica-simples-branco-e-azul-3-819x1024.png",
];

// YouTube video ID
const YOUTUBE_ID = "1a91VzNlqqo";

const testimonials = [
  {
    name: "Rodrigo Mendes",
    role: "Empresário",
    company: "Loja Mendes Materiais",
    rating: 5,
    content:
      "Gravei meu primeiro vídeo institucional aqui. A equipe me orientou em tudo — da postura ao roteiro. O resultado foi muito melhor do que esperava. Clientes começaram a me chamar de referência na região.",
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

const STATS = [
  { icon: Users,  value: "+200",  label: "clientes atendidos" },
  { icon: Video,  value: "+500",  label: "episódios produzidos" },
  { icon: Award,  value: "20+",   label: "anos de experiência" },
  { icon: Star,   value: "5.0",   label: "avaliação média" },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="testimonials" className="section-padding relative bg-studio-surface/20 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <MessageCircle className="w-3.5 h-3.5" />
            Prova Social & Depoimentos
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Quem grava com a gente,
            <br />
            <span className="text-gradient-blue">recomenda.</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Veja o que nossos clientes falam e conheça alguns dos trabalhos que já produzimos.
          </p>
        </motion.div>

        {/* Números de prova social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="card-premium p-5 text-center"
              >
                <Icon className="w-5 h-5 text-brand-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-white/40">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Vídeo do YouTube */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <p className="text-center text-sm text-white/40 mb-4 uppercase tracking-widest font-semibold">
            Conheça o estúdio
          </p>
          <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden border border-white/[0.08] shadow-card group">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${YOUTUBE_ID}?rel=0&modestbranding=1`}
                title="Propagare PRO Mídia — Estúdio de Podcast"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <p className="text-center text-xs text-white/25 mt-3">
            Propagare PRO Mídia — Rolândia, PR · Parceiro do Jornal Manchete do Povo
          </p>
        </motion.div>

        {/* Amostras de trabalhos realizados */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
          className="mb-16"
        >
          <p className="text-center text-sm text-white/40 mb-6 uppercase tracking-widest font-semibold">
            Conteúdo produzido para clientes
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {WORK_SAMPLES.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.28 + i * 0.07 }}
                className="relative rounded-xl overflow-hidden border border-white/[0.06] group aspect-[3/4]"
              >
                <Image
                  src={src}
                  alt={`Conteúdo produzido pela Propagare PRO Mídia — exemplo ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Feedback real de cliente (screenshot) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16"
        >
          <div>
            <p className="text-sm text-white/40 mb-4 uppercase tracking-widest font-semibold text-center md:text-left">
              Feedback real de cliente
            </p>
            <div className="relative max-w-xs w-full rounded-2xl overflow-hidden border border-white/[0.06] shadow-card">
              <Image
                src={FEEDBACK_IMG}
                alt="Feedback real de cliente — Propagare PRO Mídia"
                width={400}
                height={400}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Estrelas e nota */}
          <div className="text-center md:text-left">
            <div className="flex items-center gap-1 justify-center md:justify-start mb-3">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-6 h-6 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <div className="text-5xl font-bold text-white mb-1">5.0</div>
            <div className="text-white/40 text-sm mb-4">avaliação média dos clientes</div>
            <div className="text-white/60 text-sm max-w-xs leading-relaxed">
              "Quem grava com a Propagare, recomenda."
              <br />— clientes reais, resultado real.
            </div>
          </div>
        </motion.div>

        {/* Depoimentos */}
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
              <p className="text-white/60 text-sm leading-relaxed mb-5 italic">"{t.content}"</p>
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

        {/* CTA final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm mb-4">
            Pronto para ter seu conteúdo produzido com essa qualidade?
          </p>
          <a
            href="https://wa.me/554330160201"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white/70 hover:text-white hover:border-white/20 text-sm font-medium transition-all"
          >
            <svg className="w-4 h-4 fill-current text-green-400" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Falar com a equipe
          </a>
        </motion.div>
      </div>
    </section>
  );
}
