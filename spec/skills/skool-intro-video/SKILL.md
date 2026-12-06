---
name: skool-intro-video
description: Build a landscape (1920x1080) Skool community intro video from the creator's own recorded voice (or Kokoro drafts), an AI avatar A-roll and keynote-style word-timed graphics, with two paths (business owners and Forward Deployed Engineers). Covers facts, script with versions, teleprompter, storyboard, cuts and QA. Modeled on viral-explainer-skill from cartoon-explainer-videos.
---

# Skool Intro Video Skill

Turns a Skool community's About copy and your own face-cam recording into a ~90-second landscape intro video with two paths (Delivery Pilot for business owners, Forward Deployed Engineer for builders). You shoot your own face and speak your own voice; the script, storyboard and cut lists drive the edit.

Canonical spec: [`spec/MASTER_SPEC.md`](../../MASTER_SPEC.md). This file is the operating procedure; the spec is the contract.

## Inputs

1. **About copy** (source of truth for claims): the Skool About page. Currently `example/script-ours.json` is built from the updated Delivery Pilot About copy.
2. **Sample videos** you already have (for pacing, not for copying): transcripts in `example/transcripts.md`.
3. **Competitor reference** (structure only): `example/script-competitor.json`. Study beats; never copy their claims, prices or testimonials.
4. **Real proof** from members, with permission. If there is none, the scene stays a `[PROOF: …]` placeholder. Do not invent results, reviews or guarantees.

## Pipeline (as used for Render v9)

The full runbook, with commands, costs and the questions asked of the user, is in [`spec/MASTER_SPEC.md` §4.1](../../MASTER_SPEC.md). Track every run live on `/progress` (`tools/pipeline/status.mjs`, `tools/pipeline/render.mjs`).

1. **Facts and script.** Every claim traces to the About copy. Script versions on `/script`; VO text per scene lives in `public/previs/manifest.json`.
2. **Draft voice.** Kokoro TTS (`tools/kokoro/generate-captioned.mjs`, `bm_daniel`, speed 0.95) gives word-timed drafts so the edit can be built before you record.
3. **Composition.** `tools/hyperframes/build-composition.mjs`: keynote style, one idea per beat; beats and animations are anchored to spoken words (`[phrase, html]`, `@w:word`, `@+s`). A-roll window on the left, stage on the right.
4. **Avatar A-roll (optional).** `/avatar` gives copy-ready Google Flow prompts with a locked character (`erdem`); download the clips, transcribe with Whisper, match to lines, rename `<clip>-<scene>.mp4` into `public/video/assets/aroll/` + `aroll.json`. The composition re-times each clip to where its line is spoken.
5. **Your own voice.** Read from `/studio` (teleprompter: speed, focus mode, focused output). Record on the Zoom H2n; takes are on the SD card `/Volumes/H2N_SD/STEREO/FOLDER01/` (highest ZOOM number = newest; the clock is wrong). Transcribe with Whisper `medium.en` word timestamps, write `public/video/assets/audio/own-vo/cutlist.json` keeping **only the last good take** of any repeated line, then `python3 -I tools/voice/build_own_vo.py <cutlist>`. Accept small wording changes: update the manifest, captions and beat anchors to what was said.
6. **Music and SFX.** Ask for a DeepInfra key **and its budget** (store only in git-ignored `tools/deepinfra/.env`). `node tools/deepinfra/gen-audio.mjs music` (ACE-Step, `$0.001`/s; set `MUSIC_SECONDS` ≥ video length). SFX kit in `public/video/assets/audio/sfx/` (whoosh, riser, impact, pop; local ffmpeg, since DeepInfra has no SFX model). `tools/hyperframes/build-audio.mjs` normalises the voice and ducks the music.
7. **Check, render, ship.** `hyperframes check --json` (0 errors) and `snapshot`; `node tools/pipeline/render.mjs vN`; re-encode under 100 MB (`ffmpeg -crf 23`); point `/review`, `/player`, `/critic` at it; update the master spec, `spec/CHANGELOG.md` and this skill; commit, push, `fly deploy`.
8. **QA gate** (all must pass before publishing):
   - Every claim matches the About copy or a sourced fact; no invented results.
   - The Skool link on the end card matches the community URL.
   - On-screen text ≥ 40 px at 1920 wide, inside the safe area; captions match the spoken words.
   - Integrated loudness ≈ -14 LUFS, peaks ≤ -1.5 dBTP.

## Status

| Stage | State |
|---|---|
| Script workshop, storyboard, shotlist | Built (`/script`, `/storyboard`, `/shotlist`) |
| Keynote composition, word-timed | Built (`build-composition.mjs`) |
| Avatar A-roll from Google Flow | Built (`/avatar`, 46 clips) |
| Own voice from the SD card, last good take | Built (`build_own_vo.py`, Render v9) |
| DeepInfra music + local SFX | Built (`gen-audio.mjs`, `build-audio.mjs`) |
| Live render progress | Built (`/progress`) |
| Publish to Skool | Manual upload, by you |

## Do not

- Do not invent member results, reviews, guarantees or scarcity.
- Do not copy another creator's script, numbers or wording.
- Do not put secrets in the script, the skill or the repo (API keys only in git-ignored `.env` files, each with a budget).
