import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LAYOUT_TOKENS } from "@/lib/design-tokens";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  withGridLines?: boolean;
}

export function Container({
  children,
  className,
  withGridLines = false,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full",
        LAYOUT_TOKENS.maxWidth,
        LAYOUT_TOKENS.horizontalPadding,
        className
      )}
      {...props}
    >
      {withGridLines && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 inset-x-6 sm:inset-x-10 md:inset-x-14 lg:inset-x-20 grid grid-cols-2 lg:grid-cols-4 border-x border-[var(--border-hairline)] opacity-45"
        >
          <div className="border-r border-[var(--border-hairline)] hidden lg:block" />
          <div className="border-r border-[var(--border-hairline)]" />
          <div className="border-r border-[var(--border-hairline)] hidden lg:block" />
        </div>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}