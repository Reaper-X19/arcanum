# PHANTOM FEED — Master Build Prompt
## For Claude Opus (Antigravity Environment / Direct File Access)

---

## WHAT YOU ARE BUILDING

You are building **Phantom Feed** — a full-stack, mobile-first news aggregation and daily tips platform for offensive security practitioners, systems engineers, and competitive programmers. This is not a prototype. This is a production-grade application with real RSS/API data fetching, a dark terminal aesthetic, and a rich multi-category content architecture.

You will build **two deliverables**:
1. A **React web app** (Vite + React + TailwindCSS or CSS Modules)
2. A **React Native app** (Expo) that mirrors the web app's features on iOS/Android

Both share the same core logic and data layer. Build them in sequence: web app first, then React Native.

---

## AESTHETIC DIRECTION — NON-NEGOTIABLE

**Terminal hacker dark theme.** This is the soul of the entire UI. Every design decision must serve this aesthetic.

- Background: near-black (`#0a0a0a` or `#0d0f0d`)
- Primary accent: phosphor green (`#00ff41` or `#39ff14`)
- Secondary accent: cyan (`#00d4ff`)
- Danger/alert accent: red (`#ff3131`)
- Warning: amber (`#ffaa00`)
- Typography: `JetBrains Mono` or `Fira Code` for all headings and category labels. `IBM Plex Mono` for body/article previews.
- All text: monospace or near-monospace. No rounded sans-serif fonts anywhere.
- Borders: 1px solid with low-opacity green (`rgba(0,255,65,0.15)`) for cards, `rgba(0,255,65,0.4)` for active/hover states
- Cursor: custom blinking block cursor `▮` on focused inputs
- Scrollbars: thin, green, styled
- Cards: no border-radius > 4px. Sharp edges. Feels like a terminal window.
- Animations: scanline overlay (subtle CSS animation), text "boot up" on first load (typewriter effect for app title), green matrix-rain easter egg on long press/hover of logo
- Category tags: look like terminal flags (`[ZERO-DAY]`, `[AI]`, `[EXPLOIT]`)
- Timestamps: always shown as relative (`2h ago`, `14m ago`) + absolute on hover
- Unread indicator: blinking green dot `●` (CSS animation: blink)

---

## CONTENT CATEGORIES

Build exactly **10 content tabs/sections** plus 1 special Tips module:

| Tab ID | Label | Terminal Tag | Feed Sources |
|--------|-------|-------------|--------------|
| 1 | AI News | `[AI]` | RSS: Hugging Face blog, The Rundown AI, MIT Tech Review AI, VentureBeat AI |
| 2 | Zero-days & CVEs | `[CVE]` | RSS: NVD NIST CVE feed, Bleeping Computer, The Hacker News, Exploit-DB |
| 3 | New Hacking Tools | `[TOOL]` | RSS: Kali Linux blog, GitHub trending (security), Offensive Security, PortSwigger research |
| 4 | General Cybersecurity | `[SEC]` | RSS: Krebs on Security, Dark Reading, SANS Internet Stormcast, Threatpost |
| 5 | Programming & Engineering | `[DEV]` | RSS: Hacker News (HN Algolia API), Lobsters, The Pragmatic Engineer |
| 6 | Linux & Systems | `[SYS]` | RSS: LWN.net, Phoronix, Linux Weekly News, ArchLinux news |
| 7 | Security & Exploitation | `[XPLOIT]` | RSS: Project Zero blog, OffSec blog, Trail of Bits, Phrack (archive) |
| 8 | Big Tech Updates | `[TECH]` | RSS: Google blog, Meta engineering, AWS news, OpenAI blog |
| 9 | Jobs & Internships | `[JOBS]` | API: Hacker News "Who's Hiring" thread scrape, LinkedIn (via RapidAPI), Indeed (scrape or API) |
| 10 | Competitive Programming | `[CP]` | RSS: Codeforces blog, Competitive Programming subreddit, USACO news |

---

## TIPS & TRICKS MODULE — SPECIAL SECTION

This is a **separate, dedicated screen/page** — not a tab in the main feed. Accessible from the bottom nav or sidebar.

### Structure:
**Daily Tip Card** (top, prominent):
- One new tip surfaces every 24 hours
- Tip has a category badge, title, and 2–4 line explanation
- "Copy command" button if the tip includes a terminal command
- "Save to vault" button (local storage)

