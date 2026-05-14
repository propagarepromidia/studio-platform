"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic, Video, Calendar, MessageCircle, ChevronRight,
  Check, Clock, Star, Users, ArrowRight, CheckCircle2,
  Shield, Zap, ChevronDown, ChevronUp, Phone,
} from "lucide-react";
import { BookingWizard } from "./BookingWizard";
import { formatCurrency } from "@/lib/utils";
import type { ServiceWithAddons } from "@/types";

const WA = "https://wa.me/554330160201";
const WA_AUDIO = "https://wa.me/554330160201?text=Ol%C3%A1%2C+quero+mandar+um+%C3%A1udio+explicando+minha+ideia+de+projeto";

interface Props {
  services: ServiceWithAddons[];
  initialPlan?: string;
  initialPath?: "pontual" | "recorrente";
  cancelled?: boolean;
}

const PLANS_RECORRENTE = [
  {
    name: "Estúdio Operado",
    badge: null,
    price: "R$ 1.000",
    period: "/mês",
    setup: null,
    description: "Para quem já tem o podcast estruturado e precisa apenas da operação técnica profissional.",
    features: [
      "4 episódios por mês",
      "Episódios ao vivo ou gravados",
      "Cada episódio com até 2 horas",
      "Operação completa de estúdio",
      "Direção técnica inclusa",
    ],
    forWho: "Ideal para quem já tem identidade visual, canais criados e equipe própria de edição.",
    color: "border-white/20",
    cta: "Falar sobre este plano",
  },
  {
    name: "Podcast Pronto para Gravar",
    badge: "Mais escolhido",
    price: "R$ 1.750",
    period: "/mês",
    setup: "R$ 2.500 setup único",
    description: "Para quem quer começar do zero com estrutura completa, marca criada e canais configurados.",
    features: [
      "Tudo do plano anterior",
      "Edição dos episódios gravados",
      "3 cortes por episódio",
      "Criação da identidade visual do podcast",
      "Configuração dos canais: YouTube, Instagram, Spotify",
      "Estrutura para transmissão ao vivo",
    ],
    forWho: "Ideal para quem não tem logomarca, vinheta ou estrutura digital e quer sair do zero.",
    color: "border-brand-500",
    cta: "Falar sobre este plano",
  },
  {
    name: "Podcast como Projeto de Autoridade",
    badge: "Completo",
    price: "R$ 3.250",
    period: "/mês",
    setup: "R$ 2.500 setup único",
    description: "Para quem quer transformar o podcast em plataforma de autoridade, audiência e patrocínio.",
    features: [
      "Setup completo da marca e identidade visual",
      "4 episódios mensais com operação completa",
      "Edição dos episódios + 12 cortes mensais",
      "Gestão das mídias sociais do projeto",
      "12 artes mensais",
      "Gestão de tráfego profissional",
      "Mídia kit para captação de patrocinadores",
    ],
    forWho: "Ideal para empresários, líderes e especialistas que querem crescer audiência e captar patrocinadores.",
    color: "border-white/20",
    cta: "Solicitar proposta personalizada",
  },
];

