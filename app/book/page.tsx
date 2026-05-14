export const dynamic = "force-dynamic";

import { Navbar } from "@/components/layout/Navbar";
import { BookingPageClient } from "@/components/booking/BookingPageClient";
import { prisma } from "@/lib/prisma";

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

export const metadata = {
  title: "Agendar Gravação — Propagare PRO Mídia",
  description: "Grave seu podcast, entrevista ou conteúdo profissional com estrutura completa de áudio, vídeo e iluminação. Escolha seu pacote e agende online.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; cancelled?: string; path?: string }>;
}) {
  const [params, services] = await Promise.all([searchParams, getServices()]);

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navbar />
      <BookingPageClient
        services={services}
        initialPlan={params.plan}
        initialPath={params.path as "pontual" | "recorrente" | undefined}
        cancelled={!!params.cancelled}
      />
    </div>
  );
}