**Explore Paths** (below the daily tip):
Build collapsible path cards for each of the following learning tracks. Each path card contains 5–10 bite-sized tips, commands, or concepts that rotate weekly:

| Path | Icon/Tag | Sample Content |
|------|----------|----------------|
| Linux Mastery | `[LINUX]` | fd, ripgrep, tmux sessions, /proc filesystem, strace, lsof |
| Emacs | `[EMACS]` | Evil mode, org-mode, Magit, buffer management, macros |
| Vim/Neovim | `[VIM]` | motions, registers, macros, LSP setup, Telescope, lazy.nvim |
| Cyber Tools | `[TOOLS]` | nmap flags, Burp Suite tips, sqlmap usage, ffuf wordlists |
| Programming | `[PROG]` | design patterns, clean code principles, profiling, debugging |
| Competitive Programming | `[CP]` | segment trees, DP patterns, graph templates, time complexity tricks |
| Problem Solving | `[PS]` | mental models, rubber duck method, decomposition frameworks |
| SWE Practices | `[SWE]` | code review culture, git hygiene, CI/CD, system design patterns |
| Interview Cracking | `[INTERVIEW]` | STAR method, behavioral Qs, LC patterns, mock interview cadence |

All tip content is **hardcoded as a large static JSON dataset** (you will generate this yourself — 10 tips per path minimum at build time). Tips rotate via a deterministic day-of-year seed so the same tip shows on the same day every year.

---

## TECHNICAL ARCHITECTURE

### Web App Stack
```
phantom-feed-web/
├── src/
│   ├── components/
│   │   ├── FeedCard.jsx          # Article card component
│   │   ├── CategoryTab.jsx       # Terminal-styled tab
│   │   ├── TipCard.jsx           # Daily tip display
│   │   ├── PathCard.jsx          # Learning path collapsible
│   │   ├── BootScreen.jsx        # Typewriter boot animation
│   │   └── ScanlineOverlay.jsx   # CSS scanline effect
│   ├── hooks/
│   │   ├── useFeed.js            # RSS fetch + parse + cache
│   │   ├── useDailyTip.js        # Deterministic tip rotation
│   │   └── useBookmarks.js       # LocalStorage bookmarks
│   ├── data/
│   │   └── tips.json             # Static tip dataset (you generate this)
│   ├── utils/
│   │   ├── rssParser.js          # RSS XML → JS objects
│   │   ├── timeAgo.js            # Relative timestamps
│   │   └── categoryConfig.js     # Feed source URLs + metadata
│   ├── pages/
│   │   ├── Feed.jsx              # Main news feed page
│   │   └── Tips.jsx              # Tips & Tricks page
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

### RSS Fetching Strategy
Use a **CORS proxy** to fetch RSS feeds client-side:
```javascript
const PROXY = 'https://api.rss2json.com/v1/api.json?rss_url='
// OR use allorigins: https://api.allorigins.win/get?url=
```
Alternatively, build a minimal Express/Node backend (`/api/feed?category=ai`) that fetches and caches RSS on the server, returning clean JSON. **Prefer the backend approach** for production reliability.

If building with a backend:
```
phantom-feed-server/
├── server.js           # Express app
├── routes/
│   └── feed.js         # /api/feed/:category
├── services/
│   └── rssService.js   # Fetch + parse + 15min cache
└── package.json
```

Use `node-fetch` + `rss-parser` npm packages. Cache feeds in memory with a 15-minute TTL.

### React Native Stack (Expo)
```
phantom-feed-rn/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx         # Feed tab
│   │   └── tips.tsx          # Tips tab
│   └── _layout.tsx
├── components/
│   ├── FeedCard.tsx
│   ├── TipCard.tsx
│   └── PathCard.tsx
├── hooks/
│   ├── useFeed.ts
│   └── useDailyTip.ts
├── data/
│   └── tips.json
├── constants/
│   └── theme.ts              # All colors, fonts, spacing
└── package.json
```

Use **Expo Router** for navigation. Fonts via `expo-google-fonts` (`JetBrains Mono`). Bottom tab navigator with 3 tabs: Feed, Tips, Saved.

---

## CORE FEATURES — IMPLEMENT ALL OF THEM

### Feed Screen
- [ ] Category tabs horizontally scrollable at top — terminal style (`[AI]`, `[CVE]`, etc.)
- [ ] Each tab fetches its configured RSS sources
- [ ] Articles rendered as cards: title, source, timestamp, category tag, excerpt (2 lines)
- [ ] Pull-to-refresh (React Native) / refresh button (web)
- [ ] Bookmark/save article to local storage
- [ ] Open article in browser (web: new tab, RN: in-app browser via `expo-web-browser`)
- [ ] Loading state: terminal-style "FETCHING FEED..." with blinking cursor
- [ ] Error state: `[ERR] FEED UNAVAILABLE — RETRYING...` with retry button
- [ ] Search bar: filters current tab's articles by title/excerpt

### Tips Screen
- [ ] Daily tip card at top — prominent, full-width
- [ ] 9 learning path cards below, each collapsible
- [ ] Each path shows 3 tips at a time with "load more" button
- [ ] Tips include: title, body, optional command block (monospace, copyable)
- [ ] "Save tip" to bookmarks
- [ ] Tip of the day changes at midnight (deterministic by day-of-year)

### Saved/Vault Screen
- [ ] All bookmarked articles and tips in one place
- [ ] Grouped by type (Article vs Tip) and by category
- [ ] Delete individual items or clear all

### Settings (accessible from header menu)
- [ ] Toggle which categories are visible
- [ ] Toggle auto-refresh interval (off / 15min / 30min / 1hr)
- [ ] Font size adjustment (small / medium / large)
- [ ] Export vault as JSON

---

## PERFORMANCE & UX REQUIREMENTS

- First contentful paint < 2s (use skeleton loading cards — terminal-themed: `████░░░░ LOADING...`)
- Virtualized lists on React Native (use `FlashList` from `@shopify/flash-list`)
- Web: use `react-window` or native scroll with pagination (load 20 articles, "load more" at bottom)
- Feed data cached in localStorage (web) / AsyncStorage (RN) with 15min TTL
- No unnecessary re-fetches — check cache before hitting API

---

## TIPS JSON — GENERATE THIS YOURSELF

When you build `tips.json`, generate it inline during the build. It must contain:
- Minimum 10 tips per path (9 paths = 90+ tips total)
- Each tip: `{ id, path, title, body, command?: string, tags: string[] }`
- Tips must be **genuinely useful and accurate** — not placeholder text
- Linux tips should include real commands. Vim tips should include real keybindings. Interview tips should include real patterns.

---

## BOOT SEQUENCE ANIMATION (Web)

On first load, show a full-screen boot terminal animation (1.5–2 seconds) before revealing the app:

```
PHANTOM FEED v1.0.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[OK] Loading threat intelligence feeds...
[OK] Initializing CVE scanner...
[OK] Connecting to AI news aggregator...
[OK] Decrypting tip vault...
[OK] All systems nominal.

