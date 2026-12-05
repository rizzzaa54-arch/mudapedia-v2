import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { COMPANY_PROFILE } from "@/data/company";

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-obsidian text-ink-primary flex items-center justify-center px-6 py-24">
      <div className="relative w-full max-w-xl border border-[var(--border-hairline)] bg-surface p-8 sm:p-12 space-y-6">
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px] bg-brand"
        />

        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-accent">
            404 — Halaman Tidak Ditemukan
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary">
            Tautan yang Anda tuju tidak tersedia
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Halaman mungkin telah dipindahkan atau alamat URL yang dimasukkan
            tidak sesuai. Silakan kembali ke beranda resmi{" "}
            <strong className="font-medium text-ink-primary">
              {COMPANY_PROFILE.name}
            </strong>
            .
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-brand hover:bg-brand/90 text-white px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </main>
  );
}