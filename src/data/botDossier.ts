export type BotCommand = {
  cmd: string;
  desc: string;
  access?: "All" | "Admin" | "Owner";
};

export type BotCategory = {
  id: string;
  title: string;
  badge: string;
  summary: string;
  highlights: string[];
  commands: BotCommand[];
};

export const BOT_STATS = [
  { label: "Command Modules", value: "70+" },
  { label: "Bot Engines", value: "Music · AI · Games" },
  { label: "RAM Target", value: "512 MB" },
  { label: "Databases", value: "Neon PG + SQLite" },
  { label: "Web Endpoints", value: "15 Routes" },
  { label: "UNO Themes", value: "4 Sticker Packs" },
];

export const BOT_CATEGORIES: BotCategory[] = [
  {
    id: "music",
    title: "Voice Chat Music & Smart AutoPlay",
    badge: "Audio & Video",
    summary:
      "Streams audio and video directly into Telegram group voice chats via Pyrogram + py-tgcalls v2.2.0 and FFmpeg, with Annie API downloads, custom Pillow now-playing cards, 10-track favourites, and Groq AI AutoPlay.",
    highlights: [
      "Global music provider switch persisted in PostgreSQL (/musicconnection)",
      "Smart AutoPlay fallback chain: Groq AI → MusicAPI → YouTube Data API v3 → yt-dlp",
      "Dynamic Muichiro mist artwork generated per playing track via Pillow",
      "Concurrent download & media operation throttling (max 1) for 512 MB RAM safety",
    ],
    commands: [
      { cmd: "/play", desc: "Stream audio into group voice chat", access: "All" },
      { cmd: "/vplay", desc: "Stream video into group voice chat", access: "All" },
      { cmd: "/audio", desc: "Download track as MP3 audio (Annie provider)", access: "All" },
      { cmd: "/video", desc: "Download track as MP4 video", access: "All" },
      { cmd: "/now", desc: "Show currently playing track & mist card", access: "All" },
      { cmd: "/queue", desc: "View upcoming playback queue", access: "All" },
      { cmd: "/pause", desc: "Pause voice-chat playback", access: "All" },
      { cmd: "/resume", desc: "Resume voice-chat playback", access: "All" },
      { cmd: "/skip", desc: "Skip to the next queued track", access: "All" },
      { cmd: "/loop", desc: "Loop the currently playing track", access: "All" },
      { cmd: "/stop", desc: "Stop playback and clear the queue", access: "All" },
      { cmd: "/autoplay", desc: "Toggle Groq AI similar-song AutoPlay", access: "All" },
      { cmd: "/fav", desc: "View saved favourite tracks (up to 10/user)", access: "All" },
      { cmd: "/playfav", desc: "Play tracks from your favourites list", access: "All" },
      { cmd: "/delfav", desc: "Remove a track from favourites", access: "All" },
      { cmd: "/musicconnection", desc: "Check/switch global active music API provider", access: "Owner" },
    ],
  },
  {
    id: "ai",
    title: "Groq AI Chat, Study Solver & Translator",
    badge: "AI Engine",
    summary:
      "Conversational AI powered by the Groq SDK (including openai/gpt-oss-120b for AutoPlay reasoning), supporting per-user personalities, moods, prompt filtering, step-by-step math solving, and translation.",
    highlights: [
      "Customizable AI prompt templates, personalities, moods, and blocked-word filter (prompts/ai_prompts.py)",
      "Clean math-text formatting pipeline for step-by-step /solve output",
      "Natural group and private conversation replies with per-chat history reset",
    ],
    commands: [
      { cmd: "(chat)", desc: "Talk naturally to Muichiro AI in groups or DMs", access: "All" },
      { cmd: "/personality", desc: "Choose Muichiro's conversational personality", access: "All" },
      { cmd: "/mood", desc: "Switch Muichiro's active response mood", access: "All" },
      { cmd: "/creset", desc: "Reset AI conversation history", access: "All" },
      { cmd: "/solve", desc: "Step-by-step AI math & study problem solver", access: "All" },
      { cmd: "/tr", desc: "Multi-language text translator", access: "All" },
    ],
  },
  {
    id: "moderation",
    title: "Group Management, Welcome & Tracking",
    badge: "Moderation",
    summary:
      "Complete Telegram group administration toolkit with MTProto username/tg:// link resolution via the Pyrogram assistant, generated Muichiro welcome cards, zombie account scanning, and activity leaderboards.",
    highlights: [
      "Resolves targets via reply, numeric ID, @username, HTML anchor, or t.me profile URL",
      "Default welcome sends personalized Muichiro artwork showing Name, Username & User ID",
      "Passive group tracking feeds activity leaderboards (/awards) and global stats",
    ],
    commands: [
      { cmd: "/ban", desc: "Ban a member from the group", access: "Admin" },
      { cmd: "/unban", desc: "Unban a member by ID, reply, or username", access: "Admin" },
      { cmd: "/mute", desc: "Restrict a member from sending messages", access: "Admin" },
      { cmd: "/unmute", desc: "Restore a muted member's permissions", access: "Admin" },
      { cmd: "/promote", desc: "Promote a user to group administrator", access: "Admin" },
      { cmd: "/demote", desc: "Demote an administrator", access: "Admin" },
      { cmd: "/admins", desc: "List group administrators", access: "All" },
      { cmd: "/tagall", desc: "Mention group members with chat-lock safety", access: "Admin" },
      { cmd: "/stoptag", desc: "Cancel an ongoing /tagall run", access: "Admin" },
      { cmd: "/zombies", desc: "Scan and clean deleted accounts with inline buttons", access: "Admin" },
      { cmd: "/welcome", desc: "Toggle welcome cards on or off", access: "Admin" },
      { cmd: "/setwelcome", desc: "Set a custom welcome message template", access: "Admin" },
      { cmd: "/awards", desc: "Group activity leaderboard", access: "All" },
      { cmd: "/id", desc: "Show chat & message IDs", access: "All" },
      { cmd: "/userid", desc: "Show target user's Telegram ID", access: "All" },
    ],
  },
  {
    id: "uno",
    title: "Inline UNO Engine",
    badge: "Card Game",
    summary:
      "Full UnuRobot-based inline UNO game built into Telegram with inline query card picking, via-bot fallback handling, room settings, player statistics, and 4 custom sticker themes.",
    highlights: [
      "Themes: classic, colorblind, minimalist, and nomercy",
      "Inline query & chosen inline result handlers plus text-say listener",
      "Supports lobby open/close controls, match rules, stats, and sticker pack generation",
    ],
    commands: [
      { cmd: "/uno / /unonew", desc: "Create a new UNO lobby in the group", access: "All" },
      { cmd: "/unojoin", desc: "Join the current UNO game", access: "All" },
      { cmd: "/unoleave", desc: "Leave the current UNO lobby", access: "All" },
      { cmd: "/unostart", desc: "Deal cards and start the match", access: "All" },
      { cmd: "/unoopen / /unoclose", desc: "Open or lock the lobby for joins", access: "All" },
      { cmd: "/enduno / /unokill", desc: "End an active UNO game", access: "Admin" },
      { cmd: "/unosettings", desc: "Configure game rules & sticker theme", access: "All" },
      { cmd: "/unostats", desc: "View player UNO statistics", access: "All" },
      { cmd: "/unorules", desc: "Show UNO rules and card info", access: "All" },
      { cmd: "/genunostickers", desc: "Generate/refresh UNO sticker packs", access: "Owner" },
    ],
  },
  {
    id: "games",
    title: "Board, Party & Bot Games",
    badge: "PvP & vs AI",
    summary:
      "Interactive inline-button multiplayer games playable both against friends in Telegram groups and solo against Muichiro AI.",
    highlights: [
      "Zero external webview required—every turn renders smoothly via Telegram callback keyboards",
      "Dedicated solo vs-Muichiro engines for Tic-Tac-Toe, RPS, and Connect 4",
    ],
    commands: [
      { cmd: "/ttt", desc: "Start a PvP Tic-Tac-Toe match", access: "All" },
      { cmd: "/tttbot / /endtttbot", desc: "Play or end Tic-Tac-Toe vs Muichiro", access: "All" },
      { cmd: "/rps / /endrps", desc: "Start or end PvP Rock-Paper-Scissors", access: "All" },
      { cmd: "/rpsbot / /endrpsbot", desc: "Play or end RPS vs Muichiro AI", access: "All" },
      { cmd: "/connect4 / /endconnect4", desc: "Start or end PvP Connect 4", access: "All" },
      { cmd: "/connect4bot / /endconnect4bot", desc: "Play or end Connect 4 vs Muichiro AI", access: "All" },
      { cmd: "/mystery", desc: "Launch a Mystery Word guessing round", access: "All" },
      { cmd: "/guess", desc: "Submit a guess in Mystery Word", access: "All" },
      { cmd: "/reveal", desc: "Reveal the secret word", access: "All" },
    ],
  },
  {
    id: "hunt",
    title: "Demon Slayer Hunt",
    badge: "Collectible RPG",
    summary:
      "Automated periodic character spawns inside groups featuring 13 Demon Slayer character cards, catching mechanics, coins/economy, badges, store, inventory, profiles, and leaderboards.",
    highlights: [
      "13 included character assets: Tanjiro, Nezuko, Zenitsu, Inosuke, Giyu, Muichiro, Rengoku, Shinobu, Tengen, Mitsuri, Obanai, Sanemi & Gyomei",
      "Automatic per-group spawn scheduler registered on message activity",
      "Full progression loop: catch → earn balance → buy store items → equip badges → climb /top5",
    ],
    commands: [
      { cmd: "/g", desc: "Catch / guess the spawned Demon Slayer character", access: "All" },
      { cmd: "/balance", desc: "Check your current coin balance", access: "All" },
      { cmd: "/store", desc: "Browse collectible items & badges", access: "All" },
      { cmd: "/buy", desc: "Purchase an item from the store", access: "All" },
      { cmd: "/inventory", desc: "Inspect caught characters & owned items", access: "All" },
      { cmd: "/equipbadge", desc: "Equip an earned badge on your profile", access: "All" },
      { cmd: "/profile", desc: "Display your Demon Slayer Hunter profile", access: "All" },
      { cmd: "/top5", desc: "Group top 5 hunters leaderboard", access: "All" },
      { cmd: "/huntstats", desc: "View hunt spawn and catch statistics", access: "All" },
      { cmd: "/testhunt", desc: "Trigger a test character spawn", access: "Owner" },
      { cmd: "/startallhunts", desc: "Initialize schedulers across groups", access: "Owner" },
    ],
  },
  {
    id: "utilities",
    title: "Utilities & Owner Control Room",
    badge: "Ops & Control",
    summary:
      "Interactive inline menus, Unicode Font Studio, weather, live diagnostics, broadcast tooling, and a dedicated in-Telegram Owner Control Room with a global maintenance-mode guard.",
    highlights: [
      "Global maintenance gate (_maintenance_guard at handler group -200) pauses non-owner commands cleanly",
      "Live RAM trim, temp-file cleanup, DB counts, reaction toggles, and default AutoPlay control",
      "Built-in sticker reply handler and polished BotCommand menu registered in post_init",
    ],
    commands: [
      { cmd: "/start / /help", desc: "Interactive button-driven inline menu system", access: "All" },
      { cmd: "/font / /fonts", desc: "Stylish Unicode Font Studio converter", access: "All" },
      { cmd: "/weather", desc: "City weather lookup via OpenWeatherMap", access: "All" },
      { cmd: "/ping", desc: "Check latency, uptime & live RAM usage", access: "All" },
      { cmd: "/time", desc: "Show current IST & UTC time", access: "All" },
      { cmd: "/control / /controlroom", desc: "Owner live telemetry, RAM trim & maintenance toggle", access: "Owner" },
      { cmd: "/sendall", desc: "Broadcast message to registered users/groups", access: "Owner" },
      { cmd: "/users", desc: "Inspect total bot user count", access: "Owner" },
      { cmd: "/groups", desc: "Inspect registered group chats", access: "Owner" },
    ],
  },
];

