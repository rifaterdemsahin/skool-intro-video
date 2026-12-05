#!/usr/bin/env node
// Build public/video/index.html (HyperFrames v2 composition) from public/previs/manifest.json
// Implements animated subtitles (no static bottom box), lower-thirds, and scene-specific
// animated SVG/HTML graphics (J-curve, Ikigai, Build-Fix-Adapt, HUD, Skool/Gateway cards, etc.).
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

// Split VO text into timed subtitle chunks (8-12 words each) proportional to word count.
function buildSubtitles(vo, start, audioDur) {
  const words = String(vo || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const chunks = [];
  const size = 10;
  for (let i = 0; i < words.length; i += size) {
    chunks.push(words.slice(i, i + size).join(' '));
  }
  const totalWords = words.length;
  let cur = start;
  return chunks.map((text, idx) => {
    const wc = text.split(/\s+/).length;
    const dur = Math.max(0.8, Number(((wc / totalWords) * audioDur).toFixed(2)));
    const item = { idx, text, start: Number(cur.toFixed(2)), dur };
    cur += dur;
    return item;
  });
}

// Scene-specific animated visual overlays & lower thirds
function sceneOverlayHTML(s) {
  switch (s.id) {
    case 'S1':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item step-pill">1 · Make Money with AI</div>
          <div class="anim-item step-pill">2 · Save Money &amp; Time</div>
          <div class="anim-item step-pill">3 · Build a Customer Base</div>
          <div class="anim-item step-pill">4 · Get Recognised for AI Skills</div>
        </div>`;
    case 'S2':
      return `
        <div class="lower-third anim-item">
          <div class="lt-name">Rifat Erdem Sahin · Founder, Delivery Pilot</div>
          <div class="lt-sub">linkedin.com/in/rifaterdemsahin · 600+ GitHub Repos · Cambridge, UK</div>
        </div>
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item info-card"><b>🖥️ Delivery Pilot Community</b><span>skool.com/delivery-pilot-8938 · Classroom &amp; Digital Board</span></div>
          <div class="anim-item bfa-row">
            <span class="bfa-box">🔨 BUILD</span><span class="bfa-arr">→</span>
            <span class="bfa-box">🔧 FIX</span><span class="bfa-arr">→</span>
            <span class="bfa-box">🔄 ADAPT</span>
          </div>
          <div class="anim-item info-card"><b>🌉 Closing the Skills Gap</b><span>Newcomers → Confident AI Builders</span></div>
        </div>`;
    case 'S3':
      return `
        <div class="lower-third anim-item">
          <div class="lt-name">DELIVERY PILOT</div>
          <div class="lt-sub">Integration = putting code together · Delivery = creating meaningful value</div>
        </div>
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item svg-card">
            <div class="mini-title">📈 More Jobs · The AI J-Curve</div>
            <svg viewBox="0 0 360 110" class="jcurve">
              <path d="M 15 65 Q 75 98 135 80 T 340 16" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
              <circle cx="340" cy="16" r="7" fill="#f59e0b"/>
            </svg>
          </div>
          <div class="anim-item formula-box">UNKNOWN <span>→</span> KNOWN <small>New Resources &amp; Abundance</small></div>
          <div class="anim-item info-card"><b>✈️ Courage &amp; Freedom</b><span>More Pilots = Less Autocratic Order · GitHub &amp; Web Pages Built</span></div>
        </div>`;
    case 'S4':
      return `
        <div class="lower-third anim-item">
          <div class="lt-name">IKIGAI</div>
          <div class="lt-sub">What you love × What you're good at × What the world needs × What pays</div>
        </div>
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item two-col">
            <div class="col-box"><b>Employee</b><span>1 Customer (Your Employer)</span></div>
            <div class="col-box accent"><b>1-Person Company</b><span>Multiple Customers</span></div>
          </div>
          <div class="anim-item svg-card" style="display:flex;align-items:center;gap:18px">
            <svg viewBox="0 0 120 120" width="92" height="92">
              <circle cx="60" cy="36" r="24" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2"/>
              <circle cx="60" cy="84" r="24" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2"/>
              <circle cx="36" cy="60" r="24" fill="rgba(52,211,153,0.32)" stroke="#34d399" stroke-width="2"/>
              <circle cx="84" cy="60" r="24" fill="rgba(248,113,113,0.32)" stroke="#f87171" stroke-width="2"/>
            </svg>
            <div><b>AI Makes Ikigai Easier</b><div class="muted-sm">Find your own path without pressure</div></div>
          </div>
        </div>`;
    case 'S5':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item step-pill">🛡️ Secure Your Bots</div>
          <div class="anim-item step-pill">🔄 Adapt Over Time</div>
          <div class="anim-item step-pill">🎯 Train to Market &amp; Sell</div>
          <div class="anim-item thumb-card">
            <img src="assets/images/S8-classroom.jpg" alt="Skool Business Agent Courses"/>
            <div><b>Skool Business Agent Courses</b><span>Classroom modules for builders &amp; owners</span></div>
          </div>
        </div>`;
    case 'S6':
      return `
        <div class="lower-third anim-item">
          <div class="lt-name">FORWARD DEPLOYED ENGINEER</div>
          <div class="lt-sub">Embedded AI engineer closing enterprise deals · gateway.deliverypilot.net</div>
        </div>
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item info-card"><b>🎓 Ultimate IT Contractor (Udemy) + LinkedIn</b><span>30,000+ Network · Top 1% · 40+ Contracts Delivered</span></div>
          <div class="anim-item two-col">
            <div class="col-box"><b>📞 Recruiter Calls</b><span>Enterprise pipeline B-roll</span></div>
            <div class="col-box accent"><b>🥽 Live Overlay HUD</b><span>Real-time call practice</span></div>
          </div>
          <div class="anim-item step-pill">🌐 gateway.deliverypilot.net · Humans + Agents</div>
        </div>`;
    case 'S7':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item info-card"><b>🤝 Real Community, Zero Hype</b><span>Long-term friends learning together</span></div>
          <div class="anim-item step-pill">✕ No Hard Sales · No $10,000/month Promise</div>
        </div>`;
    case 'S8':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item two-col">
            <div class="col-box"><b>🧩 No-Code Basics</b><span>Fast automation foundations</span></div>
            <div class="col-box accent"><b>💻 Coded Versions</b><span>Own &amp; fix your stack</span></div>
          </div>
          <div class="anim-item step-pill">🔓 No Single-Vendor Dependence</div>
        </div>`;
    case 'S9':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item step-pill">📍 Cambridge · London · Reading · Oxford</div>
          <div class="anim-item info-card"><b>🔴 REC · Onsite &amp; Sunday Cohorts Recorded</b><span>Watch anytime in the community</span></div>
          <div class="anim-item info-card"><b>📝 Active Community Feed</b><span>Complete assignments · Comment · Post &amp; show your work</span></div>
        </div>`;
    case 'S10':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item step-pill">🎮 Real-Time Strategy · Trade Knowledge</div>
          <div class="anim-item step-pill">📅 Sunday Live Cohorts (Recorded)</div>
          <div class="anim-item step-pill">🎓 Free Courses for All Students</div>
        </div>`;
    case 'S11':
      return `
        <div class="card-stack" data-anim="stagger">
          <div class="anim-item step-pill">⚠️ Not a $10,000/month Get-Rich-Fast Offer</div>
          <div class="anim-item info-card"><b>🌊 Dramatic Change Is Here</b><span>We accept reality &amp; grow together</span></div>
          <div class="anim-item cta-box">🎓 Students Always Free · skool.com/delivery-pilot-8938</div>
        </div>`;
    default:
      return '';
  }
}

let t = 0;
const timelineScenes = [];
for (const f of MANIFEST.frames) {
  const audioFile = join(ROOT, 'public/video/assets/audio', `${f.id}.mp3`);
  const audioDur = Number(probeDuration(audioFile).toFixed(2));
  const dur = Number((audioDur + 0.6).toFixed(2));
  const subs = buildSubtitles(f.vo, t, audioDur);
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
    subs,
  });
  t = Number((t + dur).toFixed(2));
}
const totalDuration = Number(t.toFixed(2));

