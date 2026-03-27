# ARCANUM v1.0.0

> A terminal-native news aggregation & learning platform for offensive security practitioners, systems engineers, and competitive programmers.

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ARCANUM v1.0.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  [OK] 10 feed categories
  [OK] 90+ curated learning tips
  [OK] Real-time RSS aggregation
  [OK] Terminal-hacker aesthetic
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## Features

### 📡 Live Feed Aggregation
- **10 categories**: AI, CVE, Hacking Tools, Cybersecurity, Programming, Linux/Systems, Exploitation, Big Tech, Jobs, Competitive Programming
- **20+ sources**: MIT Technology Review, Google AI Blog, Krebs on Security, The Hacker News, Schneier, SANS, NVD NIST, HN Algolia, Arbeitnow, Remotive, and more
- **Smart caching**: 15-minute TTL for RSS, 30-minute TTL for API sources
- **Resilient**: Graceful fallback to stale cache if sources are down

### ⚡ Tips & Tricks
- **90+ actionable tips** across 9 learning paths:
  - 🐧 Linux Mastery
  - ⌨️ Emacs
  - 🔤 Vim/Neovim
  - 🔧 Cyber Tools
  - 💻 Programming
  - 🏆 Competitive Programming
  - 🧠 Problem Solving
  - 🏗️ SWE Practices
  - 🎯 Interview Cracking
- **Daily tip rotation** — a new tip every day, deterministically selected
- **Copyable commands** — one-click copy for terminal commands

### ★ Vault (Bookmarks)
- Save articles and tips to your personal vault
- Filter by articles or tips
- Export all bookmarks as JSON
- Persistent via `localStorage`

### ⚙ Settings
- Toggle visible categories
- Auto-refresh intervals (off / 15m / 30m / 1hr)
- Font size control (small / medium / large)
- Clear cache and reset data

## Architecture

```
arcanum/
├── arcanum-server/          # Express.js backend
│   ├── server.js            # Express server + boot banner
│   ├── config/sources.js    # Master feed source configuration
│   ├── services/
│   │   ├── rssService.js    # RSS fetch + parse + caching
│   │   ├── hnService.js     # Hacker News Algolia API
│   │   ├── cveService.js    # NVD NIST API 2.0
│   │   └── jobsService.js   # Multi-source job aggregation
│   └── routes/feed.js       # API routes
│
├── arcanum-web/             # React + TailwindCSS frontend
│   ├── src/
│   │   ├── components/      # UI components (FeedCard, TipCard, etc.)
│   │   ├── pages/           # Feed, Tips, Vault, Settings
│   │   ├── hooks/           # useFeed, useBookmarks, useDailyTip
│   │   ├── utils/           # categoryConfig, timeAgo
│   │   ├── data/tips.json   # 90+ curated tips
│   │   └── index.css        # Tailwind v4 design system
│   └── vite.config.js       # Vite + proxy config
│
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone
git clone https://github.com/PhantomAxis/arcanum.git
cd arcanum

# Backend
cd arcanum-server
npm install

# Frontend
cd ../arcanum-web
npm install
```

### Running

```bash
# Terminal 1 — Backend (port 3001)
cd arcanum-server
node server.js

# Terminal 2 — Frontend (port 5173)
cd arcanum-web
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/categories` | List available categories |
| `GET` | `/api/feed/:category` | Fetch feed for category |
| `GET` | `/api/feed/:category?page=2` | Paginated feed |
| `GET` | `/api/feed/:category/refresh` | Force cache refresh |
| `GET` | `/api/cache/stats` | Cache statistics |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TailwindCSS v4, React Router 7 |
| Backend | Express 5, rss-parser, node-fetch |
| Build | Vite 8 |
| Font | JetBrains Mono, IBM Plex Mono |
| Theme | Terminal-hacker (phosphor green on dark slate) |

## Design Philosophy

Arcanum is built with a **"comfortable dark"** terminal aesthetic — not pitch-black or painfully bright, but tuned for extended reading sessions at 2am. The design draws from:

- **CRT phosphor green** (`#00ff41`) for primary accents
- **Slate void** (`#0f1117`) as the base background
- **Subtle scanline overlay** for that retro CRT feel
- **JetBrains Mono** for that authentic terminal typography
- **Minimal animations** — fade-ins, glow pulses, and a boot sequence

## Built by

**PhantomAxis** — Offensive security practitioner, systems engineer, competitive programmer.

---

```
> arcanum --exit
[SYS] Session terminated.
[SYS] Stay curious. Stay dangerous.
```
