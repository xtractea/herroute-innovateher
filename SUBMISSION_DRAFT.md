# InnovateHER Submission Draft — HerRoute

**Hackathon:** InnovateHER Hackathon: Girls Who Code
**Devpost:** https://hackathon-girls-who-code.devpost.com/
**Rules verified 2026-12-12:** https://hackathon-girls-who-code.devpost.com/rules
- Eligibility: “open to everyone, regardless of age, gender, location, or coding
  experience”; free; individually or teams up to four; students and
  non-students welcome; anywhere in the world; all genders welcome.
  → An adult solo entrant from Taiwan is eligible.
- Deadline (rules page): **December 13, 2026, 11:59 PM PST**
  = **2026-12-14 15:59 Asia/Taipei**.
  ⚠️ The Devpost schedule tab separately lists submissions ending
  December 13 at 2:00 PM PST (= 2026-12-14 06:00 Taipei). Treat **06:00 Taipei
  on 12/14 as the safe deadline** and submit well before it.
- Required: project title + description, 2–3 min demo video, source-code link
  (GitHub preferred), ≥1 screenshot, challenge track. Open-source libraries,
  APIs and AI tools allowed if acknowledged.
- Prizes: recognition on the Devpost page (Best Overall / Most Innovative /
  Best Social Impact / Best Beginner); no cash stated.
- Judging: Innovation 25% · Social Impact 25% · Technical Implementation 25% ·
  Presentation 25%.

---

## Project name
HerRoute

## Tagline (elevator pitch)
Maps optimise for the fastest way home — HerRoute optimises for the safest,
with well-lit streets, people around, help nearby, and a check-in timer that
watches over the trip.

## Track
Safety & Accessibility

## Inspiration
Globally, about 1 in 3 women have experienced physical and/or sexual violence
in their lifetime (WHO 2023 estimates). Yet every maps app still answers only
one question: “what's fastest?” For a girl walking home from school, a student
leaving the library late, or a woman coming off a night shift, the fastest
route is often the darkest and emptiest one — through the park, under the
underpass. Women already do this safety maths in their heads every day.
HerRoute does it for them, out loud, with data.

## What it does
HerRoute scores every street segment for lighting, footfall & open businesses,
and CCTV/staffed places nearby, then routes with Dijkstra using *your*
priorities (lighting / people / speed sliders) and time of day — scores decay
after dark, because a busy market street at 7 pm is not the same street at
1 am. You compare three options side by side (your safer route / fastest /
safest possible) with 0–100 safety scores and breakdowns. In our demo
neighbourhood, the fastest route home late at night scores 25/100; a route two
minutes longer via the library, night market and mall scores 63/100. Each step
is annotated (well-lit, busy & open, CCTV — or a warning where it's dim and
quiet). A check-in timer watches the trip: no “✓ I'm safe” tap by the expected
arrival and it escalates. Community hazard reports (broken street light,
harassment hotspot, isolated stretch) need no account and immediately lower
that area's score so the next girl's route avoids it. Emergency numbers
(110 / 113 / 112) and UN Women resources are one tap away. The UI switches
between English and Traditional Chinese and offers high-contrast and
large-text modes.

## How we built it
Vanilla HTML/CSS/JavaScript in a single ~27 KB `index.html` — no build step, no
dependencies, no API keys, no accounts, no tracking, works offline on low-end
phones. The router is Dijkstra over a weighted graph where edge cost trades
walking minutes against risk derived from segment safety attributes, adjusted
for time of day and hazard reports. The map is hand-drawn inline SVG (no tile
servers, no third-party requests). Hazard reports persist in `localStorage`.
The demo video is a captioned screen capture recorded via the Chrome DevTools
Protocol and encoded with ffmpeg — no face or voice needed. AI coding
assistance was used during development, as the rules permit.

## Challenges we ran into
- **Honesty vs. demo data:** we had no real street-safety dataset, so we built
  a clearly-labelled demo neighbourhood and made the *engine* real — the same
  code ingests open city data unchanged. The UI says this plainly; a safety
  score must never pretend to be a guarantee.
- **Cost-function tuning:** naive weights either always picked the fastest
  route or absurd detours. We normalised risk per minute so safety detours stay
  proportional, and made time-of-day decay strong enough that late-night
  routing visibly changes.
- **Privacy:** safety tools can become surveillance tools. We kept everything
  on-device — no accounts, no location leaves the phone in the demo — and
  designed the production check-in around opt-in contacts.

