"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { CryptoTokenCanvas } from "@/components/canvas/CryptoTokenCanvas";
import {
  Container,
  DisplayHeading,
  SectionWrapper,
} from "@/components/ui";
import {
  CONTACT_DATA,
  TOKEN_NETWORK_PACKAGES,
  TOKEN_NETWORKS,
  type TokenNetwork,
} from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { cn, formatWhatsAppUrl } from "@/lib/utils";

export function PackagesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [selectedNetwork, setSelectedNetwork] =
    useState<TokenNetwork>("SOLANA");
  const [hoveredTierIndex, setHoveredTierIndex] = useState<number | null>(null);

  const currentPackages = TOKEN_NETWORK_PACKAGES[selectedNetwork];

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.08 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper id="packages" surface="secondary">
      <div ref={sectionRef}>
        <Container withGridLines>
          <div className="space-y-10 lg:space-y-12">
            {/* Header + 3D Token Core + 5 Pill Network Tabs */}
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
              {/* Interactive 3D Cryptographic Token Stage */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-full border border-brand/35 bg-obsidian/90 shadow-[0_0_60px_-15px_rgba(29,99,255,0.45)] overflow-hidden"
              >
                <div className="absolute inset-0">
                  <CryptoTokenCanvas
                    isInView={isInView}
                    activeTierIndex={hoveredTierIndex}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
                className="space-y-6"
              >
                <DisplayHeading
                  as="h2"
                  variant="section"
                  className="text-brand-accent"
                >
                  Buat Token Baru
                </DisplayHeading>

                {/* Pilihan Jaringan Token: SOLANA, SUI, ETH, BNB, TRON */}
                <div
                  role="tablist"
                  aria-label="Pilih Jaringan Token"
                  className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
                >
                  {TOKEN_NETWORKS.map((network) => {
                    const isActive = selectedNetwork === network;

                    return (
                      <button
                        key={network}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedNetwork(network)}
                        className={cn(
                          "rounded-full px-5 sm:px-6 py-2 font-mono text-xs sm:text-sm font-medium tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer border",
                          isActive
                            ? "border-brand bg-brand text-white shadow-[0_0_24px_-4px_rgba(29,99,255,0.75)]"
                            : "border-[var(--border-hairline)] bg-obsidian/80 text-ink-secondary hover:border-brand/60 hover:text-ink-primary"
                        )}
                      >
                        {network}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* 3-Column Token Package Cards (Paket Dasar, Paket Standar, Paket Lanjutan) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNetwork}
                initial={{ opacity: 0, y: 14 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.35, ease: EDITORIAL_EASE },
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                  transition: { duration: 0.2, ease: EDITORIAL_EASE },
                }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch pt-2"
              >
                {currentPackages.map((pkg, idx) => {
                  const isHovered = hoveredTierIndex === idx;
                  const isHighlighted = Boolean(pkg.featured);

                  const packageWhatsappUrl = formatWhatsAppUrl(
                    CONTACT_DATA.whatsapp,
                    `Halo PT MUDAPEDIA Digital Indonesia, saya ingin membeli *${pkg.name}* untuk jaringan *${selectedNetwork}* (${pkg.priceFormatted}${pkg.priceNote ?? "/proyek"}).`
                  );

                  return (
                    <article
                      key={pkg.id}
                      onMouseEnter={() => setHoveredTierIndex(idx)}
                      onMouseLeave={() => setHoveredTierIndex(null)}
                      onFocus={() => setHoveredTierIndex(idx)}
                      onBlur={() => setHoveredTierIndex(null)}
                      className={cn(
                        "group relative flex flex-col rounded-3xl bg-obsidian border p-7 sm:p-8 transition-all duration-300 overflow-hidden",
                        isHighlighted
                          ? "border-brand shadow-[0_24px_64px_-20px_rgba(29,99,255,0.45)] lg:-translate-y-2.5"
                          : "border-[var(--border-hairline)] hover:border-brand/60",
                        isHovered && !isHighlighted && "-translate-y-1.5"
                      )}
                    >
                      {/* Top Subtle Electric Blue Glow */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b transition-opacity duration-300",
                          isHighlighted
                            ? "from-brand/20 via-brand/5 to-transparent opacity-100"
                            : "from-brand/15 via-transparent to-transparent opacity-70 group-hover:opacity-100"
                        )}
                      />

                      {/* Top Accent Line */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute top-0 inset-x-0 h-[3px] bg-brand transition-transform duration-500 origin-left",
                          isHighlighted || isHovered
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />

                      {/* Centered Header, Price & CTA Button */}
                      <div className="relative z-10 flex flex-col items-center text-center space-y-5">
                        <div className="space-y-2">
                          <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink-primary">
                            {pkg.name}
                          </h3>
                          <p className="text-sm text-ink-secondary leading-relaxed max-w-[260px] mx-auto">
                            {pkg.description}
                          </p>
                        </div>

                        <div className="space-y-1 pt-1">
                          <div className="font-display text-3xl sm:text-[34px] font-bold text-ink-primary tracking-tight leading-none">
                            {pkg.priceFormatted}
                          </div>
                          <div className="text-xs sm:text-sm text-ink-secondary">
                            {pkg.priceNote ?? "/proyek"}
                          </div>
                        </div>

                        <a
                          href={packageWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "w-full rounded-full py-3 px-6 font-sans text-sm font-semibold text-center transition-all duration-300",
                            isHighlighted
                              ? "bg-brand hover:bg-brand/90 text-white shadow-[0_8px_24px_-6px_rgba(29,99,255,0.75)]"
                              : "bg-surface hover:bg-brand text-ink-primary hover:text-white border border-brand/40 hover:border-brand"
                          )}
                        >
                          Beli Paket
                        </a>
                      </div>

                      {/* Divider */}
                      <div className="relative z-10 my-7 h-px w-full bg-[var(--border-hairline)]" />

                      {/* Features Checklist */}
                      <ul className="relative z-10 space-y-3.5 text-left">
                        {pkg.features.map((feature, featureIdx) => (
                          <li
                            key={featureIdx}
                            className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed"
                          >
                            <Check className="mt-1 h-4 w-4 text-brand-accent shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </div>
    </SectionWrapper>
  );
} 