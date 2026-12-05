"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Blocks, Coins, Cpu, Globe } from "lucide-react";
import {
  ActionLink,
  Container,
  DisplayHeading,
  EditorialText,
  HairlineDivider,
} from "@/components/ui";
import { CONTACT_DATA, SERVICES_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { formatWhatsAppUrl } from "@/lib/utils";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";

const BlockchainClusterCanvas = dynamic(
  () =>
    import("@/components/canvas/BlockchainClusterCanvas").then(
      (mod) => mod.BlockchainClusterCanvas
    ),
  { ssr: false }
);

const SERVICE_ICONS = [Globe, Blocks, Coins, Cpu];

export function ServicesSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isInView, setIsInView] = useState(true);
  const [maxTranslate, setMaxTranslate] = useState(920);
  const { prefersReducedMotion } = useDevicePreferences();

  // Scroll runway untuk animasi horizontal desktop
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Scroll progress untuk layar mobile
  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.45,
  });

  const trackX = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -maxTranslate]
  );

  // Ukur lebar track horizontal secara akurat tanpa setState sinkron di useEffect
  useEffect(() => {
    const updateMeasurements = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxTranslate(Math.max(0, overflow));
    };

    const observer = new ResizeObserver(updateMeasurements);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);

    return () => observer.disconnect();
  }, []);

  // Hentikan loop render 3D saat keluar dari viewport
  useEffect(() => {
    const targets = [runwayRef.current, mobileRef.current].filter(
      Boolean
    ) as HTMLElement[];
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((entry) => entry.isIntersecting);
        setIsInView(anyVisible);
      },
      { threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      className="relative bg-surface border-y border-[var(--border-hairline)]"
    >
      {/* DESKTOP: Sticky Horizontal Scroll Showcase ("Scroll ke bawah -> Gerak ke samping") */}
      <div ref={runwayRef} className="hidden lg:block relative h-[270vh]">
        <div className="sticky top-0 h-dvh w-full overflow-hidden flex items-center">
          <Container withGridLines className="w-full">
            <div className="grid grid-cols-12 gap-10 items-center">
              {/* Kolom Kiri (4 Kolom): Judul, Progres Bar Horizontal & 3D Cluster Berputar */}
              <div className="col-span-4 space-y-6 pr-2">
                <DisplayHeading as="h2" variant="section">
                  Layanan &amp; Kapabilitas Inti
                </DisplayHeading>

                <EditorialText variant="body">
                  Solusi digital terintegrasi dari{" "}
                  <strong className="font-medium text-ink-primary">
                    PT MUDAPEDIA Digital Indonesia
                  </strong>{" "}
                  untuk membangun fondasi Web3 dan transformasi teknologi Anda.
                </EditorialText>

                {/* Horizontal Scroll Progress Bar */}
                <div className="h-[2px] w-full bg-[var(--border-hairline)] overflow-hidden">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                    className="h-full w-full bg-brand"
                  />
                </div>

                {/* 3D Blockchain Cluster yang Berputar Mengikuti Gerak Samping */}
                <div className="relative h-56 w-full border border-[var(--border-hairline)] bg-obsidian/75">
                  <BlockchainClusterCanvas
                    isInView={isInView}
                    scrollProgress={smoothProgress}
                  />
                </div>
              </div>

              {/* Kolom Kanan (8 Kolom): Horizontal Sliding Cards */}
              <div ref={viewportRef} className="col-span-8 overflow-visible">
                <motion.div
                  ref={trackRef}
                  style={{ x: trackX }}
                  className="flex items-stretch gap-7 w-max py-4"
                >
                  {SERVICES_DATA.map((service, idx) => {
                    const IconComponent =
                      SERVICE_ICONS[idx % SERVICE_ICONS.length];
                    const whatsappUrl = formatWhatsAppUrl(
                      CONTACT_DATA.whatsapp,
                      `Halo PT MUDAPEDIA Digital Indonesia, saya tertarik berdiskusi mengenai layanan ${service.title}.`
                    );

                    const extraItems =
                      "capabilities" in service &&
                      Array.isArray(service.capabilities)
                        ? (service.capabilities as string[])
                        : "features" in service &&
                          Array.isArray(service.features)
                        ? (service.features as string[])
                        : "tags" in service && Array.isArray(service.tags)
                        ? (service.tags as string[])
                        : [];

                    return (
                      <article
                        key={service.id}
                        className="group relative w-[390px] xl:w-[430px] shrink-0 border border-[var(--border-hairline)] bg-obsidian p-8 flex flex-col justify-between space-y-7 transition-colors duration-300 hover:border-brand/70"
                      >
                        {/* Top Blue Illumination Bar */}
                        <div
                          aria-hidden="true"
                          className="absolute top-0 inset-x-0 h-[2px] bg-brand scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"
                        />

                        <div className="space-y-6">
                          <div className="h-12 w-12 border border-[var(--border-hairline)] bg-surface flex items-center justify-center transition-colors group-hover:border-brand">
                            <IconComponent className="h-5 w-5 text-brand-accent" />
                          </div>

                          <div className="space-y-3">
                            <h3 className="font-display text-2xl font-bold tracking-tight text-ink-primary group-hover:text-brand-accent transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                              {service.description}
                            </p>
                          </div>

                          {extraItems.length > 0 && (
                            <ul className="space-y-2 pt-1">
                              {extraItems.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-center gap-2.5 text-xs sm:text-sm text-ink-secondary"
                                >
                                  <span className="h-1.5 w-1.5 bg-brand shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="space-y-4">
                          <HairlineDivider withAccentNode={false} />
                          <div className="flex justify-end">
                            <ActionLink
                              href={whatsappUrl}
                              external
                              variant="ghost"
                              icon={<ArrowUpRight className="h-4 w-4" />}
                            >
                              Konsultasi Layanan
                            </ActionLink>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* MOBILE & TABLET: Responsive Vertical Layout dengan Horizontal Slide-in */}
      <div ref={mobileRef} className="lg:hidden py-20 sm:py-24 overflow-hidden">
        <Container withGridLines className="space-y-10">
          <div className="space-y-4">
            <DisplayHeading as="h2" variant="section">
              Layanan &amp; Kapabilitas Inti
            </DisplayHeading>
            <EditorialText variant="body">
              Solusi digital terintegrasi dari{" "}
              <strong className="font-medium text-ink-primary">
                PT MUDAPEDIA Digital Indonesia
              </strong>{" "}
              untuk membangun fondasi Web3 dan transformasi teknologi Anda.
            </EditorialText>
          </div>

          <div className="relative h-60 w-full border border-[var(--border-hairline)] bg-obsidian/80">
            <BlockchainClusterCanvas
              isInView={isInView}
              scrollProgress={mobileScrollProgress}
            />
          </div>

          <div className="space-y-6">
            {SERVICES_DATA.map((service, idx) => {
              const IconComponent = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const whatsappUrl = formatWhatsAppUrl(
                CONTACT_DATA.whatsapp,
                `Halo PT MUDAPEDIA Digital Indonesia, saya tertarik berdiskusi mengenai layanan ${service.title}.`
              );

              return (
                <motion.article
                  key={service.id}
                  initial={{
                    opacity: 0,
                    x: prefersReducedMotion ? 0 : idx % 2 === 0 ? -28 : 28,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                  className="border border-[var(--border-hairline)] bg-obsidian p-6 space-y-5"
                >
                  <div className="h-11 w-11 border border-[var(--border-hairline)] bg-surface flex items-center justify-center">
                    <IconComponent className="h-5 w-5 text-brand-accent" />
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold text-ink-primary">
                      {service.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <HairlineDivider withAccentNode={false} />

                  <div className="flex justify-end">
                    <ActionLink
                      href={whatsappUrl}
                      external
                      variant="ghost"
                      icon={<ArrowUpRight className="h-4 w-4" />}
                    >
                      Konsultasi Layanan
                    </ActionLink>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}