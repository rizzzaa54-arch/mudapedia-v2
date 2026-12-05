"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import {
  ActionLink,
  Container,
  DisplayHeading,
  EditorialText,
  SectionWrapper,
} from "@/components/ui";
import { CONTACT_DATA, FAQ_DATA } from "@/data/company";
import { EDITORIAL_EASE } from "@/lib/design-tokens";
import { cn, formatWhatsAppUrl } from "@/lib/utils";

const DIRECT_INQUIRY_TOPICS = [
  "Konsultasi pengembangan proyek Web3 & ekosistem desentralisasi",
  "Informasi arsitektur blockchain untuk kebutuhan bisnis",
  "Diskusi rincian resmi paket token & tahapan pengerjaan",
  "Kemitraan digital agency & pengembangan platform perusahaan",
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    FAQ_DATA[0]?.id ?? null
  );

  const generalWhatsappUrl = formatWhatsAppUrl(
    CONTACT_DATA.whatsapp,
    "Halo PT MUDAPEDIA Digital Indonesia, saya ingin mengajukan pertanyaan terkait layanan perusahaan."
  );

  return (
    <SectionWrapper id="faq" surface="obsidian">
      <Container withGridLines>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Columns: Section Heading & Direct Inquiry CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 space-y-6"
          >
            <DisplayHeading as="h2" variant="section">
              Pertanyaan &amp; Pusat Informasi
            </DisplayHeading>

            <EditorialText variant="body">
              Temukan jawaban seputar ruang lingkup layanan kami atau ajukan
              pertanyaan secara langsung kepada tim{" "}
              <strong className="font-medium text-ink-primary">
                PT MUDAPEDIA Digital Indonesia
              </strong>
              .
            </EditorialText>

            <div className="pt-2">
              <ActionLink
                href={generalWhatsappUrl}
                external
                variant="secondary"
                size="lg"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Ajukan Pertanyaan via WhatsApp
              </ActionLink>
            </div>
          </motion.div>

          {/* Right 7 Columns: Dynamic Accordion or Direct Topic Inquiry List */}
          <div className="lg:col-span-7">
            {FAQ_DATA.length > 0 ? (
              <div className="border-t border-[var(--border-hairline)]">
                {FAQ_DATA.map((item, idx) => {
                  const isOpen = openId === item.id;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.65,
                        delay: idx * 0.08,
                        ease: EDITORIAL_EASE,
                      }}
                      className="border-b border-[var(--border-hairline)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span
                          className={cn(
                            "font-display text-lg sm:text-xl font-bold tracking-tight transition-colors",
                            isOpen
                              ? "text-brand-accent"
                              : "text-ink-primary group-hover:text-brand-accent"
                          )}
                        >
                          {item.question}
                        </span>
                        <span className="h-9 w-9 border border-[var(--border-hairline)] bg-surface flex items-center justify-center shrink-0 transition-colors group-hover:border-brand">
                          {isOpen ? (
                            <Minus className="h-4 w-4 text-brand-accent" />
                          ) : (
                            <Plus className="h-4 w-4 text-ink-secondary" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.35,
                              ease: EDITORIAL_EASE,
                            }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 text-sm sm:text-base text-ink-secondary leading-relaxed">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                className="border border-[var(--border-hairline)] bg-surface/50 divide-y divide-[var(--border-hairline)]"
              >
                {DIRECT_INQUIRY_TOPICS.map((topic) => {
                  const topicUrl = formatWhatsAppUrl(
                    CONTACT_DATA.whatsapp,
                    `Halo PT MUDAPEDIA Digital Indonesia, saya ingin bertanya mengenai: ${topic}.`
                  );

                  return (
                    <a
                      key={topic}
                      href={topicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 p-5 sm:p-6 transition-colors duration-300 hover:bg-surface"
                    >
                      <span className="font-sans text-sm sm:text-base text-ink-primary group-hover:text-brand-accent transition-colors">
                        {topic}
                      </span>
                      <span className="h-9 w-9 border border-[var(--border-hairline)] bg-obsidian flex items-center justify-center shrink-0 transition-colors group-hover:border-brand">
                        <ArrowUpRight className="h-4 w-4 text-ink-secondary group-hover:text-brand-accent transition-colors" />
                      </span>
                    </a>
                  );
                })}
              </motion.div>
            )}
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}