const sceneSections = timelineScenes.map((s, idx) => {
  const showPresenter = !/end card/i.test(s.framing);
  const presenterHtml = showPresenter
    ? `<div class="presenter"><img src="assets/images/presenter-1.png" alt="Presenter" /></div>`
    : '';
  const subsHtml = s.subs
    .map((sub) => `<div id="${s.sid}-sub-${sub.idx}" class="sub-line">${esc(sub.text)}</div>`)
    .join('\n          ');
  return `      <section id="${s.sid}" class="scene clip" data-start="${s.start}" data-duration="${s.dur}" data-track-index="0" style="z-index:${10 + idx}">
        <div class="scene-inner">
          <div class="bg-wrap"><img class="bg-img" src="${esc(s.img)}" alt="${esc(s.id)}" /><div class="bg-scrim"></div></div>
          <div class="stage-bar">
            <span class="tag">${esc(s.id)}</span>
            <span class="stage-name">${esc(s.name)}</span>
            <span class="path-pill">${esc(s.path)}</span>
          </div>
          <div class="headline"><h2>${esc(s.title)}</h2></div>
          ${presenterHtml}
          <div class="overlay-zone">
            ${sceneOverlayHTML(s)}
          </div>
          <div class="subtitles-zone">
            ${subsHtml}
          </div>
        </div>
      </section>`;
}).join('\n');

