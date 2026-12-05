"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { prefersReducedMotion } = useDevicePreferences();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

 useEffect(() => {
    if (prefersReducedMotion) {
      const reducedTimer = window.setTimeout(() => {
        setProgress(100);
        setIsVisible(false);
        onComplete?.();
      }, 0);
      return () => window.clearTimeout(reducedTimer);
    }

    document.body.style.overflow = "hidden";

    const duration = 1150; // ms - cepat, sinematik, tidak menghambat pengunjung
    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      const currentPercent = Math.round(eased * 100);

      setProgress(currentPercent);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = "";
          onComplete?.();
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = "";
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="mudapedia-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: EDITORIAL_EASE },
          }}
          aria-live="polite"
          aria-label="Memuat halaman PT MUDAPEDIA Digital Indonesia"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian px-6 py-8 sm:px-12 md:px-16"
        >
          {/* Top Brand Signature */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-brand inline-block" />
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.18em] text-ink-primary uppercase">
                MUDAPEDIA
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              DIGITAL INDONESIA
            </span>
          </div>

          {/* Center Progress Indicator */}
          <div className="w-full max-w-md mx-auto space-y-4">
            <div className="flex items-baseline justify-between font-mono">
              <span className="text-[11px] uppercase tracking-[0.24em] text-ink-secondary">
                INITIALIZING CORE
              </span>
              <span className="text-2xl sm:text-3xl font-medium text-ink-primary tabular-nums">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>

            {/* Precision 1px Progress Line */}
            <div className="relative h-px w-full bg-[var(--border-hairline)] overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-brand transition-transform duration-75 ease-out origin-left"
                style={{
                  width: "100%",
                  transform: `scaleX(${progress / 100})`,
                }}
              />
            </div>
          </div>

          {/* Bottom Technical Caption */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            <span>WEB3 &amp; BLOCKCHAIN ARCHITECTURE</span>
            <span>ID // 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}