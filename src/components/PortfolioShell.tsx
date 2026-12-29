"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import FrostedFolderLookbook from "@/components/FrostedFolderLookbook";
import { BotDossier } from "@/components/BotDossier";
import { ParticleWave } from "@/components/ParticleWave";
import { ScrollRevealStatement } from "@/components/ScrollRevealStatement";
import {
  CountUpMetric,
  CustomCursor,
  Magnetic,
  ScrollProgressBar,
} from "@/components/AgenciyMotion";
import {
  ContactSection,
  FaqSection,
  MilestonesSection,
  ProcessSection,
  ProjectsSection,
  SectionPill,
  ServicesSection,
  TestimonialsSection,
  resolveSheetViewIndex,
} from "@/components/AgenciySections";
import type { PortfolioConfig, SheetViewType } from "@/lib/envConfig";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Briefcase,
  ChevronDown,
  Cpu,
  ExternalLink,
  FolderOpen,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  User,
  X,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function iconForView(view: SheetViewType) {
  switch (view) {
    case "about":
      return User;
    case "skills":
      return Cpu;
    case "bot":
      return Bot;
    case "experience":
      return Briefcase;
  }
}

export function PortfolioShell({ config }: { config: PortfolioConfig }) {
  const {
    site,
    agenciyHero,
    services,
    statement,
    projects,
    process: processCfg,
    milestones,
    testimonials,
    faqs,
    contact,
    footer,
    animations,
    folder,
    about,
    experience,
    bot,
    skills,
  } = config;

  const [activeFile, setActiveFile] = React.useState<number>(0);
  const [scrolled, setScrolled] = React.useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = React.useState<boolean>(false);
  const viewerRef = React.useRef<HTMLDivElement | null>(null);
  const heroRef = React.useRef<HTMLElement | null>(null);

  // Scroll parallax for hero chrome sphere & display heading
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroSphereScrollY = useTransform(heroScroll, [0, 1], [0, 120]);
  const heroSphereScale = useTransform(heroScroll, [0, 1], [1, 1.12]);
  const heroTitleY = useTransform(heroScroll, [0, 1], [0, -48]);
  const heroTitleOpacity = useTransform(heroScroll, [0, 0.78], [1, 0.15]);

  // Pointer parallax for the Agenciy chrome sphere
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 18, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 18, mass: 0.5 });
  const sphereX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const sphereY = useTransform(smoothY, [-1, 1], [-10, 12]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentSheet = folder.sheets[activeFile] ?? folder.sheets[0];
  const activeView: SheetViewType = currentSheet?.view ?? "about";

  const openFile = React.useCallback((index: number, shouldScroll = true) => {
    setActiveFile(index);
    setMobileNavOpen(false);
    if (shouldScroll && viewerRef.current) {
      viewerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleNavigateTarget = React.useCallback(
    (target: string) => {
      if (!target) return;
      if (target.startsWith("file:")) {
        const view = target.slice(5).trim().toLowerCase() as SheetViewType;
        const idx = resolveSheetViewIndex(folder.sheets, view);
        openFile(idx, true);
        return;
      }
      if (target.startsWith("#")) {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      window.open(target, "_blank", "noopener,noreferrer");
    },
    [folder.sheets, openFile],
  );

  const onHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - r.left) / r.width) * 2 - 1);
    mouseY.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const navItems = [
    { label: "Dossier", href: "#dossier" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about-statement" },
    { label: "Projects", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  const socialButtons = [
    { label: "GitHub", href: about.socials.github, icon: Github },
    { label: "Telegram", href: about.socials.telegram, icon: Send },
    { label: "LinkedIn", href: about.socials.linkedin, icon: Linkedin },
    { label: "Email", href: about.email ? `mailto:${about.email}` : "", icon: Mail },
  ].filter((s) => Boolean(s.href));

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-clip text-[#f5f7f8]"
      style={{ backgroundColor: site.background }}
    >
      <ScrollProgressBar tint={site.tint} />
      <CustomCursor enabled={animations.customCursor} tint={site.tint} />
      {/* Adaptive Floating Agenciy Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-black/75 py-3 backdrop-blur-xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-0.5 text-xl tracking-tight text-white"
          >
            <span className="font-editorial italic font-normal text-[#f5f5f5]">
              {site.brandPrefix.toLowerCase()}
            </span>
            <span className="font-semibold" style={{ color: site.tint }}>
              {site.brandAccent}
            </span>
            <span className="font-medium text-white">
              {site.brandSuffix}
            </span>
            <span
              className="ml-0.5 text-xs leading-none"
              style={{ color: site.tint }}
            >
              *
            </span>
          </a>

          {/* Center dark pill nav */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0d0d0d]/85 p-1.5 backdrop-blur-xl lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-xs font-medium text-[#bbb] transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <Magnetic strength={0.18}>
              <a
                href={bot.url}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#e7e7e7] backdrop-blur-md transition hover:border-[#62c8d4]/60 hover:text-white sm:inline-flex"
              >
                <Bot className="h-3.5 w-3.5 text-[#62c8d4]" />
                Add Bot
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={site.navCtaUrl}
                className="group hidden items-center gap-2 rounded-full bg-[#f0f0f0] px-4 py-2 text-xs font-medium text-black transition hover:bg-white sm:inline-flex"
              >
                {site.navCtaLabel}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileNavOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0e0e0e]/90 text-white backdrop-blur-md lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/12 bg-[#0b0b0b]/95 p-4 backdrop-blur-2xl lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-[#e7e7e7] transition hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
                <a
                  href={bot.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white"
                >
                  <Bot className="h-3.5 w-3.5 text-[#62c8d4]" /> Add Bot
                </a>
                <a
                  href={site.navCtaUrl}
                  onClick={() => setMobileNavOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-black"
                >
                  {site.navCtaLabel} <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ================================================================= */}
      {/* 1. AGENCIY EDITORIAL HERO                                         */}
      {/* ================================================================= */}
      <section
        ref={heroRef}
        onMouseMove={onHeroMouseMove}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-white/10 bg-black pt-28 pb-8 sm:pt-32"
      >
        {/* Particle wave background */}
        <ParticleWave enabled={animations.particleWave} accentHex={site.tint} />

        {/* Subtle atmospheric radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(45% 38% at 50% 82%, ${site.tint}22, transparent 70%)`,
          }}
        />

        {/* Faceted Dark Chrome Sphere Image Centerpiece (with pointer + scroll parallax) */}
        <motion.div
          aria-hidden="true"
          style={{
            x: sphereX,
            y: animations.scrollReveal ? heroSphereScrollY : sphereY,
            scale: animations.scrollReveal ? heroSphereScale : 1,
          }}
          className="pointer-events-none absolute bottom-[-160px] left-1/2 h-[420px] w-[720px] -translate-x-1/2 sm:bottom-[-200px] sm:h-[560px] sm:w-[980px] lg:bottom-[-220px] lg:h-[640px] lg:w-[1160px]"
        >
          <img
            src={agenciyHero.sphereImage}
            alt=""
            className="h-full w-full object-cover object-top opacity-80 mix-blend-screen [mask-image:radial-gradient(ellipse_62%_78%_at_50%_72%,black_32%,transparent_80%)]"
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-full opacity-35"
            style={{
              background: `radial-gradient(circle at 50% 60%, ${site.tint}30, transparent 62%)`,
            }}
          />
        </motion.div>

        {/* Top row: Giant Display H1 + Right Statement */}
        <motion.div
          style={
            animations.scrollReveal
              ? { y: heroTitleY, opacity: heroTitleOpacity }
              : undefined
          }
          className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start"
        >
          <motion.div
            initial={animations.scrollReveal ? { opacity: 0, y: 26 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <h1 className="text-[clamp(3.3rem,8.4vw,7rem)] leading-[0.95] tracking-[-0.04em] text-white">
              <span className="ag-gradient-text block font-medium">
                {agenciyHero.displayLine1}
              </span>
              <span className="font-editorial block italic font-normal text-[#e5e5e5]">
                {agenciyHero.displayLine2}
              </span>
            </h1>

            <p className="mt-5 font-mono text-xs tracking-[0.2em] text-[#9c9c9c] uppercase">
              {about.name} · {about.role}
            </p>
          </motion.div>

          <motion.div
            initial={animations.scrollReveal ? { opacity: 0, y: 24 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between gap-6 lg:col-span-5 lg:pt-5 lg:pl-10"
          >
            <p className="text-lg leading-[1.45] text-[#e7e7e7] sm:text-xl">
              <span className="mr-1.5 text-[#9c9c9c]">©</span>
              {agenciyHero.statement}
            </p>

            <div className="h-px w-full bg-white/15" />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-[#62c8d4]"
              >
                {agenciyHero.contactLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex items-center gap-2">
                {socialButtons.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-black/50 text-[#e7e7e7] backdrop-blur-md transition hover:border-white hover:bg-white hover:text-black"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom row: We Do + Marquee | Scroll Pill | Featured Card */}
        <div className="relative z-10 mx-auto mt-16 grid w-full max-w-7xl items-end gap-8 px-5 sm:px-8 lg:mt-24 lg:grid-cols-12">
          {/* Bottom Left: We do + infinite marquee */}
          <motion.div
            initial={animations.scrollReveal ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="space-y-5 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium text-[#7a7a7a]">
                {agenciyHero.weDoLabel}
              </p>
              <p className="mt-1.5 text-sm text-[#cecece]">
                {agenciyHero.weDoLine1}
              </p>
              <p className="text-sm text-[#9c9c9c]">{agenciyHero.weDoLine2}</p>
            </div>

            {animations.marquee && agenciyHero.marqueeItems.length > 0 ? (
              <div className="ag-marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
                <div className="ag-marquee-track items-center gap-8">
                  {[...agenciyHero.marqueeItems, ...agenciyHero.marqueeItems].map(
                    (word, i) => (
                      <span
                        key={`${word}-${i}`}
                        className="font-editorial text-lg whitespace-nowrap italic text-white/55 transition hover:text-white"
                      >
                        {word}
                      </span>
                    ),
                  )}
                </div>
              </div>
            ) : null}
          </motion.div>

          {/* Bottom Center: Scroll Down Pill */}
          <div className="hidden justify-center lg:col-span-2 lg:flex">
            <Magnetic strength={0.25}>
              <a
                href="#dossier"
                aria-label="Scroll to interactive dossier"
                className="group flex h-10 w-16 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white/80 backdrop-blur-md transition hover:border-white/50 hover:text-white"
              >
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ChevronDown className="h-4.5 w-4.5" />
                </motion.span>
              </a>
            </Magnetic>
          </div>

          {/* Bottom Right: Featured Preview Card */}
          <motion.div
            initial={animations.scrollReveal ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 lg:flex lg:justify-end"
          >
            <button
              type="button"
              onClick={() =>
                handleNavigateTarget(
                  agenciyHero.featuredTarget === "#dossier"
                    ? "file:bot"
                    : agenciyHero.featuredTarget,
                )
              }
              className="group w-full max-w-xs overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b0b]/85 p-3 text-left backdrop-blur-xl transition hover:border-[#62c8d4]/60"
            >
              <div className="mb-2 flex items-center justify-between text-[11px] text-[#9c9c9c]">
                <span>{agenciyHero.featuredLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#62c8d4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="flex items-center gap-3">
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black">
                  <img
                    src={agenciyHero.featuredImage}
                    alt={agenciyHero.featuredTitle}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {agenciyHero.featuredTitle}
                  </p>
                  <p className="truncate text-[11px] text-[#8d8d8d]">
                    {agenciyHero.featuredSubtitle}
                  </p>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. INTERACTIVE FROSTED FOLDER LOOKBOOK + 4-FILE DOSSIER VIEWER    */}
      {/* ================================================================= */}
      <section
        id="dossier"
        className="relative border-b border-white/10 bg-[#050606]"
      >
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-2 text-center">
          <SectionPill label={site.heroBadge} icon={FolderOpen} />
          <h2 className="mt-5 text-3xl tracking-tight text-white sm:text-5xl">
            <span className="font-editorial italic font-normal text-[#cecece]">
              Open the{" "}
            </span>
            <span className="ag-gradient-text font-medium">Dossier</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#9c9c9c] sm:text-base">
            {site.heroSubtitle}
          </p>
        </div>

        <div data-cursor="VIEW">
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
            background="#050606"
            activeSheet={activeFile}
            onSheetClick={(idx) => openFile(idx, true)}
            height="74svh"
          />
        </div>

        {/* 4-File Selector Bar + Smooth Animated Document Viewer */}
        <div
          ref={viewerRef}
          className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-4 pb-20"
        >
          <div className="mb-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {folder.sheets.map((sheet, index) => {
              const Icon = iconForView(sheet.view);
              const active = activeFile === index;
              return (
                <button
                  key={`${sheet.code}-${index}`}
                  type="button"
                  onClick={() => openFile(index, false)}
                  className="group relative flex items-start gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d0e] p-4 text-left transition hover:border-white/25"
                >
                  {active && (
                    <motion.span
                      layoutId="dossierActiveCard"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-[#62c8d4]/70 bg-[#62c8d4]/10 shadow-[0_0_32px_-14px_rgba(98,200,212,0.75)]"
                    />
                  )}
                  <div
                    className={`relative z-10 mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${
                      active
                        ? "border-[#62c8d4]/60 bg-[#62c8d4]/20 text-white"
                        : "border-white/12 bg-black text-[#62c8d4]/75 group-hover:text-[#62c8d4]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <p className="text-[10px] font-medium tracking-[0.2em] text-[#62c8d4] uppercase">
                      {sheet.code}
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {sheet.title}
                    </p>
                    {sheet.detail ? (
                      <p className="truncate text-[11px] text-[#8d8d8d]">
                        {sheet.detail}
                      </p>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active File Frame */}
          <div className="rounded-[28px] border border-white/12 bg-[#0a0d0f]/95 p-6 shadow-[0_35px_90px_-40px_rgba(0,0,0,0.95)] backdrop-blur-md sm:p-9">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#62c8d4] uppercase">
                  {currentSheet?.code} · Active Document
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {activeView === "about" && about.name}
                  {activeView === "experience" && experience.title}
                  {activeView === "bot" && `${bot.name} — Complete Dossier`}
                  {activeView === "skills" && skills.title}
                </h3>
              </div>

              <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-[11px] text-[#cecece]">
                {activeView === "about" && "Editable via .env"}
                {activeView === "experience" && `${experience.items.length} Entries · .env`}
                {activeView === "bot" && `${bot.handle} · Verified Specs`}
                {activeView === "skills" && `${skills.groups.length} Skill Groups · .env`}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFile}-${activeView}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              >
                {/* ABOUT ME */}
                {activeView === "about" && (
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-4">
                      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#050809]">
                        <img
                          src={about.avatarUrl}
                          alt={about.name}
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <div className="space-y-1.5 border-t border-white/10 p-4">
                          <p className="text-lg font-semibold text-white">
                            {about.name}
                          </p>
                          <p className="text-xs font-medium text-[#62c8d4]">
                            {about.role}
                          </p>
                          <p className="flex items-center gap-1.5 pt-1 text-xs text-[#9c9c9c]">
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
                      <p className="text-lg leading-relaxed font-medium text-white">
                        {about.tagline}
                      </p>

                      <div className="space-y-4">
                        {about.bios.map((bio, i) => (
                          <p
                            key={i}
                            className="text-sm leading-relaxed text-[#bdbdbd] sm:text-base"
                          >
                            {bio}
                          </p>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-1">
                        {about.stats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-xl border border-white/10 bg-[#0e1214] p-4"
                          >
                            <p className="text-[10px] tracking-[0.2em] text-[#62c8d4]/85 uppercase">
                              {stat.label}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-white">
                              {stat.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
                        {about.socials.telegram ? (
                          <a
                            href={about.socials.telegram}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#f0f0f0] px-5 py-2.5 text-xs font-semibold text-black transition hover:bg-white"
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#62c8d4]"
                          >
                            GitHub <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {about.socials.linkedin ? (
                          <a
                            href={about.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#62c8d4]"
                          >
                            LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                        {about.socials.website ? (
                          <a
                            href={about.socials.website}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#62c8d4]"
                          >
                            <Globe className="h-3.5 w-3.5" /> Website
                          </a>
                        ) : null}
                        {about.email ? (
                          <a
                            href={`mailto:${about.email}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#62c8d4]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#62c8d4]" />
                            {about.email}
                          </a>
                        ) : null}
                        {about.socials.discord ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black px-4 py-2.5 font-mono text-xs text-[#cecece]">
                            Discord: {about.socials.discord}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                )}

                {/* EXPERIENCE */}
                {activeView === "experience" && (
                  <div className="space-y-6">
                    <p className="max-w-2xl text-sm text-[#9c9c9c]">
                      {experience.subtitle}
                    </p>

                    <div className="relative space-y-6 border-l border-white/15 pl-6 sm:pl-8">
                      {experience.items.map((item, idx) => (
                        <article
                          key={`${item.role}-${idx}`}
                          className="relative rounded-2xl border border-white/10 bg-[#0d1113] p-5 transition hover:border-[#62c8d4]/45 sm:p-6"
                        >
                          <span className="absolute top-6 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#62c8d4] bg-black shadow-[0_0_12px_rgba(98,200,212,0.75)] sm:-left-[39px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#62c8d4]" />
                          </span>

                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h4 className="text-lg font-semibold text-white">
                                {item.role}
                              </h4>
                              <p className="mt-0.5 text-sm font-medium text-[#62c8d4]">
                                {item.org}
                                {item.location ? (
                                  <span className="text-[#8a8a8a]">
                                    {" "}
                                    · {item.location}
                                  </span>
                                ) : null}
                              </p>
                            </div>
                            {item.period ? (
                              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#e7e7e7]">
                                {item.period}
                              </span>
                            ) : null}
                          </div>

                          {item.summary ? (
                            <p className="mt-3 text-sm leading-relaxed text-[#bdbdbd]">
                              {item.summary}
                            </p>
                          ) : null}

                          {item.highlights.length > 0 ? (
                            <ul className="mt-4 space-y-2">
                              {item.highlights.map((h) => (
                                <li
                                  key={h}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9c9c9c] sm:text-sm"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#62c8d4]" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          ) : null}

                          {item.tags.length > 0 ? (
                            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#cecece]"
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

                {/* MUICHIROXMUSIC COMPLETE BOT DOSSIER */}
                {activeView === "bot" && <BotDossier bot={bot} />}

                {/* SKILLS */}
                {activeView === "skills" && (
                  <div className="space-y-6">
                    <p className="max-w-2xl text-sm text-[#9c9c9c]">
                      {skills.subtitle}
                    </p>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {skills.groups.map((group) => (
                        <article
                          key={group.title}
                          className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1113] p-5 transition hover:border-[#62c8d4]/45"
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-2">
                              <h4 className="text-base font-semibold text-white">
                                {group.title}
                              </h4>
                              <span className="font-mono text-xs font-semibold text-[#62c8d4]">
                                {group.level}%
                              </span>
                            </div>

                            {group.note ? (
                              <p className="mt-1 text-xs text-[#8d8d8d]">
                                {group.note}
                              </p>
                            ) : null}

                            <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${group.level}%` }}
                                transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                                className="h-full rounded-full bg-gradient-to-r from-[#2c93a3] to-[#7be4f0] shadow-[0_0_12px_rgba(98,200,212,0.55)]"
                              />
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                            {group.items.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-white/10 bg-black px-2.5 py-1 font-mono text-[11px] text-[#e7e7e7]"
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. AGENCIY SERVICES (/01 - /04)                                   */}
      {/* ================================================================= */}
      <ServicesSection services={services} reveal={animations.scrollReveal} />

      {/* ================================================================= */}
      {/* 4. AGENCIY SCROLL-ILLUMINATED ABOUT STATEMENT & METRICS           */}
      {/* ================================================================= */}
      <section
        id="about-statement"
        className="relative overflow-hidden border-y border-white/10 bg-[#050505] py-24 sm:py-32"
      >
        <div className="ag-dot-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <span className="ag-gradient-text-subtle font-editorial select-none text-[clamp(5rem,20vw,18rem)] italic leading-none tracking-tight">
            {statement.watermark}
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5">
          <div className="mb-8 flex justify-center">
            <SectionPill label={statement.badge} icon={User} />
          </div>

          <ScrollRevealStatement
            text={statement.text}
            enabled={animations.scrollReveal}
          />

          <div className="mx-auto mt-16 grid max-w-4xl divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#0b0b0b]/85 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {statement.metrics.map((m) => (
              <div key={m.label} className="px-6 py-8 text-center">
                <p className="ag-gradient-text text-4xl font-semibold tracking-tight sm:text-5xl">
                  <CountUpMetric value={m.value} />
                </p>
                <p className="mt-2 text-xs tracking-[0.14em] text-[#9c9c9c] uppercase">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. AGENCIY FEATURED PROJECTS SHOWCASE                             */}
      {/* ================================================================= */}
      <ProjectsSection
        projects={projects}
        onNavigateTarget={handleNavigateTarget}
        reveal={animations.scrollReveal}
        spotlight={animations.spotlight}
      />

      {/* ================================================================= */}
      {/* 6. AGENCIY PROCESS (/01 - /04)                                    */}
      {/* ================================================================= */}
      <ProcessSection process={processCfg} reveal={animations.scrollReveal} />

      {/* ================================================================= */}
      {/* 6B. AGENCIY MILESTONES (HAIRLINE TABLE)                           */}
      {/* ================================================================= */}
      <MilestonesSection
        milestones={milestones}
        reveal={animations.scrollReveal}
      />

      {/* ================================================================= */}
      {/* 6C. AGENCIY TESTIMONIALS (FLOATING CARDS OVER PARTICLE WAVE)      */}
      {/* ================================================================= */}
      <TestimonialsSection
        testimonials={testimonials}
        particleWave={animations.particleWave}
        tint={site.tint}
        reveal={animations.scrollReveal}
      />

      {/* ================================================================= */}
      {/* 7. AGENCIY FAQs ACCORDION                                         */}
      {/* ================================================================= */}
      <FaqSection faqs={faqs} reveal={animations.scrollReveal} />

      {/* ================================================================= */}
      {/* 8. AGENCIY CONTACT CTA & FORM                                     */}
      {/* ================================================================= */}
      <ContactSection
        contact={contact}
        about={about}
        reveal={animations.scrollReveal}
      />

      {/* ================================================================= */}
      {/* 9. AGENCIY OVERSIZED WORDMARK FOOTER                              */}
      {/* ================================================================= */}
      <footer className="relative overflow-hidden border-t border-white/10 bg-black pt-16 pb-8">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#6e6e6e] uppercase">
                Location
              </p>
              <p className="mt-3 text-sm text-[#e7e7e7]">{about.location}</p>
              <p className="mt-1 text-xs text-[#8d8d8d]">Remote Worldwide</p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#6e6e6e] uppercase">
                Contact
              </p>
              {about.email ? (
                <a
                  href={`mailto:${about.email}`}
                  className="mt-3 block text-sm break-all text-[#e7e7e7] transition hover:text-[#62c8d4]"
                >
                  {about.email}
                </a>
              ) : null}
              <a
                href={bot.url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block font-mono text-xs text-[#62c8d4] hover:underline"
              >
                {bot.handle}
              </a>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#6e6e6e] uppercase">
                Navigation
              </p>
              <div className="mt-3 flex flex-col gap-2 text-sm text-[#bbb]">
                <a href="#dossier" className="transition hover:text-white">
                  Interactive Dossier
                </a>
                <a href="#services" className="transition hover:text-white">
                  Services
                </a>
                <a href="#projects" className="transition hover:text-white">
                  Projects
                </a>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#6e6e6e] uppercase">
                Socials
              </p>
              <div className="mt-3 flex flex-col gap-2 text-sm text-[#bbb]">
                {about.socials.github ? (
                  <a
                    href={about.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    GitHub
                  </a>
                ) : null}
                {about.socials.telegram ? (
                  <a
                    href={about.socials.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    Telegram
                  </a>
                ) : null}
                {about.socials.linkedin ? (
                  <a
                    href={about.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* Oversized faded Agenciy-style wordmark */}
          <div className="pointer-events-none select-none overflow-hidden py-4 text-center">
            <span className="ag-gradient-text-subtle font-editorial block text-[clamp(4rem,18vw,14rem)] italic leading-[0.88] tracking-[-0.04em]">
              {footer.wordmark}
            </span>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7a7a7a] sm:flex-row">
            <p>{footer.copyright}</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#cecece] transition hover:text-white"
            >
              {footer.backToTop} <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
