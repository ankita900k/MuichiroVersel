"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  BOT_CATEGORIES,
  BOT_ENDPOINTS,
  BOT_MODULES,
  BOT_RAM_TUNING,
  BOT_STATS,
} from "@/data/botDossier";
import type { PortfolioConfig } from "@/lib/envConfig";
import {
  Bot,
  Cpu,
  ExternalLink,
  FolderTree,
  Search,
  Server,
  Shield,
  Sparkles,
  Terminal,
} from "lucide-react";

type SubTab = "commands" | "endpoints" | "ram" | "structure";

function AccessBadge({ access }: { access?: "All" | "Admin" | "Owner" }) {
  if (access === "Owner") {
    return (
      <span className="rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-amber-200 uppercase">
        Owner
      </span>
    );
  }
  if (access === "Admin") {
    return (
      <span className="rounded border border-[#62c8d4]/40 bg-[#62c8d4]/15 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-[#9de3ec] uppercase">
        Admin
      </span>
    );
  }
  return (
    <span className="rounded border border-[#dff3f6]/15 bg-[#dff3f6]/5 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-[#dff3f6]/55 uppercase">
      All
    </span>
  );
}

export function BotDossier({ bot }: { bot: PortfolioConfig["bot"] }) {
  const [subTab, setSubTab] = React.useState<SubTab>("commands");
  const [selectedCat, setSelectedCat] = React.useState<string>("all");
  const [query, setQuery] = React.useState<string>("");

  const q = query.trim().toLowerCase();

  const filteredCategories = React.useMemo(() => {
    return BOT_CATEGORIES.filter((cat) => selectedCat === "all" || cat.id === selectedCat)
      .map((cat) => {
        if (!q) return cat;
        const matchedCommands = cat.commands.filter(
          (c) =>
            c.cmd.toLowerCase().includes(q) ||
            c.desc.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q),
        );
        const catMatches =
          cat.title.toLowerCase().includes(q) ||
          cat.summary.toLowerCase().includes(q) ||
          cat.highlights.some((h) => h.toLowerCase().includes(q));
        if (matchedCommands.length > 0) return { ...cat, commands: matchedCommands };
        if (catMatches) return cat;
        return null;
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [selectedCat, q]);

  return (
    <div className="space-y-8">
      {/* Bot Hero Header */}
      <div className="grid gap-6 rounded-2xl border border-[#62c8d4]/25 bg-gradient-to-br from-[#0e1b20] via-[#0a1215] to-[#080b0b] p-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium tracking-wider text-emerald-200 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]" />
              {bot.status}
            </span>
            <span className="rounded-full border border-[#62c8d4]/25 bg-[#62c8d4]/10 px-3 py-1 font-mono text-[11px] text-[#9de3ec]">
              {bot.version}
            </span>
            <span className="rounded-full border border-[#dff3f6]/15 bg-[#090a08] px-3 py-1 text-[11px] text-[#dff3f6]/70">
              {bot.hostingLabel}
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#f1fbfc] sm:text-3xl">
              {bot.name}{" "}
              <span className="font-mono text-lg font-normal text-[#62c8d4]">
                {bot.handle}
              </span>
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#9de3ec]/90">
              {bot.tagline}
            </p>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-[#dff3f6]/75">
            {bot.description}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={bot.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#62c8d4] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#05171d] uppercase transition hover:bg-[#7ad5e0]"
            >
              <Bot className="h-4 w-4" />
              Add to Group
            </a>
            {bot.updatesUrl ? (
              <a
                href={bot.updatesUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#62c8d4]/30 bg-[#0d1417] px-3.5 py-2 text-xs font-medium tracking-[0.1em] text-[#dff3f6] uppercase transition hover:border-[#62c8d4]"
              >
                Updates <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {bot.supportUrl ? (
              <a
                href={bot.supportUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#62c8d4]/30 bg-[#0d1417] px-3.5 py-2 text-xs font-medium tracking-[0.1em] text-[#dff3f6] uppercase transition hover:border-[#62c8d4]"
              >
                Support <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {bot.repoUrl ? (
              <a
                href={bot.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#dff3f6]/20 bg-[#090a08] px-3.5 py-2 text-xs font-medium tracking-[0.1em] text-[#dff3f6]/85 uppercase transition hover:border-[#62c8d4]"
              >
                Source Code <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-xl border border-[#62c8d4]/25 bg-[#061114] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
            <img
              src={bot.previewImage}
              alt={bot.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Quick Stat Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {BOT_STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-[#62c8d4]/20 bg-[#0c1417]/80 px-3.5 py-3 text-center"
          >
            <p className="text-[10px] tracking-[0.18em] text-[#62c8d4]/80 uppercase">
              {s.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#f1fbfc]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#62c8d4]/15 pb-3">
        {[
          { id: "commands" as SubTab, label: "All Modules & Commands", icon: Sparkles },
          { id: "endpoints" as SubTab, label: "Muichiro HQ & API (15)", icon: Server },
          { id: "ram" as SubTab, label: "512 MB RAM Tuning", icon: Cpu },
          { id: "structure" as SubTab, label: "Project Structure", icon: FolderTree },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium tracking-wide transition ${
                active
                  ? "text-[#f1fbfc]"
                  : "border border-white/10 bg-[#0c1316] text-[#dff3f6]/70 hover:border-[#62c8d4]/40 hover:text-[#f1fbfc]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="botSubTabPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="pointer-events-none absolute inset-0 rounded-lg border border-[#62c8d4]/70 bg-[#62c8d4]/15"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5 text-[#62c8d4]" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Commands & Modules */}
      {subTab === "commands" && (
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedCat("all")}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  selectedCat === "all"
                    ? "bg-[#62c8d4] text-[#06181e]"
                    : "border border-[#62c8d4]/20 bg-[#0d1417] text-[#dff3f6]/75 hover:border-[#62c8d4]/50"
                }`}
              >
                All ({BOT_CATEGORIES.length})
              </button>
              {BOT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                    selectedCat === cat.id
                      ? "bg-[#62c8d4] text-[#06181e]"
                      : "border border-[#62c8d4]/20 bg-[#0d1417] text-[#dff3f6]/75 hover:border-[#62c8d4]/50"
                  }`}
                >
                  {cat.badge}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#62c8d4]/70" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any command..."
                className="w-full rounded-lg border border-[#62c8d4]/25 bg-[#070d0f] py-2 pr-3 pl-9 text-xs text-[#f1fbfc] placeholder:text-[#dff3f6]/40 focus:border-[#62c8d4] focus:outline-none"
              />
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#62c8d4]/25 p-8 text-center text-sm text-[#dff3f6]/60">
              No commands match &ldquo;{query}&rdquo;. Try searching for{" "}
              <code className="text-[#62c8d4]">/play</code>,{" "}
              <code className="text-[#62c8d4]">/uno</code>, or{" "}
              <code className="text-[#62c8d4]">/solve</code>.
            </div>
          ) : (
            <div className="grid gap-6">
              {filteredCategories.map((cat) => (
                <section
                  key={cat.id}
                  className="rounded-2xl border border-[#62c8d4]/20 bg-gradient-to-b from-[#0d161a] to-[#090d0f] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-medium tracking-[0.22em] text-[#62c8d4] uppercase">
                        {cat.badge}
                      </span>
                      <h4 className="mt-1 text-lg font-semibold text-[#f1fbfc]">
                        {cat.title}
                      </h4>
                    </div>
                    <span className="font-mono text-xs text-[#dff3f6]/50">
                      {cat.commands.length} command
                      {cat.commands.length === 1 ? "" : "s"}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#dff3f6]/75">
                    {cat.summary}
                  </p>

                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {cat.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#dff3f6]/70"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#62c8d4]/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid gap-2 border-t border-[#62c8d4]/10 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.commands.map((c) => (
                      <div
                        key={c.cmd}
                        className="flex flex-col justify-between gap-1.5 rounded-lg border border-[#62c8d4]/15 bg-[#070d0f]/90 p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <code className="font-mono text-xs font-semibold text-[#8be1ec]">
                            {c.cmd}
                          </code>
                          <AccessBadge access={c.access} />
                        </div>
                        <p className="text-[11px] leading-snug text-[#dff3f6]/70">
                          {c.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Endpoints */}
      {subTab === "endpoints" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#dff3f6]/70">
            <Shield className="h-4 w-4 text-[#62c8d4]" />
            Protected by HTTP Basic Auth with separate{" "}
            <code className="text-[#9de3ec]">owner</code> and read-only{" "}
            <code className="text-[#9de3ec]">viewer</code> accounts, plus webhook
            secret header verification.
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[#62c8d4]/20 bg-[#0b1316]">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="border-b border-[#62c8d4]/15 bg-[#0e1a1e] text-[10px] tracking-[0.18em] text-[#62c8d4] uppercase">
                <tr>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Endpoint</th>
                  <th className="px-4 py-3">Auth</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#62c8d4]/10">
                {BOT_ENDPOINTS.map((ep) => (
                  <tr key={ep.path} className="hover:bg-[#62c8d4]/5">
                    <td className="px-4 py-3 font-mono font-semibold text-[#9de3ec]">
                      {ep.method}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#f1fbfc]">
                      {ep.path}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-medium uppercase ${
                          ep.auth === "Owner Only"
                            ? "border border-amber-400/30 bg-amber-400/10 text-amber-200"
                            : ep.auth === "Public"
                              ? "border border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                              : "border border-[#62c8d4]/30 bg-[#62c8d4]/10 text-[#9de3ec]"
                        }`}
                      >
                        {ep.auth}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#dff3f6]/75">{ep.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: RAM Tuning */}
      {subTab === "ram" && (
        <div className="space-y-4">
          <p className="text-sm text-[#dff3f6]/75">
            Production configuration from{" "}
            <code className="font-mono text-[#62c8d4]">render.yaml</code> and{" "}
            <code className="font-mono text-[#62c8d4]">core/ram_manager.py</code>{" "}
            keeping voice streaming, AI, and FastAPI telemetry safely within a
            512 MB container budget.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BOT_RAM_TUNING.map((item) => (
              <div
                key={item.key}
                className="rounded-xl border border-[#62c8d4]/20 bg-[#0b1316] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <code className="font-mono text-[11px] text-[#62c8d4]">
                    {item.key}
                  </code>
                  <span className="rounded-md bg-[#62c8d4]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#f1fbfc]">
                    {item.value}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#dff3f6]/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Project Structure */}
      {subTab === "structure" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {BOT_MODULES.map((mod) => (
            <div
              key={mod.name}
              className="flex items-start gap-3 rounded-xl border border-[#62c8d4]/20 bg-[#0b1316] p-4"
            >
              <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[#62c8d4]" />
              <div>
                <code className="font-mono text-xs font-semibold text-[#f1fbfc]">
                  {mod.name}
                </code>
                <p className="mt-1 text-xs leading-relaxed text-[#dff3f6]/70">
                  {mod.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
