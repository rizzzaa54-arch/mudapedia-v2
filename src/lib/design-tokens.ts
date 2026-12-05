export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const LAYOUT_TOKENS = {
  maxWidth: "max-w-[1440px]",
  horizontalPadding: "px-6 sm:px-10 md:px-14 lg:px-20",
  sectionSpacing: "py-20 sm:py-28 lg:py-36",
} as const;

export const TYPOGRAPHY_SCALE = {
  heroDisplay:
    "font-display font-bold tracking-[-0.035em] leading-[0.98] text-[clamp(2.5rem,6.5vw,6.25rem)]",
  sectionTitle:
    "font-display font-bold tracking-[-0.03em] leading-[1.04] text-[clamp(2rem,4.2vw,4rem)]",
  subsectionTitle:
    "font-display font-semibold tracking-[-0.02em] leading-[1.15] text-[clamp(1.375rem,2.4vw,2.125rem)]",
  editorialLead:
    "font-sans font-normal leading-[1.6] text-[clamp(1.0625rem,1.35vw,1.3125rem)]",
  bodyBase: "font-sans font-normal leading-[1.7] text-sm sm:text-base",
  monoLabel: "font-mono uppercase tracking-[0.22em] text-[11px] sm:text-xs",
} as const;