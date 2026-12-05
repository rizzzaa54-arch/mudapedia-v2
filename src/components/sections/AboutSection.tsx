"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Compass, MapPin, ShieldCheck } from "lucide-react";
import {
  Container,
  DisplayHeading,
  EditorialText,
  HairlineDivider,
  SectionWrapper,
} from "@/components/ui";
import { COMPANY_PROFILE, CONTACT_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";

const BlockchainClusterCanvas = dynamic(
  () =>
    import("@/components/canvas/BlockchainClusterCanvas").then(
      (mod) => mod.BlockchainClusterCanvas
    ),
  { ssr: false }
);

export function AboutSection() {
  const visualContainerRef = useRef<HTMLDivElement>(null);
  const [isVisualInView, setIsVisualInView] = useState(false);

  useEffect(() => {
    const el = visualContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisualInView(entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SectionWrapper id="about" surface="obsidian">
      <Container withGridLines>
        <div className="space-y-12 lg:space-y-16">
          {/* Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="max-w-4xl"
          >
            <DisplayHeading as="h2" variant="section">
              Membangun Masa Depan Bisnis di Ekosistem Desentralisasi
            </DisplayHeading>
          </motion.div>

          {/* Asymmetric 12-Column Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: 3D Blockchain Node Stage */}
            <motion.div
              ref={visualContainerRef}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 group relative min-h-[320px] sm:min-h-[380px] border border-[var(--border-hairline)] bg-surface/60 overflow-hidden transition-colors duration-500 hover:border-brand/50"
            >
              <div className="absolute inset-0">
                <BlockchainClusterCanvas isInView={isVisualInView} />
              </div>
            </motion.div>

            {/* Right Column: Editorial Narrative, Vision & Mission */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
                className="space-y-5"
              >
                <EditorialText variant="lead">
                  {COMPANY_PROFILE.description}
                </EditorialText>
                <EditorialText variant="body">
                  Sebagai entitas teknologi digital yang berfokus pada kecepatan
                  adaptasi di sektor Web3, blockchain, dan aset kripto,{" "}
                  <strong className="font-medium text-ink-primary">
                    {COMPANY_PROFILE.name}
                  </strong>{" "}
                  hadir menjembatani kebutuhan transformasi digital perusahaan
                  menuju infrastruktur generasi berikutnya.
                </EditorialText>
              </motion.div>

              <HairlineDivider />

              {/* Vision & Mission Architectural Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Vision */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="group relative border border-[var(--border-hairline)] bg-surface/40 p-6 transition-all duration-300 hover:border-brand/60 hover:bg-surface"
                >
                  <div className="absolute top-0 left-0 h-px w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-accent">
                      VISI PERUSAHAAN
                    </span>
                    <Compass className="h-4 w-4 text-ink-muted group-hover:text-brand-accent transition-colors" />
                  </div>
                  <p className="font-sans text-sm sm:text-base text-ink-primary leading-relaxed">
                    {COMPANY_PROFILE.vision}
                  </p>
                </motion.div>

                {/* Mission */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: 0.26, ease: EDITORIAL_EASE }}
                  className="group relative border border-[var(--border-hairline)] bg-surface/40 p-6 transition-all duration-300 hover:border-brand/60 hover:bg-surface"
                >
                  <div className="absolute top-0 left-0 h-px w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-brand-accent">
                      MISI PERUSAHAAN
                    </span>
                    <ShieldCheck className="h-4 w-4 text-ink-muted group-hover:text-brand-accent transition-colors" />
                  </div>
                  <p className="font-sans text-sm sm:text-base text-ink-primary leading-relaxed">
                    {COMPANY_PROFILE.mission}
                  </p>
                </motion.div>
              </div>

              {/* Verified Location Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.32, ease: EDITORIAL_EASE }}
                className="border-t border-[var(--border-hairline)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-secondary"
              >
                <div className="flex items-start sm:items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-brand-accent shrink-0 mt-0.5 sm:mt-0" />
                  <span>{CONTACT_DATA.address}</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted shrink-0">
                  {CONTACT_DATA.operatingHours}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}