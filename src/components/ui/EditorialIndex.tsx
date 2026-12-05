import { cn } from "@/lib/utils";
import { TYPOGRAPHY_SCALE } from "@/lib/design-tokens";

interface EditorialIndexProps {
  index: string;
  label: string;
  className?: string;
}

export function EditorialIndex({ index, label, className }: EditorialIndexProps) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 bg-brand inline-block shrink-0"
      />
      <span className={cn(TYPOGRAPHY_SCALE.monoLabel, "text-brand-accent")}>
        {index}
      </span>
      <span className="text-ink-muted font-mono text-xs">/</span>
      <span className={cn(TYPOGRAPHY_SCALE.monoLabel, "text-ink-secondary")}>
        {label}
      </span>
    </div>
  );
}