# 🎬 Delivery Pilot · Skool intro video

Workspace for the intro video of the **Delivery Pilot** Skool community ([skool.com/delivery-pilot-8938](https://www.skool.com/delivery-pilot-8938)), run by **Rifat Erdem Sahin**.

It holds the script (versioned, editable), the storyboard, the sample videos, the master spec and the skill folder the video is built from.

---

## 🌐 Live

- 🚀 **App:** https://skool-intro-video.fly.dev
- 🏠 **About (script source):** https://skool-intro-video.fly.dev/
- ✍️ **Script workshop:** https://skool-intro-video.fly.dev/script
- 🎞️ **Storyboard:** https://skool-intro-video.fly.dev/storyboard
- 🎬 **Videos:** https://skool-intro-video.fly.dev/videos
- 📐 **Master spec:** https://skool-intro-video.fly.dev/spec
- 🎯 **OKRs:** https://skool-intro-video.fly.dev/okr
- 🎞️ **Start board:** https://skool-intro-video.fly.dev/storyboard
- ✅ **Prerequisites:** https://skool-intro-video.fly.dev/prerequisites
- 🧩 **Skills:** https://skool-intro-video.fly.dev/skills
- 🩺 **Health:** https://skool-intro-video.fly.dev/healthz

## 🧭 Menu

| Page | Purpose |
|---|---|
| 🏠 About | Updated Delivery Pilot About copy, tiers, and which line feeds which scene |
| ✍️ Script | Edit both scripts scene by scene, save and restore versions |
| 🎞️ Storyboard | Shot list, timeline and reference frames from the samples |
| 🎬 Videos | Your two sample videos and their transcripts |
| 📐 Master spec | `docs/MASTER_SPEC_v3.md`, which references the skill folder |
| 🧩 Skills | `skills/skool-intro-video/`, modeled on `viral-explainer-skill` |

## 📁 Layout

```
server.mjs            zero-dependency Node server: static site + /api/scripts
public/               pages and assets (menu, script workshop, storyboard, media)
docs/                 MASTER_SPEC_v3.md (current) and reference/MASTER_SPEC_v2.md
skills/skool-intro-video/   SKILL.md, SETUP.md, example/ (seed scripts, transcripts), prompts/
Dockerfile, fly.toml  Fly.io deployment
```

## 🚀 Run

```bash
npm start            # http://localhost:8080
npm run check        # syntax check and seed-script validation
```

No npm packages are needed. Script versions are stored in `data/` locally and on the Fly.io volume `dp_data` in production.

## 🛫 Deploy (Fly.io)

```bash
fly volumes create dp_data --size 1 --region ams -a skool-intro-video
fly deploy -a skool-intro-video
```

Full steps, including making the sample frames and web copies, are in [`skills/skool-intro-video/SETUP.md`](skills/skool-intro-video/SETUP.md).

## 🔗 Links

- Skool community: https://www.skool.com/delivery-pilot-8938
- Roadmap: https://www.skool.com/delivery-pilot-8938/roadmap
- Whitepaper: https://github.com/rifaterdemsahin/whitepaper
- Spec format reference: https://github.com/rifaterdemsahin/jimmy-vs-joe-2026/blob/main/docs/MASTER_SPEC_v2.md
- Skill pattern: https://github.com/rifaterdemsahin/cartoon-explainer-videos/tree/main/viral-explainer-skill

## 📝 Status

Version **3.2.0** (see [CHANGELOG.md](docs/CHANGELOG.md)). 


Script, storyboard, samples and deploy are in place. Voiceover and the automated render are planned (see SETUP §4 and MASTER_SPEC_v3 §4). The video is not yet rendered.

---

Founder & administrator: **Rifat Erdem Sahin** · MIT
