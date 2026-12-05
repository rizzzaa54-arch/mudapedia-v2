"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import {
  ActionButton,
  ActionLink,
  Container,
  DisplayHeading,
  EditorialText,
  HairlineDivider,
  SectionWrapper,
} from "@/components/ui";
import { CONTACT_DATA, PROJECTS_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { cn, formatWhatsAppUrl } from "@/lib/utils";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";
import type { ProjectItem } from "@/types";

function ArchitecturalVisualPlaceholder({
  project,
}: {
  project: ProjectItem;
}) {
  return (
    <div className="relative w-full h-full bg-surface overflow-hidden flex items-center justify-center p-6 select-none">
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(29, 99, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 99, 255, 0.14) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Directional Blue Rim Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/15 blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100"
      />

      {/* Center Geometric Architectural Emblem */}
      <div className="relative z-10 flex items-center justify-center">
        <div className="relative h-24 w-24 sm:h-28 sm:w-28 flex items-center justify-center">
          <div className="absolute inset-0 border border-brand/35 rotate-45 transition-transform duration-700 ease-out group-hover:rotate-[60deg]" />
          <div className="absolute inset-3 border border-[var(--border-hairline)] bg-obsidian/90 transition-transform duration-700 ease-out group-hover:scale-105" />
          <div className="relative flex flex-col items-center gap-1">
            <Layers className="h-5 w-5 text-brand-accent" />
            <span className="font-mono text-xs font-medium text-ink-primary">
              {project.index}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { prefersReducedMotion } = useDevicePreferences();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  // Pergeseran menyamping berlawanan arah & kemiringan 3D saat di-scroll
  const leftColumnX = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-24, 18]
  );
  const rightColumnX = useTransform(
    smoothScroll,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, -18]
  );
  const leftRotateY = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [4, 0, -3]
  );
  const rightRotateY = useTransform(
    smoothScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [-4, 0, 3]
  );

  useEffect(() => {
    if (!selectedProject) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <SectionWrapper id="projects" surface="obsidian" className="overflow-hidden">
      <div ref={sectionRef}>
        <Container withGridLines>
          <div className="space-y-14 lg:space-y-16">
            {/* Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <motion.div
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                className="lg:col-span-7"
              >
                <DisplayHeading as="h2" variant="section">
                  Arsip Proyek &amp; Jejak Karya Digital
                </DisplayHeading>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="lg:col-span-5"
              >
                <EditorialText variant="body">
                  Rekam jejak proyek yang tercatat dalam ekosistem pengembangan{" "}
                  <strong className="font-medium text-ink-primary">
                    PT MUDAPEDIA Digital Indonesia
                  </strong>
                  .
                </EditorialText>
              </motion.div>
            </div>

            {/* Asymmetric Editorial Exhibition Grid dengan Scroll Counter-Drift & 3D Tilt */}
            <div
              style={{ perspective: "1200px" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {PROJECTS_DATA.map((project, idx) => {
                const isWideCard = idx === 0 || idx === 3;
                const isOffsetCard = idx === 1 || idx === 3;
                const isLeftColumn = idx % 2 === 0;

                return (
                  <motion.article
                    key={project.id}
                    style={{
                      x: isLeftColumn ? leftColumnX : rightColumnX,
                      rotateY: isLeftColumn ? leftRotateY : rightRotateY,
                      transformStyle: "preserve-3d",
                    }}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.8,
                      delay: (idx % 2) * 0.12,
                      ease: EDITORIAL_EASE,
                    }}
                    className={cn(
                      "group relative border border-[var(--border-hairline)] bg-obsidian transition-colors duration-500 hover:border-brand/60",
                      isWideCard ? "lg:col-span-7" : "lg:col-span-5",
                      isOffsetCard && "lg:mt-14"
                    )}
                  >
                    {/* Top Blue Illumination Line on Hover */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 z-20 h-[2px] bg-brand scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"
                    />

                    {/* Visual Preview Area */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`Lihat detail proyek ${project.title}`}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      className={cn(
                        "relative w-full overflow-hidden border-b border-[var(--border-hairline)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                        isWideCard
                          ? "aspect-[16/10]"
                          : "aspect-[16/11] sm:aspect-[4/3]"
                      )}
                    >
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { clipPath: "inset(12% 0% 12% 0%)", scale: 1.04 }
                        }
                        whileInView={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
                        }
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                        className="w-full h-full"
                      >
                        {project.imageUrl ? (
                          <Image
                            src={project.imageUrl}
                            alt={`Pratinjau proyek ${project.title}`}
                            fill
                            sizes={
                              isWideCard
                                ? "(max-width: 1024px) 100vw, 58vw"
                                : "(max-width: 1024px) 100vw, 42vw"
                            }
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <ArchitecturalVisualPlaceholder project={project} />
                        )}
                      </motion.div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-6 sm:p-8 space-y-5">
                      <div className="space-y-2.5">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary group-hover:text-brand-accent transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <HairlineDivider withAccentNode={false} />

                      <div className="pt-1 flex items-center justify-end">
                        <ActionButton
                          variant="ghost"
                          onClick={() => setSelectedProject(project)}
                          icon={<ArrowUpRight className="h-4 w-4" />}
                        >
                          Lihat Detail Proyek
                        </ActionButton>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.35, ease: EDITORIAL_EASE },
              }}
              exit={{
                opacity: 0,
                y: 16,
                scale: 0.98,
                transition: { duration: 0.22 },
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-[var(--border-hairline)] bg-surface p-6 sm:p-9 space-y-6 my-auto"
            >
              {/* Top Blue Accent Bar */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-brand"
              />

              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="modal-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-ink-primary"
                >
                  {selectedProject.title}
                </h3>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail proyek"
                  className="h-10 w-10 border border-[var(--border-hairline)] bg-obsidian hover:border-brand text-ink-secondary hover:text-ink-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Visual Preview */}
              <div className="relative aspect-[16/9] w-full border border-[var(--border-hairline)] overflow-hidden">
                {selectedProject.imageUrl ? (
                  <Image
                    src={selectedProject.imageUrl}
                    alt={`Detail visual ${selectedProject.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                  />
                ) : (
                  <ArchitecturalVisualPlaceholder project={selectedProject} />
                )}
              </div>

              {/* Modal Actions */}
              <div className="border-t border-[var(--border-hairline)] pt-5 flex flex-wrap items-center justify-end gap-4">
                {selectedProject.liveUrl && (
                  <ActionLink
                    href={selectedProject.liveUrl}
                    external
                    variant="secondary"
                    icon={<ExternalLink className="h-4 w-4" />}
                  >
                    Kunjungi Proyek
                  </ActionLink>
                )}

                <ActionLink
                  href={formatWhatsAppUrl(
                    CONTACT_DATA.whatsapp,
                    `Halo PT MUDAPEDIA Digital Indonesia, saya ingin menanyakan studi kasus dan informasi lebih lanjut terkait proyek "${selectedProject.title}".`
                  )}
                  external
                  variant="primary"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Diskusikan Proyek Serupa
                </ActionLink>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}