export const BOT_ENDPOINTS = [
  { method: "GET", path: "/health", auth: "Public", desc: "Liveness check independent from Neon outages" },
  { method: "GET", path: "/health/database", auth: "Public", desc: "PostgreSQL connectivity & emergency journal status" },
  { method: "POST", path: "/telegram", auth: "Secret Header", desc: "Telegram webhook receiver (X-Telegram-Bot-Api-Secret-Token)" },
  { method: "GET", path: "/", auth: "Basic Auth", desc: "Muichiro HQ live monitor UI (Music, Activity & App logs)" },
  { method: "GET", path: "/monitor/data", auth: "Basic Auth", desc: "JSON log snapshot, counts & memory telemetry" },
  { method: "GET", path: "/monitor/ram", auth: "Basic Auth", desc: "Current container RAM snapshot" },
  { method: "POST", path: "/monitor/ram/trim", auth: "Owner Only", desc: "Manual GC & metadata/AutoPlay cache trim" },
  { method: "GET", path: "/monitor/export", auth: "Owner Only", desc: "Export monitoring logs as JSON" },
  { method: "POST", path: "/monitor/clear", auth: "Owner Only", desc: "Clear stored SQLite monitoring logs" },
  { method: "GET", path: "/owner", auth: "Owner Only", desc: "Owner HQ command center UI" },
  { method: "GET", path: "/owner/api/overview", auth: "Owner Only", desc: "Pulse score, music intelligence & error detective" },
  { method: "GET/POST", path: "/owner/api/settings", auth: "Owner Only", desc: "Read and update live owner runtime settings" },
  { method: "GET", path: "/owner/api/integrity", auth: "Owner Only", desc: "SQLite monitoring database integrity check" },
  { method: "GET", path: "/owner/api/backup", auth: "Owner Only", desc: "Download SQLite monitoring database backup" },
  { method: "GET", path: "/owner/api/export.csv", auth: "Owner Only", desc: "Export monitoring logs as CSV" },
];

