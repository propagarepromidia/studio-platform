"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Posso levar convidados?",
    a: "Sim! O estúdio comporta até 4 participantes simultâneos. Ideal para entrevistas, mesas redondas e debates. Informe a quantidade de participantes no momento do agendamento.",
  },
  {
    q: "Posso usar meu próprio microfone ou câmera?",
    a: "Pode, mas nossa estrutura já inclui equipamentos de alta qualidade — microfones profissionais, 3 câmeras em 4K e iluminação de cinema. Na maioria dos casos, o que oferecemos é superior ao equipamento próprio.",
  },
  {
    q: "Vocês fazem a edição do conteúdo?",
    a: "Sim. Entregamos o material bruto ou o episódio pronto para publicar — com mixagem de áudio, correção de cor, legendas e edição dinâmica. O pacote da oferta especial já inclui episódio editado + 10 cortes para redes.",
  },
  {
    q: "Posso transmitir ao vivo?",
    a: "Sim, oferecemos suporte completo para lives no YouTube, Facebook ou Instagram. Nossa internet dedicada garante estabilidade durante toda a transmissão.",
  },
  {
    q: "Vocês fazem gravações fora do estúdio?",
    a: "Fazemos sim! Realizamos gravações externas em lojas, eventos ou ambientes personalizados, mantendo o mesmo padrão de qualidade Propagare. Entre em contato para solicitar orçamento.",
  },
  {
    q: "Como funciona o agendamento online?",
    a: "Escolha o serviço, selecione a data e o horário disponível, insira seus dados e realize o pagamento de forma segura. Após a confirmação, você recebe todos os detalhes por e-mail instantaneamente. Sem WhatsApp, sem espera.",
  },
  {
    q: "Qual a política de cancelamento?",
    a: "Você pode cancelar ou reagendar com até 48 horas de antecedência sem custo. Para cancelamentos com menos de 48h, aplicamos uma taxa de 50% do valor da sessão.",
  },
  {
    q: "Em quanto tempo recebo o material editado?",
    a: "O episódio editado é entregue em até 48h após a gravação. Os cortes para redes sociais são entregues no mesmo prazo. Para projetos maiores ou eventos ao vivo, o prazo pode variar — consulte a nossa equipe.",
  },
  {
    q: "Vocês oferecem roteiro personalizado?",
    a: "Sim! Oferecemos orientação de roteiro como adicional. Nossa equipe com 20+ anos de experiência em jornalismo ajuda você a estruturar o conteúdo de forma que converta e engaje.",
  },
  {
    q: "Onde fica o estúdio?",
    a: "O estúdio fica em Rolândia – PR. Somos parceiros do Jornal Manchete do Povo. Ao agendar, você recebe o endereço completo com orientações de acesso.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen(!open)}
      className="w-full text-left p-6 rounded-2xl card-premium group"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-base font-medium text-white/80 group-hover:text-white transition-colors leading-snug">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center mt-0.5"
        >
          <ChevronDown className="w-3.5 h-3.5 text-white/40" />
        </motion.div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-sm text-white/40 leading-relaxed border-t border-white/[0.06] pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

export function FAQSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} id="faq" className="section-padding relative bg-studio-surface/20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-6">
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Perguntas
            <br />
            <span className="text-gradient-blue">frequentes.</span>
          </h2>
          <p className="text-white/40">
            Ainda tem dúvida?{" "}
            <a
              href="https://wa.me/554330160201"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-400 hover:text-brand-300 transition-colors underline underline-offset-4"
            >
              Fale com a nossa equipe
            </a>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
