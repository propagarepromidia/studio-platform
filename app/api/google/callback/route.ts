import { NextRequest, NextResponse } from "next/server";
import { getOAuthClient } from "@/lib/google-calendar";
import { prisma } from "@/lib/prisma";
import { google } from "googleapis";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code    = searchParams.get("code");
  const state   = searchParams.get("state"); // adminUserId
  const error   = searchParams.get("error");

  const appUrl = process.env.NEXT_PUBLIC_APP_URL!;

  if (error || !code || !state) {
    return NextResponse.redirect(`${appUrl}/admin/dashboard?google=error`);
  }

  try {
    const oauth2 = getOAuthClient();
    const { tokens } = await oauth2.getToken(code);

    if (!tokens.refresh_token) {
      return NextResponse.redirect(`${appUrl}/admin/dashboard?google=no_refresh_token`);
    }

    // Get user's primary calendar ID
    oauth2.setCredentials(tokens);
    const calendar = google.calendar({ version: "v3", auth: oauth2 });
    let calendarId = "primary";
    try {
      const cal = await calendar.calendars.get({ calendarId: "primary" });
      calendarId = cal.data.id ?? "primary";
    } catch {}

    // Save tokens to DB
    await prisma.googleCalendarToken.upsert({
      where: { userId: state },
      update: {
        accessToken:  tokens.access_token!,
        refreshToken: tokens.refresh_token,
        expiryDate:   BigInt(tokens.expiry_date ?? Date.now() + 3600 * 1000),
        calendarId,
        isActive: true,
      },
      create: {
        userId:       state,
        accessToken:  tokens.access_token!,
        refreshToken: tokens.refresh_token,
        expiryDate:   BigInt(tokens.expiry_date ?? Date.now() + 3600 * 1000),
        calendarId,
        isActive: true,
      },
    });

    return NextResponse.redirect(`${appUrl}/admin/dashboard?google=connected`);
  } catch (err) {
    console.error("[google/callback]", err);
    return NextResponse.redirect(`${appUrl}/admin/dashboard?google=error`);
  }
}
