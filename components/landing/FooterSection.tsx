"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Instagram, Youtube, Facebook } from "lucide-react";

const LOGO_URL =
  "https://studio.propagarepromidia.com.br/wp-content/uploads/2026/01/LOGO-PROPAGARE-nova-horizontal-branca-png-scaled.png";

const navLinks = [
  { label: "Agendar Gravação", href: "/book" },
  { label: "Ver Planos", href: "#pricing" },
  { label: "Minha Conta", href: "/dashboard" },
  { label: "FAQ", href: "#faq" },
];

const studioLinks = [
  { label: "Quem somos", href: "#about" },
  { label: "Estrutura", href: "#studio" },
  { label: "Equipamentos", href: "#equipment" },
  { label: "Para quem é", href: "#services" },
];

const legalLinks = [
  { label: "Termos de Uso", href: "/terms" },
  { label: "Privacidade", href: "/privacy" },
  { label: "Política de Cancelamento", href: "/cancellation" },
];

const socials = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/propagarepromidia",
    label: "Instagram",
  },
  {
    icon: Youtube,
    href: "https://youtu.be/1a91VzNlqqo",
    label: "YouTube",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/share/17y2w8T3Qy/",
    label: "Facebook",
  },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-studio-darker">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <Image
                src={LOGO_URL}
                alt="Propagare PRO Mídia"
                width={180}
                height={49}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-white/30 leading-relaxed mb-5 max-w-xs">
              Mais que um estúdio, uma produção completa.
              Feito para quem quer vender, ensinar ou inspirar.
            </p>

            <div className="space-y-2 mb-5">
              <div className="flex items-start gap-2 text-sm text-white/30">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-brand-400/60" />
                <span>Rua Estilac Leal, 285 — Centro<br />Rolândia – PR</span>
              </div>
              <a
                href="tel:+554330160201"
                className="flex items-center gap-2 text-sm text-white/30 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 flex-shrink-0 text-brand-400/60" />
                (43) 3016-0201
              </a>
            </div>

            <div className="flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl glass border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}

              {/* WhatsApp */}
              <a
                href="https://wa.me/554330160201"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl glass border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-green-400 hover:border-green-400/20 transition-all duration-200"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              Plataforma
            </h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              Estúdio
            </h4>
            <ul className="space-y-3">
              {studioLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Partner badge */}
            <div className="mt-6 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
              <div className="text-[10px] text-white/20 uppercase tracking-widest mb-1">Parceiro oficial</div>
              <div className="text-xs text-white/40 font-medium">Jornal Manchete do Povo</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/20">
            © 2025 Propagare PRO Mídia. Todos os direitos reservados. · Rolândia – PR
          </p>
          <div className="flex items-center gap-2 text-sm text-white/20">
            <span>Pagamentos via</span>
            <span className="font-semibold text-white/40">Stripe</span>
            <span>·</span>
            <span>Banco de dados</span>
            <span className="font-semibold text-white/40">Supabase</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