const FAQ_ITEMS = [
  { q: "Posso gravar apenas um episódio?", a: "Sim. A Oferta Especial foi criada exatamente para isso. Você grava, edita e sai com o conteúdo pronto sem precisar fechar um plano mensal." },
  { q: "Vocês editam o episódio?", a: "Sim. Ambos os pacotes pontuais incluem edição completa do episódio. A Oferta Especial inclui 10 cortes para redes sociais, e a Gravação Premium inclui 20 cortes." },
  { q: "Posso levar o material bruto?", a: "Sim. O arquivo bruto completo está incluso nos dois pacotes pontuais." },
  { q: "Posso fazer transmissão ao vivo?", a: "Sim. O adicional de Live Streaming está disponível e pode ser contratado junto com a Gravação Premium." },
  { q: "Quantas pessoas cabem no estúdio?", a: "O estúdio comporta até 6 pessoas para a Gravação Premium e até 4 para a Oferta Especial." },
  { q: "Vocês ajudam a criar a identidade visual do podcast?", a: "Sim, mas isso está incluso nos planos mensais. Se você tem um projeto recorrente e precisa de logomarca, vinheta e identidade visual, o plano 'Podcast Pronto para Gravar' é o indicado." },
  { q: "Vocês configuram YouTube, Spotify e Instagram?", a: "Sim, no plano 'Podcast Pronto para Gravar' e no 'Projeto de Autoridade'. Para gravações pontuais, a configuração não está inclusa mas pode ser cotada separadamente." },
  { q: "Não sei qual pacote escolher. O que eu faço?", a: "Mande um áudio no WhatsApp explicando o que você quer gravar. Você não precisa saber o nome técnico do serviço. A gente escuta, entende seu projeto e indica a melhor opção." },
  { q: "Como funciona o agendamento?", a: "Você escolhe o pacote aqui na página, seleciona a data e horário disponíveis, preenche seus dados e realiza o pagamento via PIX ou cartão. A reserva é confirmada automaticamente." },
  { q: "O pagamento confirma a reserva do horário?", a: "Sim. Após o pagamento confirmado, o horário fica bloqueado na agenda e você recebe a confirmação por e-mail." },
];

