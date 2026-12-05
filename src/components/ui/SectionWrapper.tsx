import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LAYOUT_TOKENS } from "@/lib/design-tokens";

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  id?: string;
  withTopBorder?: boolean;
  surface?: "obsidian" | "secondary";
}

export function SectionWrapper({
  children,
  id,
  withTopBorder = true,
  surface = "obsidian",
  className,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full",
        LAYOUT_TOKENS.sectionSpacing,
        surface === "secondary" ? "bg-surface" : "bg-obsidian",
        withTopBorder && "border-t border-[var(--border-hairline)]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}