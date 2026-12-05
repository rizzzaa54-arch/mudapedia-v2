import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TYPOGRAPHY_SCALE } from "@/lib/design-tokens";

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  variant?: "hero" | "section" | "subsection";
}

export function DisplayHeading({
  children,
  as = "h2",
  variant = "section",
  className,
  ...props
}: HeadingProps) {
  const Component = as;

  const variantClass = {
    hero: TYPOGRAPHY_SCALE.heroDisplay,
    section: TYPOGRAPHY_SCALE.sectionTitle,
    subsection: TYPOGRAPHY_SCALE.subsectionTitle,
  }[variant];

  return (
    <Component
      className={cn(variantClass, "text-ink-primary break-words", className)}
      {...props}
    >
      {children}
    </Component>
  );
}

interface EditorialTextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  variant?: "lead" | "body" | "muted";
}

export function EditorialText({
  children,
  variant = "body",
  className,
  ...props
}: EditorialTextProps) {
  const variantClass = {
    lead: cn(TYPOGRAPHY_SCALE.editorialLead, "text-ink-primary/90"),
    body: cn(TYPOGRAPHY_SCALE.bodyBase, "text-ink-secondary"),
    muted: "font-sans text-xs sm:text-sm leading-relaxed text-ink-muted",
  }[variant];

  return (
    <p className={cn(variantClass, className)} {...props}>
      {children}
    </p>
  );
}