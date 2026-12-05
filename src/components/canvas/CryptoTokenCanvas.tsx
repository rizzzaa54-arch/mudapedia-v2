"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/design-tokens";

interface CryptoTokenCanvasProps {
  isInView?: boolean;
  activeTierIndex?: number | null;
}

const ROTATING_LOGOS = [
  {
    id: "digitalblockchain-indonesia",
    name: "Digitalblockchain Indonesia",
    src: "/digitalblockchain-logo.png",
  },
  {
    id: "official-pavo",
    name: "Official Pavo",
    src: "/logopavo.png",
  },
  {
    id: "nagapara",
    name: "Nagapara",
    src: "/nagapara-logo.png",
  },
  {
    id: "gaswin-artha-suar",
    name: "Gaswin Artha Suar",
    src: "/gaswin-logo.png",
  },
] as const;

const CYCLE_INTERVAL_MS = 2500;

export function CryptoTokenCanvas({
  isInView = true,
  activeTierIndex = null,
}: CryptoTokenCanvasProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isInView || ROTATING_LOGOS.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ROTATING_LOGOS.length);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isInView]);

  const currentLogo = ROTATING_LOGOS[activeIndex];
  const isCardHovered = activeTierIndex !== null;

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      {/* Cahaya Latar Biru Elektrik */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-4 rounded-full blur-xl transition-opacity duration-500 ${
          isCardHovered ? "bg-brand/35 opacity-100" : "bg-brand/20 opacity-80"
        }`}
      />

      {/* Cincin Orbit Luar */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-2 rounded-full border border-brand/40"
      >
        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_8px_#1d63ff]" />
      </motion.div>

      {/* Cincin Orbit Dalam */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-brand-accent/45"
      />

      {/* Wadah Utama 4 Logo yang Bergantian */}
      <div className="relative z-10 w-16 h-16 sm:w-[72px] sm:h-[72px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentLogo.id}
            initial={{ opacity: 0, scale: 0.7, rotateY: -45 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.7, rotateY: 45 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <Image
              src={currentLogo.src}
              alt={currentLogo.name}
              fill
              sizes="72px"
              className="object-contain drop-shadow-[0_0_12px_rgba(29,99,255,0.45)]"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default CryptoTokenCanvas;