export const BOT_RAM_TUNING = [
  { key: "RAM_LIMIT_MB", value: "512", desc: "Container RAM budget (Render free tier)" },
  { key: "RAM_SOFT_TRIM_MB", value: "300", desc: "Soft cache & GC trim threshold" },
  { key: "RAM_PRELOAD_SKIP_MB", value: "310", desc: "Skips optional preloads under pressure" },
  { key: "RAM_WARN_MB", value: "340", desc: "Warning telemetry trigger" },
  { key: "RAM_CRITICAL_MB", value: "420", desc: "Aggressive reclaim threshold" },
  { key: "MALLOC_ARENA_MAX", value: "2", desc: "Limits glibc arena fragmentation" },
  { key: "MAX_CONCURRENT_DOWNLOADS", value: "1", desc: "Caps parallel media downloads" },
  { key: "MAX_DOWNLOAD_MB", value: "80", desc: "Single media download ceiling" },
  { key: "FFMPEG_THREADS", value: "1", desc: "Prevents CPU/RAM spikes during streaming" },
  { key: "GC_INTERVAL_SECONDS", value: "120", desc: "Periodic CPython garbage collection" },
  { key: "WATCHDOG_PRESSURE_INTERVAL", value: "45", desc: "Memory pressure watchdog cadence" },
  { key: "KEEPALIVE_INTERVAL", value: "600", desc: "Optional free-tier keep-alive ping" },
];

