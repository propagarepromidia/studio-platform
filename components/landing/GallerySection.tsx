"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera, Play } from "lucide-react";

type Photo = {
  file: string;
  title: string;
  caption: string;
  alt: string;
  category: string;
};

const CATEGORIES = [
  { slug: "all",            label: "Todas" },
  { slug: "estudio",        label: "Estúdio" },
  { slug: "podcast",        label: "Podcast" },
  { slug: "cameras",        label: "Câmeras e Vídeo" },
  { slug: "audio",          label: "Áudio" },
  { slug: "iluminacao",     label: "Iluminação" },
  { slug: "live",           label: "Transmissão ao Vivo" },
  { slug: "cursos",         label: "Cursos e Palestras" },
  { slug: "cenarios",       label: "Cenários" },
  { slug: "clientes",       label: "Clientes" },
];

const PHOTOS: Photo[] = [
  // 01 — Estúdio e Ambiente
  {
    file: "estudio-gravacao-video-propagare-rolandia.png",
    title: "Estrutura pronta para sua ideia",
    caption: "Um espaço completo, projetado para quem leva conteúdo a sério.",
    alt: "Estúdio de gravação de vídeo profissional em Rolândia PR — Propagare Estúdio",
    category: "estudio",
  },
  {
    file: "estudio-amplo-propagare-rolandia.png",
    title: "Do podcast à live, o mesmo espaço",
    caption: "Amplitude que permite montar diferentes cenários em um só lugar.",
    alt: "Estúdio amplo para podcast e gravação de vídeo em Rolândia PR",
    category: "estudio",
  },
  {
    file: "ambiente-amplo-estudio-propagare-rolandia.png",
    title: "Espaço que respira profissionalismo",
    caption: "Organizado e preparado para receber qualquer formato de gravação.",
    alt: "Ambiente profissional para gravação de podcast e vídeo em Rolândia PR",
    category: "estudio",
  },
  {
    file: "estudio-climatizado-propagare-rolandia.jpg",
    title: "Conforto em cada gravação",
    caption: "Ambiente climatizado para sessões longas sem perder o foco.",
    alt: "Estúdio climatizado para gravação de conteúdo em Rolândia PR",
    category: "estudio",
  },
  {
    file: "estudio-podcast-propagare-rolandia-01.png",
    title: "Cenário montado, ideia pronta para rodar",
    caption: "Cada detalhe pensado para deixar o conteúdo com aparência de alta produção.",
    alt: "Estúdio para podcast em Rolândia PR com cenário profissional",
    category: "estudio",
  },
  {
    file: "estudio-podcast-propagare-rolandia-02.png",
    title: "O lugar onde ideias ganham forma",
    caption: "Gravação com estrutura cinematográfica no coração do Paraná.",
    alt: "Estúdio de podcast profissional em Rolândia PR — Propagare",
    category: "estudio",
  },
  // 02 — Podcast
  {
    file: "podcast-quatro-pessoas-estudio-propagare-01.png",
    title: "Até 4 pessoas na mesa, sem perder qualidade",
    caption: "Mesa completa para debates, entrevistas e conversas com múltiplos participantes.",
    alt: "Mesa para podcast com 4 pessoas em estúdio profissional Rolândia PR",
    category: "podcast",
  },
  {
    file: "podcast-quatro-pessoas-estudio-propagare-02.jpg",
    title: "Espaço para toda a sua equipe",
    caption: "Grave com quem importa — qualidade profissional em cada ângulo.",
    alt: "Gravação de podcast com múltiplos convidados em Rolândia PR",
    category: "podcast",
  },
  {
    file: "mesa-podcast-estudio-propagare-01.png",
    title: "Mesa de podcast com identidade",
    caption: "Estrutura que valoriza a presença de cada participante na câmera.",
    alt: "Mesa de podcast profissional em estúdio de gravação Rolândia PR",
    category: "podcast",
  },
  {
    file: "mesa-podcast-estudio-propagare-02.png",
    title: "Onde o conteúdo toma forma",
    caption: "Setup de podcast completo, pronto para começar a gravar.",
    alt: "Setup para gravação de podcast profissional em Rolândia PR",
    category: "podcast",
  },
  {
    file: "tv-bancada-estudio-podcast-propagare-01.jpg",
    title: "Tela integrada ao cenário",
    caption: "Monitor de referência para apresentações, entrevistas e conteúdos dinâmicos.",
    alt: "TV na bancada de estúdio de podcast em Rolândia PR",
    category: "podcast",
  },
  {
    file: "tv-bancada-gravacao-podcast-propagare-02.jpg",
    title: "Recurso visual que enriquece a gravação",
    caption: "A tela na bancada amplia as possibilidades de apresentação durante a gravação.",
    alt: "Monitor integrado em estúdio de gravação de podcast Rolândia PR",
    category: "podcast",
  },
  {
    file: "tv-bancada-cenario-podcast-propagare-03.jpg",
    title: "Cenário com recursos para apresentações",
    caption: "Telão integrado ao cenário para aulas, entrevistas e palestras gravadas.",
    alt: "Cenário de podcast com monitor para apresentação em Rolândia PR",
    category: "podcast",
  },
  {
    file: "tv-bancada-estudio-propagare.png",
    title: "Tela de apoio no set",
    caption: "Recurso para orientação do apresentador e enriquecimento visual do cenário.",
    alt: "Monitor de bancada em estúdio de podcast Propagare Rolândia PR",
    category: "podcast",
  },
  // 03 — Câmeras e Vídeo
  {
    file: "camera-4k-gravacao-podcast-propagare-01.jpg",
    title: "4K em cada tomada",
    caption: "Imagem nítida, cinematográfica e profissional desde o primeiro frame.",
    alt: "Câmera 4K para gravação de podcast profissional em Rolândia PR",
    category: "cameras",
  },
  {
    file: "camera-4k-producao-video-propagare-02.jpg",
    title: "Qualidade que diferencia seu conteúdo",
    caption: "Câmera 4K posicionada para capturar o melhor ângulo da sua produção.",
    alt: "Câmera 4K para produção de vídeo profissional em Rolândia PR",
    category: "cameras",
  },
  {
    file: "camera-4k-estudio-propagare-03.jpg",
    title: "Tecnologia a serviço do seu conteúdo",
    caption: "Equipamento de alta definição para resultados de emissora.",
    alt: "Câmera profissional 4K em estúdio de gravação Propagare Rolândia",
    category: "cameras",
  },
  {
    file: "camera-4k-gravacao-estudio-propagare-04.jpg",
    title: "Sem ponto cego na câmera",
    caption: "Múltiplos ângulos cobertos com câmeras 4K posicionadas estrategicamente.",
    alt: "Setup de câmera 4K para gravação profissional em Rolândia PR",
    category: "cameras",
  },
  {
    file: "tripes-profissionais-camera-video-propagare.jpg",
    title: "Posicionamento que faz a diferença",
    caption: "Tripés profissionais garantem estabilidade e ângulo correto em qualquer formato.",
    alt: "Tripés profissionais para câmera em estúdio de vídeo Rolândia PR",
    category: "cameras",
  },
  // 04 — Áudio e Microfones
  {
    file: "audio-profissional-estudio-propagare.png",
    title: "Áudio que vale o que a voz merece",
    caption: "Som limpo, equilibrado e sem ruído externo — qualidade que o ouvinte percebe.",
    alt: "Áudio profissional para podcast e gravação de vídeo em Rolândia PR",
    category: "audio",
  },
  {
    file: "microfone-shure-estudio-podcast-propagare.png",
    title: "Shure na mesa, credibilidade no ar",
    caption: "Microfone Shure profissional para captação de voz com clareza e presença sonora.",
    alt: "Microfone Shure profissional em estúdio de podcast Rolândia PR",
    category: "audio",
  },
  {
    file: "microfone-profissional-podcast-propagare-01.jpg",
    title: "Voz capturada com precisão",
    caption: "Microfone profissional para entregar a melhor versão da sua voz.",
    alt: "Microfone profissional para podcast em estúdio Propagare Rolândia PR",
    category: "audio",
  },
  {
    file: "microfone-profissional-gravacao-video-propagare-02.png",
    title: "Cada palavra, com qualidade de estúdio",
    caption: "Captação de áudio de alta definição para vídeos, entrevistas e gravações.",
    alt: "Microfone profissional para gravação de vídeo em Rolândia PR",
    category: "audio",
  },
  {
    file: "microfone-lapela-profissional-propagare-01.jpg",
    title: "Movimento total sem perder o som",
    caption: "Microfone de lapela para gravações dinâmicas, aulas e apresentações em movimento.",
    alt: "Microfone de lapela profissional em estúdio de gravação Rolândia PR",
    category: "audio",
  },
  {
    file: "microfone-lapela-profissional-propagare-02.jpg",
    title: "Liberdade de movimentação, áudio impecável",
    caption: "Lapela sem fio, sem ruído, sem preocupação — só conteúdo.",
    alt: "Microfone lapela sem fio para gravação profissional Rolândia PR",
    category: "audio",
  },
  {
    file: "mesa-audio-profissional-estudio-propagare-01.png",
    title: "Controle total do som",
    caption: "Mesa de áudio profissional para mixagem e equalização em tempo real.",
    alt: "Mesa de áudio profissional em estúdio de podcast Rolândia PR",
    category: "audio",
  },
  {
    file: "mesa-audio-profissional-podcast-propagare-02.jpg",
    title: "Mixagem que faz diferença no resultado final",
    caption: "Processar e entregar áudio limpo é o que separa conteúdo amador do profissional.",
    alt: "Mesa de áudio para podcast profissional em Rolândia PR",
    category: "audio",
  },
  {
    file: "mesa-audio-profissional-transmissao-ao-vivo-03.jpg",
    title: "Áudio ao vivo sem falhas",
    caption: "Controle de som em tempo real para transmissões que não aceitam erro.",
    alt: "Mesa de áudio para transmissão ao vivo profissional Rolândia PR",
    category: "audio",
  },
  {
    file: "tratamento-acustico-estudio-propagare-01.jpeg",
    title: "Silêncio que você ouve na gravação",
    caption: "Tratamento acústico que elimina eco, vazamento e distração sonora.",
    alt: "Tratamento acústico em estúdio de podcast Rolândia PR",
    category: "audio",
  },
  {
    file: "tratamento-acustico-podcast-propagare-02.jpeg",
    title: "Som sem eco, sem vazamento, sem distração",
    caption: "Ambiente tratado para que a voz chegue ao ouvinte com clareza total.",
    alt: "Tratamento acústico profissional em estúdio de podcast Rolândia PR",
    category: "audio",
  },
  // 05 — Iluminação
  {
    file: "iluminacao-profissional-estudio-propagare-01.jpg",
    title: "Iluminação que valoriza quem aparece",
    caption: "Luz posicionada para eliminar sombras e destacar o apresentador em qualquer ângulo.",
    alt: "Iluminação profissional para gravação em estúdio Rolândia PR",
    category: "iluminacao",
  },
  {
    file: "iluminacao-profissional-video-podcast-propagare-02.jpg",
    title: "Cada rosto, no melhor ângulo possível",
    caption: "Setup cinematográfico que eleva a qualidade visual de qualquer gravação.",
    alt: "Iluminação profissional para vídeo e podcast em Rolândia PR",
    category: "iluminacao",
  },
  {
    file: "iluminacao-rgb-cenario-podcast-propagare.jpg",
    title: "Ambiente que se transforma com a luz",
    caption: "Iluminação RGB que muda a atmosfera do cenário para cada projeto.",
    alt: "Iluminação RGB para cenário de podcast profissional Rolândia PR",
    category: "iluminacao",
  },
  // 06 — Transmissão ao Vivo
  {
    file: "mesa-corte-video-multicameras-propagare.png",
    title: "Multicâmeras, um resultado só",
    caption: "Mesa de corte para produção ao vivo — tudo sincronizado e profissional.",
    alt: "Mesa de corte de vídeo multicâmeras para transmissão ao vivo Rolândia PR",
    category: "live",
  },
  {
    file: "transmissao-ao-vivo-estudio-propagare-01.png",
    title: "Ao vivo com estrutura de emissora",
    caption: "Transmissão com imagem 4K, áudio profissional e controle técnico completo.",
    alt: "Transmissão ao vivo profissional em estúdio Propagare Rolândia PR",
    category: "live",
  },
  {
    file: "transmissao-ao-vivo-multicameras-propagare-02.png",
    title: "Três câmeras, uma live impecável",
    caption: "Corte ao vivo com múltiplos ângulos e aparência de produção televisiva.",
    alt: "Live com múltiplas câmeras em estúdio profissional Rolândia PR",
    category: "live",
  },
  {
    file: "transmissao-ao-vivo-profissional-propagare-03.png",
    title: "Live que o público assiste até o fim",
    caption: "Qualidade técnica que mantém a atenção e passa credibilidade ao vivo.",
    alt: "Transmissão ao vivo profissional Propagare Estúdio Rolândia PR",
    category: "live",
  },
  {
    file: "transmissao-ao-vivo-multicameras-estudio-propagare.jpg",
    title: "Do estúdio para qualquer tela",
    caption: "Live multicâmeras com distribuição para YouTube, Instagram e Facebook.",
    alt: "Live multicâmeras estúdio profissional gravação Rolândia PR",
    category: "live",
  },
  {
    file: "live-profissional-estudio-propagare.png",
    title: "Live é ao vivo — e precisa estar pronto",
    caption: "Estrutura preparada para não falhar quando você está no ar.",
    alt: "Live profissional em estúdio de gravação Propagare Rolândia PR",
    category: "live",
  },
  {
    file: "transmissao-ao-vivo-podcast-propagare.png",
    title: "Podcast ao vivo com qualidade de estúdio",
    caption: "Transmita episódios ao vivo com imagem e som de produção profissional.",
    alt: "Podcast ao vivo transmissão profissional estúdio Rolândia PR",
    category: "live",
  },
  // 07 — Cursos e Palestras
  {
    file: "gravacao-cursos-palestras-propagare.png",
    title: "Seu conteúdo educacional no nível certo",
    caption: "Estrutura para cursos, palestras e conteúdos de formação com qualidade profissional.",
    alt: "Gravação de cursos e palestras em estúdio profissional Rolândia PR",
    category: "cursos",
  },
  {
    file: "gravacao-curso-videoaula-estudio-propagare-01.jpg",
    title: "Videoaula que o aluno assiste com atenção",
    caption: "Ambiente para videoaulas com imagem nítida, áudio limpo e cenário adequado.",
    alt: "Gravação de videoaula em estúdio profissional Rolândia PR",
    category: "cursos",
  },
  {
    file: "gravacao-cursos-online-estudio-propagare-02.jpg",
    title: "Conteúdo educacional que gera autoridade",
    caption: "Cursos online que se vendem pela qualidade da produção.",
    alt: "Gravação de curso online em estúdio Propagare Rolândia PR",
    category: "cursos",
  },
  // 08 — Cenários
  {
    file: "cenario-decorado-estudio-propagare.png",
    title: "Cenário decorado e pronto para gravar",
    caption: "Decoração profissional para valorizar a identidade visual do seu conteúdo.",
    alt: "Cenário decorado para gravação de podcast e vídeo Rolândia PR",
    category: "cenarios",
  },
  {
    file: "cenario-personalizado-podcast-propagare.jpg",
    title: "O cenário do jeito que o seu projeto pede",
    caption: "Cenários personalizados para combinar com a identidade de marca de cada cliente.",
    alt: "Cenário personalizado para podcast profissional Rolândia PR",
    category: "cenarios",
  },
  {
    file: "cenario-feminino-estudio-podcast-propagare.png",
    title: "Espaço que conversa com qualquer público",
    caption: "Cenário adaptado para criadores e especialistas com presença elegante.",
    alt: "Cenário feminino para podcast e vídeo em estúdio Rolândia PR",
    category: "cenarios",
  },
  // 09 — Clientes e Convidados
  {
    file: "convidado-famoso-gravando-estudio-propagare.png",
    title: "Quem tem nome sabe onde gravar",
    caption: "Personalidades e convidados especiais escolhem pela estrutura e pelo resultado.",
    alt: "Convidado famoso gravando em estúdio profissional Rolândia PR",
    category: "clientes",
  },
  {
    file: "celebridades-estudio-propagare-rolandia.jpg",
    title: "Credibilidade que se constrói com quem você recebe",
    caption: "Um espaço que já recebeu nomes conhecidos e continua recebendo quem valoriza qualidade.",
    alt: "Celebridades gravando no estúdio Propagare Rolândia PR",
    category: "clientes",
  },
  {
    file: "encontro-politico-estudio-propagare-01.jpg",
    title: "Liderança tem espaço aqui",
    caption: "Encontros, entrevistas e gravações com lideranças políticas e empresariais.",
    alt: "Encontro político em estúdio de gravação profissional Rolândia PR",
    category: "clientes",
  },
  {
    file: "encontro-politico-estudio-propagare-02.jpg",
    title: "Onde decisões ganham voz e imagem",
    caption: "Estrutura discreta, profissional e preparada para registros de alto nível.",
    alt: "Gravação política e institucional em estúdio Propagare Rolândia PR",
    category: "clientes",
  },
  {
    file: "deputado-gravando-estudio-propagare.png",
    title: "Representação com presença na câmera",
    caption: "Autoridades que precisam de imagem séria, som impecável e ambiente adequado.",
    alt: "Deputado gravando conteúdo em estúdio profissional Rolândia PR",
    category: "clientes",
  },
  {
    file: "presidente-camara-vereadores-estudio-propagare.png",
    title: "Autoridade que escolhe qualidade",
    caption: "Presidência da Câmara de Vereadores com produção profissional.",
    alt: "Presidente da Câmara de Vereadores gravando em estúdio Rolândia PR",
    category: "clientes",
  },
  {
    file: "vereador-gravando-estudio-propagare.jpg",
    title: "Mandato que se comunica melhor",
    caption: "Vereadores que escolhem comunicar com qualidade usam a Propagare Estúdio.",
    alt: "Vereador gravando conteúdo político em estúdio profissional Rolândia PR",
    category: "clientes",
  },
  {
    file: "prefeito-ailton-estudio-propagare.png",
    title: "Gestão pública com comunicação de qualidade",
    caption: "Prefeito Ailton com produção profissional para comunicação pública.",
    alt: "Prefeito Ailton gravando em estúdio Propagare Rolândia PR",
    category: "clientes",
  },
];

