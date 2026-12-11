<p align="center">
  <img src="docs/hero.svg" alt="rise — your study management buddy" width="100%">
</p>

<h3 align="center">You don't need more motivation. You need a study management buddy who shows up every morning — and tells you the truth.</h3>

<p align="center">
  <a href="https://10xonkar.github.io/rise/"><b>🌱 Meet your study buddy →</b></a>
  &nbsp;·&nbsp; installable PWA &nbsp;·&nbsp; phone + desktop &nbsp;·&nbsp; your data stays in <i>your</i> Google account
</p>

---

## Meet rise

**rise** is the study management buddy that never forgets, never gets tired and never lets you off easy.
Give it your big exam goal — say, *GATE CS & DA* — and every day it hands you **today's mission**, puts it on your **Google Calendar** around your real life, and keeps **one honest streak** that only grows when you actually did the work.

## A day with your study buddy

| ☀️ Morning | 🌿 During the day | 🌙 Night |
|---|---|---|
| *"Here's today."* One mission is waiting, already sized to the hours you really have. | *"Time to start."* Study blocks sit in your calendar between your meetings, with a 5-min nudge before each one. | *"How did it go?"* Tick the non-negotiables, log your hours. Your streak grows — or rise tells you exactly how much is left to save it. |

## What your study buddy does for you

- **🗓️ Plans your day** — sizes a daily mission to the hours you have and fits every block around your existing Google Calendar events. Zero overlaps, re-planned when your day changes.
- **🗺️ Knows the road ahead** — a four-phase roadmap, *Cover → Drill → Mock → Taper*, counted back from exam day. It switches phase on its own, so you always study the right way at the right time.
- **🌱 Keeps you honest** — one streak, no cheating. A day counts only when you log it **and** hit at least half your study target.
- **🎯 Shows you the truth** — tap the streak and see your goal dashboard: syllabus covered, subject readiness, hours this week, plan completion, accuracy, and whether you're **ahead or behind pace**.
- **✅ Remembers the small things** — one checklist of daily non-negotiables, in one place.
- **📊 Respects your data** — Google Sheets is the database. No server, no lock-in, every row belongs to you.
- **📱 Goes everywhere with you** — install it on phone or desktop; it opens like a native app and works offline.

## Try it without signing in

The [live site](https://10xonkar.github.io/rise/) is a hands-on tour:

- ⏳ a live countdown to exam day
- 🎚️ drag a slider and watch your day get planned — tap tasks to finish them
- 🌳 tap the days you showed up and watch a seedling grow into a forest
- 🗺️ tap through the roadmap — it shows where you are right now

<p align="center"><img src="docs/landing.jpg" alt="rise landing page" width="720"></p>

## Design

A living landscape — sunrise, rolling hills, fireflies and drifting leaves that react to your scroll and cursor. Fresh nature gradient (`#fde047 → #a3e635 → #34d399`) on deep forest green (`#06140f`), glass cards with a light edge, **Space Grotesk** headings and **Inter** body text. Built to feel happy at 6 am and calm at midnight. The app itself lives at [`/app`](https://10xonkar.github.io/rise/app/).

## Under the hood

Vanilla JS, no framework, no build step · Google OAuth (client-side, public client ID only — no secrets in the frontend) · Google Sheets + Calendar + Tasks APIs · service worker (network-first) · GitHub Pages.

## Licence

**© 2026 Onkar Patil (10xOnkar). All rights reserved.** You may use the hosted app. You may **not** copy, modify, redistribute or reuse this code or design without written permission. See [LICENSE](LICENSE).
