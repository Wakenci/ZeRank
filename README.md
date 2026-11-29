# ZeRank — standalone static web app

From zero to rank. Start at G.

This is a **static, no-build, no-server** version of ZeRank. Open `index.html`
directly or deploy it on Vercel as a static site. All data is stored in the
browser's `localStorage` (`zerank_standalone_v1`).

## What is inside

- Dark theme, English / Bahasa Indonesia toggle (class and stat names stay English)
- Login / register with email + password (prototype only — a simple local hash,
  never real security; do not reuse a real password)
- Remember Me (on by default): 90-day session, extended on each visit;
  off = 24-hour session. Logout in Profile.
- Onboarding: 8-question class quiz → Scholar / Athlete / Diplomat / Creator /
  Strategist / Builder / Seeker / Founder; 12-question placement quiz →
  starting XP per stat
- 6 stats: Strength, Endurance, Knowledge, Focus, Discipline, Charisma.
  Each stat has rank G–EX; overall rank = total of all stats
- Rank colours: G grey, F bronze, E green, D teal, C blue, B purple, A pink,
  S–SSS gold, EX animated chromatic hologram, locked behind an exam.
  Tap any rank to open the rank ladder (current position, XP to next rank, locked EX)
- 52 quests, tiered by rank and class. Higher rank = harder quests; lower
  quests are always available. Class-specific quests (e.g. Endurance for
  Scholar differs from Athlete) plus "Think like another class" cross-class quests
- Quest timers matching the activity, only 1 active quest at a time, XP awarded
  automatically when the timer ends. Early finish needs 2 warnings
- Streak + XP decay 3% per day after 2 inactive days (applied on load)
- Classes page with minimalist logos, recommendations, class-change warning —
  except returning to your origin class (from the quiz), which shows the
  motivational dialog "Kembali ke jalan yang sebenarnya"
- Friends tab (5th tab): add a friend by email, accept/decline, shared streak
  that grows when both complete a quest on the same day, chat per friend with
  unread badges, removing a friend deletes the chat
- Streak flame evolution at days 1, 10, 30, 50, 100, 500, 1000 — growing and
  hotter like real fire. Names are the same in every language:
  Ignis (1), Pyra (10), Solaris (30), Nova (50), Astra (100), Vega (500),
  Aeternum (1000). The evolution gallery previews future forms as locked silhouettes
- Tutorial for new users (5 steps, skippable, replayable from Profile)
- Responsive: phone/Android = top sticky tab bar (not covered by app UI);
  desktop = bottom tab bar + wider two-column layout

## Important limitation — friends

In this static version, **friends and chat only work between accounts
registered on the same device / browser**, because accounts live in that
browser's localStorage. A friend on another phone cannot see your account
yet. Cross-device friends need a backend (Supabase / Firebase) as a later step.
Everything else — login, quizzes, quests, timers, streaks, ranks — works
per account on any device where you register.

This static version does **not** carry over progress from the Muse prototype.
Every account here starts fresh with the quizzes.

## Upload to GitHub (web, no git needed)

1. Go to your repo: `github.com/Wakenci/zerank` (account Wakenci)
2. Click **Add file → Upload files**
3. Drag in all files from this folder: `index.html`, `app.js`, `styles.css`,
   `manifest.json`, `vercel.json`, `icon.svg`, `README.md`
   (or upload `zerank-web.zip` — but GitHub web upload works best with the
   files themselves, not the zip)
4. Click **Commit changes**

## Deploy on Vercel

1. Go to `vercel.com` → your team WAKENCI → **Add New → Project**
2. **Import Git Repository** → choose **GitHub** → select `Wakenci/zerank`
3. Framework Preset: **Other** (no build step — this is plain HTML/CSS/JS)
4. Leave Build Command and Output Directory empty / as default for a static site
5. Click **Deploy**
6. Vercel gives you a link like `https://zerank.vercel.app` — share that link.
   Every push to GitHub redeploys automatically.

## Test locally

```bash
cd zerank-web
python3 -m http.server 8000
# open http://localhost:8000
```

Register two accounts in the same browser (log out, register the second one
with a different email), add each other as friends, and complete a quest on
both accounts on the same day to see the shared streak grow.
