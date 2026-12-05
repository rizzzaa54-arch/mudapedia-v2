"use client";

import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Container, HairlineDivider } from "@/components/ui";
import { COMPANY_PROFILE, CONTACT_DATA } from "@/data/company";
import { formatWhatsAppUrl } from "@/lib/utils";

const FOOTER_NAV_LINKS = [
  { label: "Tentang Kami", href: "#about" },
  { label: "Layanan", href: "#services" },
  { label: "Keunggulan", href: "#why-choose-us" },
  { label: "Paket Token", href: "#packages" },
  { label: "Portofolio", href: "#projects" },
  { label: "Tim Kami", href: "#team" },
  { label: "Kontak", href: "#contact" },
];

export function Footer() {
  const whatsappUrl = formatWhatsAppUrl(
    CONTACT_DATA.whatsapp,
    "Halo PT MUDAPEDIA Digital Indonesia, saya mengunjungi website resmi dan ingin berdiskusi."
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-obsidian border-t border-[var(--border-hairline)] text-ink-primary">
      <Container withGridLines className="py-16 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#hero"
              className="inline-flex items-center gap-3 font-display text-xl font-bold tracking-tight text-ink-primary"
            >
              <Image
                src="/mudapedia-logo.png"
                alt="Logo MUDAPEDIA"
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
              <span>MUDAPEDIA</span>
            </a>
            <p className="text-sm font-medium text-ink-primary">
              {COMPANY_PROFILE.name}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
              {COMPANY_PROFILE.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              Navigasi
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-secondary hover:text-brand-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Direct Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              Kantor &amp; Kontak
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {CONTACT_DATA.address}
            </p>
            <p className="text-sm text-ink-secondary">
              {CONTACT_DATA.operatingHours}
            </p>
            <div className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand-accent hover:text-ink-primary transition-colors"
              >
                <span>WhatsApp: {CONTACT_DATA.whatsapp}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <HairlineDivider />

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_PROFILE.name}. Hak Cipta
            Dilindungi.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary hover:text-brand-accent transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}