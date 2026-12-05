"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ActionLink,
  Container,
  DisplayHeading,
  EditorialText,
} from "@/components/ui";
import { COMPANY_PROFILE, CONTACT_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { formatWhatsAppUrl } from "@/lib/utils";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";

const HeroCanvas = dynamic(
  () => import("@/components/canvas/HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

interface HeroSectionProps {
  isReady: boolean;
}

export function HeroSection({ isReady }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(true);
  const { prefersReducedMotion } = useDevicePreferences();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  const headingX = useTransform(
    smoothScroll,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -110]
  );
  const bodyX = useTransform(
    smoothScroll,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 75]
  );
  const contentOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.15]);

  const whatsappUrl = formatWhatsAppUrl(
    CONTACT_DATA.whatsapp,
    "Halo PT MUDAPEDIA Digital Indonesia, saya tertarik untuk berdiskusi mengenai proyek Web3 / digital."
  );

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const revealState = isReady ? "visible" : "hidden";

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-dvh w-full bg-obsidian overflow-hidden flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Layer 1: 3D Modular Cryptographic Monolith dengan Rotasi Berbasis Scroll */}
      <HeroCanvas
        isReady={isReady}
        isInView={isInView}
        scrollProgress={smoothScroll}
      />

      {/* Layer 2: Vignette Kontras */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent lg:via-obsidian/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-obsidian to-transparent"
      />

      {/* Layer 3: Editorial Content dengan Horizontal Parallax saat Scroll */}
      <Container
        withGridLines
        className="relative z-10 flex flex-col justify-center"
      >
        <motion.div
          style={{ opacity: contentOpacity }}
          className="max-w-4xl space-y-6 sm:space-y-8"
        >
          <motion.div style={{ x: headingX }} className="overflow-hidden">
            <motion.div
              initial="hidden"
              animate={revealState}
              variants={{
                hidden: { y: "100%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: {
                    duration: 0.9,
                    delay: 0.15,
                    ease: EDITORIAL_EASE,
                  },
                },
              }}
            >
              <DisplayHeading as="h1" variant="hero">
                {COMPANY_PROFILE.headline}
              </DisplayHeading>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: bodyX }}
            initial="hidden"
            animate={revealState}
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.85,
                  delay: 0.3,
                  ease: EDITORIAL_EASE,
                },
              },
            }}
            className="max-w-2xl"
          >
            <EditorialText variant="lead">
              {COMPANY_PROFILE.description}
            </EditorialText>
          </motion.div>

          <motion.div
            style={{ x: bodyX }}
            initial="hidden"
            animate={revealState}
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.85,
                  delay: 0.42,
                  ease: EDITORIAL_EASE,
                },
              },
            }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <ActionLink
              href={whatsappUrl}
              external
              variant="primary"
              size="lg"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              Mulai Konsultasi
            </ActionLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}