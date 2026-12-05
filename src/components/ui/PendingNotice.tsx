import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface PendingNoticeProps {
  title: string;
  description?: string;
  className?: string;
}

export function PendingNotice({
  title,
  description = "Informasi resmi bagian ini sedang dalam tahap sinkronisasi dan verifikasi manajemen PT MUDAPEDIA Digital Indonesia.",
  className,
}: PendingNoticeProps) {
  return (
    <div
      className={cn(
        "border border-[var(--border-hairline)] bg-surface/60 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        className
      )}
    >
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-brand-accent">
          <Clock className="h-3.5 w-3.5" />
          <span>Data Verifikasi Perusahaan</span>
        </div>
        <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-primary">
          {title}
        </h3>
        <p className="text-sm text-ink-secondary max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}