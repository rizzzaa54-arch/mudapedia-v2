"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import {
  Container,
  DisplayHeading,
  EditorialText,
  SectionWrapper,
} from "@/components/ui";
import { WHY_CHOOSE_US_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import { useDevicePreferences } from "@/hooks/useDevicePreferences";

const ROTATION_STATES = [
  { rotateX: 22, rotateY: -28 },
  { rotateX: 28, rotateY: 24 },
  { rotateX: -18, rotateY: -32 },
  { rotateX: 16, rotateY: 36 },
];

export function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { prefersReducedMotion } = useDevicePreferences();

  const activeItem = WHY_CHOOSE_US_DATA[activeIndex] ?? WHY_CHOOSE_US_DATA[0];
  const activeRotation = ROTATION_STATES[activeIndex] ?? ROTATION_STATES[0];

  return (
    <SectionWrapper id="why-choose-us" surface="obsidian">
      <Container withGridLines>
        <div className="space-y-14 lg:space-y-16">
          {/* Header Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="max-w-4xl"
          >
            <DisplayHeading as="h2" variant="section">
              Fondasi Nilai &amp; Komitmen Eksekusi
            </DisplayHeading>
          </motion.div>

          {/* Distinct Editorial Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Interactive 3D Architectural Layer Stack */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 relative border border-[var(--border-hairline)] bg-surface/50 p-6 sm:p-8 min-h-[340px] sm:min-h-[420px] flex items-center justify-center overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="flex items-center justify-center"
                style={{ perspective: "900px" }}
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? { rotateX: 20, rotateY: -25 }
                      : {
                          rotateX: activeRotation.rotateX,
                          rotateY: activeRotation.rotateY,
                        }
                  }
                  transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative h-44 w-44 sm:h-52 sm:w-52 flex items-center justify-center"
                >
                  {/* Layer 1 */}
                  <div
                    style={{ transform: "translateZ(-36px)" }}
                    className="absolute inset-0 border border-[var(--border-hairline)] bg-obsidian/90"
                  />

                  {/* Layer 2 */}
                  <div
                    style={{ transform: "translateZ(0px)" }}
                    className="absolute inset-4 border border-brand/40 bg-surface/80 grid grid-cols-2 grid-rows-2"
                  >
                    <div className="border-r border-b border-brand/20" />
                    <div className="border-b border-brand/20" />
                    <div className="border-r border-brand/20" />
                    <div />
                  </div>

                  {/* Layer 3 */}
                  <div
                    style={{ transform: "translateZ(38px)" }}
                    className="relative h-20 w-20 border border-brand bg-obsidian flex flex-col items-center justify-center gap-1 shadow-[0_0_30px_rgba(29,99,255,0.2)]"
                  >
                    <Layers className="h-5 w-5 text-brand-accent" />
                    <span className="font-mono text-xs font-medium text-ink-primary">
                      {activeItem.index}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column: Interactive Numbered Editorial List */}
            <div className="lg:col-span-7 border-t border-[var(--border-hairline)]">
              {WHY_CHOOSE_US_DATA.map((item, idx) => {
                const isSelected = idx === activeIndex;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.08,
                      ease: EDITORIAL_EASE,
                    }}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "group relative border-b border-[var(--border-hairline)] py-6 sm:py-8 px-4 sm:px-6 transition-colors duration-300 cursor-pointer",
                      isSelected ? "bg-surface/70" : "hover:bg-surface/35"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-[2px] bg-brand transition-transform duration-300 origin-top",
                        isSelected ? "scale-y-100" : "scale-y-0"
                      )}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                      <span
                        className={cn(
                          "font-mono text-xs pt-1 transition-colors duration-300",
                          isSelected ? "text-brand-accent" : "text-ink-muted"
                        )}
                      >
                        {item.index}
                      </span>

                      <div className="space-y-2.5 flex-1">
                        <h3
                          className={cn(
                            "font-display text-lg sm:text-2xl font-bold tracking-tight transition-colors duration-300",
                            isSelected
                              ? "text-ink-primary"
                              : "text-ink-primary/80 group-hover:text-ink-primary"
                          )}
                        >
                          {item.title}
                        </h3>

                        <EditorialText variant="body">
                          {item.description}
                        </EditorialText>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}