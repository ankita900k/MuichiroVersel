import type { FolderSheet } from "@/components/FrostedFolderLookbook";

export type SheetViewType = "about" | "skills" | "bot" | "experience";

export type EnrichedFolderSheet = FolderSheet & {
  view: SheetViewType;
};

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export type SkillGroup = {
  title: string;
  level: number;
  note: string;
  items: string[];
};

export type StatCard = {
  label: string;
  value: string;
};

export type ServiceCard = {
  num: string;
  title: string;
  desc: string;
  icon: string;
};

export type ProjectCard = {
  title: string;
  subtitle: string;
  tags: string[];
  badge: string;
  image: string;
  target: string;
};

export type ProcessStep = {
  num: string;
  title: string;
  desc: string;
  icon: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type MilestoneItem = {
  title: string;
  category: string;
  year: string;
};

export type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
};

export type PortfolioConfig = {
  site: {
    title: string;
    description: string;
    brandPrefix: string;
    brandAccent: string;
    brandSuffix: string;
    tint: string;
    paper: string;
    background: string;
    heroBadge: string;
    heroSubtitle: string;
    footerText: string;
    navCtaLabel: string;
    navCtaUrl: string;
  };
  agenciyHero: {
    displayLine1: string;
    displayLine2: string;
    statement: string;
    contactLabel: string;
    weDoLabel: string;
    weDoLine1: string;
    weDoLine2: string;
    marqueeItems: string[];
    featuredLabel: string;
    featuredTitle: string;
    featuredSubtitle: string;
    featuredImage: string;
    featuredTarget: string;
    sphereImage: string;
  };
  services: {
    badge: string;
    titleItalic: string;
    titleSans: string;
    subtitle: string;
    items: ServiceCard[];
  };
  statement: {
    watermark: string;
    badge: string;
    text: string;
    metrics: StatCard[];
  };
  projects: {
    badge: string;
    titleItalic: string;
    titleSans: string;
    subtitle: string;
    ctaLabel: string;
    ctaTarget: string;
    items: ProjectCard[];
  };
  process: {
    badge: string;
    titleItalic: string;
    titleSans: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  faqs: {
    badge: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    badge: string;
    titleSans: string;
    titleItalic: string;
    subtitle: string;
    formTitle: string;
    buttonLabel: string;
    locationLabel: string;
  };
  footer: {
    wordmark: string;
    copyright: string;
    backToTop: string;
  };
  animations: {
    particleWave: boolean;
    marquee: boolean;
    scrollReveal: boolean;
    customCursor: boolean;
    spotlight: boolean;
  };
  milestones: {
    badge: string;
    titleItalic: string;
    titleSans: string;
    items: MilestoneItem[];
  };
  testimonials: {
    badge: string;
    titleItalic: string;
    titleSans: string;
    items: TestimonialItem[];
  };
  folder: {
    title: string;
    subtitle: string;
    line: string;
    footer: string;
    wordmark: string;
    openLabel: string;
    closeLabel: string;
    sheets: EnrichedFolderSheet[];
  };
  about: {
    name: string;
    handle: string;
    role: string;
    location: string;
    availability: string;
    email: string;
    avatarUrl: string;
    tagline: string;
    bios: string[];
    stats: StatCard[];
    socials: {
      github: string;
      telegram: string;
      linkedin: string;
      website: string;
      discord: string;
    };
  };
  experience: {
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  bot: {
    name: string;
    handle: string;
    version: string;
    status: string;
    tagline: string;
    description: string;
    url: string;
    updatesUrl: string;
    supportUrl: string;
    repoUrl: string;
    hostingLabel: string;
    previewImage: string;
  };
  skills: {
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
};

function env(key: string, fallback = ""): string {
  const value = process.env[key];
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }
  return fallback;
}

function envBool(key: string, fallback: boolean): boolean {
  const raw = process.env[key];
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  const v = raw.trim().toLowerCase();
  if (["0", "false", "no", "off"].includes(v)) return false;
  if (["1", "true", "yes", "on"].includes(v)) return true;
  return fallback;
}

function splitList(raw: string, separator: string): string[] {
  return raw
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);
}

function clampPercent(raw: string, fallback: number): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(0, Math.min(100, Math.round(parsed)));
}

