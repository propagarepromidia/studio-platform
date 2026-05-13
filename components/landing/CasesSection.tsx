"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Briefcase, ShoppingBag, GraduationCap } from "lucide-react";

const audiences = [
  {
    icon: Briefcase,
    title: "Empresários e Lojistas",
    description: "Vídeos institucionais, apresentações de produto e conteúdo para aumentar a credibilidade da sua empresa nas redes.",
    gradient: "from-blue-900/40 to-blue-800/20",
  },
  {
    icon: Users,
    title: "Influenciadores e Comunicadores",
    description: "Podcasts, entrevistas e conteúdo de autoridade com qualidade profissional que eleva o nível do seu canal.",
    gradient: "from-violet-900/40 to-violet-800/20",
  },
  {
    icon: GraduationCap,
    title: "Educadores e Especialistas",
    description: "Videoaulas, cursos online, mentorias e conteúdos educacionais gravados com estrutura que valoriza o seu conhecimento.",
    gradient: "from-emerald-900/40 to-emerald-800/20",
  },
  {
    icon: ShoppingBag,
    title: "Clínicas, Academias e Serviços",
    description: "Conteúdo profissional para médicos, terapeutas, arquitetos e prestadores de serviço que querem se destacar no digital.",
    gradient: "from-rose-900/40 to-rose-800/20",
  },
];

const results = [
  { label: "Aparência profissional", sub: "Sem precisar investir em câmera própria" },
  { label: "Autoridade no nicho", sub: "Conteúdo que posiciona você como referência" },
  { label: "Mais vendas", sub: "Vídeos que convencem e convertem" },
  { label: "Mais alcance", sub: "10 cortes otimizados para redes sociais" },
];

export function CasesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Para quem é
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Feito para quem quer
              <br />
              <span className="text-gradient-blue">vender, ensinar ou inspirar.</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-xs leading-relaxed">
            Nosso estúdio atende todo profissional que quer usar vídeo para crescer.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {audiences.map((a, idx) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * idx }}
                className={`relative p-8 rounded-3xl bg-gradient-to-br ${a.gradient} border border-white/[0.06] group hover:border-white/10 transition-all duration-300`}
              >
                <div className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-white/70" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{a.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{a.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Results strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {results.map((r) => (
            <div key={r.label} className="card-premium p-5 text-center">
              <div className="text-base font-bold text-white mb-1">{r.label}</div>
              <div className="text-xs text-white/35">{r.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
