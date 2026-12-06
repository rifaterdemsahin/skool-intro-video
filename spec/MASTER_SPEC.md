# 📐 MASTER_SPEC: Reusable Video Production & HyperFrames Kit

> **How to use this file:** This is the comprehensive, reusable master specification for producing **Delivery Pilot** videos (Skool intros, explainers, and community walkthroughs). Everything in `spec/` is designed to be copied into any new video repository.
> Setup & prerequisites: [`/prerequisites`](/prerequisites) · Workflow UML: [`/workflow`](/workflow) · Skill kit: [`spec/README.md`](/spec/README.md)

---

## 1. Purpose & Core Philosophy

Produce high-trust, **1920×1080 (30 fps)** landscape videos combining:
- **Zero-cost Phase 1 iteration** using local **Kokoro TTS** (Docker `:8880`) and local **Apple Silicon Flux** (`mflux` / `flux2-klein-4b`) + **HyperFrames** (`HTML + CSS + GSAP` -> MP4).
- **Clear, anti-hype messaging**: honest claims traced to source copy, no fabricated results or get-rich-quick promises.
- **Two-path / audience clarity** (e.g., **Path A** for builders & business owners; **Path B** for Forward Deployed Engineers & enterprise contractors).
- **Phase 2 final polish**: replacing previs mood boards with real face-cam **A-roll**, real screen recordings, and real community **B-roll**.

---

## 2. Design System & Video Format