> LAUNCHING INTERFACE... ▮
```

Each line types out sequentially. Then fades to the main app. Can be dismissed early by pressing any key.

---

## WHAT TO BUILD FIRST — SEQUENCE

1. **Set up Vite + React project** with all dependencies
2. **Build theme/CSS** — all terminal variables, fonts, scanline overlay
3. **Build `categoryConfig.js`** with all 10 feed source URLs
4. **Build RSS fetching service** (backend or CORS proxy approach)
5. **Build `FeedCard` component** — article card in terminal style
6. **Build `Feed` page** with working category tabs + real data
7. **Generate `tips.json`** with all 90+ tips
8. **Build `Tips` page** with daily tip + path cards
9. **Build boot animation**
10. **Build Saved/Vault screen**
11. **Polish: search, settings, error states, loading skeletons**
12. **Then repeat steps for React Native (Expo)**

---

## FINAL QUALITY CHECKS BEFORE HANDING OFF

- [ ] All 10 feed categories fetch real data
- [ ] Tips module has 90+ real, accurate tips
- [ ] Boot animation works and can be dismissed
- [ ] Bookmarks persist across sessions
- [ ] App works on mobile screen sizes (375px min width)
- [ ] No placeholder/lorem ipsum text anywhere
- [ ] Terminal aesthetic is consistent across every screen
- [ ] React Native app builds and runs on both iOS and Android simulators
- [ ] README.md documents how to run both apps and configure feed sources

---

## PERSONA / NORTH STAR

The person using this app is a security researcher and systems engineer who lives in the terminal. They do not want a colorful news app with rounded cards and Google fonts. They want something that feels like a custom tool they built themselves — functional, fast, information-dense, and aesthetically coherent with their workspace. Every design and implementation decision should serve this user.

**Build it like it belongs in their dotfiles.**
