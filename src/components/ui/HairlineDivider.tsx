import { cn } from "@/lib/utils";

interface HairlineDividerProps {
  className?: string;
  withAccentNode?: boolean;
}

export function HairlineDivider({
  className,
  withAccentNode = true,
}: HairlineDividerProps) {
  return (
    <div
      role="separator"
      className={cn("relative w-full h-px bg-[var(--border-hairline)]", className)}
    >
      {withAccentNode && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-px w-12 bg-brand"
        />
      )}
    </div>
  );
}