const INITIAL_VISIBLE = 12;

export function GallerySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  const [activeCategory, setActiveCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "all"
    ? PHOTOS
    : PHOTOS.filter((p) => p.category === activeCategory);

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const nextPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, prevPhoto, nextPhoto]);

  // Reset showAll when category changes
  const handleCategory = (slug: string) => {
    setActiveCategory(slug);
    setShowAll(false);
  };

  const currentPhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section ref={ref} id="galeria" className="section-padding relative overflow-hidden bg-studio-dark">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Camera className="w-3.5 h-3.5" />
            Galeria do Estúdio
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Um estúdio, muitos cenários
            <br />
            <span className="text-gradient-blue">para a sua ideia.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">
            Espaço amplo, versátil e equipado para transformar podcasts, entrevistas, cursos,
            lives e vídeos para redes sociais em produções profissionais.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => handleCategory(cat.slug)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                activeCategory === cat.slug
                  ? "bg-brand-600 border-brand-500 text-white"
                  : "bg-white/[0.04] border-white/10 text-white/50 hover:text-white hover:border-white/20"
              }`}
            >
              {cat.label}
              <span className="ml-1.5 opacity-60">
                ({cat.slug === "all" ? PHOTOS.length : PHOTOS.filter(p => p.category === cat.slug).length})
              </span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            {visible.map((photo, idx) => (
              <motion.div
                key={photo.file}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                onClick={() => openLightbox(idx)}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border border-white/[0.06] bg-studio-surface/40"
              >
                <Image
                  src={`/gallery/${photo.file}`}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3">
                  <p className="text-white text-xs font-semibold leading-tight line-clamp-2">
                    {photo.title}
                  </p>
                  <p className="text-white/60 text-[10px] mt-1 line-clamp-2 leading-tight">
                    {photo.caption}
                  </p>
                </div>
                {/* Play icon hint */}
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play className="w-3 h-3 text-white fill-white" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load more */}
        {filtered.length > INITIAL_VISIBLE && !showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-8"
          >
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white/60 hover:text-white hover:border-white/20 text-sm font-medium transition-all"
            >
              Ver todas as {filtered.length} fotos
            </button>
          </motion.div>
        )}

        {/* CTA final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-white/40 text-sm mb-6 max-w-lg mx-auto">
            Quer gravar em um espaço que se adapta à sua ideia? Agende uma visita,
            conheça a estrutura e veja como transformar seu conteúdo em uma produção profissional.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow"
            >
              Agendar minha gravação
            </a>
            <a
              href="https://wa.me/554330160201?text=Olá! Vi a galeria do estúdio e gostaria de conhecer o espaço."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] border border-white/10 hover:border-white/20 text-white/70 hover:text-white text-sm font-medium transition-all"
            >
              <svg className="w-4 h-4 fill-current text-green-400" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Agendar visita ao estúdio
            </a>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={closeLightbox}
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            {/* Next */}
            <button
              className="absolute right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>

            {/* Image container */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl w-full mx-16 flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
                <Image
                  src={`/gallery/${currentPhoto.file}`}
                  alt={currentPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 80vw"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-center px-4">
                <p className="text-white font-semibold text-lg">{currentPhoto.title}</p>
                <p className="text-white/50 text-sm mt-1">{currentPhoto.caption}</p>
                <p className="text-white/25 text-xs mt-2">
                  {lightboxIndex + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
