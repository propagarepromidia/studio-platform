/**
 * Google Calendar Integration — Propagare PRO Mídia
 *
 * Usa Service Account para acessar o calendário de propagarepromidia@gmail.com
 * Sem OAuth — funciona em background de forma permanente.
 */

import { google, calendar_v3 } from "googleapis";
import { prisma } from "./prisma";

// Calendário fixo da Propagare
const PROPAGARE_CALENDAR = process.env.GOOGLE_CALENDAR_ID ?? "propagarepromidia@gmail.com";

// ─── Inicializa cliente com Service Account ───────────────────────────────────
function getServiceClient() {
  const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH;
  const keyJson = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_JSON;

  if (!keyPath && !keyJson) return null;

  try {
    let credentials: object;

    if (keyJson) {
      // Chave embutida no .env (produção/Vercel)
      credentials = JSON.parse(keyJson);
    } else {
      // Chave como arquivo local (desenvolvimento)
      const fs = require("fs");
      credentials = JSON.parse(fs.readFileSync(keyPath!, "utf8"));
    }

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: [
        "https://www.googleapis.com/auth/calendar",
        "https://www.googleapis.com/auth/calendar.events",
      ],
    });

    return auth;
  } catch (err) {
    console.warn("[google-calendar] Service account init failed:", err);
    return null;
  }
}

// ─── Verifica se integração está ativa ───────────────────────────────────────
export async function isGoogleConnected(): Promise<boolean> {
  const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH;
  const keyJson = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_JSON;
  return !!(keyPath || keyJson);
}

// ─── OAuth legacy (mantido para compatibilidade) ──────────────────────────────
export function getOAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    `${process.env.NEXT_PUBLIC_APP_URL}/api/google/callback`
  );
}

export function getAuthUrl(adminUserId: string) {
  const oauth2 = getOAuthClient();
  return oauth2.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/calendar",
      "https://www.googleapis.com/auth/calendar.events",
    ],
    state: adminUserId,
  });
}

async function getAuthorizedClient() {
  // Preferência: Service Account (sem login)
  const serviceAuth = getServiceClient();
  if (serviceAuth) {
    return { client: serviceAuth, calendarId: PROPAGARE_CALENDAR };
  }

  // Fallback: OAuth token salvo no banco (legacy)
  const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
  if (!admin) return null;

  const token = await prisma.googleCalendarToken.findUnique({
    where: { userId: admin.id },
  });
  if (!token?.isActive) return null;

  const oauth2 = getOAuthClient();
  oauth2.setCredentials({
    access_token:  token.accessToken,
    refresh_token: token.refreshToken,
    expiry_date:   Number(token.expiryDate),
  });

  oauth2.on("tokens", async (newTokens) => {
    await prisma.googleCalendarToken.update({
      where: { userId: admin.id },
      data: {
        accessToken: newTokens.access_token ?? token.accessToken,
        expiryDate:  BigInt(newTokens.expiry_date ?? token.expiryDate),
      },
    });
  });

  return { client: oauth2, calendarId: token.calendarId };
}

