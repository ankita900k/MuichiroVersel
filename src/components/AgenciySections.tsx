"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PortfolioConfig, SheetViewType } from "@/lib/envConfig";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Bot,
  Code2,
  Cpu,
  Globe,
  Lightbulb,
  MapPin,
  Minus,
  PenTool,
  Plus,
  Rocket,
  Send,
  Sparkles,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SectionPill({
  label,
  icon: Icon = Sparkles,
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0e0e0e]/90 px-3.5 py-1.5 text-xs font-medium text-[#e7e7e7] backdrop-blur-sm">
      <Icon className="h-3.5 w-3.5 text-[#62c8d4]" />
      {label}
    </span>
  );
}

function getServiceIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "bot":
      return Bot;
    case "audio":
    case "music":
      return AudioLines;
    case "sparkles":
    case "ai":
      return Sparkles;
    case "cpu":
      return Cpu;
    default:
      return Globe;
  }
}

function getProcessIcon(icon: string) {
  switch (icon.toLowerCase()) {
    case "lightbulb":
      return Lightbulb;
    case "pen":
      return PenTool;
    case "code":
      return Code2;
    case "rocket":
      return Rocket;
    default:
      return Sparkles;
  }
}

export function ServicesSection({
  services,
  reveal = true,
}: {
  services: PortfolioConfig["services"];
  reveal?: boolean;
}) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <motion.div
        initial={reveal ? { opacity: 0, y: 24 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <SectionPill label={services.badge} icon={Cpu} />
          <h2 className="mt-5 text-4xl tracking-tight text-white sm:text-5xl">
            <span className="font-editorial italic font-normal text-[#cecece]">
              {services.titleItalic}{" "}
            </span>
            <span className="ag-gradient-text font-medium">
              {services.titleSans}
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9c9c9c]">
          {services.subtitle}
        </p>
      </motion.div>

      <div className="mt-12 grid overflow-hidden rounded-3xl border border-white/10 bg-[#070707] sm:grid-cols-2 lg:grid-cols-4">
        {services.items.map((item, idx) => {
          const Icon = getServiceIcon(item.icon);
          return (
            <motion.article
              key={`${item.num}-${item.title}`}
              initial={reveal ? { opacity: 0, y: 28 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              className="group relative flex flex-col justify-between border-b border-white/10 p-7 transition-colors duration-300 hover:bg-[#0e1214] sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              {/* Hover edge highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#62c8d4]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div>
                <span className="font-mono text-xs text-[#6e6e6e]">
                  {item.num}
                </span>

                <div className="my-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-b from-[#1e1e1e] to-[#0a0a0a] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_40px_-14px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:border-[#62c8d4]/40">
                  <Icon className="h-7 w-7 text-[#f2f2f2] transition-colors duration-300 group-hover:text-[#62c8d4]" />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#999999]">
                  {item.desc}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export function ProjectsSection({
  projects,
  onNavigateTarget,
  reveal = true,
}: {
  projects: PortfolioConfig["projects"];
  onNavigateTarget: (target: string) => void;
  reveal?: boolean;
}) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <motion.div
        initial={reveal ? { opacity: 0, y: 24 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <SectionPill label={projects.badge} icon={Rocket} />
          <h2 className="mt-5 text-4xl tracking-tight text-white sm:text-5xl">
            <span className="font-editorial italic font-normal text-[#cecece]">
              {projects.titleItalic}{" "}
            </span>
            <span className="ag-gradient-text font-medium">
              {projects.titleSans}
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#9c9c9c]">
          {projects.subtitle}
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        {projects.items.map((proj, idx) => (
          <motion.article
            key={`${proj.title}-${idx}`}
            initial={reveal ? { opacity: 0, y: 36 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
            onClick={() => onNavigateTarget(proj.target)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onNavigateTarget(proj.target);
              }
            }}
            className="group grid cursor-pointer overflow-hidden rounded-[28px] border border-white/12 bg-[#0c0c0c] transition-all duration-500 hover:border-white/25 hover:bg-[#101213] lg:grid-cols-12"
          >
            {/* Preview image */}
            <div className="relative overflow-hidden bg-[#050505] lg:col-span-6">
              <img
                src={proj.image}
                alt={proj.title}
                className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              {proj.badge ? (
                <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  {proj.badge}
                </span>
              ) : null}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-[#cecece]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#141414] text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </span>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
                  {proj.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9c9c9c] sm:text-base">
                  {proj.subtitle}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {projects.ctaLabel ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigateTarget(projects.ctaTarget)}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#f0f0f0] px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-white hover:shadow-[0_0_32px_-8px_rgba(255,255,255,0.5)]"
          >
            {projects.ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      ) : null}
    </section>
  );
}

export function ProcessSection({
  process,
  reveal = true,
}: {
  process: PortfolioConfig["process"];
  reveal?: boolean;
}) {
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0b] p-7 sm:p-12">
        <div className="ag-dot-grid pointer-events-none absolute inset-0 opacity-35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75" />

        <div className="relative z-10">
          <motion.div
            initial={reveal ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <SectionPill label={process.badge} icon={Lightbulb} />
              <h2 className="mt-5 text-3xl tracking-tight text-white sm:text-5xl">
                <span className="font-editorial italic font-normal text-[#cecece]">
                  {process.titleItalic}{" "}
                </span>
                <span className="ag-gradient-text font-medium">
                  {process.titleSans}
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#9c9c9c]">
              {process.subtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step, idx) => {
              const Icon = getProcessIcon(step.icon);
              return (
                <motion.div
                  key={`${step.num}-${step.title}`}
                  initial={reveal ? { opacity: 0, y: 28 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101010]/90 p-6 backdrop-blur-sm transition hover:border-white/25"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#6e6e6e]">
                      {step.num}
                    </span>
                  </div>

                  {/* Curved arc + white circular icon badge (Agenciy Process signature) */}
                  <div className="relative my-8 flex items-center justify-center">
                    <div className="h-14 w-full rounded-t-full border-t border-white/12 bg-gradient-to-b from-white/[0.04] to-transparent" />
                    <div className="absolute -top-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f5f5] text-black shadow-[0_12px_30px_-8px_rgba(255,255,255,0.45)] transition-transform duration-500 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-medium text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#999999]">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({
  faqs,
  reveal = true,
}: {
  faqs: PortfolioConfig["faqs"];
  reveal?: boolean;
}) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  if (faqs.items.length === 0) return null;

  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <div className="rounded-[32px] border border-white/10 bg-[#0b0b0b] p-7 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div
            initial={reveal ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4"
          >
            <SectionPill label={faqs.badge} icon={Sparkles} />
            <h2 className="ag-gradient-text mt-5 text-4xl font-medium tracking-tight sm:text-5xl">
              {faqs.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9c9c9c]">
              {faqs.subtitle}
            </p>
          </motion.div>

          <div className="divide-y divide-white/10 lg:col-span-8">
            {faqs.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className="py-5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-medium text-white transition hover:text-[#62c8d4] sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-white bg-white text-black"
                          : "border-white/20 bg-transparent text-white hover:border-white/50"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-12 text-sm leading-relaxed text-[#9c9c9c]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection({
  contact,
  about,
  reveal = true,
}: {
  contact: PortfolioConfig["contact"];
  about: PortfolioConfig["about"];
  reveal?: boolean;
}) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sentNote, setSentNote] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Hi ${about.name},\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
    );

    if (about.email) {
      window.location.href = `mailto:${about.email}?subject=${subject}&body=${body}`;
      setSentNote("Opening your mail app with your message ready.");
    } else if (about.socials.telegram) {
      window.open(about.socials.telegram, "_blank", "noopener,noreferrer");
      setSentNote("Opening Telegram so you can send your message directly.");
    } else {
      setSentNote("Configure OWNER_EMAIL or SOCIAL_TELEGRAM_URL in .env to enable direct send.");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <motion.div
        initial={reveal ? { opacity: 0, y: 28 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0b0b0b] p-7 sm:p-12"
      >
        <div className="ag-dot-grid-fine pointer-events-none absolute inset-x-0 top-0 h-56 opacity-45" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-transparent to-[#0b0b0b]" />

        <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <SectionPill label={contact.badge} icon={Send} />
            <h2 className="text-4xl tracking-tight text-white sm:text-5xl">
              <span className="ag-gradient-text font-medium">
                {contact.titleSans}
              </span>
              <br />
              <span className="font-editorial italic font-normal text-[#cecece]">
                {contact.titleItalic}
              </span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#9c9c9c]">
              {contact.subtitle}
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-[#bbb]">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#62c8d4]" />
                {contact.locationLabel}
              </p>
              {about.email ? (
                <a
                  href={`mailto:${about.email}`}
                  className="inline-block font-mono text-[#e7e7e7] transition hover:text-[#62c8d4]"
                >
                  {about.email}
                </a>
              ) : null}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#111111]/90 p-6 backdrop-blur-md lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-[0.18em] text-[#9c9c9c] uppercase">
              {contact.formTitle}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-[#6e6e6e] transition focus:border-[#62c8d4] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-[#6e6e6e] transition focus:border-[#62c8d4] focus:outline-none"
              />
            </div>

            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="More About The Project"
              className="w-full resize-none rounded-xl border border-white/12 bg-[#070707] px-4 py-3 text-sm text-white placeholder:text-[#6e6e6e] transition focus:border-[#62c8d4] focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-[#f0f0f0] px-6 py-3 text-sm font-medium text-black transition hover:bg-white hover:shadow-[0_0_28px_-6px_rgba(255,255,255,0.5)]"
              >
                {contact.buttonLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              {sentNote ? (
                <p className="text-xs text-[#62c8d4]">{sentNote}</p>
              ) : null}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

export function resolveSheetViewIndex(
  sheets: { view: SheetViewType }[],
  view: SheetViewType,
): number {
  const idx = sheets.findIndex((s) => s.view === view);
  return idx >= 0 ? idx : 0;
}
