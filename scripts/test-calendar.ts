import { google } from "googleapis";
import * as fs from "fs";
import * as path from "path";

async function testCalendar() {
  console.log("=== Testando integração Google Calendar ===\n");

  const keyPath = path.resolve("./credentials/service-account.json");

  if (!fs.existsSync(keyPath)) {
    console.error("❌ Arquivo não encontrado:", keyPath);
    process.exit(1);
  }

  const credentials = JSON.parse(fs.readFileSync(keyPath, "utf8"));
  console.log("✅ Chave JSON carregada");
  console.log("   client_email:", credentials.client_email);
  console.log("   project_id  :", credentials.project_id);

  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/calendar"],
  });

  const calendar = google.calendar({ version: "v3", auth });
  const calendarId = "propagarepromidia@gmail.com";

  // Testa acesso ao calendário
  try {
    const cal = await calendar.calendars.get({ calendarId });
    console.log("\n✅ Acesso ao calendário confirmado!");
    console.log("   Nome    :", cal.data.summary);
    console.log("   Timezone:", cal.data.timeZone);
  } catch (err: any) {
    console.error("\n❌ Sem acesso ao calendário:", err.message);
    console.error("   Verifique se compartilhou com:", credentials.client_email);
    process.exit(1);
  }

  // Lista próximos eventos
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const events = await calendar.events.list({
    calendarId,
    timeMin: now.toISOString(),
    timeMax: nextWeek.toISOString(),
    singleEvents: true,
    orderBy: "startTime",
    maxResults: 5,
  });

  const items = events.data.items ?? [];
  console.log(`\n📅 Próximos ${items.length} evento(s) na agenda:`);

  if (items.length === 0) {
    console.log("   (agenda vazia para os próximos 7 dias)");
  } else {
    items.forEach((e) => {
      const start = e.start?.dateTime ?? e.start?.date ?? "?";
      console.log(`   • ${e.summary} — ${start}`);
    });
  }

  // Cria evento de teste
  console.log("\n=== Criando evento de teste ===");
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  tomorrow.setHours(10, 0, 0, 0);
  const tomorrowEnd = new Date(tomorrow.getTime() + 60 * 60 * 1000);

  const event = await calendar.events.insert({
    calendarId,
    requestBody: {
      summary: "🎙️ TESTE — Propagare Studio Sistema",
      description: "Evento de teste criado automaticamente pelo sistema de agendamento.",
      start: { dateTime: tomorrow.toISOString(), timeZone: "America/Sao_Paulo" },
      end:   { dateTime: tomorrowEnd.toISOString(), timeZone: "America/Sao_Paulo" },
      colorId: "7",
    },
  });

  console.log("✅ Evento criado com sucesso!");
  console.log("   ID     :", event.data.id);
  console.log("   Título :", event.data.summary);
  console.log("   Horário: amanhã às 10h00");

  // Remove o evento de teste
  await calendar.events.delete({ calendarId, eventId: event.data.id! });
  console.log("✅ Evento de teste removido.");

  console.log("\n🎉 INTEGRAÇÃO FUNCIONANDO PERFEITAMENTE!");
  console.log("   Agenda: propagarepromidia@gmail.com");
  console.log("   Service Account:", credentials.client_email);
}

testCalendar().catch((err) => {
  console.error("Erro fatal:", err.message);
  process.exit(1);
});
