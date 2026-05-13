import { Navbar } from "@/components/layout/Navbar";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { prisma } from "@/lib/prisma";
import { CheckCircle2, Clock, Shield } from "lucide-react";

async function getServices() {
  try {
    return await prisma.service.findMany({
      where: { isActive: true },
      include: { addons: { where: { isActive: true } } },
      orderBy: { order: "asc" },
    });
  } catch {
    return [];
  }
}

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Agendar Gravação — Propagare PRO Mídia",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; cancelled?: string }>;
}) {
  const [params, services] = await Promise.all([searchParams, getServices()]);

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navbar />

      {/* Hero do agendamento */}
      <div className="pt-28 pb-8 border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-600/15 border border-brand-500/30 text-brand-300 text-xs font-semibold uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
                Agendamento Online — Propagare PRO Mídia
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                Reserve seu horário
              </h1>
              <p className="text-white/50 text-lg mt-2">
                100% online · Confirmação instantânea · Sem precisar falar no WhatsApp
              </p>
            </div>

            {/* Badges de confiança */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: CheckCircle2, text: "Sem cadastro obrigatório" },
                { icon: Shield,       text: "Pagamento seguro" },
                { icon: Clock,        text: "Confirmação em segundos" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white/60">
                  <Icon className="w-3.5 h-3.5 text-brand-400" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Indicador de passos */}
          <div className="flex items-center gap-0 mt-8 overflow-x-auto pb-1">
            {["1. Escolha o serviço", "2. Data & Hora", "3. Detalhes", "4. Pagamento", "5. Confirmado!"].map((step, idx) => (
              <div key={step} className="flex items-center flex-shrink-0">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${
                  idx === 0
                    ? "bg-brand-600 text-white"
                    : "text-white/30"
                }`}>
                  <span>{step}</span>
                </div>
                {idx < 4 && <div className="w-6 h-px bg-white/10 mx-1" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Aviso de cancelamento */}
      {params.cancelled && (
        <div className="max-w-6xl mx-auto px-6 pt-4">
          <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-400">
            Pagamento cancelado. Você pode escolher outro horário abaixo.
          </div>
        </div>
      )}

      {/* Wizard de agendamento */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {services.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-white/30 text-lg mb-2">Serviços não encontrados.</div>
            <p className="text-white/20 text-sm">
              Tente recarregar a página ou{" "}
              <a href="https://wa.me/554330160201" className="text-brand-400 hover:underline">
                fale no WhatsApp
              </a>
            </p>
          </div>
        ) : (
          <BookingWizard services={services} initialPlan={params.plan} />
        )}
      </div>
    </div>
  );
}