const audioTags = timelineScenes.map((s) =>
  `      <audio id="aud-${s.sid}" class="clip" data-start="${s.start}" data-duration="${s.audioDur}" data-track-index="1" data-volume="0.95" src="${esc(s.audio)}"></audio>`
).join('\n');

const tweenLines = timelineScenes.map((s) => {
  const subTweens = s.subs.map((sub) => `
        tl.fromTo("#${s.sid}-sub-${sub.idx}", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, ${sub.start});
        tl.to("#${s.sid}-sub-${sub.idx}", { opacity: 0, y: -6, duration: 0.18, ease: "power2.in" }, ${(sub.start + sub.dur - 0.18).toFixed(2)});`).join('');

  return `
        // ${s.id}: ${s.start}s -> ${(s.start + s.dur).toFixed(2)}s
        tl.fromTo("#${s.sid} .scene-inner", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${s.start});
        tl.fromTo("#${s.sid} .headline", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, ${(s.start + 0.1).toFixed(2)});
        tl.fromTo("#${s.sid} .bg-img", { scale: 1.0 }, { scale: 1.08, duration: ${s.dur}, ease: "none" }, ${s.start});
        tl.fromTo("#${s.sid} .anim-item", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.55, ease: "power3.out" }, ${(s.start + 0.35).toFixed(2)});${subTweens}
        tl.to("#${s.sid} .scene-inner", { opacity: 0, duration: 0.35, ease: "power2.in" }, ${(s.start + s.dur - 0.35).toFixed(2)});`;
}).join('\n');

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
        --ok: #34d399;
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body {
        width: 1920px; height: 1080px; overflow: hidden;
        background: var(--bg); color: var(--ink);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: var(--bg); }
      .scene { position: absolute; inset: 0; width: 1920px; height: 1080px; }
      .scene-inner { position: relative; width: 100%; height: 100%; }
      .bg-wrap { position: absolute; inset: 0; overflow: hidden; }
      .bg-img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .bg-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(11,16,32,0.82) 0%, rgba(11,16,32,0.58) 50%, rgba(11,16,32,0.88) 100%); }
      .stage-bar {
        position: absolute; left: 96px; right: 96px; top: 52px; height: 72px;
        display: flex; align-items: center; gap: 18px; padding: 0 26px;
        background: rgba(16, 26, 51, 0.88); border: 1px solid var(--line); border-radius: 16px;
      }
      .tag { background: var(--brand); color: #111; font-weight: 800; font-size: 22px; padding: 5px 16px; border-radius: 999px; }
      .stage-name { font-weight: 700; font-size: 26px; color: var(--ink); }
      .path-pill {
        margin-left: auto; font-size: 20px; font-weight: 700; color: var(--accent);
        background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.35);
        padding: 5px 15px; border-radius: 999px;
      }
      .headline { position: absolute; left: 96px; right: 96px; top: 144px; height: 110px; display: flex; align-items: center; }
      .headline h2 { font-size: 46px; line-height: 1.15; font-weight: 800; color: #fff; text-shadow: 0 4px 18px rgba(0,0,0,0.6); }
      .presenter {
        position: absolute; left: 96px; top: 278px; width: 360px; height: 480px;
        border-radius: 20px; overflow: hidden; border: 3px solid var(--brand);
        background: #0d1426; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
      }
      .presenter img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .overlay-zone {
        position: absolute; left: 500px; right: 96px; top: 278px; bottom: 180px;
        display: flex; flex-direction: column; justify-content: flex-start; gap: 16px;
      }
      .card-stack { display: flex; flex-direction: column; gap: 14px; }
      .step-pill {
        background: rgba(16, 26, 51, 0.9); border: 1px solid var(--accent);
        border-left: 6px solid var(--brand); border-radius: 14px;
        padding: 16px 24px; font-size: 28px; font-weight: 700; color: #fff;
        box-shadow: 0 12px 30px rgba(0,0,0,0.4);
      }
      .info-card {
        background: rgba(16, 26, 51, 0.9); border: 1px solid var(--line);
        border-radius: 16px; padding: 16px 24px; display: flex; flex-direction: column; gap: 4px;
      }
      .info-card b { font-size: 26px; color: var(--brand); }
      .info-card span { font-size: 22px; color: var(--ink); }
      .bfa-row { display: flex; align-items: center; gap: 14px; }
      .bfa-box {
        flex: 1; text-align: center; background: rgba(16, 26, 51, 0.92);
        border: 2px solid var(--accent); border-radius: 14px; padding: 16px; font-size: 26px; font-weight: 800;
      }
      .bfa-arr { font-size: 30px; color: var(--brand); font-weight: 800; }
      .svg-card {
        background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line);
        border-radius: 16px; padding: 14px 22px;
      }
      .mini-title { font-size: 22px; font-weight: 700; color: var(--accent); margin-bottom: 6px; }
      .jcurve { width: 100%; height: 96px; }
      .formula-box {
        background: rgba(16, 26, 51, 0.92); border: 2px solid var(--brand);
        border-radius: 16px; padding: 16px 24px; font-size: 34px; font-weight: 800; color: #fff;
        display: flex; align-items: center; gap: 16px;
      }
      .formula-box span { color: var(--brand); }
      .formula-box small { margin-left: auto; font-size: 20px; color: var(--accent); font-weight: 600; }
      .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .col-box {
        background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line);
        border-radius: 14px; padding: 16px 20px; display: flex; flex-direction: column; gap: 4px;
      }
      .col-box.accent { border-color: var(--accent); }
      .col-box b { font-size: 24px; color: var(--brand); }
      .col-box span { font-size: 20px; color: var(--ink); }
      .muted-sm { font-size: 20px; color: var(--muted); margin-top: 4px; }
      .thumb-card {
        display: flex; align-items: center; gap: 18px;
        background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line); border-radius: 16px; padding: 12px 18px;
      }
      .thumb-card img { width: 180px; height: 102px; object-fit: cover; border-radius: 10px; }
      .thumb-card b { display: block; font-size: 24px; color: var(--brand); }
      .thumb-card span { font-size: 20px; color: var(--ink); }
      .cta-box {
        background: var(--brand); color: #111; border-radius: 16px;
        padding: 18px 26px; font-size: 30px; font-weight: 800; text-align: center;
      }
      .lower-third {
        position: absolute; left: 96px; bottom: 188px;
        background: rgba(11, 18, 36, 0.94); border-left: 6px solid var(--brand);
        border: 1px solid var(--line); border-left-width: 6px;
        border-radius: 12px; padding: 12px 22px; max-width: 960px;
      }
      .lt-name { font-size: 24px; font-weight: 800; color: #fff; }
      .lt-sub { font-size: 18px; color: var(--accent); margin-top: 2px; }
      .subtitles-zone {
        position: absolute; left: 160px; right: 160px; bottom: 56px; height: 96px;
        display: flex; align-items: center; justify-content: center; pointer-events: none;
      }
      .sub-line {
        position: absolute; opacity: 0;
        background: rgba(7, 11, 22, 0.92); border: 1px solid rgba(245, 158, 11, 0.45);
        border-radius: 14px; padding: 14px 32px;
        font-size: 32px; font-weight: 700; color: #ffffff; text-align: center;
        box-shadow: 0 12px 32px rgba(0,0,0,0.65);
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
console.log(`Built public/video/index.html v2 (${timelineScenes.length} scenes, totalDuration=${totalDuration}s)`);
