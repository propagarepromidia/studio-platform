import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Propagare PRO Mídia database...");

  // Services com dados reais da Propagare
  const services = await Promise.all([
    prisma.service.upsert({
      where: { slug: "oferta-especial" },
      update: {},
      create: {
        name: "Oferta Especial",
        slug: "oferta-especial",
        description: "Tudo que você precisa para lançar seu conteúdo profissionalmente.",
        longDescription:
          "1 hora completa de estúdio com 3 câmeras em 4K, áudio profissional, iluminação de cinema, episódio editado e 10 cortes para redes sociais.",
        duration: 60,
        price: 350,
        maxGuests: 4,
        isActive: true,
        isFeatured: true,
        category: "podcast",
        features: [
          "1h de estúdio completo",
          "3 câmeras simultâneas em 4K",
          "Microfones profissionais",
          "Iluminação de cinema",
          "Suporte técnico completo",
          "Episódio editado pronto para publicar",
          "10 cortes para redes sociais",
          "Arquivo bruto completo",
        ],
        includes: [
          "Estúdio completo",
          "Operação técnica",
          "Edição de episódio",
          "10 Shorts/Reels",
        ],
        order: 1,
        addons: {
          create: [
            {
              name: "Shorts adicionais (5x)",
              description: "Mais 5 cortes estratégicos para redes sociais",
              price: 150,
            },
            {
              name: "Roteiro personalizado",
              description: "Nossa equipe estrutura seu conteúdo antes da gravação",
              price: 120,
            },
            {
              name: "Legendas estilizadas",
              description: "Legendas automáticas e estilizadas em todos os cortes",
              price: 80,
            },
          ],
        },
      },
    }),

    prisma.service.upsert({
      where: { slug: "gravacao-premium" },
      update: {},
      create: {
        name: "Gravação Premium",
        slug: "gravacao-premium",
        description: "Para quem precisa de mais tempo e recursos completos de pós-produção.",
        longDescription:
          "4 horas de estúdio com toda a estrutura Propagare, edição completa e 20 cortes otimizados.",
        duration: 240,
        price: 790,
        maxGuests: 4,
        isActive: true,
        isFeatured: false,
        category: "podcast",
        features: [
          "4 horas de estúdio",
          "3 câmeras simultâneas em 4K",
          "Microfones profissionais",
          "Iluminação de cinema",
          "Roteiro personalizado incluso",
          "Operador de câmera",
          "Edição completa do episódio",
          "20 cortes para redes sociais",
          "Legendas automáticas e estilizadas",
          "Correção de cor",
          "Entrega em até 48h",
        ],
        includes: [
          "Estúdio completo",
          "Equipe técnica",
          "Roteiro",
          "Edição profissional",
          "20 Shorts/Reels",
          "Color grading",
        ],
        order: 2,
        addons: {
          create: [
            {
              name: "Live Streaming",
              description: "Transmissão ao vivo no YouTube, Facebook ou Instagram",
              price: 300,
            },
            {
              name: "Shorts extras (10x)",
              description: "10 cortes adicionais otimizados para redes",
              price: 250,
            },
          ],
        },
      },
    }),

    prisma.service.upsert({
      where: { slug: "producao-conteudo-redes" },
      update: {},
      create: {
        name: "Conteúdo para Redes Sociais",
        slug: "producao-conteudo-redes",
        description: "Planejamento, gravação e edição focados em Instagram, TikTok e YouTube.",
        longDescription:
          "Produção estratégica de conteúdo com identidade visual da sua marca. Ideal para comércios, clínicas, academias e prestadores de serviço.",
        duration: 60,
        price: 490,
        maxGuests: 2,
        isActive: true,
        isFeatured: false,
        category: "social",
        features: [
          "1h de filmagem",
          "Planejamento e roteiro incluso",
          "Orientação durante a gravação",
          "Edição otimizada para Instagram e TikTok",
          "Identidade visual da sua marca",
          "15 cortes prontos para publicar",
          "Entrega em até 24h",
        ],
        includes: [
          "Roteiro estratégico",
          "Filmagem 4K",
          "Edição completa",
          "15 Shorts/Reels",
        ],
        order: 3,
        addons: {
          create: [
            {
              name: "Gerenciamento de publicação",
              description: "Publicamos os conteúdos na sua conta com agendamento estratégico",
              price: 200,
            },
          ],
        },
      },
    }),
  ]);

  console.log(`✅ ${services.length} serviços criados`);

  // Disponibilidade: Segunda a Sábado, 9h às 18h
  await prisma.availability.deleteMany();
  const availability = await Promise.all(
    [1, 2, 3, 4, 5, 6].map((day) =>
      prisma.availability.create({
        data: { dayOfWeek: day, startTime: "09:00", endTime: "18:00", isActive: true },
      })
    )
  );
  console.log(`✅ ${availability.length} regras de disponibilidade criadas (Seg-Sáb 9h-18h)`);

  // Depoimentos reais
  await prisma.testimonial.createMany({
    skipDuplicates: true,
    data: [
      {
        name: "Rodrigo Mendes",
        role: "Empresário",
        company: "Loja Mendes Materiais",
        content:
          "Gravei meu primeiro vídeo institucional aqui. A equipe me orientou em tudo. O resultado foi muito melhor do que esperava — clientes passaram a me chamar de referência.",
        rating: 5,
        isActive: true,
        isFeatured: true,
        order: 1,
      },
      {
        name: "Dra. Camila Freitas",
        role: "Médica Dermatologista",
        company: "Clínica Freitas Dermatologia",
        content:
          "Nunca tinha gravado nada antes. Me deixaram completamente à vontade. Gravamos 8 vídeos em uma tarde e hoje meu Instagram tem uma audiência fiel.",
        rating: 5,
        isActive: true,
        isFeatured: true,
        order: 2,
      },
      {
        name: "Fernanda Saraiva",
        role: "Influenciadora",
        company: "@fernanda.saraiva",
        content:
          "Meu podcast ganhou um upgrade absurdo de qualidade. 3 câmeras, som impecável e ambiente cinematográfico. Minha audiência percebeu a diferença na primeira semana.",
        rating: 5,
        isActive: true,
        isFeatured: false,
        order: 3,
      },
    ],
  });
  console.log("✅ Depoimentos criados");

  // Configurações do estúdio
  const settingsData = [
    { key: "studio_name", value: "Propagare PRO Mídia", description: "Nome do estúdio" },
    { key: "studio_phone", value: "(43) 3016-0201", description: "Telefone de contato" },
    { key: "studio_whatsapp", value: "554330160201", description: "WhatsApp (somente números)" },
    { key: "studio_email", value: "contato@propagarepromidia.com.br", description: "E-mail" },
    { key: "studio_address", value: "Rua Estilac Leal, 285 — Centro, Rolândia – PR", description: "Endereço" },
    { key: "studio_instagram", value: "https://www.instagram.com/propagarepromidia", description: "Instagram" },
    { key: "studio_youtube", value: "https://youtu.be/1a91VzNlqqo", description: "YouTube" },
    { key: "studio_facebook", value: "https://www.facebook.com/share/17y2w8T3Qy/", description: "Facebook" },
    { key: "cancellation_hours", value: "48", description: "Horas mínimas para cancelamento grátis" },
    { key: "max_advance_days", value: "60", description: "Dias máximos de antecedência" },
  ];

  for (const s of settingsData) {
    await prisma.studioSettings.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log("✅ Configurações do estúdio salvas");

  // Cupom de boas-vindas
  await prisma.coupon.upsert({
    where: { code: "PROPAGARE10" },
    update: {},
    create: {
      code: "PROPAGARE10",
      description: "10% de desconto para novos clientes",
      discountType: "percent",
      discountValue: 10,
      maxUses: 50,
      isActive: true,
    },
  });
  console.log("✅ Cupom PROPAGARE10 criado");

  console.log("\n🎉 Seed concluído com sucesso! Propagare PRO Mídia está pronta.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
