"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpLeft,
  Maximize2,
  UserRound,
  X,
} from "lucide-react";
import {
  Container,
  DisplayHeading,
  EditorialText,
} from "@/components/ui";
import { TEAM_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";
import type { TeamMember } from "@/types";

type TeamStage = "core" | "intern" | "alumni";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function MemberPortraitFrame({
  member,
  sizes = "(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px",
}: {
  member: TeamMember;
  sizes?: string;
}) {
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [member.imageUrl]);

  if (member.imageUrl && !hasImageError) {
    return (
      <Image
        src={member.imageUrl}
        alt={`Foto ${member.name} — ${member.role}`}
        fill
        sizes={sizes}
        onError={() => setHasImageError(true)}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full bg-[#060A12] overflow-hidden flex items-center justify-center select-none"
    >
      {/* Blueprint Grid Subtle Background */}
      <div
        className="absolute inset-0 opacity-25 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(29, 99, 255, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 99, 255, 0.16) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Ambient Blue Glow */}
      <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-brand/20 blur-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Geometric Monogram Emblem */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 border border-brand/45 bg-obsidian/90 flex items-center justify-center transition-all duration-500 group-hover:border-brand group-hover:scale-105">
          <div className="absolute inset-1.5 border border-[var(--border-hairline)]" />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-brand-accent">
            {getInitials(member.name)}
          </span>
        </div>
      </div>
    </div>
  );
}

interface CoreMemberCardProps {
  member: TeamMember;
  index: number;
  onSelect: () => void;
}

function CoreMemberCard({ member, index, onSelect }: CoreMemberCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Lihat foto lengkap ${member.name}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group relative flex flex-col rounded-2xl border border-brand/40 hover:border-brand bg-obsidian/90 backdrop-blur-md overflow-hidden cursor-pointer shadow-[0_24px_60px_-20px_rgba(29,99,255,0.3)] hover:-translate-y-1.5 transition-all duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      {/* Top Electric Blue Illumination Line */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 z-20 h-[2px] bg-brand origin-left scale-x-100"
      />

      {/* Portrait Photo Frame */}
      <div className="relative aspect-[4/4.2] w-full overflow-hidden border-b border-[var(--border-hairline)]">
        <MemberPortraitFrame
          member={member}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 380px"
        />

        {/* Bottom Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent"
        />

        {/* Expand Photo Badge */}
        <div
          aria-hidden="true"
          className="absolute top-3.5 right-3.5 z-10 h-8 w-8 rounded-lg border border-[var(--border-hairline)] bg-obsidian/85 text-ink-secondary group-hover:border-brand group-hover:bg-brand group-hover:text-white flex items-center justify-center transition-all duration-300"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Member Info */}
      <div className="p-5 sm:p-6 flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink-primary group-hover:text-brand-accent transition-colors truncate">
            {member.name}
          </h3>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-accent truncate">
            {member.role}
          </p>
        </div>

        <span className="font-mono text-xs text-ink-muted shrink-0">
          0{index + 1}
        </span>
      </div>
    </article>
  );
}

interface SidewaysDeckCardProps {
  member: TeamMember;
  index: number;
  totalCount: number;
  isActive: boolean;
  scrollProgress: MotionValue<number>;
  prefersReducedMotion: boolean;
  onSelect: () => void;
}

function SidewaysDeckCard({
  member,
  index,
  totalCount,
  isActive,
  scrollProgress,
  prefersReducedMotion,
  onSelect,
}: SidewaysDeckCardProps) {
  const step = totalCount > 1 ? 1 / (totalCount - 1) : 0.5;
  const center = totalCount > 1 ? index * step : 0;

  const scale = useTransform(
    scrollProgress,
    [center - step, center, center + step],
    prefersReducedMotion ? [1, 1, 1] : [0.88, 1.03, 0.88]
  );
  const rotateY = useTransform(
    scrollProgress,
    [center - step, center, center + step],
    prefersReducedMotion ? [0, 0, 0] : [20, 0, -20]
  );
  const rotateZ = useTransform(
    scrollProgress,
    [center - step, center, center + step],
    prefersReducedMotion ? [0, 0, 0] : [4, 0, -4]
  );
  const y = useTransform(
    scrollProgress,
    [center - step, center, center + step],
    prefersReducedMotion ? [0, 0, 0] : [18, -8, 18]
  );
  const opacity = useTransform(
    scrollProgress,
    [center - step * 1.4, center, center + step * 1.4],
    prefersReducedMotion ? [1, 1, 1] : [0.45, 1, 0.45]
  );

  return (
    <motion.article
      data-team-card
      style={{
        scale,
        rotateY,
        rotateZ,
        y,
        opacity,
        transformStyle: "preserve-3d",
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -12, scale: 1.04 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      role="button"
      tabIndex={0}
      aria-label={`Lihat foto lengkap ${member.name}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={cn(
        "group relative w-[245px] sm:w-[275px] lg:w-[300px] shrink-0 rounded-2xl border bg-obsidian/95 overflow-hidden cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        isActive
          ? "border-brand shadow-[0_20px_50px_-15px_rgba(29,99,255,0.4)]"
          : "border-[var(--border-hairline)] hover:border-brand/70"
      )}
    >
      {/* Top Electric Blue Illumination Line */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute top-0 inset-x-0 z-20 h-[2px] bg-brand origin-left transition-transform duration-500 ease-out",
          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        )}
      />

      {/* Portrait Photo Area */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden border-b border-[var(--border-hairline)]">
        <MemberPortraitFrame member={member} />

        {/* Bottom Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"
        />

        {/* Expand Photo Button Badge */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute top-3 right-3 z-10 h-8 w-8 rounded-lg border flex items-center justify-center transition-all duration-300",
            isActive
              ? "border-brand bg-brand text-white"
              : "border-[var(--border-hairline)] bg-obsidian/85 text-ink-secondary group-hover:border-brand group-hover:bg-brand group-hover:text-white"
          )}
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Member Name & Role */}
      <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3
            className={cn(
              "font-display text-lg sm:text-xl font-bold tracking-tight truncate transition-colors",
              isActive
                ? "text-brand-accent"
                : "text-ink-primary group-hover:text-brand-accent"
            )}
          >
            {member.name}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary truncate">
            {member.role}
          </p>
        </div>

        <span className="font-mono text-xs text-ink-secondary shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.article>
  );
}

// Batas transisi scroll 3 tahap:
// 0.00 – 0.17 : Core Team (Iqbal & Theo)
// 0.17 – 0.59 : Intern (11 profil baru)
// 0.59 – 1.00 : Alumni (8 profil lama)
const INTERN_REVEAL_START = 0.16;
const INTERN_SCROLL_START = 0.21;
const INTERN_SCROLL_END = 0.55;
const INTERN_FADE_END = 0.6;

const ALUMNI_REVEAL_START = 0.58;
const ALUMNI_SCROLL_START = 0.63;
const ALUMNI_SCROLL_END = 0.98;

export function TeamSection() {
  const runwayRef = useRef<HTMLDivElement>(null);

  const internViewportRef = useRef<HTMLDivElement>(null);
  const internTrackRef = useRef<HTMLDivElement>(null);

  const alumniViewportRef = useRef<HTMLDivElement>(null);
  const alumniTrackRef = useRef<HTMLDivElement>(null);

  // Pisahkan Core Team, Intern, dan Alumni dari TEAM_DATA
  const { coreMembers, internMembers, alumniMembers, allOrderedMembers } =
    useMemo(() => {
      const core = TEAM_DATA.filter((member) => {
        const role = member.role.toLowerCase();
        return !role.includes("intern") && !role.includes("alumni");
      }).slice(0, 2);

      const interns = TEAM_DATA.filter((member) =>
        member.role.toLowerCase().includes("intern")
      );

      const alumni = TEAM_DATA.filter((member) =>
        member.role.toLowerCase().includes("alumni")
      );

      return {
        coreMembers: core,
        internMembers: interns,
        alumniMembers: alumni,
        allOrderedMembers: [...core, ...interns, ...alumni],
      };
    }, []);

  const [stage, setStage] = useState<TeamStage>("core");
  const [activeInternIndex, setActiveInternIndex] = useState(0);
  const [activeAlumniIndex, setActiveAlumniIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [internMetrics, setInternMetrics] = useState({
    sidePadding: 0,
    maxTranslate: 0,
  });
  const [alumniMetrics, setAlumniMetrics] = useState({
    sidePadding: 0,
    maxTranslate: 0,
  });

  const { prefersReducedMotion } = useDevicePreferences();

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.4,
  });

  // TAHAP 1: Animasi Core Team (Iqbal & Theo)
  const coreOpacity = useTransform(smoothProgress, [0, 0.13, 0.18], [1, 1, 0]);
  const coreY = useTransform(
    smoothProgress,
    [0, 0.13, 0.18],
    prefersReducedMotion ? [0, 0, 0] : [0, 0, -28]
  );
  const coreScale = useTransform(
    smoothProgress,
    [0, 0.13, 0.18],
    prefersReducedMotion ? [1, 1, 1] : [1, 1, 0.96]
  );

  // TAHAP 2: Animasi Dek Kartu Intern (11 Profil Baru)
  const internOpacity = useTransform(
    smoothProgress,
    [
      INTERN_REVEAL_START,
      INTERN_SCROLL_START,
      INTERN_SCROLL_END,
      INTERN_FADE_END,
    ],
    [0, 1, 1, 0]
  );
  const internY = useTransform(
    smoothProgress,
    [
      INTERN_REVEAL_START,
      INTERN_SCROLL_START,
      INTERN_SCROLL_END,
      INTERN_FADE_END,
    ],
    prefersReducedMotion ? [0, 0, 0, 0] : [36, 0, 0, -28]
  );
  const internDeckProgress = useTransform(
    smoothProgress,
    [INTERN_SCROLL_START, INTERN_SCROLL_END],
    [0, 1]
  );
  const internTrackX = useTransform(
    internDeckProgress,
    [0, 1],
    [0, -internMetrics.maxTranslate]
  );

  // TAHAP 3: Animasi Dek Kartu Alumni (8 Profil Lama)
  const alumniOpacity = useTransform(
    smoothProgress,
    [ALUMNI_REVEAL_START, ALUMNI_SCROLL_START],
    [0, 1]
  );
  const alumniY = useTransform(
    smoothProgress,
    [ALUMNI_REVEAL_START, ALUMNI_SCROLL_START],
    prefersReducedMotion ? [0, 0] : [36, 0]
  );
  const alumniDeckProgress = useTransform(
    smoothProgress,
    [ALUMNI_SCROLL_START, ALUMNI_SCROLL_END],
    [0, 1]
  );
  const alumniTrackX = useTransform(
    alumniDeckProgress,
    [0, 1],
    [0, -alumniMetrics.maxTranslate]
  );

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest < 0.17) {
      setStage("core");
    } else if (latest < 0.59) {
      setStage("intern");
    } else {
      setStage("alumni");
    }
  });

  useMotionValueEvent(internDeckProgress, "change", (latest) => {
    if (internMembers.length <= 1) return;
    const nextIdx = Math.min(
      internMembers.length - 1,
      Math.max(0, Math.round(latest * (internMembers.length - 1)))
    );
    setActiveInternIndex(nextIdx);
  });

  useMotionValueEvent(alumniDeckProgress, "change", (latest) => {
    if (alumniMembers.length <= 1) return;
    const nextIdx = Math.min(
      alumniMembers.length - 1,
      Math.max(0, Math.round(latest * (alumniMembers.length - 1)))
    );
    setActiveAlumniIndex(nextIdx);
  });

  // Hitung jarak geser menyamping kartu Intern & Alumni
  useEffect(() => {
    const calculateMetrics = (
      viewport: HTMLDivElement | null,
      track: HTMLDivElement | null
    ) => {
      if (!viewport || !track) return { sidePadding: 0, maxTranslate: 0 };
      const cards = track.querySelectorAll<HTMLElement>("[data-team-card]");
      if (cards.length === 0) return { sidePadding: 0, maxTranslate: 0 };

      const viewportWidth = viewport.clientWidth;
      const firstCardWidth = cards[0].offsetWidth;
      const sidePadding = Math.max(16, (viewportWidth - firstCardWidth) / 2);

      const stepWidth =
        cards.length > 1
          ? cards[1].offsetLeft - cards[0].offsetLeft
          : firstCardWidth;
      const maxTranslate = Math.max(0, stepWidth * (cards.length - 1));

      return { sidePadding, maxTranslate };
    };

    const measureAll = () => {
      setInternMetrics(
        calculateMetrics(internViewportRef.current, internTrackRef.current)
      );
      setAlumniMetrics(
        calculateMetrics(alumniViewportRef.current, alumniTrackRef.current)
      );
    };

    measureAll();

    const observer = new ResizeObserver(measureAll);
    if (internViewportRef.current) observer.observe(internViewportRef.current);
    if (internTrackRef.current) observer.observe(internTrackRef.current);
    if (alumniViewportRef.current) observer.observe(alumniViewportRef.current);
    if (alumniTrackRef.current) observer.observe(alumniTrackRef.current);

    return () => observer.disconnect();
  }, [internMembers.length, alumniMembers.length]);

  const scrollToProgress = (targetProgress: number) => {
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance =
      runwayRef.current.offsetHeight - window.innerHeight;
    const targetScrollY = sectionTop + targetProgress * scrollableDistance;

    window.scrollTo({
      top: targetScrollY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const selectedMember =
    selectedIndex !== null ? allOrderedMembers[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="team"
      ref={runwayRef}
      className="relative h-[650vh] bg-transparent border-t border-[var(--border-hairline)]"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-0 h-dvh w-full overflow-hidden flex flex-col justify-between pt-22 pb-8 sm:pt-26 sm:pb-10">
        {/* Header & Stage Controls */}
        <Container withGridLines className="shrink-0 z-20">
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <DisplayHeading as="h2" variant="section">
                  Tim Pengembang &amp; Talenta Digital
                </DisplayHeading>
                <EditorialText variant="body" className="text-sm sm:text-base">
                  {stage === "core" && (
                    <>
                      Tim inti pengembang di{" "}
                      <strong className="font-medium text-ink-primary">
                        PT MUDAPEDIA Digital Indonesia
                      </strong>
                      . Scroll ke bawah untuk melihat tim Internship &amp; Alumni.
                    </>
                  )}
                  {stage === "intern" && (
                    <>
                      Talenta muda program{" "}
                      <strong className="font-medium text-ink-primary">
                        Internship PT MUDAPEDIA Digital Indonesia
                      </strong>
                      . Scroll terus untuk melihat daftar Alumni.
                    </>
                  )}
                  {stage === "alumni" && (
                    <>
                      Jejak talenta{" "}
                      <strong className="font-medium text-ink-primary">
                        Alumni PT MUDAPEDIA Digital Indonesia
                      </strong>
                      .
                    </>
                  )}
                </EditorialText>
              </div>

              {/* Right Controls: Berubah sesuai 3 tahap (Core Team -> Intern -> Alumni) */}
              {stage === "core" && (
                <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
                  <span className="font-mono text-xs tracking-widest text-brand-accent px-3 py-2 border border-brand/50 bg-obsidian/90">
                    CORE TEAM
                  </span>

                  {internMembers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToProgress(INTERN_SCROLL_START)}
                      className="inline-flex items-center gap-2 h-9 px-3.5 border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <span>Intern ({internMembers.length})</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  )}

                  {alumniMembers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToProgress(ALUMNI_SCROLL_START)}
                      className="inline-flex items-center gap-2 h-9 px-3.5 border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <span>Alumni ({alumniMembers.length})</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              {stage === "intern" && (
                <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
                  <button
                    type="button"
                    onClick={() => scrollToProgress(0)}
                    className="inline-flex items-center gap-1.5 h-9 px-3 border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                    <span>Core Team</span>
                  </button>

                  <span className="font-mono text-xs tracking-widest text-brand-accent px-3 py-2 border border-brand/50 bg-obsidian/90">
                    INTERN
                  </span>

                  {alumniMembers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToProgress(ALUMNI_SCROLL_START)}
                      className="inline-flex items-center gap-1.5 h-9 px-3 border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                    >
                      <span>Alumni ({alumniMembers.length})</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              {stage === "alumni" && (
                <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
                  <button
                    type="button"
                    onClick={() => scrollToProgress(0)}
                    className="inline-flex items-center gap-1.5 h-9 px-3 border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  >
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                    <span>Core Team</span>
                  </button>

                  {internMembers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToProgress(INTERN_SCROLL_START)}
                      className="inline-flex items-center gap-1.5 h-9 px-3 border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                    >
                      <ArrowUpLeft className="h-3.5 w-3.5" />
                      <span>Intern</span>
                    </button>
                  )}

                  <span className="font-mono text-xs tracking-widest text-brand-accent px-3 py-2 border border-brand/50 bg-obsidian/90">
                    ALUMNI
                  </span>
                </div>
              )}
            </div>

            {/* Horizontal Progress Track */}
            <div className="h-[2px] w-full bg-[var(--border-hairline)] overflow-hidden">
              <motion.div
                style={{
                  scaleX:
                    stage === "intern"
                      ? internDeckProgress
                      : stage === "alumni"
                        ? alumniDeckProgress
                        : 0,
                  transformOrigin: "left",
                }}
                className="h-full w-full bg-brand"
              />
            </div>
          </div>
        </Container>

        {/* Stage Area: Layer 1 (Core Team), Layer 2 (Intern), Layer 3 (Alumni) */}
        <div className="relative w-full flex-1 flex items-center overflow-hidden">
          {/* TAHAP 1: Core Team (Iqbal & Theo) */}
          <motion.div
            style={{
              opacity: coreOpacity,
              y: coreY,
              scale: coreScale,
            }}
            className={cn(
              "absolute inset-0 flex items-center justify-center z-10",
              stage === "core" ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <Container className="w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-3xl mx-auto">
                {coreMembers.map((member, idx) => (
                  <CoreMemberCard
                    key={member.id}
                    member={member}
                    index={idx}
                    onSelect={() => setSelectedIndex(idx)}
                  />
                ))}
              </div>
            </Container>
          </motion.div>

          {/* TAHAP 2: Dek Kartu Menyamping Intern (11 Profil Baru) */}
          <motion.div
            ref={internViewportRef}
            style={{
              opacity: internOpacity,
              y: internY,
              perspective: "1300px",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
            className={cn(
              "absolute inset-0 flex items-center overflow-hidden z-10",
              stage === "intern" ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <motion.div
              ref={internTrackRef}
              style={{
                x: internTrackX,
                paddingLeft: `${internMetrics.sidePadding}px`,
                paddingRight: `${internMetrics.sidePadding}px`,
              }}
              className="flex items-center gap-6 sm:gap-8 w-max py-4"
            >
              {internMembers.map((member, idx) => (
                <SidewaysDeckCard
                  key={member.id}
                  member={member}
                  index={idx}
                  totalCount={internMembers.length}
                  isActive={idx === activeInternIndex}
                  scrollProgress={internDeckProgress}
                  prefersReducedMotion={prefersReducedMotion}
                  onSelect={() => setSelectedIndex(coreMembers.length + idx)}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* TAHAP 3: Dek Kartu Menyamping Alumni (8 Profil Lama) */}
          <motion.div
            ref={alumniViewportRef}
            style={{
              opacity: alumniOpacity,
              y: alumniY,
              perspective: "1300px",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
            className={cn(
              "absolute inset-0 flex items-center overflow-hidden z-10",
              stage === "alumni" ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <motion.div
              ref={alumniTrackRef}
              style={{
                x: alumniTrackX,
                paddingLeft: `${alumniMetrics.sidePadding}px`,
                paddingRight: `${alumniMetrics.sidePadding}px`,
              }}
              className="flex items-center gap-6 sm:gap-8 w-max py-4"
            >
              {alumniMembers.map((member, idx) => (
                <SidewaysDeckCard
                  key={member.id}
                  member={member}
                  index={idx}
                  totalCount={alumniMembers.length}
                  isActive={idx === activeAlumniIndex}
                  scrollProgress={alumniDeckProgress}
                  prefersReducedMotion={prefersReducedMotion}
                  onSelect={() =>
                    setSelectedIndex(
                      coreMembers.length + internMembers.length + idx
                    )
                  }
                />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Photo Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            key="team-photo-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="team-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.35, ease: EDITORIAL_EASE },
              }}
              exit={{
                opacity: 0,
                y: 16,
                scale: 0.96,
                transition: { duration: 0.22 },
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-[var(--border-hairline)] bg-obsidian overflow-hidden my-auto"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 z-20 h-[2px] bg-brand"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Tutup pratinjau foto"
                className="absolute top-4 right-4 z-20 h-10 w-10 rounded-lg border border-[var(--border-hairline)] bg-obsidian/90 hover:border-brand text-ink-secondary hover:text-ink-primary flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/5] w-full bg-obsidian border-b border-[var(--border-hairline)] overflow-hidden">
                {selectedMember.imageUrl ? (
                  <Image
                    src={selectedMember.imageUrl}
                    alt={`Foto lengkap ${selectedMember.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 512px"
                    className="object-cover object-top"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8">
                    <div className="relative h-28 w-28 border border-brand/50 bg-surface flex items-center justify-center">
                      <div className="absolute inset-2 border border-[var(--border-hairline)]" />
                      <UserRound className="h-10 w-10 text-brand-accent" />
                    </div>
                    <span className="font-display text-3xl font-bold text-ink-primary">
                      {getInitials(selectedMember.name)}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7">
                <div className="min-w-0 space-y-1">
                  <h3
                    id="team-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-ink-primary truncate"
                  >
                    {selectedMember.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-accent">
                    {selectedMember.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}