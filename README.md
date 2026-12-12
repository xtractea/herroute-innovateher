# 🛡️ HerRoute — Safer routes home for women & girls

**InnovateHER Hackathon: Girls Who Code · Safety & Accessibility track**

Maps optimise for the fastest way home. **HerRoute optimises for the safest** —
well-lit streets, people around, open shops, help nearby — then watches over the
trip with a check-in timer.

> Globally, about **1 in 3 women** have experienced physical and/or sexual
> violence in their lifetime (WHO 2023 estimates). Feeling safe on the walk home
> should not depend on luck, memory, or taking the long way alone.
> Source: [WHO](https://www.who.int/news/item/09-03-2021-devastatingly-pervasive-1-in-3-women-globally-experience-violence/)

**▶ Live demo: https://xtractea.github.io/herroute-innovateher/**

![HerRoute home screen](screenshots/01-home.png)

## What it does

1. **Safer-route planning** — Every street segment in the neighbourhood graph
   carries safety attributes: street lighting, footfall & open businesses, and
   CCTV / staffed places nearby. A Dijkstra router trades walking minutes
   against risk using *your* weights (lighting / people / speed sliders) and
   time of day (day / evening / late night — footfall and lighting decay after
   dark). You get three comparable options — *your safer route*, *fastest*, and
   *safest possible* — each with a 0–100 safety score and a breakdown.
   In the demo, the fastest route home (through the park and underpass) scores
   **39/100**; two extra minutes via the library, night market and mall scores
   **79/100** (evening) / **63/100** late at night.
2. **Step-by-step guidance** — Each leg is annotated: 💡 well-lit, 👥 busy &
   open, 📷 CCTV/staffed, or ⚠️ dim/quiet stretch — stay alert.
3. **Check-in timer** — Start it when you set off; if you don't tap
   “✓ I'm safe” before the expected arrival, it escalates. (Demo: on-device
   only. Production would message a chosen contact with your route.)
4. **Community hazard reports** — Broken street light, isolated stretch,
   harassment hotspot, blocked pavement. Reports need no account, are stored
   on-device (`localStorage`), and immediately lower that area's safety score
   so the next route avoids it.
5. **Help, one tap away** — 110 (police, Taiwan), 113 (24h protection hotline,
   Taiwan), 112 (emergency, most countries), UN Women resources.
6. **Accessible by default** — English / 繁體中文 toggle, high-contrast mode,
   large-text mode, keyboard focus states, ARIA live regions for the timer.

## How to run

No build step, no dependencies, no API keys, no accounts, no tracking.

```bash
git clone https://github.com/xtractea/herroute-innovateher.git
cd herroute-innovateher
# open index.html in any browser, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## How it's built

- **Vanilla HTML/CSS/JavaScript** in a single `index.html` (~27 KB) — works
  offline, on low-end phones, and anywhere static files can be hosted.
- **Routing**: Dijkstra over a weighted graph; edge cost =
  `minutes × (0.4 + speedWeight) + risk × minutes × (lightWeight + peopleWeight) / 4`,
  where `risk` derives from the segment's lighting/people/help scores and is
  adjusted for time of day and community hazard reports.
- **Map**: hand-drawn inline SVG (no map tiles, no third-party requests).
- **Demo video**: `video/capture.mjs` records a captioned screen capture via
  the Chrome DevTools Protocol; frames are encoded with ffmpeg. No face, no
  voice — captions only.

## Honest limitations

- The neighbourhood is a **demo dataset** (11 places, 18 segments with
  hand-assigned safety attributes), clearly labelled in the UI. The routing
  engine is real; production would ingest open city data (street-light
  inventories, business hours, transit stops) and moderated community reports.
- A safety score is **guidance, not a guarantee**. HerRoute never replaces
  emergency services.
- The check-in escalation and hazard sharing are on-device in the demo; a
  production version needs a privacy-first backend (opt-in contacts, coarse
  location, report moderation) designed with women's-safety organisations.

## What's next

- Plug in real open data for one pilot city (Taipei) and validate scores with
  local women's groups.
- Opt-in trusted-contact check-in with end-to-end encrypted route sharing.
- “Walk with me” live audio check-ins and safe-place (便利商店 / police station)
  waypoints.
- School & dorm partnerships: pre-planned safer routes for new students.

## Acknowledgements

Built for the InnovateHER Hackathon. AI coding assistance was used during
development, as permitted by the hackathon rules. Statistics: WHO. No paid
APIs, libraries, or assets were used.

## License

MIT — see [LICENSE](LICENSE).
