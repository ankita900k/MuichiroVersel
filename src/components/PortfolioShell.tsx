"use client";

import * as React from "react";
import FrostedFolderLookbook from "@/components/FrostedFolderLookbook";
import { BotDossier } from "@/components/BotDossier";
import type { PortfolioConfig } from "@/lib/envConfig";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Cpu,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";

const FILE_META = [
  { index: 0, code: "File 01", label: "About Me", icon: User },
  { index: 1, code: "File 02", label: "Experience", icon: Briefcase },
  { index: 2, code: "File 03", label: "MuichiroXMusic", icon: Bot },
  { index: 3, code: "File 04", label: "Skills", icon: Cpu },
];

export function PortfolioShell({ config }: { config: PortfolioConfig }) {
  const [activeFile, setActiveFile] = React.useState<number>(0);
  const viewerRef = React.useRef<HTMLElement | null>(null);

  const openFile = (index: number, shouldScroll = true) => {
    setActiveFile(index);
    if (shouldScroll && viewerRef.current) {
      viewerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const { site, folder, about, experience, bot, skills } = config;
  const currentSheet = folder.sheets[activeFile] ?? folder.sheets[0];

  return (
    <div
      className="min-h-screen text-[#dff3f6]"
      style={{ backgroundColor: site.background }}
    >
      {/* Translucent top bar */}
      <header className="sticky top-0 z-50 border-b border-[#62c8d4]/15 bg-[#090a08]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-medium tracking-[0.22em] text-[#f1fbfc] uppercase"
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{
                backgroundColor: site.tint,
                boxShadow: `0 0 10px ${site.tint}`,
              }}
            />
            {site.brandPrefix}
            <span style={{ color: site.tint }}>{site.brandAccent}</span>
            {site.brandSuffix}
          </a>

          <nav className="hidden items-center gap-6 text-xs tracking-[0.16em] text-[#dff3f6]/70 uppercase md:flex">
            {FILE_META.map((f) => (
              <button
                key={f.code}
                type="button"
                onClick={() => openFile(f.index, true)}
                className={`transition hover:text-[#f1fbfc] ${
                  activeFile === f.index ? "text-[#62c8d4]" : ""
                }`}
              >
                {f.label}
              </button>
            ))}
          </nav>

          <a
            href={bot.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#62c8d4]/40 bg-[#62c8d4]/10 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#f1fbfc] uppercase transition hover:border-[#62c8d4] hover:bg-[#62c8d4]/20"
          >
            Add Bot <ArrowUpRight className="h-3.5 w-3.5 text-[#62c8d4]" />
          </a>
        </div>
      </header>

      {/* Hero + Interactive Frosted Folder Lookbook */}
      <section id="top" className="relative border-b border-[#62c8d4]/15">
        <div className="mx-auto max-w-6xl px-5 pt-9 pb-3 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#62c8d4]/25 bg-[#62c8d4]/10 px-3.5 py-1 text-[11px] tracking-[0.22em] text-[#62c8d4] uppercase">
            <Sparkles className="h-3 w-3" />
            {site.heroBadge}
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#f1fbfc] sm:text-5xl">
            {about.name}{" "}
            <span className="font-normal text-[#62c8d4]">/ {bot.name}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#dff3f6]/75 sm:text-base">
            {site.heroSubtitle}
          </p>
        </div>

        <FrostedFolderLookbook
          title={folder.title}
          subtitle={folder.subtitle}
          line={folder.line}
          footer={folder.footer}
          wordmark={folder.wordmark}
          sheets={folder.sheets}
          openLabel={folder.openLabel}
          closeLabel={folder.closeLabel}
          tint={site.tint}
          paper={site.paper}
          background={site.background}
          activeSheet={activeFile}
          onSheetClick={(idx) => openFile(idx, true)}
          height="74svh"
        />
      </section>

      {/* Active Dossier File Viewer */}
      <section
        id="dossier"
        ref={viewerRef}
        className="mx-auto max-w-6xl scroll-mt-16 px-5 py-14"
      >
        {/* 4-File Selector Bar */}
        <div className="mb-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {FILE_META.map((item) => {
            const Icon = item.icon;
            const sheet = folder.sheets[item.index];
            const active = activeFile === item.index;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => openFile(item.index, false)}
                className={`group flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-[#62c8d4] bg-[#62c8d4]/12 shadow-[0_0_30px_-12px_rgba(98,200,212,0.65)]"
                    : "border-[#62c8d4]/20 bg-[#0b1316]/75 hover:border-[#62c8d4]/45 hover:bg-[#0e191d]"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                    active
                      ? "border-[#62c8d4]/60 bg-[#62c8d4]/20 text-[#f1fbfc]"
                      : "border-[#62c8d4]/20 bg-[#090a08] text-[#62c8d4]/75 group-hover:text-[#62c8d4]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#62c8d4] uppercase">
                    {sheet?.code || item.code}
                  </p>
                  <p className="truncate text-sm font-semibold text-[#f1fbfc]">
                    {sheet?.title || item.label}
                  </p>
                  {sheet?.detail ? (
                    <p className="truncate text-[11px] text-[#dff3f6]/55">
                      {sheet.detail}
                    </p>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {/* File Container Frame */}
        <div className="rounded-2xl border border-[#62c8d4]/25 bg-[#090f12]/90 p-6 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#62c8d4]/15 pb-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.24em] text-[#62c8d4] uppercase">
                {currentSheet?.code} · Active Document
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#f1fbfc] sm:text-3xl">
                {activeFile === 0 && about.name}
                {activeFile === 1 && experience.title}
                {activeFile === 2 && `${bot.name} — Complete Dossier`}
                {activeFile === 3 && skills.title}
              </h2>
            </div>

            <span className="rounded-full border border-[#62c8d4]/25 bg-[#62c8d4]/10 px-3 py-1 font-mono text-[11px] text-[#9de3ec]">
              {activeFile === 0 && "Editable via .env"}
              {activeFile === 1 && `${experience.items.length} Entries · .env`}
              {activeFile === 2 && `${bot.handle} · Verified Specs`}
              {activeFile === 3 && `${skills.groups.length} Skill Groups · .env`}
            </span>
          </div>

          {/* FILE 01: ABOUT ME (ENV-DRIVEN) */}
          {activeFile === 0 && (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-4">
                <div className="overflow-hidden rounded-2xl border border-[#62c8d4]/25 bg-[#061114]">
                  <img
                    src={about.avatarUrl}
                    alt={about.name}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="space-y-1.5 border-t border-[#62c8d4]/15 p-4">
                    <p className="text-lg font-semibold text-[#f1fbfc]">
                      {about.name}
                    </p>
                    <p className="text-xs font-medium text-[#62c8d4]">
                      {about.role}
                    </p>
                    <p className="flex items-center gap-1.5 pt-1 text-xs text-[#dff3f6]/65">
                      <MapPin className="h-3.5 w-3.5 text-[#62c8d4]" />
                      {about.location} ·{" "}
                      <span className="font-mono">{about.handle}</span>
                    </p>
                  </div>
                </div>

                {about.availability ? (
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-100">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" />
                    <span>{about.availability}</span>
                  </div>
                ) : null}
              </div>

              <div className="space-y-6 lg:col-span-8">
                <p className="text-lg leading-relaxed font-medium text-[#e9fafc]">
                  {about.tagline}
                </p>

                <div className="space-y-4">
                  {about.bios.map((bio, i) => (
                    <p
                      key={i}
                      className="text-sm leading-relaxed text-[#dff3f6]/80 sm:text-base"
                    >
                      {bio}
                    </p>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[#62c8d4]/20 bg-[#0d1518] p-4"
                    >
                      <p className="text-[10px] tracking-[0.2em] text-[#62c8d4]/85 uppercase">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#f1fbfc]">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Contact & Social Buttons */}
                <div className="flex flex-wrap gap-2.5 border-t border-[#62c8d4]/15 pt-5">
                  {about.socials.telegram ? (
                    <a
                      href={about.socials.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#62c8d4] px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#06181e] uppercase transition hover:bg-[#7ad5e0]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Telegram
                    </a>
                  ) : null}
                  {about.socials.github ? (
                    <a
                      href={about.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#62c8d4]/30 bg-[#0d1518] px-3.5 py-2 text-xs font-medium tracking-[0.1em] text-[#dff3f6] uppercase transition hover:border-[#62c8d4]"
                    >
                      GitHub <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {about.socials.linkedin ? (
                    <a
                      href={about.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#62c8d4]/30 bg-[#0d1518] px-3.5 py-2 text-xs font-medium tracking-[0.1em] text-[#dff3f6] uppercase transition hover:border-[#62c8d4]"
                    >
                      LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {about.socials.website ? (
                    <a
                      href={about.socials.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#62c8d4]/30 bg-[#0d1518] px-3.5 py-2 text-xs font-medium tracking-[0.1em] text-[#dff3f6] uppercase transition hover:border-[#62c8d4]"
                    >
                      <Globe className="h-3.5 w-3.5" /> Website
                    </a>
                  ) : null}
                  {about.email ? (
                    <a
                      href={`mailto:${about.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#62c8d4]/30 bg-[#0d1518] px-3.5 py-2 text-xs font-medium text-[#dff3f6] transition hover:border-[#62c8d4]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#62c8d4]" />
                      {about.email}
                    </a>
                  ) : null}
                  {about.socials.discord ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#dff3f6]/15 bg-[#090a08] px-3.5 py-2 font-mono text-xs text-[#dff3f6]/80">
                      Discord: {about.socials.discord}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          {/* FILE 02: EXPERIENCE (DESIGNED TIMELINE, ENV-DRIVEN) */}
          {activeFile === 1 && (
            <div className="space-y-6">
              <p className="max-w-2xl text-sm text-[#dff3f6]/75">
                {experience.subtitle}
              </p>

              <div className="relative space-y-6 border-l border-[#62c8d4]/25 pl-6 sm:pl-8">
                {experience.items.map((item, idx) => (
                  <article
                    key={`${item.role}-${idx}`}
                    className="relative rounded-2xl border border-[#62c8d4]/20 bg-gradient-to-br from-[#0d161a] to-[#080d0f] p-5 transition hover:border-[#62c8d4]/45 sm:p-6"
                  >
                    <span className="absolute top-6 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#62c8d4] bg-[#090a08] shadow-[0_0_12px_rgba(98,200,212,0.7)] sm:-left-[39px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#62c8d4]" />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-[#f1fbfc]">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#62c8d4]">
                          {item.org}
                          {item.location ? (
                            <span className="text-[#dff3f6]/55">
                              {" "}
                              · {item.location}
                            </span>
                          ) : null}
                        </p>
                      </div>
                      {item.period ? (
                        <span className="rounded-full border border-[#62c8d4]/30 bg-[#62c8d4]/10 px-3 py-1 font-mono text-[11px] text-[#9de3ec]">
                          {item.period}
                        </span>
                      ) : null}
                    </div>

                    {item.summary ? (
                      <p className="mt-3 text-sm leading-relaxed text-[#dff3f6]/80">
                        {item.summary}
                      </p>
                    ) : null}

                    {item.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#dff3f6]/75 sm:text-sm"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#62c8d4]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.tags.length > 0 ? (
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#62c8d4]/10 pt-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#62c8d4]/20 bg-[#62c8d4]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#9de3ec]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* FILE 03: MUICHIROXMUSIC COMPLETE BOT DOSSIER */}
          {activeFile === 2 && <BotDossier bot={bot} />}

          {/* FILE 04: SKILLS MATRIX (DESIGNED, ENV-DRIVEN) */}
          {activeFile === 3 && (
            <div className="space-y-6">
              <p className="max-w-2xl text-sm text-[#dff3f6]/75">
                {skills.subtitle}
              </p>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {skills.groups.map((group) => (
                  <article
                    key={group.title}
                    className="flex flex-col justify-between rounded-2xl border border-[#62c8d4]/20 bg-gradient-to-b from-[#0d161a] to-[#080d0f] p-5 transition hover:border-[#62c8d4]/45"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#f1fbfc]">
                          {group.title}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[#62c8d4]">
                          {group.level}%
                        </span>
                      </div>

                      {group.note ? (
                        <p className="mt-1 text-xs text-[#dff3f6]/60">
                          {group.note}
                        </p>
                      ) : null}

                      {/* Proficiency bar */}
                      <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-[#dff3f6]/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2c93a3] to-[#7be4f0] shadow-[0_0_12px_rgba(98,200,212,0.55)]"
                          style={{ width: `${group.level}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#62c8d4]/10 pt-4">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[#dff3f6]/10 bg-[#090a08] px-2.5 py-1 font-mono text-[11px] text-[#dff3f6]/88"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#62c8d4]/15 bg-[#070908]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-[#dff3f6]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {about.name} · {site.footerText}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={bot.url}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#62c8d4]"
            >
              {bot.handle}
            </a>
            {bot.updatesUrl ? (
              <a
                href={bot.updatesUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#62c8d4]"
              >
                Updates
              </a>
            ) : null}
            {bot.supportUrl ? (
              <a
                href={bot.supportUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-[#62c8d4]"
              >
                Support
              </a>
            ) : null}
          </div>
        </div>
      </footer>
    </div>
  );
}