function inferSheetView(explicit: string, title: string, fallback: SheetViewType): SheetViewType {
  const norm = explicit.trim().toLowerCase();
  if (norm === "about" || norm === "skills" || norm === "bot" || norm === "experience") {
    return norm;
  }
  const t = title.toLowerCase();
  if (t.includes("about") || t.includes("profile") || t.includes("bio")) return "about";
  if (t.includes("skill") || t.includes("stack") || t.includes("arsenal")) return "skills";
  if (t.includes("exp") || t.includes("journey") || t.includes("career")) return "experience";
  if (t.includes("bot") || t.includes("muichiro") || t.includes("music")) return "bot";
  return fallback;
}

export function getPortfolioConfig(): PortfolioConfig {
  const expDefaults: ExperienceItem[] = [
    {
      period: "2025 — Present",
      role: "Creator & Lead Engineer",
      org: "MuichiroXMusic (@MuichiroX02_bot)",
      location: "Remote · Telegram Cloud",
      summary:
        "Architected, deployed, and operate an all-in-one Telegram music, AI, moderation, and multiplayer games platform.",
      highlights: [
        "Built webhook-driven FastAPI + python-telegram-bot v22.8 runtime paired with Pyrogram & py-tgcalls v2.2.0 voice-chat streaming",
        "Engineered a 512 MB RAM watchdog with adaptive GC, stale temp cleanup, and single-worker FFmpeg throttling",
        "Shipped Muichiro HQ & Owner HQ web dashboards with Basic Auth, SQLite integrity checks, and CSV/JSON exports",
      ],
      tags: ["Python 3.13", "FastAPI", "Pyrogram", "py-tgcalls", "Neon PostgreSQL", "Groq AI", "Docker"],
    },
    {
      period: "2024 — 2025",
      role: "AI & Automation Developer",
      org: "Independent Projects",
      location: "Remote",
      summary:
        "Designed conversational AI workflows, smart recommendation engines, and custom media-processing pipelines.",
      highlights: [
        "Integrated Groq LLMs for contextual chat, step-by-step math solving, and smart AutoPlay song recommendations",
        "Implemented multi-provider fallbacks combining Annie API, YouTube Data API v3, and yt-dlp",
        "Automated dynamic welcome and now-playing artwork rendering with Pillow",
      ],
      tags: ["Groq SDK", "YouTube Data API", "yt-dlp", "Pillow", "Asyncio"],
    },
    {
      period: "2023 — 2024",
      role: "Backend & Database Builder",
      org: "Community Systems & Open Builds",
      location: "Remote",
      summary:
        "Built scalable group tooling, persistence layers, and stateful multiplayer game engines for active communities.",
      highlights: [
        "Designed dual-layer persistence using Neon PostgreSQL for production data and SQLite for local monitoring journals",
        "Created stateful inline game engines including UNO (4 sticker themes), Connect 4, Tic-Tac-Toe, RPS, and Demon Slayer Hunt",
        "Implemented role-based moderation tools with MTProto username resolution and activity leaderboards",
      ],
      tags: ["PostgreSQL", "SQLite", "State Machines", "Inline UI", "Moderation"],
    },
  ];

  const experienceItems: ExperienceItem[] = [];
  for (let i = 1; i <= 4; i++) {
    const def = expDefaults[i - 1];
    const role = env(`EXP_${i}_ROLE`, def?.role ?? "");
    if (!role) continue;
    const rawHighlights = env(`EXP_${i}_HIGHLIGHTS`, def ? def.highlights.join("|") : "");
    const rawTags = env(`EXP_${i}_TAGS`, def ? def.tags.join(",") : "");
    experienceItems.push({
      period: env(`EXP_${i}_PERIOD`, def?.period ?? ""),
      role,
      org: env(`EXP_${i}_ORG`, def?.org ?? ""),
      location: env(`EXP_${i}_LOCATION`, def?.location ?? ""),
      summary: env(`EXP_${i}_SUMMARY`, def?.summary ?? ""),
      highlights: splitList(rawHighlights, "|"),
      tags: splitList(rawTags, ","),
    });
  }

  const skillDefaults: SkillGroup[] = [
    {
      title: "Bot & Backend Systems",
      level: 95,
      note: "Async architectures & webhook services",
      items: ["Python 3.13", "python-telegram-bot v22.8", "FastAPI", "Uvicorn", "Pyrogram", "TgCrypto", "Webhook Security", "Asyncio"],
    },
    {
      title: "Voice Chat & Media Pipelines",
      level: 92,
      note: "Real-time streaming & artwork generation",
      items: ["py-tgcalls v2.2.0", "FFmpeg", "yt-dlp", "Annie Music API", "YouTube Data API v3", "Pillow (PIL)", "Temp-File Throttling"],
    },
    {
      title: "AI & Prompt Engineering",
      level: 88,
      note: "LLM chat, solvers & recommendations",
      items: ["Groq SDK", "openai/gpt-oss-120b", "Personality & Mood Systems", "Smart AutoPlay", "Math/Study Solvers", "Multi-Language Translation"],
    },
    {
      title: "Databases & Observability",
      level: 89,
      note: "Dual-database durability & telemetry",
      items: ["PostgreSQL (Neon)", "psycopg2-binary", "SQLite Monitoring", "Emergency Journal", "Integrity Checks", "JSON/CSV Exports", "RAM Watchdogs"],
    },
    {
      title: "Frontend & Deployment",
      level: 84,
      note: "Modern web dashboards & portfolios",
      items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Docker", "Render Blueprints", "Vercel", "HTTP Basic Auth"],
    },
    {
      title: "Game Engines & Community UX",
      level: 90,
      note: "Interactive Telegram inline interfaces",
      items: ["Inline UNO Engine", "Minimax/Bot AI (TTT/C4/RPS)", "Economy & Badges", "Custom Sticker Themes", "Moderation Tooling", "Dynamic Menus"],
    },
  ];

  const skillGroups: SkillGroup[] = [];
  for (let i = 1; i <= 6; i++) {
    const def = skillDefaults[i - 1];
    const title = env(`SKILL_GROUP_${i}_TITLE`, def?.title ?? "");
    if (!title) continue;
    const rawItems = env(`SKILL_GROUP_${i}_ITEMS`, def ? def.items.join(",") : "");
    skillGroups.push({
      title,
      level: clampPercent(env(`SKILL_GROUP_${i}_LEVEL`, String(def?.level ?? 85)), def?.level ?? 85),
      note: env(`SKILL_GROUP_${i}_NOTE`, def?.note ?? ""),
      items: splitList(rawItems, ","),
    });
  }

  const bios = [
    env(
      "ABOUT_BIO_1",
      "I design and engineer full-stack automation systems with a focus on Python async runtimes, Telegram MTProto and Bot APIs, and resilient web dashboards.",
    ),
    env(
      "ABOUT_BIO_2",
      "My flagship project, MuichiroXMusic, combines group voice-chat streaming, Groq-powered AI conversations, multiplayer games, and a custom SQLite/PostgreSQL observability suite—tuned to run inside a 512 MB container budget.",
    ),
    env(
      "ABOUT_BIO_3",
      "I enjoy turning complex distributed APIs into smooth, responsive user experiences both inside Telegram chats and on the web.",
    ),
  ].filter(Boolean);

  const stats: StatCard[] = [
    {
      label: env("ABOUT_STAT_1_LABEL", "Flagship Project"),
      value: env("ABOUT_STAT_1_VALUE", "MuichiroXMusic"),
    },
    {
      label: env("ABOUT_STAT_2_LABEL", "Runtime Discipline"),
      value: env("ABOUT_STAT_2_VALUE", "512 MB Container"),
    },
    {
      label: env("ABOUT_STAT_3_LABEL", "Primary Stack"),
      value: env("ABOUT_STAT_3_VALUE", "Python · FastAPI · Next.js"),
    },
    {
      label: env("ABOUT_STAT_4_LABEL", "Focus"),
      value: env("ABOUT_STAT_4_VALUE", "Bots · AI · Observability"),
    },
  ].filter((s) => s.label && s.value);

  const sheetSpecs: { idx: number; code: string; title: string; detail: string; image: string; fallbackView: SheetViewType }[] = [
    { idx: 1, code: "File 01", title: "About Me", detail: "Identity · Bio · Contact", image: "/images/welcome_template.jpg", fallbackView: "about" },
    { idx: 2, code: "File 02", title: "Skills", detail: "Stack · Cloud · AI · Systems", image: "/images/sphere-glow.jpg", fallbackView: "skills" },
    { idx: 3, code: "File 03", title: "MuichiroXMusic", detail: "Full Bot Dossier · Commands · HQ", image: "/images/start.jpeg", fallbackView: "bot" },
    { idx: 4, code: "File 04", title: "Experience", detail: "Timeline · Roles · Impact", image: "/images/mist-mountains.jpg", fallbackView: "experience" },
  ];

  const sheets: EnrichedFolderSheet[] = sheetSpecs.map((s) => {
    const title = env(`SHEET_${s.idx}_TITLE`, s.title);
    const view = inferSheetView(env(`SHEET_${s.idx}_VIEW`, ""), title, s.fallbackView);
    return {
      image: env(`SHEET_${s.idx}_IMAGE`, s.image),
      alt: `${env(`SHEET_${s.idx}_CODE`, s.code)} — ${title}`,
      code: env(`SHEET_${s.idx}_CODE`, s.code),
      title,
      detail: env(`SHEET_${s.idx}_DETAIL`, s.detail),
      view,
    };
  });

  const serviceDefaults: ServiceCard[] = [
    {
      num: "/01",
      title: "Telegram Bots",
      desc: "Webhook-driven python-telegram-bot v22.8 systems with inline menus, moderation suites, economy loops, and owner control rooms.",
      icon: "bot",
    },
    {
      num: "/02",
      title: "Voice & Media",
      desc: "Real-time group voice-chat audio/video streaming with Pyrogram, py-tgcalls v2.2.0, FFmpeg throttling, and dynamic Pillow artwork.",
      icon: "audio",
    },
    {
      num: "/03",
      title: "AI & Automation",
      desc: "Groq-powered conversational personalities, smart AutoPlay recommendation chains, step-by-step solvers, and multi-language translation.",
      icon: "sparkles",
    },
    {
      num: "/04",
      title: "Web & Dashboards",
      desc: "FastAPI monitoring centers, Basic-Auth Owner HQ analytics, SQLite integrity checks, and sleek Next.js portfolios deployed on Vercel.",
      icon: "globe",
    },
  ];

  const serviceItems: ServiceCard[] = serviceDefaults
    .map((def, i) => ({
      num: env(`SERVICE_${i + 1}_NUM`, def.num),
      title: env(`SERVICE_${i + 1}_TITLE`, def.title),
      desc: env(`SERVICE_${i + 1}_DESC`, def.desc),
      icon: env(`SERVICE_${i + 1}_ICON`, def.icon),
    }))
    .filter((s) => s.title);

  const projectDefaults: ProjectCard[] = [
    {
      title: "MuichiroXMusic Bot",
      subtitle:
        "All-in-one Telegram Music, Groq AI, Moderation, Inline UNO & Demon Slayer Hunt platform tuned for 512 MB Docker containers.",
      tags: ["Python 3.13", "Pyrogram", "py-tgcalls", "Groq AI"],
      badge: "Production · Live",
      image: "/images/music-studio.jpg",
      target: "file:bot",
    },
    {
      title: "Muichiro HQ & Owner Dashboard",
      subtitle:
        "Basic-Auth FastAPI monitoring console with live RAM snapshots, GC trim trigger, error detective, SQLite integrity checks & CSV/JSON export.",
      tags: ["FastAPI", "SQLite", "Basic Auth", "Telemetry"],
      badge: "Observability",
      image: "/images/project-dashboard.jpg",
      target: "file:bot",
    },
    {
      title: "Demon Slayer Hunt Engine",
      subtitle:
        "Automated periodic character spawn RPG inside Telegram groups featuring 13 custom cards, economy store, badges, inventory & /top5 leaderboards.",
      tags: ["State Machine", "Pillow", "Neon PG", "Game Loop"],
      badge: "Interactive RPG",
      image: "/images/mist-mountains.jpg",
      target: "file:experience",
    },
  ];

  const projectItems: ProjectCard[] = [];
  for (let i = 1; i <= 4; i++) {
    const def = projectDefaults[i - 1];
    const title = env(`PROJECT_${i}_TITLE`, def?.title ?? "");
    if (!title) continue;
    projectItems.push({
      title,
      subtitle: env(`PROJECT_${i}_SUBTITLE`, def?.subtitle ?? ""),
      tags: splitList(env(`PROJECT_${i}_TAGS`, def ? def.tags.join(",") : ""), ","),
      badge: env(`PROJECT_${i}_BADGE`, def?.badge ?? ""),
      image: env(`PROJECT_${i}_IMAGE`, def?.image ?? "/images/start.jpeg"),
      target: env(`PROJECT_${i}_TARGET`, def?.target ?? "file:bot"),
    });
  }

  const processDefaults: ProcessStep[] = [
    {
      num: "/01",
      title: "Discover",
      desc: "Map user flows, command ergonomics, provider limits, and memory budgets before writing a single line of code.",
      icon: "lightbulb",
    },
    {
      num: "/02",
      title: "Design",
      desc: "Craft inline keyboards, frosted glass web interfaces, dynamic artwork templates, and clean PostgreSQL/SQLite schemas.",
      icon: "pen",
    },
    {
      num: "/03",
      title: "Develop",
      desc: "Build modular async handlers, fallback chains, webhook security checks, and adaptive garbage-collection watchdogs.",
      icon: "code",
    },
    {
      num: "/04",
      title: "Launch & Scale",
      desc: "Ship via Docker & Vercel with live telemetry, Owner Control Room toggles, health checks, and rapid iteration.",
      icon: "rocket",
    },
  ];

  const processSteps: ProcessStep[] = processDefaults
    .map((def, i) => ({
      num: env(`PROCESS_${i + 1}_NUM`, def.num),
      title: env(`PROCESS_${i + 1}_TITLE`, def.title),
      desc: env(`PROCESS_${i + 1}_DESC`, def.desc),
      icon: env(`PROCESS_${i + 1}_ICON`, def.icon),
    }))
    .filter((p) => p.title);

  const faqDefaults: FaqItem[] = [
    {
      question: "What is MuichiroXMusic and how can I try it?",
      answer:
        "MuichiroXMusic (@MuichiroX02_bot) is my flagship all-in-one Telegram bot supporting voice-chat audio/video streaming, Groq AI conversations, math solving, group moderation, Inline UNO, mini-games, and Demon Slayer Hunt. Click Add Bot in the header or open File 03 to explore every command.",
    },
    {
      question: "How does the bot run smoothly on only 512 MB of RAM?",
      answer:
        "It uses single-worker FastAPI webhooks, MALLOC_ARENA_MAX=2, single-thread FFmpeg, concurrency caps on downloads, periodic CPython GC, stale temp-file cleanup, and soft/warn/critical RAM watchdog thresholds configured inside render.yaml.",
    },
    {
      question: "Can I customize this entire portfolio from the .env file?",
      answer:
        "Yes! Every section—hero headlines, marquee items, frosted folder sheet titles and view mappings, About Me, Skills, Experience, Services, Projects, Process, FAQs, Contact links, and Footer watermark—reads directly from environment variables.",
    },
    {
      question: "Are you open to freelance bot or web projects?",
      answer:
        "Yes! I collaborate on custom Telegram bots, FastAPI backends, AI workflow integrations, and modern Next.js portfolios. Reach out via the Contact form below or message me directly on Telegram.",
    },
    {
      question: "What technologies do you specialize in?",
      answer:
        "Python 3.13, python-telegram-bot v22.8, FastAPI, Pyrogram, py-tgcalls, Groq AI, Neon PostgreSQL, SQLite, Docker, Render, Next.js 15, React 19, TypeScript, Tailwind CSS, and Vercel.",
    },
  ];

  const faqItems: FaqItem[] = [];
  for (let i = 1; i <= 6; i++) {
    const def = faqDefaults[i - 1];
    const question = env(`FAQ_${i}_Q`, def?.question ?? "");
    if (!question) continue;
    faqItems.push({
      question,
      answer: env(`FAQ_${i}_A`, def?.answer ?? ""),
    });
  }

  const ownerName = env("OWNER_NAME", "Ankita");

  return {
    site: {
      title: env("SITE_TITLE", "MuichiroXMusic — Developer & Bot Portfolio"),
      description: env(
        "SITE_DESCRIPTION",
        "Interactive frosted-folder portfolio featuring About Me, Skills, MuichiroXMusic (@MuichiroX02_bot), and Experience.",
      ),
      brandPrefix: env("BRAND_PREFIX", "Muichiro"),
      brandAccent: env("BRAND_ACCENT", "X"),
      brandSuffix: env("BRAND_SUFFIX", "Music"),
      tint: env("THEME_TINT", "#62c8d4"),
      paper: env("THEME_PAPER", "#f3f7f9"),
      background: env("THEME_BACKGROUND", "#000000"),
      heroBadge: env("HERO_BADGE", "Interactive Dossier · 4 Files Inside"),
      heroSubtitle: env(
        "HERO_SUBTITLE",
        "Open the frosted folder below and click any sheet to inspect my profile, skills, MuichiroXMusic bot dossier, and experience.",
      ),
      footerText: env("FOOTER_TEXT", "Built with Next.js & Vercel"),
      navCtaLabel: env("NAV_CTA_LABEL", "Let's Chat!"),
      navCtaUrl: env("NAV_CTA_URL", "#contact"),
    },
    agenciyHero: {
      displayLine1: env("HERO_DISPLAY_LINE_1", "Build,"),
      displayLine2: env("HERO_DISPLAY_LINE_2", "Impactful"),
      statement: env(
        "HERO_STATEMENT",
        "I build Telegram bots, AI pipelines, and digital experiences with precision, clarity, and care.",
      ),
      contactLabel: env("HERO_CONTACT_LABEL", "Contact Me"),
      weDoLabel: env("HERO_WE_DO_LABEL", "We do"),
      weDoLine1: env("HERO_WE_DO_LINE_1", "Telegram Bots / Voice Streaming"),
      weDoLine2: env("HERO_WE_DO_LINE_2", "AI Systems / Web Dashboards"),
      marqueeItems: splitList(
        env(
          "HERO_MARQUEE_ITEMS",
          "Python 3.13,FastAPI,Pyrogram,py-tgcalls,Groq AI,PostgreSQL,SQLite,Next.js,Docker,Vercel",
        ),
        ",",
      ),
      featuredLabel: env("HERO_FEATURED_LABEL", "Featured (02)"),
      featuredTitle: env("HERO_FEATURED_TITLE", "MuichiroXMusic"),
      featuredSubtitle: env("HERO_FEATURED_SUBTITLE", "Voice Chat · Groq AI · Games · HQ"),
      featuredImage: env("HERO_FEATURED_IMAGE", "/images/project-dashboard.jpg"),
      featuredTarget: env("HERO_FEATURED_TARGET", "#dossier"),
      sphereImage: env("HERO_SPHERE_IMAGE", "/images/hero-sphere.jpg"),
    },
    services: {
      badge: env("SERVICES_BADGE", "Our Services"),
      titleItalic: env("SERVICES_TITLE_ITALIC", "What"),
      titleSans: env("SERVICES_TITLE_SANS", "I Do"),
      subtitle: env(
        "SERVICES_SUBTITLE",
        "End-to-end engineering from resilient Telegram MTProto backends to fast, glass-crafted web interfaces.",
      ),
      items: serviceItems,
    },
    statement: {
      watermark: env("ABOUT_WATERMARK", ownerName.toLowerCase()),
      badge: env("ABOUT_SECTION_BADGE", "About Me"),
      text: env(
        "ABOUT_STATEMENT",
        "I help communities and creators turn ambitious ideas into fast, reliable bots, AI tools, and interactive web experiences tuned for real-world scale.",
      ),
      metrics: [
        {
          value: env("METRIC_1_VALUE", "70+"),
          label: env("METRIC_1_LABEL", "Bot Commands Built"),
        },
        {
          value: env("METRIC_2_VALUE", "512 MB"),
          label: env("METRIC_2_LABEL", "RAM Budget Tuned"),
        },
        {
          value: env("METRIC_3_VALUE", "15+"),
          label: env("METRIC_3_LABEL", "HQ & API Endpoints"),
        },
      ].filter((m) => m.value && m.label),
    },
    projects: {
      badge: env("PROJECTS_BADGE", "Selected Work"),
      titleItalic: env("PROJECTS_TITLE_ITALIC", "Featured"),
      titleSans: env("PROJECTS_TITLE_SANS", "Projects"),
      subtitle: env(
        "PROJECTS_SUBTITLE",
        "Production builds combining async Python architecture, real-time media streaming, and modern UI craft.",
      ),
      ctaLabel: env("PROJECTS_CTA_LABEL", "Inspect Full Bot Dossier"),
      ctaTarget: env("PROJECTS_CTA_TARGET", "file:bot"),
      items: projectItems,
    },
    process: {
      badge: env("PROCESS_BADGE", "My Process"),
      titleItalic: env("PROCESS_TITLE_ITALIC", "The Journey to a"),
      titleSans: env("PROCESS_TITLE_SANS", "Reliable System"),
      subtitle: env(
        "PROCESS_SUBTITLE",
        "A clean, disciplined build workflow from concept and API planning to 24/7 production monitoring.",
      ),
      steps: processSteps,
    },
    faqs: {
      badge: env("FAQ_BADGE", "FAQs"),
      title: env("FAQ_TITLE", "FAQs"),
      subtitle: env(
        "FAQ_SUBTITLE",
        "Quick answers about my stack, MuichiroXMusic, collaborations, and how this portfolio is managed.",
      ),
      items: faqItems,
    },
    contact: {
      badge: env("CONTACT_BADGE", "Contact"),
      titleSans: env("CONTACT_TITLE_SANS", "Let's Talk"),
      titleItalic: env("CONTACT_TITLE_ITALIC", "Your Next Big Idea"),
      subtitle: env(
        "CONTACT_SUBTITLE",
        "Have a Telegram bot, AI integration, or web project in mind? Send a message below.",
      ),
      formTitle: env("CONTACT_FORM_TITLE", "Fill This Form Below"),
      buttonLabel: env("CONTACT_BUTTON_LABEL", "Send Message"),
      locationLabel: env("CONTACT_LOCATION_LABEL", "India · IST (Remote Worldwide)"),
    },
    footer: {
      wordmark: env("FOOTER_WORDMARK", "Muichiro"),
      copyright: env(
        "FOOTER_COPYRIGHT",
        `© ${new Date().getFullYear()} ${ownerName} · MuichiroXMusic. All Rights Reserved.`,
      ),
      backToTop: env("FOOTER_BACK_TO_TOP", "Back to Top"),
    },
    animations: {
      particleWave: envBool("ENABLE_PARTICLE_WAVE", true),
      marquee: envBool("ENABLE_MARQUEE", true),
      scrollReveal: envBool("ENABLE_SCROLL_REVEAL", true),
      customCursor: envBool("ENABLE_CUSTOM_CURSOR", true),
      spotlight: envBool("ENABLE_SPOTLIGHT", true),
    },
    milestones: {
      badge: env("MILESTONES_BADGE", "Highlights"),
      titleItalic: env("MILESTONES_TITLE_ITALIC", "Key"),
      titleSans: env("MILESTONES_TITLE_SANS", "Milestones"),
      items: [
        {
          title: env("MILESTONE_1_TITLE", "MuichiroXMusic v2.x Webhook Architecture"),
          category: env("MILESTONE_1_CATEGORY", "Voice · AI · Games Platform"),
          year: env("MILESTONE_1_YEAR", "2026"),
        },
        {
          title: env("MILESTONE_2_TITLE", "512 MB RAM Watchdog & GC Engine"),
          category: env("MILESTONE_2_CATEGORY", "Render Docker Optimization"),
          year: env("MILESTONE_2_YEAR", "2025"),
        },
        {
          title: env("MILESTONE_3_TITLE", "Muichiro HQ & Owner Command Center"),
          category: env("MILESTONE_3_CATEGORY", "FastAPI Telemetry Dashboard"),
          year: env("MILESTONE_3_YEAR", "2025"),
        },
        {
          title: env("MILESTONE_4_TITLE", "Inline UNO (4 Themes) & Demon Slayer Hunt"),
          category: env("MILESTONE_4_CATEGORY", "Stateful Telegram Game Engines"),
          year: env("MILESTONE_4_YEAR", "2024"),
        },
      ].filter((m) => m.title),
    },
    testimonials: {
      badge: env("TESTIMONIALS_BADGE", "Community Notes"),
      titleItalic: env("TESTIMONIALS_TITLE_ITALIC", "What People"),
      titleSans: env("TESTIMONIALS_TITLE_SANS", "Say About the Bot"),
      items: [
        {
          quote: env(
            "TESTIMONIAL_1_QUOTE",
            "MuichiroXMusic handles music, AI chat, and UNO nights in our group without ever lagging. The AutoPlay picks are insanely accurate.",
          ),
          author: env("TESTIMONIAL_1_AUTHOR", "Aarav K."),
          role: env("TESTIMONIAL_1_ROLE", "Telegram Group Admin"),
        },
        {
          quote: env(
            "TESTIMONIAL_2_QUOTE",
            "Cleanest inline menus and welcome cards I have seen on Telegram. Running all of that inside 512 MB RAM is wild engineering.",
          ),
          author: env("TESTIMONIAL_2_AUTHOR", "Riya S."),
          role: env("TESTIMONIAL_2_ROLE", "Community Moderator"),
        },
        {
          quote: env(
            "TESTIMONIAL_3_QUOTE",
            "Demon Slayer Hunt keeps our chat active every day—the badge system, store, and leaderboard feel like a real mini-RPG.",
          ),
          author: env("TESTIMONIAL_3_AUTHOR", "Kabir M."),
          role: env("TESTIMONIAL_3_ROLE", "Group Member & Player"),
        },
        {
          quote: env(
            "TESTIMONIAL_4_QUOTE",
            "The Owner HQ dashboard makes debugging and monitoring effortless. Everything from RAM trims to CSV exports is one click away.",
          ),
          author: env("TESTIMONIAL_4_AUTHOR", "Dev R."),
          role: env("TESTIMONIAL_4_ROLE", "Bot Developer"),
        },
      ].filter((t) => t.quote),
    },
    folder: {
      title: env("FOLDER_TITLE", "File 01"),
      subtitle: env("FOLDER_SUBTITLE", "Personal & Bot Dossier"),
      line: env("FOLDER_LINE", "Portfolio Archive · 2026"),
      footer: env("FOLDER_FOOTER", "Click a sheet inside"),
      wordmark: env("FOLDER_WORDMARK", "Muichiro"),
      openLabel: env("FOLDER_OPEN_LABEL", "Open dossier"),
      closeLabel: env("FOLDER_CLOSE_LABEL", "Close dossier"),
      sheets,
    },
    about: {
      name: ownerName,
      handle: env("OWNER_HANDLE", "@YourHandle"),
      role: env("OWNER_ROLE", "Backend & Telegram Bot Systems Engineer"),
      location: env("OWNER_LOCATION", "India · IST"),
      availability: env(
        "OWNER_AVAILABILITY",
        "Open to freelance, collaborations & bot engineering",
      ),
      email: env("OWNER_EMAIL", ""),
      avatarUrl: env("OWNER_AVATAR_URL", "/images/welcome_template.jpg"),
      tagline: env(
        "ABOUT_TAGLINE",
        "Building real-time Telegram bots, voice-chat pipelines, AI workflows, and memory-disciplined cloud services.",
      ),
      bios,
      stats,
      socials: {
        github: env("SOCIAL_GITHUB_URL", "https://github.com/"),
        telegram: env("SOCIAL_TELEGRAM_URL", "https://t.me/MuichiroSupport"),
        linkedin: env("SOCIAL_LINKEDIN_URL", ""),
        website: env("SOCIAL_WEBSITE_URL", ""),
        discord: env("SOCIAL_DISCORD", ""),
      },
    },
    experience: {
      title: env("EXP_SECTION_TITLE", "Experience & Journey"),
      subtitle: env(
        "EXP_SECTION_SUBTITLE",
        "Key engineering roles, flagship builds, and systems milestones.",
      ),
      items: experienceItems,
    },
    bot: {
      name: env("BOT_NAME", "MuichiroXMusic"),
      handle: env("BOT_HANDLE", "@MuichiroX02_bot"),
      version: env("BOT_VERSION", "v2.x · Production"),
      status: env("BOT_STATUS", "Online · Webhook Mode"),
      tagline: env(
        "BOT_TAGLINE",
        "All-in-One Telegram Music, Groq AI, Group Management & Multiplayer Games Bot",
      ),
      description: env(
        "BOT_DESCRIPTION",
        "Engineered with python-telegram-bot v22.8, FastAPI, Pyrogram, and py-tgcalls v2.2.0—backed by Neon PostgreSQL, a SQLite monitoring journal, an Owner Control Room, and a Muichiro HQ web dashboard tuned for 512 MB containers.",
      ),
      url: env("BOT_URL", "https://t.me/MuichiroX02_bot"),
      updatesUrl: env("BOT_UPDATES_URL", "https://t.me/MuichiroUpdates"),
      supportUrl: env("BOT_SUPPORT_URL", "https://t.me/MuichiroSupport"),
      repoUrl: env("BOT_REPO_URL", ""),
      hostingLabel: env("BOT_HOSTING_LABEL", "Render Docker · 512 MB Free Tier"),
      previewImage: env("BOT_PREVIEW_IMAGE", "/images/start.jpeg"),
    },
    skills: {
      title: env("SKILLS_SECTION_TITLE", "Skills & Technical Arsenal"),
      subtitle: env(
        "SKILLS_SECTION_SUBTITLE",
        "Languages, frameworks, cloud infrastructure, and media/AI tools I work with.",
      ),
      groups: skillGroups,
    },
  };
}