export const BOT_MODULES = [
  { name: "bot.py", desc: "Application builder, handler registration, maintenance gate & post_init menu" },
  { name: "webhook.py", desc: "FastAPI webhook server, Basic Auth Muichiro HQ UI & RAM endpoints" },
  { name: "core/", desc: "Config, Neon PG database, SQLite backup, emergency journal, RAM manager, monitoring & UI polish" },
  { name: "handlers/", desc: "16 modular handlers: menus, moderation, AI chat, solver, translate, tagall, zombies, fonts, control room" },
  { name: "music/", desc: "Annie provider, Groq AutoPlay, downloader, queue, artwork cards, favourites & Pyrogram/py-tgcalls voice" },
  { name: "games/", desc: "Inline UNO (4 themes), Tic-Tac-Toe, RPS, Connect 4 (PvP & vs Muichiro AI)" },
  { name: "features/", desc: "Demon Slayer Hunt spawn engine, 13 characters, store, badges & leaderboards" },
  { name: "event_handlers/", desc: "Welcome card renderer & group membership event hooks" },
  { name: "dashboard/", desc: "Owner HQ UI & API routes (pulse score, integrity, backups, CSV export)" },
  { name: "prompts/", desc: "AI system prompts, personalities, moods & blocked-word filter" },
  { name: "assets/", desc: "Start banner/video, mist music & welcome templates, 13 Demon Slayer cards" },
  { name: "Dockerfile + render.yaml", desc: "Python 3.13-slim container with FFmpeg, fonts & 512 MB blueprint" },
];
