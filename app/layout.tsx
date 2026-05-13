import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/shared/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Propagare PRO Mídia — Estúdio de Podcast e Audiovisual em Rolândia PR",
    template: "%s | Propagare PRO Mídia",
  },
  description:
    "Mais que um estúdio, uma produção completa. Grave seu podcast ou conteúdo profissional em Rolândia PR com 3 câmeras 4K, áudio profissional e iluminação de cinema. Reserve online.",
  keywords: [
    "estúdio podcast Rolândia",
    "gravação podcast Paraná",
    "produção audiovisual Rolândia",
    "estúdio profissional PR",
    "gravação 4K",
    "conteúdo para redes sociais",
    "videoaula profissional",
    "Propagare PRO Mídia",
  ],
  authors: [{ name: "Propagare PRO Mídia" }],
  creator: "Propagare PRO Mídia",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: "Propagare PRO Mídia — Estúdio Profissional em Rolândia PR",
    description:
      "Mais que um estúdio, uma produção completa. Feito para quem quer vender, ensinar ou inspirar.",
    siteName: "Propagare PRO Mídia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Propagare PRO Mídia — Estúdio Profissional",
    description: "Grave seu podcast ou conteúdo com qualidade de cinema em Rolândia PR.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-studio-darker`}>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