| Property | Standard |
|---|---|
| **Resolution & FPS** | `1920×1080` (16:9 landscape), `30 fps`, H.264 + AAC |
| **Color Palette** | Background `#0b1020` (deep navy) · Panels `#101a33` · Brand `#f59e0b` (amber) · Accent `#38bdf8` (cyan) · OK `#34d399` (emerald) |
| **Render Engine** | [HyperFrames](https://hyperframes.heygen.com): HTML + CSS + GSAP on a paused, seekable timeline → MP4 |
| **Subtitles** | **Animated, timed subtitles** (8–12 words per beat) in the bottom safe zone — never a static bottom text box |
| **Lower-Thirds** | Animated concept & identity bars (e.g., Presenter Name + LinkedIn, `DELIVERY PILOT`, `IKIGAI`, `FORWARD DEPLOYED ENGINEER`) |
| **Motion Graphics** | Scene-matched SVG/HTML overlays (J-curve, `Build → Fix → Adapt`, `UNKNOWN → KNOWN`, Ikigai Venn, HUD, Skool/Gateway cards) |

---

## 3. Repository & Workspace Architecture

Every video workspace follows this layout so `spec/` and `tools/` are 100% portable:

```text
<video-repo>/
├── server.mjs                        # Zero-dependency Node HTTP server (static site + /api/scripts, /api/shotlist, /api/activity, /healthz)
├── package.json                      # App version (stamped into HTML & /healthz)
├── Dockerfile, fly.toml, .dockerignore  # Fly.io deploy (copies server.mjs, public/, spec/ only)
├── spec/                             # ♻️ REUSABLE KIT (copy this folder to start a new video)
│   ├── README.md · MASTER_SPEC.md · CHANGELOG.md
│   ├── reference/MASTER_SPEC_v2.md   # Legacy chart-paper spec reference
│   ├── reviews/                      # Editorial & script reviews
│   └── skills/skool-intro-video/     # SKILL.md, SETUP.md, example/ (script-ours.json, script-competitor.json), prompts/, src/previs.py
├── tools/
│   ├── kokoro/                       # start.sh, env.sh, generate-previs.mjs, generate-captioned.mjs (word-timed drafts, speed 0.95)
│   ├── hyperframes/                  # build-composition.mjs (beats + captions + A-roll), keynote.css, keynote-runtime.js,
│   │                                 #   build-audio.mjs (VO loudnorm, music duck, whoosh), extract-frames.mjs, build-composition-v5.mjs
│   ├── voice/build_own_vo.py         # Own recording → per-scene S*.mp3 + S*.words.json from a cut list (last good take)
│   ├── deepinfra/gen-audio.mjs       # ACE-Step music (+ SFX attempt); key in git-ignored tools/deepinfra/.env
│   └── pipeline/                     # status.mjs (/progress state), render.mjs (render + live %), watch-log.mjs
├── media/own-vo/                     # Source recording (mono FLAC, non-speech muted) + Whisper medium.en JSON; not served, not deployed
├── public/
│   ├── assets/                       # site.css, nav.js (5-group menu), critic.js, script.js
│   ├── previs/manifest.json          # Scene list + VO text (the spoken words)
│   ├── video/                        # HyperFrames project
│   │   ├── index.html, scenes.json, player.html, render-status.json
│   │   ├── assets/audio/             # S*.mp3 + S*.words.json (current voice), vo/ (normalised), kokoro/ (drafts), own-vo/cutlist.json,
│   │   │                             #   deepinfra/ (music.mp3, prompts.json), sfx/ (whoosh, riser, impact, pop), music-bed.mp3, vo-full.mp3
│   │   ├── assets/aroll/             # Flow avatar clips <clip>-<scene>.mp4 + aroll.json, source/ (reference portrait)
│   │   ├── assets/images/            # presenter, avatar-anime, logos, QR
│   │   ├── frames/vN/                # Extracted review frames
│   │   └── renders/                  # skool-intro-vN.mp4 (re-encoded < 100 MB)
│   └── *.html                        # Workspace pages (see §5): studio, avatar, shotlist, progress, review, …
└── data/                             # Runtime state (scripts.json, shotlist; Fly volume dp_data in production)
```

---

## 4. Two-Phase Production Pipeline

| # | Stage | Tools | Output | Cost |
|---|---|---|---|---|
| 1 | **Strategy & Script** | `/okr`, `/competitor`, `/script`, `/script?view=play` | Versioned `script-ours.json` | `$0` |
| 2 | **Previs Manifest** | `python3 spec/skills/skool-intro-video/src/previs.py --manifest-only` | `public/previs/manifest.json` (the VO text per scene) | `$0` |
| 3 | **Visuals (Phase 1)** | Local `mflux-generate-flux2` (`flux2-klein-4b`) or DeepInfra `FLUX-1-schnell` + existing `footage/` | `public/previs/generated/*.png` | `$0` local (~`$0.01`/img API) |
| 4 | **Draft voice (Phase 1)** | Kokoro TTS (`:8880`, `bm_daniel`, speed 0.95) via `node tools/kokoro/generate-captioned.mjs` | `assets/audio/S*.mp3` + `S*.words.json` | `$0` |
| 5 | **Avatar A-roll** | `/avatar` prompts → Google Flow (Veo 3.1, Ingredients, character `erdem`, 720p 9:16) → Whisper match → `assets/aroll/<clip>-<scene>.mp4` + `aroll.json` | 46 muted talking clips in the left window | ~21 Flow credits/clip |
| 6 | **Own voice (Phase 2)** | `/studio` teleprompter → Zoom H2n → `python3 -I tools/voice/build_own_vo.py public/video/assets/audio/own-vo/cutlist.json` (last good take) | `assets/audio/S*.mp3` + `S*.words.json` replace Kokoro | `$0` |
| 7 | **Music & SFX** | `node tools/deepinfra/gen-audio.mjs` (ACE-Step text-to-music) → `tools/hyperframes/build-audio.mjs` (duck + place) | `assets/audio/music-bed.mp3`, `sfx/*.wav` | ~`$0.36`/run (key capped £3/month) |
| 8 | **Compose & Check** | `node tools/hyperframes/build-composition.mjs` + `hyperframes check --json` + `snapshot` | `public/video/index.html` + `scenes.json` (0 errors) | `$0` |
| 9 | **Render** | `hyperframes render -o renders/skool-intro-vN.mp4`, then `ffmpeg -crf 23` to stay under GitHub's 100 MB | `public/video/renders/skool-intro-vN.mp4` (`1920×1080`, 30 fps, ≈ -14 LUFS) | `$0` |
| 10 | **Progress** | `node tools/pipeline/status.mjs …` updates `/progress` live during every run | `public/video/render-status.json` | `$0` |
| 11 | **Review & Ship** | `/review`, `/frames`, `/critic`, `/recommendations` → commit, push, `fly deploy -a skool-intro-video` | Live site + MP4 | Fly ~$0/mo |

### 4.1 Render runbook (as run for Render v9, Dec 2026)

Every run follows these steps. `/progress` shows them live (✅ done, ◌ running, ○ to do) with a render percentage bar; update it with `node tools/pipeline/status.mjs init vN "title"`, `… step <key> running|done|failed "note"` and `… render <percent>`.

1. **Find the recording.** The presenter records on a Zoom H2n. Takes are on the SD card at `/Volumes/H2N_SD/STEREO/FOLDER01/ZOOMxxxx.WAV`. The recorder clock is wrong (dates show 2011–2012), so the newest take is the **highest ZOOM number**, not the newest date. Copy it off the card before working on it.
2. **Transcribe.** `whisper <file> --model medium.en --word_timestamps True --condition_on_previous_text False`. `small.en` drops quiet words and mishears names; use `medium.en` for the cut.
3. **Pick takes.** When a line is read more than once, keep **only the last good take**. Record every decision in the cut list (`public/video/assets/audio/own-vo/cutlist.json`: per scene, source in/out times and the exact spoken text).
4. **Keep the presenter's wording.** Small changes made while reading are accepted: update `public/previs/manifest.json` (VO text), captions and the beat anchors in `tools/hyperframes/build-composition.mjs` to what was actually said. Correct only spelling of names (Rifat Erdem Sahin, Delivery Pilot, Skool, Anthropic, ikigai).
5. **Cut and clean** each scene with `python3 -I tools/voice/build_own_vo.py public/video/assets/audio/own-vo/cutlist.json` (high-pass 80 Hz, denoise, gentle compression; aligns Whisper timings to the cut-list text). `build-audio.mjs` then applies two-pass loudnorm. Keep the Kokoro files in `assets/audio/kokoro/` as a fallback. Commit the source as mono FLAC in `media/own-vo/` (mute non-speech background first: the repo is public) so the cut can be rebuilt.
6. **Music & SFX (DeepInfra).** Ask the user for a DeepInfra API key **and its budget** (they cap every key; this project's key is £3/month). Store it only in the git-ignored `tools/deepinfra/.env`; never commit or print it. ACE-Step costs `$0.001`/second of audio: a 330 s bed + 30 s SFX source ≈ `$0.36`. DeepInfra has no dedicated SFX model, so whooshes/risers/impacts are cut from a 30 s ACE-Step sound-design track. Prompts, seeds and cost are saved to `assets/audio/deepinfra/prompts.json`.
7. **Mix.** Music ducked under the voice (sidechain), swells in gaps; SFX at scene changes and key reveals; target ≈ -14 LUFS integrated, ≤ -1.5 dBTP.
8. **Compose, check, snapshot, render, re-encode** (stages 8–9). Look at the contact sheet before replying.
9. **Publish.** Point `/review`, `/player`, `/critic` at the new render, update this spec, `spec/CHANGELOG.md` and `spec/skills/skool-intro-video/SKILL.md`, then commit, push and deploy.

**Questions asked of the user during a run** (record the answer here each time):
- *Which recording?* → "the recording is in the SD card" (now step 1).
- *DeepInfra key and budget?* → key provided, budget £3/month, saved to `tools/deepinfra/.env`.
- *Repeated lines?* → "only take the last good take".

---

## 5. Workspace Pages & Grouped Navigation

The top menu (`public/assets/nav.js`) is organized into **5 logical groups**:

1. **🔬 Research**: `🏠 About` (`/`) · `🆚 Competitor` (`/competitor`)
2. **✍️ Plan & Script**: `🎯 OKRs` (`/okr`) · `✍️ Script` (`/script`) · `🎞️ Screenplay` (`/script?view=play`) · `🎨 Design` (`/design`) · `🎥 Shotlist` (`/shotlist`) · `🎙️ Voiceover Studio` (`/studio`: teleprompter with speed, focus mode, focused output, mic takes)
3. **🎬 Previs & B-roll**: `🎞️ Storyboard` · `🖼️ Format` · `🎞️ B-roll` · `🎬 Previs` · `🧑‍🎤 Avatar` (`/avatar`: Flow prompts with a locked character + the generated clip gallery)
4. **▶️ Video & Review**: `▶️ Player` · `📝 Review` · `⏳ Render progress` (`/progress`) · `🎭 Critic & EDL` · `🖼️ Frames` · `💡 Recommendations` · `🤖 AI Studio` · `🎬 Videos`
5. **📐 Spec & Ops**: `🩺 Sanity` · `💸 Cost` · `🔄 Workflow` · `📐 Master spec` · `✅ Prerequisites` · `🧰 Tools` · `🧩 Skills` · `🐙 GitHub Repo ↗`

---

## 6. Script, Visual & QA Rules

- **Honesty & Claims:** Every claim maps to the About copy or verifiable experience. Never invent member results, guarantees, or fake pricing.
- **Expected A-Roll vs B-Roll & Red Gaps (`/review` & `/critic`):** Every scene tracks its expected **Voiceover**, **A-Roll (face-cam framing)**, and **B-Roll/screen capture**, flagging missing recordings or captures visually in **red**.
- **Critic & Page Readiness Slideshow (`/critic` + `public/assets/critic.js`):**
  - `/critic` provides a 3-stage Edit Decision List (**Pre-Production**, **Production**, **Post-Production**), a scene-by-scene EDL table, and an interactive **Page Readiness Slideshow** + 20-page scoreboard.
  - `public/assets/critic.js` injects a live **Critic Slide Strip** (score `/100`, readiness status, red gaps, and `◀ Prev / Next ▶` slideshow controls) onto every individual page.
- **Pre-Render Gate (`hyperframes check --json`):** Must pass with **0 errors** across `lint`, `runtime`, `layout`, `motion`, `contrast`, `craft`, and `audio` before rendering.
- **Sanity Gate (`/sanity`):** Verifies 100% of scenes have `200 OK` images, `200 OK` Kokoro MP3s, and balanced WPM pacing (`~140–160 wpm`).

---

## 7. Reusing `spec/` for a New Video (Quick Checklist)

**Prerequisites (macOS):** Node ≥ 20, Python 3, `ffmpeg`/`ffprobe`, OpenAI Whisper CLI (`whisper`, models `small.en` + `medium.en`), the HyperFrames skill CLI (`node ~/.claude/skills/hyperframes/scripts/plugin-cli.mjs`), Kokoro in Docker/Colima (`tools/kokoro/start.sh`), `flyctl`, `gh`. Optional: Google Flow (avatar), a Zoom H2n or any recorder, a DeepInfra key with a budget.

1. Copy `spec/`, `tools/`, `server.mjs`, `Dockerfile`, `fly.toml`, `.dockerignore` and `public/` into the new repo; empty `public/video/assets/{aroll,audio}` and `media/`.
2. Write the scenes in `spec/skills/skool-intro-video/example/script-ours.json`; run `python3 spec/skills/skool-intro-video/src/previs.py --manifest-only` → `public/previs/manifest.json`.
3. Draft voice: `bash tools/kokoro/start.sh` then `node tools/kokoro/generate-captioned.mjs` (word-timed `S*.mp3` + `S*.words.json`).
4. Edit the beats in `tools/hyperframes/build-composition.mjs` (`SCENES`), then `node tools/hyperframes/build-composition.mjs` and `node tools/hyperframes/build-audio.mjs`.
5. Optional avatar: `/avatar` prompts → Flow clips → transcribe + match → `public/video/assets/aroll/` + `aroll.json`.
6. Own voice: read from `/studio`, record, copy the newest take, `whisper … --model medium.en --word_timestamps True`, write the cut list (last good take), `python3 -I tools/voice/build_own_vo.py <cutlist>`, update manifest text and beat anchors, rebuild.
7. Music: put the key in `tools/deepinfra/.env`, `MUSIC_SECONDS=<len+5> node tools/deepinfra/gen-audio.mjs music`, rebuild audio.
8. `node tools/pipeline/status.mjs init vN "title"`, check (`… check --json`, 0 errors), snapshot, `node tools/pipeline/render.mjs vN`, re-encode `ffmpeg -crf 23 -movflags +faststart` to `renders/skool-intro-vN.mp4`.
9. Point `/review`, `/player`, `/critic` at vN; update this spec, the changelog and `SKILL.md`; commit, push, `fly deploy -a <app>`.

**Rebuild check (Dec 2026):** this repo rebuilds Render v9's voice from committed files only: `OUT_DIR=/tmp/x python3 -I tools/voice/build_own_vo.py public/video/assets/audio/own-vo/cutlist.json` gives word timings identical to the committed `S*.words.json`.

---

## 8. Links

- **Live Workspace:** https://skool-intro-video.fly.dev
- **GitHub Repository:** https://github.com/rifaterdemsahin/skool-intro-video
- **Skool Community:** https://www.skool.com/delivery-pilot-8938
- **Gateway:** https://gateway.deliverypilot.net