## Accomplishments that we're proud of
- A working safety-aware router that produces a genuinely different, explainable
  answer from a fastest-route router (25/100 vs 63/100 late at night, +2 min).
- Community reporting that feeds straight back into routing — the map gets
  safer for the next person, no account required.
- Accessibility and localisation (EN/繁體中文, high contrast, large text) built
  in from the start, not bolted on.
- Zero-cost, zero-dependency, offline-capable: anyone can host or fork it.

## What we learned
Safety is a routing objective, not a feature — once lighting, footfall and help
are edge weights, the “right” route changes completely. We also learned how
much design restraint safety tech needs: scores must be presented as guidance
with visible reasoning (the per-step tags), never as a promise.

## What's next for HerRoute
- Pilot with real open data for one city (Taipei: street-light inventory,
  business hours, transit, convenience-store safe points) and validate scores
  with local women's groups.
- Opt-in trusted-contact check-in with end-to-end encrypted route sharing.
- Moderated, privacy-preserving hazard reporting across users.
- School/dorm partnerships: pre-planned safer routes for new students.
- “Walk with me” live check-ins for the last stretch home.

## Built with
`html` `css` `javascript` `svg` `dijkstra-algorithm` `localstorage`
`chrome-devtools-protocol` `ffmpeg`

## Links
- Live demo: https://xtractea.github.io/herroute-innovateher/
- Source code: https://github.com/xtractea/herroute-innovateher
- Demo video: *(upload `video/herroute-demo.mp4` to YouTube as unlisted, then
  paste the link here and into Devpost)*
- Screenshots: `screenshots/01-home.png` in the repo (upload to Devpost gallery)

## Acknowledgements (required by rules)
AI coding assistance was used. Statistics from WHO. No paid APIs, libraries or
assets. Demo neighbourhood data is synthetic and labelled as such in the app.

---

## Demo video script (2–3 min, screen recording + captions, no face/voice)

Already recorded locally: `video/herroute-demo.mp4` (2:25, captions burned
in, produced by `video/capture.mjs` + ffmpeg). Scene-by-scene script:

| Time | On screen | Caption |
|---|---|---|
| 0:00 | Home screen | HerRoute — maps optimise for the fastest way home. HerRoute optimises for the safest. |
| 0:11 | “1 in 3” stat card | 1 in 3 women worldwide have experienced physical and/or sexual violence (WHO). The walk home should not depend on luck. |
| 0:22 | Pick Girls' School → Home, tap 🌙 Late night | Plan a route: Girls' School to Home, travelling late at night. |
| 0:33 | Move speed slider down | You decide what matters: street lighting, people and open shops, or speed. |
| 0:43 | Map with highlighted route | HerRoute scores every street segment and routes with Dijkstra — safety, not just distance. |
| 0:54 | Route comparison cards | Late at night your safer route scores 63/100. The fastest route cuts through the park and underpass: just 25/100. |
| 1:06 | Click fastest card | Two extra minutes buys well-lit streets, open shops and help nearby. |
| 1:16 | Step-by-step list | Every step explains why: well-lit, busy, CCTV — or a warning where it is dim and quiet. |
| 1:27 | Start check-in timer | Start the check-in timer when you set off. No check-in in time means escalation to your contact. |
| 1:39 | Tap “✓ I'm safe” | Arrived? One tap: I'm safe. Nothing leaves your device in this demo. |
| 1:48 | Hazard report form | See a broken street light or a harassment hotspot? Report it — no account needed. |
| 1:58 | Submit report, scores update | Reports instantly lower that area's safety score, so the next girl's route avoids it. |
| 2:09 | Switch to 繁體中文 | Built for everyone: Traditional Chinese and English, high contrast, large text. |
| 2:19 | Help section (110/113/112) | And if you need help now, emergency numbers are one tap away. HerRoute — get home safe. |

## Remaining steps to submit (top-level / user)
1. Upload `video/herroute-demo.mp4` to YouTube (**unlisted** is fine) — needs
   the user's Google/YouTube account; copy the video URL.
2. On Devpost (account `xtractea`): join the hackathon if not joined, create
   project “HerRoute”, paste the fields above, select track
   **Safety & Accessibility**, add built-with tags, repo link, video URL, and
   upload `screenshots/01-home.png` (more frames can be taken from the video).
3. Submit **before 2026-12-14 06:00 Taipei** (the earlier of the two stated
   deadlines) and screenshot the “Project submitted!” confirmation.
