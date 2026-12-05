#!/usr/bin/env node
// Build public/video/index.html (HyperFrames composition) from public/previs/manifest.json
// and Kokoro audio durations, plus stamp SCENES into public/video/player.html.
import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const MANIFEST = JSON.parse(await readFile(join(ROOT, 'public/previs/manifest.json'), 'utf8'));

const IMAGE_MAP = {
  S1: 'assets/images/S1.png',
  S2: 'assets/images/S2.png',
  S3: 'assets/images/S3.png',
  S4: 'assets/images/S4.png',
  S5: 'assets/images/S5.png',
  S6: 'assets/images/S6.png',
  S7: 'assets/images/S7.png',
  S8: 'assets/images/S8-classroom.jpg',
  S9: 'assets/images/S9.png',
  S10: 'assets/images/S10-sunday.jpg',
  S11: 'assets/images/S11-app.jpg',
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function probeDuration(mp3Path) {
  const out = execFileSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    mp3Path,
  ], { encoding: 'utf8' }).trim();
  return Number.parseFloat(out) || 10;
}

let t = 0;
const timelineScenes = [];
for (const f of MANIFEST.frames) {
  const audioFile = join(ROOT, 'public/video/assets/audio', `${f.id}.mp3`);
  const audioDur = Number(probeDuration(audioFile).toFixed(2));
  const dur = Number((audioDur + 0.6).toFixed(2));
  timelineScenes.push({
    id: f.id,
    sid: f.id.toLowerCase(),
    name: f.name,
    path: f.path || 'Core',
    title: f.title || f.name,
    vo: f.vo || '',
    framing: f.framing || '',
    img: IMAGE_MAP[f.id] || 'assets/images/S1.png',
    audio: `assets/audio/${f.id}.mp3`,
    start: Number(t.toFixed(2)),
    audioDur,
    dur,
  });
  t = Number((t + dur).toFixed(2));
}
const totalDuration = Number(t.toFixed(2));

const sceneSections = timelineScenes.map((s, idx) => {
  const showPresenter = !/end card/i.test(s.framing);
  const presenterHtml = showPresenter
    ? `<div class="presenter"><img src="assets/images/presenter-1.png" alt="Presenter" /></div>`
    : '';
  return `      <section id="${s.sid}" class="scene clip" data-start="${s.start}" data-duration="${s.dur}" data-track-index="0" style="z-index:${10 + idx}">
        <div class="scene-inner">
          <div class="stage-bar">
            <span class="tag">${esc(s.id)}</span>
            <span class="stage-name">${esc(s.name)}</span>
            <span class="path-pill">${esc(s.path)}</span>
          </div>
          <div class="headline"><h2>${esc(s.title)}</h2></div>
          <div class="visual-box">
            <img class="visual-img" src="${esc(s.img)}" alt="${esc(s.id)}" />
          </div>
          ${presenterHtml}
          <div class="caption-bar"><p>${esc(s.vo)}</p></div>
        </div>
      </section>`;
}).join('\n');

const audioTags = timelineScenes.map((s) =>
  `      <audio id="aud-${s.sid}" class="clip" data-start="${s.start}" data-duration="${s.audioDur}" data-track-index="1" data-volume="0.95" src="${esc(s.audio)}"></audio>`
).join('\n');

const tweenLines = timelineScenes.map((s) => `
        // ${s.id}: ${s.start}s -> ${(s.start + s.dur).toFixed(2)}s
        tl.fromTo("#${s.sid} .scene-inner", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, ${s.start});
        tl.fromTo("#${s.sid} .headline", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, ${(s.start + 0.1).toFixed(2)});
        tl.fromTo("#${s.sid} .visual-img", { scale: 1.0 }, { scale: 1.06, duration: ${s.dur}, ease: "none" }, ${s.start});
        tl.to("#${s.sid} .scene-inner", { opacity: 0, duration: 0.35, ease: "power2.in" }, ${(s.start + s.dur - 0.35).toFixed(2)});`).join('\n');

const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>Delivery Pilot · Skool Intro Video</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      :root {
        --bg: #0b1020;
        --panel: #101a33;
        --line: #22304f;
        --ink: #e7ecf7;
        --muted: #9aa6c4;
        --brand: #f59e0b;
        --accent: #38bdf8;
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body {
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: var(--bg);
        color: var(--ink);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: radial-gradient(circle at 70% 25%, #131f3d 0%, #0b1020 75%);
      }
      .scene {
        position: absolute;
        inset: 0;
        width: 1920px;
        height: 1080px;
      }
      .scene-inner {
        position: relative;
        width: 100%;
        height: 100%;
        padding: 54px 96px;
      }
      .stage-bar {
        position: absolute;
        left: 96px;
        right: 96px;
        top: 54px;
        height: 76px;
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 0 28px;
        background: rgba(16, 26, 51, 0.92);
        border: 1px solid var(--line);
        border-radius: 16px;
      }
      .tag {
        background: var(--brand);
        color: #111;
        font-weight: 800;
        font-size: 24px;
        padding: 6px 18px;
        border-radius: 999px;
      }
      .stage-name {
        font-weight: 700;
        font-size: 28px;
        color: var(--ink);
      }
      .path-pill {
        margin-left: auto;
        font-size: 22px;
        font-weight: 700;
        color: var(--accent);
        background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.35);
        padding: 6px 16px;
        border-radius: 999px;
      }
      .headline {
        position: absolute;
        left: 96px;
        right: 96px;
        top: 152px;
        height: 120px;
        display: flex;
        align-items: center;
      }
      .headline h2 {
        font-size: 46px;
        line-height: 1.18;
        font-weight: 800;
        color: #ffffff;
        letter-spacing: -0.02em;
      }
      .visual-box {
        position: absolute;
        left: 520px;
        top: 288px;
        width: 1304px;
        height: 536px;
        border-radius: 20px;
        overflow: hidden;
        border: 2px solid var(--line);
        background: #070b16;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      }
      .visual-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .presenter {
        position: absolute;
        left: 96px;
        top: 324px;
        width: 384px;
        height: 500px;
        border-radius: 20px;
        overflow: hidden;
        border: 3px solid var(--brand);
        background: #0d1426;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
      }
      .presenter img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .caption-bar {
        position: absolute;
        left: 96px;
        right: 96px;
        bottom: 48px;
        min-height: 112px;
        background: rgba(11, 18, 36, 0.94);
        border: 1px solid var(--line);
        border-radius: 16px;
        padding: 16px 26px;
        display: flex;
        align-items: center;
      }
      .caption-bar p {
        font-size: 20px;
        line-height: 1.32;
        color: var(--ink);
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${totalDuration}"
      data-width="1920"
      data-height="1080"
      data-fps="30"
    >
${sceneSections}
${audioTags}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
${tweenLines}
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;

await writeFile(join(ROOT, 'public/video/index.html'), indexHtml);
await writeFile(
  join(ROOT, 'public/video/scenes.json'),
  JSON.stringify({ totalDuration, scenes: timelineScenes.map(s => ({ id: s.sid, start: s.start, label: `${s.id} · ${s.name}` })) }, null, 2)
);
console.log(`Built public/video/index.html (${timelineScenes.length} scenes, totalDuration=${totalDuration}s)`);
