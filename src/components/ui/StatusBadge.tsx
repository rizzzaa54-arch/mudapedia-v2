import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  children: ReactNode;
  variant?: "neutral" | "brand";
  className?: string;
}

export function StatusBadge({
  children,
  variant = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] px-3 py-1 border",
        variant === "brand"
          ? "border-brand/50 bg-brand/10 text-brand-accent"
          : "border-[var(--border-hairline)] bg-surface text-ink-secondary",
        className
      )}
    >
      {children}
    </span>
  );
}