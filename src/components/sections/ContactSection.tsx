"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  ActionButton,
  Container,
  DisplayHeading,
  EditorialText,
  SectionWrapper,
} from "@/components/ui";
import { CONTACT_DATA, SERVICES_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { formatWhatsAppUrl } from "@/lib/utils";

export function ContactSection() {
  const [senderName, setSenderName] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(
    SERVICES_DATA[0]?.title ?? "Konsultasi Umum"
  );
  const [message, setMessage] = useState("");

  const directWhatsappUrl = formatWhatsAppUrl(
    CONTACT_DATA.whatsapp,
    "Halo PT MUDAPEDIA Digital Indonesia, saya ingin berdiskusi mengenai proyek digital."
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = senderName.trim() || "Calon Mitra";
    const cleanMessage =
      message.trim() || "Saya ingin berkonsultasi mengenai kebutuhan proyek.";

    const composedText = [
      "Halo PT MUDAPEDIA Digital Indonesia,",
      "",
      `Nama / Perusahaan: ${cleanName}`,
      `Topik Layanan: ${selectedTopic}`,
      `Pesan: ${cleanMessage}`,
    ].join("\n");

    const url = formatWhatsAppUrl(CONTACT_DATA.whatsapp, composedText);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <SectionWrapper id="contact" surface="secondary">
      <Container withGridLines>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Columns: Verified Company Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <DisplayHeading as="h2" variant="section">
                Mulai Diskusi &amp; Kolaborasi
              </DisplayHeading>
              <EditorialText variant="body">
                Hubungi tim kami untuk berkonsultasi mengenai pengembangan
                solusi Web3, blockchain, kripto, maupun transformasi digital
                bisnis Anda.
              </EditorialText>
            </div>

            <div className="space-y-4">
              {/* WhatsApp */}
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-[var(--border-hairline)] bg-obsidian p-5 transition-colors duration-300 hover:border-brand/65"
              >
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 border border-[var(--border-hairline)] bg-surface flex items-center justify-center shrink-0 group-hover:border-brand">
                    <Phone className="h-4 w-4 text-brand-accent" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                      WhatsApp Resmi
                    </span>
                    <span className="block font-mono text-base font-medium text-ink-primary group-hover:text-brand-accent transition-colors">
                      {CONTACT_DATA.whatsapp}
                    </span>
                  </div>
                </div>
              </a>

              {/* Email (rendered only when official email is configured) */}
              {CONTACT_DATA.email && (
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="group block border border-[var(--border-hairline)] bg-obsidian p-5 transition-colors duration-300 hover:border-brand/65"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 border border-[var(--border-hairline)] bg-surface flex items-center justify-center shrink-0 group-hover:border-brand">
                      <Mail className="h-4 w-4 text-brand-accent" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <span className="block font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                        Email Resmi
                      </span>
                      <span className="block text-sm sm:text-base text-ink-primary break-all group-hover:text-brand-accent transition-colors">
                        {CONTACT_DATA.email}
                      </span>
                    </div>
                  </div>
                </a>
              )}

              {/* Office Address */}
              <div className="border border-[var(--border-hairline)] bg-obsidian p-5">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 border border-[var(--border-hairline)] bg-surface flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4 text-brand-accent" />
                  </div>
                  <div className="space-y-1">
                    <span className="block font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                      Alamat Kantor
                    </span>
                    <p className="text-sm text-ink-primary leading-relaxed">
                      {CONTACT_DATA.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="border border-[var(--border-hairline)] bg-obsidian p-5">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 border border-[var(--border-hairline)] bg-surface flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4 text-brand-accent" />
                  </div>
                  <div className="space-y-1">
                    <span className="block font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                      Jam Operasional
                    </span>
                    <p className="text-sm text-ink-primary">
                      {CONTACT_DATA.operatingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Columns: Quick Consultation Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 relative border border-[var(--border-hairline)] bg-obsidian p-7 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[2px] bg-brand"
            />

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
                  Kirim Pesan Konsultasi
                </h3>
                <p className="text-sm text-ink-secondary">
                  Lengkapi rincian singkat di bawah ini untuk terhubung langsung
                  dengan tim kami melalui WhatsApp.
                </p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Nama Lengkap / Perusahaan
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Masukkan nama Anda atau nama perusahaan"
                    className="w-full border border-[var(--border-hairline)] bg-surface px-4 py-3.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Bidang Layanan
                  </label>
                  <select
                    id="contact-topic"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full border border-[var(--border-hairline)] bg-surface px-4 py-3.5 text-sm text-ink-primary focus:border-brand focus:outline-none transition-colors"
                  >
                    {SERVICES_DATA.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Paket Token & Ekosistem Web3">
                      Paket Token &amp; Ekosistem Web3
                    </option>
                    <option value="Konsultasi Umum">Konsultasi Umum</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary"
                  >
                    Ringkasan Kebutuhan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan secara singkat proyek atau kebutuhan bisnis Anda..."
                    className="w-full border border-[var(--border-hairline)] bg-surface px-4 py-3.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <ActionButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                  className="w-full sm:w-auto"
                >
                  Lanjutkan ke WhatsApp
                </ActionButton>
              </div>
            </form>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}