// ─── Criar evento quando reserva for confirmada ───────────────────────────────
export async function createBookingEvent(booking: {
  id: string;
  date: Date;
  startTime: string;
  endTime: string;
  guestName: string;
  guestEmail: string;
  guestPhone?: string | null;
  serviceName: string;
  guests: number;
  notes?: string | null;
}): Promise<string | null> {
  const auth = await getAuthorizedClient();
  if (!auth) return null;

  const calendar = google.calendar({ version: "v3", auth: auth.client as any });

  // Formata data no padrão ISO com timezone Brasil
  const dateStr  = booking.date.toISOString().split("T")[0];
  const startISO = `${dateStr}T${booking.startTime}:00`;
  const endISO   = `${dateStr}T${booking.endTime}:00`;

  const event: calendar_v3.Schema$Event = {
    summary: `🎙️ ${booking.serviceName} — ${booking.guestName}`,
    description: [
      `📋 Reserva ID: #${booking.id.slice(-8).toUpperCase()}`,
      ``,
      `👤 Cliente: ${booking.guestName}`,
      `📧 Email: ${booking.guestEmail}`,
      booking.guestPhone ? `📱 WhatsApp: ${booking.guestPhone}` : null,
      `👥 Participantes: ${booking.guests}`,
      booking.notes ? `📝 Observações: ${booking.notes}` : null,
      ``,
      `🔗 Ver no painel: ${process.env.NEXT_PUBLIC_APP_URL}/admin/bookings`,
    ].filter(Boolean).join("\n"),
    start: {
      dateTime: startISO,
      timeZone: "America/Sao_Paulo",
    },
    end: {
      dateTime: endISO,
      timeZone: "America/Sao_Paulo",
    },
    colorId: "7", // Ciano — destaque visual
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 24 * 60 }, // 1 dia antes
        { method: "popup", minutes: 60 },       // 1h antes
        { method: "popup", minutes: 15 },       // 15 min antes
      ],
    },
    extendedProperties: {
      private: { propagareBookingId: booking.id },
    },
  };

  try {
    const res = await calendar.events.insert({
      calendarId: auth.calendarId,
      requestBody: event,
      sendUpdates: "none",
    });
    console.log(`[google-calendar] Evento criado: ${res.data.id}`);
    return res.data.id ?? null;
  } catch (err) {
    console.error("[google-calendar] Erro ao criar evento:", err);
    return null;
  }
}

// ─── Deletar evento quando reserva for cancelada ──────────────────────────────
export async function deleteBookingEvent(googleEventId: string): Promise<void> {
  const auth = await getAuthorizedClient();
  if (!auth) return;

  const calendar = google.calendar({ version: "v3", auth: auth.client as any });

  try {
    await calendar.events.delete({
      calendarId: auth.calendarId,
      eventId: googleEventId,
    });
    console.log(`[google-calendar] Evento deletado: ${googleEventId}`);
  } catch (err) {
    console.error("[google-calendar] Erro ao deletar evento:", err);
  }
}

// ─── Buscar horários ocupados no Google Calendar para uma data ────────────────
export async function getGoogleBusySlots(
  dateStr: string // "yyyy-MM-dd"
): Promise<{ start: string; end: string }[]> {
  const auth = await getAuthorizedClient();
  if (!auth) return [];

  const calendar = google.calendar({ version: "v3", auth: auth.client as any });

  const timeMin = `${dateStr}T00:00:00-03:00`;
  const timeMax = `${dateStr}T23:59:59-03:00`;

  try {
    const res = await calendar.events.list({
      calendarId: auth.calendarId,
      timeMin,
      timeMax,
      singleEvents: true,
      orderBy: "startTime",
    });

    const busy: { start: string; end: string }[] = [];

    for (const event of res.data.items ?? []) {
      if (!event.start?.dateTime || !event.end?.dateTime) continue; // pula eventos de dia inteiro
      if (event.status === "cancelled") continue;

      // Extrai HH:mm do ISO datetime (pode estar em UTC ou -03:00)
      const rawStart = event.start.dateTime;
      const rawEnd   = event.end.dateTime;

      // Converte para hora local Brasil (GMT-3)
      const startDate = new Date(rawStart);
      const endDate   = new Date(rawEnd);

      const toHHMM = (d: Date) => {
        const h = String(d.getUTCHours() - 3 < 0 ? d.getUTCHours() + 21 : d.getUTCHours() - 3).padStart(2, "0");
        const m = String(d.getUTCMinutes()).padStart(2, "0");
        return `${h}:${m}`;
      };

      // Usa timezone offset se disponível na string
      const extractTime = (iso: string) => {
        const match = iso.match(/T(\d{2}:\d{2})/);
        return match ? match[1] : toHHMM(new Date(iso));
      };

      busy.push({
        start: extractTime(rawStart),
        end:   extractTime(rawEnd),
      });
    }

    return busy;
  } catch (err) {
    console.error("[google-calendar] Erro ao listar eventos:", err);
    return [];
  }
}

export async function getAdminUserId(): Promise<string | null> {
  const admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
  return admin?.id ?? null;
}
