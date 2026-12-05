"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui";
import { COMPANY_PROFILE, CONTACT_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { cn, formatWhatsAppUrl } from "@/lib/utils";

const NAV_ITEMS = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Services", href: "#services" },
  { index: "03", label: "Projects", href: "#projects" },
  { index: "04", label: "Packages", href: "#packages" },
  { index: "05", label: "Team", href: "#team" },
  { index: "06", label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsappUrl = formatWhatsAppUrl(
    CONTACT_DATA.whatsapp,
    "Halo PT MUDAPEDIA Digital Indonesia, saya ingin berkonsultasi mengenai layanan digital & Web3."
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-out",
          isScrolled && !isMenuOpen
            ? "bg-obsidian/85 backdrop-blur-md border-b border-[var(--border-hairline)] py-4"
            : "bg-transparent py-6"
        )}
      >
        <Container>
          <div className="flex items-center justify-between gap-4 w-full">
            {/* Kompartemen 1 (Kiri): Gambar Logo Saja Tanpa Teks */}
            <div className="flex items-center shrink-0 lg:flex-1">
              <Link
                href="#hero"
                onClick={() => setIsMenuOpen(false)}
                className="group inline-flex items-center focus-visible:outline-none"
              >
                <Image
                  src="/mudapedia-logo.png"
                  alt="Logo PT MUDAPEDIA Digital Indonesia"
                  width={40}
                  height={40}
                  priority
                  className="h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Kompartemen 2 (Tengah): Desktop Editorial Navigation */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center justify-center gap-8"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative py-1 font-sans text-xs uppercase tracking-[0.18em] text-ink-secondary hover:text-ink-primary transition-colors duration-300"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-brand transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </nav>

            {/* Kompartemen 3 (Kanan): Tombol Konsultasi (Desktop) & Menu (Khusus Mobile) */}
            <div className="flex items-center justify-end gap-4 sm:gap-6 shrink-0 lg:flex-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-surface/70 hover:border-brand hover:bg-brand text-ink-primary hover:text-white px-4 py-2 text-xs font-mono uppercase tracking-[0.16em] transition-all duration-300"
              >
                <span>Konsultasi</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-expanded={isMenuOpen}
                aria-controls="fullscreen-navigation"
                aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                className="lg:hidden inline-flex items-center gap-3 min-h-10 px-3 py-2 border border-[var(--border-hairline)] bg-surface/60 hover:border-brand/60 text-ink-primary transition-colors duration-300 cursor-pointer"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  {isMenuOpen ? "Close" : "Menu"}
                </span>
                <span className="relative flex h-3.5 w-4 flex-col justify-center">
                  <span
                    className={cn(
                      "h-px w-full bg-ink-primary transition-transform duration-300 ease-out",
                      isMenuOpen ? "translate-y-[0.5px] rotate-45" : "-translate-y-1"
                    )}
                  />
                  <span
                    className={cn(
                      "h-px w-full bg-brand-accent transition-transform duration-300 ease-out",
                      isMenuOpen ? "-translate-y-[0.5px] -rotate-45" : "translate-y-1"
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Fullscreen Editorial Navigation Overlay (Mobile) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="fullscreen-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi Layar Penuh"
            initial={{ opacity: 0, y: "-4%" }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: EDITORIAL_EASE },
            }}
            exit={{
              opacity: 0,
              y: "-4%",
              transition: { duration: 0.35, ease: EDITORIAL_EASE },
            }}
            className="fixed inset-0 z-30 lg:hidden bg-obsidian/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-10 overflow-y-auto"
          >
            <Container className="flex-1 flex flex-col justify-between gap-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto">
                {/* Primary Oversized Navigation Links */}
                <nav
                  aria-label="Menu Navigasi Utama"
                  className="lg:col-span-8 flex flex-col divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
                >
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.45,
                          delay: 0.08 + idx * 0.05,
                          ease: EDITORIAL_EASE,
                        },
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="group flex items-center justify-between py-4 sm:py-5 transition-colors"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs text-brand-accent">
                            {item.index}
                          </span>
                          <span className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-primary group-hover:text-brand-accent group-hover:translate-x-2 transition-all duration-300">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-ink-muted group-hover:text-brand-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Company Metadata Column */}
                <div className="lg:col-span-4 flex flex-col justify-between space-y-8 lg:pl-8 lg:border-l lg:border-[var(--border-hairline)]">
                  <div className="space-y-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-accent">
                      PERUSAHAAN
                    </span>
                    <p className="font-display text-lg font-semibold text-ink-primary">
                      {COMPANY_PROFILE.name}
                    </p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {COMPANY_PROFILE.description}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-[var(--border-hairline)] pt-6">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        WHATSAPP RESMI
                      </span>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm text-ink-primary hover:text-brand-accent transition-colors"
                      >
                        {CONTACT_DATA.whatsapp}
                      </a>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        JAM OPERASIONAL
                      </span>
                      <span className="font-mono text-xs text-ink-secondary">
                        {CONTACT_DATA.operatingHours}
                      </span>
                    </div>

                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        KANTOR
                      </span>
                      <p className="text-xs text-ink-secondary leading-relaxed mt-1">
                        {CONTACT_DATA.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}