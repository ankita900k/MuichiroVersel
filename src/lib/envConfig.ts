import type { FolderSheet } from "@/components/FrostedFolderLookbook";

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
  };
  folder: {
    title: string;
    subtitle: string;
    line: string;
    footer: string;
    wordmark: string;
    openLabel: string;
    closeLabel: string;
    sheets: FolderSheet[];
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

  const sheets: FolderSheet[] = [
    {
      image: env("SHEET_1_IMAGE", "/images/welcome_template.jpg"),
      alt: "File 01 — About Me",
      code: env("SHEET_1_CODE", "File 01"),
      title: env("SHEET_1_TITLE", "About Me"),
      detail: env("SHEET_1_DETAIL", "Identity · Bio · Contact"),
    },
    {
      image: env("SHEET_2_IMAGE", "/images/music_template.png"),
      alt: "File 02 — Experience",
      code: env("SHEET_2_CODE", "File 02"),
      title: env("SHEET_2_TITLE", "Experience"),
      detail: env("SHEET_2_DETAIL", "Timeline · Roles · Impact"),
    },
    {
      image: env("SHEET_3_IMAGE", "/images/start.jpeg"),
      alt: "File 03 — MuichiroXMusic Bot",
      code: env("SHEET_3_CODE", "File 03"),
      title: env("SHEET_3_TITLE", "MuichiroXMusic"),
      detail: env("SHEET_3_DETAIL", "Full Bot Dossier · Commands · HQ"),
    },
    {
      image: env("SHEET_4_IMAGE", "/images/muichiro.jpeg"),
      alt: "File 04 — Skills",
      code: env("SHEET_4_CODE", "File 04"),
      title: env("SHEET_4_TITLE", "Skills"),
      detail: env("SHEET_4_DETAIL", "Stack · Cloud · AI · Systems"),
    },
  ];

  return {
    site: {
      title: env("SITE_TITLE", "MuichiroXMusic — Developer & Bot Portfolio"),
      description: env(
        "SITE_DESCRIPTION",
        "Interactive frosted-folder portfolio featuring About Me, Experience, MuichiroXMusic (@MuichiroX02_bot), and Skills.",
      ),
      brandPrefix: env("BRAND_PREFIX", "Muichiro"),
      brandAccent: env("BRAND_ACCENT", "X"),
      brandSuffix: env("BRAND_SUFFIX", "Music"),
      tint: env("THEME_TINT", "#62c8d4"),
      paper: env("THEME_PAPER", "#f3f7f9"),
      background: env("THEME_BACKGROUND", "#090a08"),
      heroBadge: env("HERO_BADGE", "Interactive Dossier · 4 Files Inside"),
      heroSubtitle: env(
        "HERO_SUBTITLE",
        "Open the frosted folder below and click any sheet to inspect my profile, experience, MuichiroXMusic bot dossier, and skills.",
      ),
      footerText: env("FOOTER_TEXT", "Built with Next.js & Vercel"),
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
      name: env("OWNER_NAME", "Your Name"),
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
      url: env("BOT_URL", "https://t.me/MuichiroX02_bot?startgroup=true"),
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
