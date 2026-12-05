# MASTER_SPEC v3: Skool Intro Video

> Supersedes `MASTER_SPEC_v2` (kept at `docs/reference/MASTER_SPEC_v2.md` for its review-tool and design-system sections).
> Operating procedure lives in the skill folder: **[`skills/skool-intro-video/SKILL.md`](../skills/skool-intro-video/SKILL.md)**. Setup and deploy steps are in **[`skills/skool-intro-video/SETUP.md`](../skills/skool-intro-video/SETUP.md)**.

---

## 1. Purpose

Produce a ~90-second landscape intro video (1920×1080) for the **Delivery Pilot** Skool community (`skool.com/delivery-pilot-8938`), shot with the creator's own face and voice, in two paths (Delivery Pilot for business owners; Forward Deployed Engineers for builders). Using:

| Engine | [HyperFrames](https://hyperframes.heygen.com): HTML + CSS + GSAP on a paused, seekable timeline → MP4 (`1920×1080`, 30 fps) |
| Interactive Player | `/player` (`public/video/player.html`) — live seekable composition player with Kokoro audio sync |
| Phase 1 (Free Drafts) | Local Kokoro TTS (`:8880`, voice `bm_daniel`) + local `mflux` (`flux2-klein-4b`) mood boards → $0 iteration |
| Phase 2 (Final Polish) | Own face-cam (`S2`, `S7`, presenter PiP) + real screen recordings (`S5`, `S6`) + HyperFrames delivery render |
- the two existing **sample videos** for pacing (not wording),
- a **competitor beat sheet** for structure only,
- a **script workshop** where every change is versioned,
- a **storyboard** generated from the newest saved script.

## 2. Scope of this repository

| In scope | Out of scope (for now) |
|---|---|
| Script workshop, versioned (`/script`) | Cloudflare Worker (removed) |
| Storyboard from live script (`/storyboard`) | Skool push coordinator, journey, permissions pages (removed) |
| Sample videos and transcripts (`/videos`) | Automatic publishing to Skool (manual upload) |
| About copy as script source (`/`) | Member database |
| Skill folder and this spec (`/skills`, `/spec`) | Live-chat or payment features |

## 3. Architecture

```
skool-intro-video/
├── server.mjs              # zero-dependency Node server: static site + /api/scripts
├── public/                 # pages: index, script, storyboard, format, previs, workflow, sanity, player, videos, spec, prerequisites, tools, skills
│   ├── assets/             # site.css, nav.js (shared menu), script.js (workshop)
│   ├── media/              # compressed sample videos (web)
│   ├── previs/             # manifest.json, generated/ (Flux), footage/, audio/ (Kokoro MP3s)
│   ├── video/              # HyperFrames project: index.html, player.html, compositions/, renders/
│   └── storyboard/         # reference frames from the samples
├── docs/
│   ├── MASTER_SPEC_v3.md   # this file
│   └── reference/MASTER_SPEC_v2.md
├── skills/
│   └── skool-intro-video/  # SKILL.md, SETUP.md, example/, prompts/, src/previs.py
├── tools/kokoro/           # Docker + Colima scripts + generate-previs.mjs
├── data/                   # runtime script versions (git-ignored; Fly volume in production)
├── Dockerfile, fly.toml    # Fly.io deployment
└── README.md
```

Storage: `DATA_DIR` (default `./data`). On Fly.io it is the mounted volume `dp_data` at `/data`.

## 4. Pipeline

| # | Stage | Input | Output | Owner | Status |
|---|---|---|---|---|---|
| 1 | Facts | About copy, tier list | Sourced claims | Rifat | Done for v1 |
| 2 | Script | Facts, samples | `script-ours` versions | Rifat, in `/script` | Done for v1 |
| 3 | Storyboard | Latest script | Shot list, timeline | Site, `/storyboard` | Done |
| 4 | Plates / B-roll | Shot prompts | `generated/*.png` (`mflux` / DeepInfra) + `footage/*.jpg` | Rifat / `previs.py` | Ready (11/11) |
| 5 | Voiceover (Phase 1) | Locked script | `public/previs/audio/S1..S11.mp3` via Kokoro (`:8880`) | `generate-previs.mjs` | Ready (11/11) |
| 6 | HyperFrames Compose | `manifest.json`, audio, assets | `public/video/index.html` + `/player` | HyperFrames | Active |
| 7 | Render | HyperFrames composition | `public/video/renders/skool-intro-v1.mp4` (`1920×1080` 30fps) | `hyperframes render` | Active |
| 8 | QA & Sanity | Rendered MP4 + `/sanity` | Pass / fail on the gate | Rifat + `/sanity` | Gate defined |
| 9 | Publish | QA-passed MP4 | Skool post + `fly deploy` | Rifat (manual) | Manual |

## 5. Script rules

- Own voice on camera: 140–150 wpm. Scenes 6–15 s each. Total ~90 s (about 100 s with the path scenes at full pace). Two cuts: core + Path A, core + Path B.
- **Facts:** every claim maps to the About copy. Keep a source column in the script notes.
- **Placeholders:** `[PROOF: …]`, `[MEMBER RESULT: …]`, `[…]` mark missing input. A script with any placeholder is **not locked**; the storyboard highlights it.
- **Never invent:** member results, reviews, guarantees, urgency or prices that do not exist.
- **Competitor:** structure only. Their beats are paraphrased in `script-competitor.json`; do not copy their wording, figures or testimonials.

## 6. Format and visual rules

- Landscape **1920×1080**, 30 fps, H.264 + AAC, about -14 LUFS. Face cam with B-roll and screen overlays; a 9:16 cut is optional later. (The earlier samples were vertical; the walkthrough is landscape.)
- On-screen text ≥ 40 px at 1920 wide, inside the safe area.
- One visual idea per scene. Text lives in the layout layer, not in generated art.
- Backgrounds: dark navy `#0b1020`, amber `#f59e0b` accent, cyan `#38bdf8` secondary.

## 7. QA gate

A video passes only when all are true:

1. No `[ … ]` placeholder remains in the locked script.
2. Each voiceover claim traces to the About copy or a source.
3. The end card link is `skool.com/delivery-pilot-8938`.
4. Captions readable on a phone at arm's length.
5. Loudness and peaks inside the target.
6. Rifat has watched the whole video once, start to finish, on a phone.

## 8. Links

- Skool community: https://www.skool.com/delivery-pilot-8938
- Roadmap: https://www.skool.com/delivery-pilot-8938/roadmap
- Whitepaper: https://github.com/rifaterdemsahin/whitepaper
- Production app: https://skool-intro-video.fly.dev (see `skills/skool-intro-video/SETUP.md` §5)
- Pattern source: https://github.com/rifaterdemsahin/cartoon-explainer-videos/tree/main/viral-explainer-skill
- Format reference: https://github.com/rifaterdemsahin/jimmy-vs-joe-2026/blob/main/docs/MASTER_SPEC_v2.md

## 9. Changelog

- **v3.2.0 (app):** start board, prerequisites, feedback notes and bulk copy, OKRs with feedback checkmarks, script v3, version shown in menu. See `docs/CHANGELOG.md`.
- **v3.1:** two paths (Delivery Pilot, Forward Deployed Engineer), own face and voice, landscape 1920×1080, teleprompter, per-path cuts, classroom, Eventbrite onsite training, mission and vision, onsite cities (Cambridge, London, Reading, Oxford) with community members as partners.
- **v3:** pivot to the Skool intro video. Removed the Cloudflare Worker, journey, push and permissions pages. Added script workshop, storyboard, sample videos, the skill folder, and Fly.io deployment.
- **v2:** chart-paper hybrid explainer spec (see reference copy).
