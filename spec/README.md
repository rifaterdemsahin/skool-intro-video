# `spec/` — Reusable Video Production Spec & Skill Kit

Copy this `spec/` folder into any new video repository to reuse the complete Delivery Pilot video workflow (script workshop, storyboard, previs, Kokoro TTS drafts, your own voice from a cut list, Google Flow avatar A-roll, DeepInfra music, HyperFrames rendering with live progress, and Fly.io deployment).

## Contents

- [`MASTER_SPEC.md`](MASTER_SPEC.md) — Architecture, pipeline, script rules, visual rules, QA gate, and HyperFrames player spec.
- [`CHANGELOG.md`](CHANGELOG.md) — Version history for the workspace.
- [`skills/skool-intro-video/SKILL.md`](skills/skool-intro-video/SKILL.md) — Step-by-step operating procedure for producing a video.
- [`skills/skool-intro-video/SETUP.md`](skills/skool-intro-video/SETUP.md) — Local macOS & Fly.io setup.
- [`skills/skool-intro-video/src/previs.py`](skills/skool-intro-video/src/previs.py) — Generates `public/previs/manifest.json` and mood boards.
- [`skills/skool-intro-video/example/`](skills/skool-intro-video/example/) — Seed script (`script-ours.json`), competitor beat sheet (`script-competitor.json`), and transcripts.
- [`skills/skool-intro-video/prompts/shot-prompts.md`](skills/skool-intro-video/prompts/shot-prompts.md) — Prompt templates for background plates and B-roll.
- [`reference/MASTER_SPEC_v2.md`](reference/MASTER_SPEC_v2.md) — Earlier chart-paper explainer spec reference.

## How to Reuse for a New Video

Follow the checklist in [`MASTER_SPEC.md` §7](MASTER_SPEC.md) (prerequisites + 9 steps) and the render runbook in §4.1. In short: script → manifest → Kokoro draft → beats → (avatar) → own voice from a cut list → DeepInfra music → check → render with `/progress` → review → spec/changelog/skill → commit, push, deploy.