export function BookingPageClient({ services, initialPlan, initialPath, cancelled }: Props) {
  const [path, setPath] = useState<"none" | "pontual" | "recorrente">(initialPath ?? "none");
  const [showWizard, setShowWizard] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-20">
      {/* ── Aviso cancelamento ── */}
      {cancelled && (
        <div className="max-w-4xl mx-auto px-6 pt-4">
          <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-400">
            Pagamento cancelado. Você pode escolher outro horário abaixo.
          </div>
        </div>
      )}

      {/* ═══ HERO ═══════════════════════════════════════════════════════════ */}
      <section className="pt-12 pb-10 px-6 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/15 border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            Propagare PRO Mídia — Rolândia, PR
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Grave seu podcast, entrevista<br className="hidden md:block" /> ou conteúdo profissional
          </h1>
          <p className="text-white/50 text-lg mb-8 max-w-2xl mx-auto">
            Estrutura completa de áudio, vídeo e iluminação. Escolha entre gravações pontuais ou planos mensais para transformar seu podcast em um projeto recorrente de autoridade.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: CheckCircle2, text: "Sem cadastro obrigatório" },
              { icon: Shield, text: "Pagamento seguro" },
              { icon: Zap, text: "Confirmação instantânea" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white/60">
                <Icon className="w-3.5 h-3.5 text-brand-400" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DECISÃO RÁPIDA ══════════════════════════════════════════════════ */}
      {path === "none" && !showWizard && (
        <section className="py-14 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-2">O que você precisa?</h2>
            <p className="text-white/40 text-center text-sm mb-10">
              Selecione o caminho que faz mais sentido para o seu momento.
            </p>
            <div className="grid md:grid-cols-2 gap-5">
              {/* Pontual */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => setPath("pontual")}
                className="group relative text-left rounded-2xl border-2 border-white/15 bg-white/[0.03] hover:border-brand-500/60 hover:bg-white/[0.06] transition-all duration-200 p-7 overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mb-4">
                  <Video className="w-6 h-6 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quero uma gravação pontual</h3>
                <p className="text-sm text-white/50 mb-5 leading-relaxed">
                  Episódio piloto, entrevista, videoaula, conteúdo para redes sociais ou banco de vídeos. Sem compromisso mensal.
                </p>
                <div className="space-y-2 mb-5">
                  {["Oferta Especial — R$ 350 (1h)", "Gravação Premium — R$ 790 (4h)", "Gravação externa — sob consulta"].map(item => (
                    <div key={item} className="flex items-center gap-2 text-xs text-white/60">
                      <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-400 group-hover:text-brand-300">
                  Ver pacotes e agendar <ArrowRight className="w-4 h-4" />
                </div>
              </motion.button>

              {/* Recorrente */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => setPath("recorrente")}
                className="group relative text-left rounded-2xl border-2 border-white/15 bg-white/[0.03] hover:border-brand-500/60 hover:bg-white/[0.06] transition-all duration-200 p-7 overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mb-4">
                  <Mic className="w-6 h-6 text-brand-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quero criar um podcast recorrente</h3>
                <p className="text-sm text-white/50 mb-5 leading-relaxed">
                  Planos mensais com estrutura completa, edição, identidade visual e estratégia de crescimento.
                </p>
                <div className="space-y-2 mb-5">
                  {["Estúdio Operado — R$ 1.000/mês", "Podcast Pronto para Gravar — R$ 1.750/mês", "Projeto de Autoridade — R$ 3.250/mês"].map(item => (
                    <div key={item} className="flex items-center gap-2 text-xs text-white/60">
                      <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-400 group-hover:text-brand-300">
                  Ver planos mensais <ArrowRight className="w-4 h-4" />
                </div>
              </motion.button>
            </div>

            {/* Não sabe qual */}
            <div className="mt-6 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center">
              <p className="text-sm text-white/60 mb-3">
                <strong className="text-white">Não sabe qual escolher?</strong> Mande um áudio explicando sua ideia — a gente indica o melhor formato.
              </p>
              <a
                href={WA_AUDIO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600/20 border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-600/30 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Mandar áudio no WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ═══ CAMINHO PONTUAL ════════════════════════════════════════════════ */}
      <AnimatePresence>
        {path === "pontual" && !showWizard && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-10 px-6"
          >
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <button onClick={() => setPath("none")} className="text-xs text-white/40 hover:text-white transition-colors">
                  ← Voltar
                </button>
                <h2 className="text-2xl font-bold text-white">Gravações Pontuais</h2>
              </div>

              {/* Pacotes pontuais */}
              {services.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-5 mb-8">
                  {services.map((service) => (
                    <motion.button
                      key={service.id}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setShowWizard(true)}
                      className={`relative text-left rounded-2xl border-2 transition-all duration-200 overflow-hidden group ${
                        service.isFeatured
                          ? "bg-brand-600/10 border-brand-500 shadow-[0_0_30px_rgba(59,130,246,0.15)]"
                          : "bg-white/[0.03] border-white/15 hover:border-brand-500/50"
                      }`}
                    >
                      {service.isFeatured && (
                        <div className="bg-brand-600 py-1.5 text-center text-[11px] font-bold uppercase tracking-widest text-white">
                          <Star className="w-3 h-3 inline mr-1 fill-current" />
                          Mais Popular — Melhor Custo-Benefício
                        </div>
                      )}
                      <div className={`p-6 ${service.isFeatured ? "pt-5" : ""}`}>
                        <div className="text-[11px] font-bold uppercase tracking-widest text-brand-400 mb-2">
                          Gravação Pontual
                        </div>
                        <h3 className="text-xl font-bold text-white mb-1">{service.name}</h3>
                        <p className="text-sm text-white/50 mb-4">{service.description}</p>
                        <div className="flex items-center gap-4 text-sm text-white/40 mb-4">
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-brand-400" />
                            {service.duration >= 60 ? `${service.duration / 60}h` : `${service.duration}min`}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-brand-400" />
                            até {service.maxGuests} pessoas
                          </span>
                        </div>
                        <ul className="space-y-2 mb-5">
                          {service.features.slice(0, 5).map((f) => (
                            <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                              <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                              {f}
                            </li>
                          ))}
                          {service.features.length > 5 && (
                            <li className="text-xs text-white/30 pl-5">+ {service.features.length - 5} recursos inclusos</li>
                          )}
                        </ul>
                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                          <div>
                            <div className="text-2xl font-bold text-white">{formatCurrency(service.price)}</div>
                            <div className="text-xs text-white/40">por sessão</div>
                          </div>
                          <div className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 group-hover:bg-brand-500 text-white text-sm font-semibold transition-all">
                            Agendar <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}

                  {/* Gravação Externa */}
                  <div className="relative text-left rounded-2xl border-2 border-white/15 bg-white/[0.02] p-6">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-brand-400 mb-2">
                      Gravação Externa
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">Gravação na sua empresa</h3>
                    <p className="text-sm text-white/50 mb-4">Levamos o equipamento até você. Empresas, eventos, aulas presenciais e treinamentos.</p>
                    <ul className="space-y-2 mb-5">
                      {["Câmeras 4K profissionais", "Áudio profissional", "Iluminação portátil", "Padrão Propagare de qualidade"].map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                          <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div>
                        <div className="text-lg font-bold text-white">Sob consulta</div>
                        <div className="text-xs text-white/40">conforme local e escopo</div>
                      </div>
                      <a
                        href={WA}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-brand-600 text-white text-sm font-semibold transition-all"
                      >
                        Solicitar <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 text-white/40">
                  Carregando pacotes...
                </div>
              )}

              {/* Botão iniciar wizard */}
              {services.length > 0 && (
                <div className="text-center mb-6">
                  <button
                    onClick={() => setShowWizard(true)}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-base transition-all btn-glow"
                  >
                    <Calendar className="w-5 h-5" />
                    Verificar horários disponíveis
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-white/30 mt-3">100% online · Confirmação instantânea · Sem precisar ligar</p>
                </div>
              )}

              {/* Não sabe qual */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center">
                <p className="text-sm text-white/60 mb-3">
                  Ainda com dúvida? Mande um áudio contando o que quer gravar.
                </p>
                <a href={WA_AUDIO} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-600/20 border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-600/30 transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Mandar áudio explicando minha ideia
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ═══ WIZARD DE AGENDAMENTO ══════════════════════════════════════════ */}
      <AnimatePresence>
        {showWizard && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-10 px-6"
          >
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => setShowWizard(false)}
                  className="text-xs text-white/40 hover:text-white transition-colors"
                >
                  ← Voltar para os pacotes
                </button>
              </div>

              {/* Indicador de passos */}
              <div className="flex items-center gap-0 mb-8 overflow-x-auto pb-1">
                {["1. Escolha o serviço", "2. Data & Hora", "3. Detalhes", "4. Pagamento", "5. Confirmado!"].map((step, idx) => (
                  <div key={step} className="flex items-center flex-shrink-0">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${idx === 0 ? "bg-brand-600 text-white" : "text-white/30"}`}>
                      {step}
                    </div>
                    {idx < 4 && <div className="w-6 h-px bg-white/10 mx-1" />}
                  </div>
                ))}
              </div>

              {services.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-white/30 text-lg mb-2">Serviços não encontrados.</div>
                  <a href={WA} className="text-brand-400 hover:underline text-sm">Fale no WhatsApp</a>
                </div>
              ) : (
                <BookingWizard services={services} initialPlan={initialPlan} />
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ═══ CAMINHO RECORRENTE ═════════════════════════════════════════════ */}
      <AnimatePresence>
        {path === "recorrente" && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-10 px-6"
          >
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center gap-3 mb-8">
                <button onClick={() => setPath("none")} className="text-xs text-white/40 hover:text-white transition-colors">
                  ← Voltar
                </button>
                <h2 className="text-2xl font-bold text-white">Planos Mensais de Podcast</h2>
              </div>

              <p className="text-white/50 text-sm mb-8 max-w-2xl">
                Para quem quer frequência, estrutura e continuidade. Os planos mensais garantem que o seu podcast seja produzido com consistência profissional todo mês.
              </p>

              <div className="grid md:grid-cols-3 gap-5 mb-10">
                {PLANS_RECORRENTE.map((plan) => (
                  <div key={plan.name} className={`rounded-2xl border-2 ${plan.color} bg-white/[0.03] p-6 flex flex-col`}>
                    {plan.badge && (
                      <span className="inline-block px-2.5 py-1 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-300 text-[10px] font-bold uppercase tracking-wider mb-4 self-start">
                        {plan.badge}
                      </span>
                    )}
                    <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-white/40 mb-4 leading-relaxed">{plan.description}</p>
                    <div className="mb-1">
                      <span className="text-2xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm text-white/40">{plan.period}</span>
                    </div>
                    {plan.setup && (
                      <p className="text-xs text-brand-400 mb-4">+ {plan.setup}</p>
                    )}
                    <ul className="space-y-2 mb-5 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-white/60">
                          <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-white/30 mb-4 leading-relaxed italic">{plan.forWho}</p>
                    <a
                      href={`${WA}?text=${encodeURIComponent(`Olá! Tenho interesse no plano ${plan.name}. Pode me passar mais informações?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600/20 border border-brand-500/30 text-brand-300 text-sm font-medium hover:bg-brand-600/30 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {plan.cta}
                    </a>
                  </div>
                ))}
              </div>

              {/* CTA áudio */}
              <div className="p-6 rounded-2xl bg-green-950/30 border border-green-500/20 text-center">
                <h3 className="font-semibold text-white mb-2">Não sabe qual plano escolher?</h3>
                <p className="text-sm text-white/50 mb-4 max-w-lg mx-auto">
                  Mande um áudio pelo WhatsApp contando sobre o seu projeto. A gente escuta, entende e indica o melhor caminho — sem pressão.
                </p>
                <a href={WA_AUDIO} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600/20 border border-green-500/30 text-green-400 font-medium hover:bg-green-600/30 transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Mandar áudio explicando minha ideia
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ═══ COMO FUNCIONA ══════════════════════════════════════════════════ */}
      {!showWizard && (
        <section className="py-14 px-6 border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-2">Como funciona a contratação</h2>
            <p className="text-white/40 text-center text-sm mb-10">Simples, rápido e sem complicação.</p>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { n: "1", title: "Escolha o pacote", desc: "Pontual ou plano mensal. Se tiver dúvida, mande um áudio." },
                { n: "2", title: "Agende o horário", desc: "Veja a disponibilidade em tempo real e reserve sua data." },
                { n: "3", title: "Realize o pagamento", desc: "PIX com confirmação instantânea ou cartão de crédito." },
                { n: "4", title: "Venha gravar", desc: "Chegue no horário. A estrutura já estará pronta para você." },
              ].map((step) => (
                <div key={step.n} className="text-center p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="w-10 h-10 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400 font-bold text-lg mx-auto mb-3">
                    {step.n}
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ FAQ ════════════════════════════════════════════════════════════ */}
      {!showWizard && (
        <section className="py-14 px-6 border-t border-white/[0.06]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-2">Perguntas frequentes</h2>
            <p className="text-white/40 text-center text-sm mb-10">Tire suas dúvidas antes de agendar.</p>
            <div className="space-y-2">
              {FAQ_ITEMS.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-white pr-4">{item.q}</span>
                    {openFaq === idx
                      ? <ChevronUp className="w-4 h-4 text-white/40 flex-shrink-0" />
                      : <ChevronDown className="w-4 h-4 text-white/40 flex-shrink-0" />
                    }
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-white/50 leading-relaxed">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ CTA FINAL ══════════════════════════════════════════════════════ */}
      {!showWizard && (
        <section className="py-14 px-6 border-t border-white/[0.06]">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-3">Pronto para gravar?</h2>
            <p className="text-white/50 text-sm mb-8">
              Chame no WhatsApp, mande um áudio explicando sua ideia ou agende direto aqui. Não precisa saber o nome técnico do serviço — a gente indica o melhor formato para o seu projeto.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => { setPath("pontual"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all btn-glow"
              >
                <Calendar className="w-4 h-4" />
                Agendar gravação
              </button>
              <a
                href={WA_AUDIO}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600/20 border border-green-500/30 text-green-400 font-medium text-sm hover:bg-green-600/30 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Mandar áudio no WhatsApp
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white/70 font-medium text-sm hover:text-white transition-all"
              >
                <Phone className="w-4 h-4" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
