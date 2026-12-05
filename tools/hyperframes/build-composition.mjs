#!/usr/bin/env node
// Build public/video/index.html (HyperFrames v3 composition) from public/previs/manifest.json
// Implements word-level red+white animated subtitles with drop shadows, voice-timed overlays,
// emojis, company logos, GitHub repos card, UNKNOWN > KNOWN, Autocratic vs Pilots, etc.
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

// Split VO text into timed subtitle chunks with per-word timing for white/red karaoke highlight.
function buildSubtitles(vo, start, audioDur) {
  const words = String(vo || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const chunks = [];
  const size = 9;
  for (let i = 0; i < words.length; i += size) {
    chunks.push(words.slice(i, i + size));
  }
  const totalWords = words.length;
  let cur = start;
  return chunks.map((wordList, idx) => {
    const wc = wordList.length;
    const dur = Math.max(0.8, Number(((wc / totalWords) * audioDur).toFixed(2)));
    const wDur = dur / wc;
    const timedWords = wordList.map((w, wi) => ({
      wi,
      word: w,
      at: Number((cur + wi * wDur).toFixed(2)),
      wDur: Number(Math.max(0.12, wDur).toFixed(2)),
    }));
    const item = { idx, words: timedWords, start: Number(cur.toFixed(2)), dur };
    cur += dur;
    return item;
  });
}

// Scene-specific timed visual overlays (each .timed-el has data-at relative to scene start)
function sceneOverlayHTML(s) {
  switch (s.id) {
    case 'S1':
      return `
        <div class="card-stack">
          <div class="timed-el step-pill" data-at="4.2">💰 1 · Make Money with AI</div>
          <div class="timed-el step-pill" data-at="5.4">🛟 2 · Save Money &amp; Time</div>
          <div class="timed-el step-pill" data-at="6.5">👥 3 · Build a Customer Base</div>
          <div class="timed-el step-pill" data-at="7.8">🏆 4 · Get Recognised for AI Skills</div>
        </div>`;
    case 'S2':
      return `
        <div class="lower-third timed-el" data-at="0.8">
          <div class="lt-name">👨‍💻 Rifat Erdem Sahin · Founder, Delivery Pilot</div>
          <div class="lt-sub">🔗 linkedin.com/in/rifaterdemsahin · 🐙 600+ GitHub Repos · 📍 Cambridge, UK</div>
        </div>
        <div class="card-stack">
          <div class="timed-el thumb-card" data-at="4.0">
            <img src="assets/images/skool-main.png" alt="Delivery Pilot Skool"/>
            <div><b>🏫 Delivery Pilot Community (Skool)</b><span>skool.com/delivery-pilot-8938 · Live Classroom &amp; Digital Board</span></div>
          </div>
          <div class="timed-el bfa-row" data-at="8.5">
            <span class="bfa-box">🔨 BUILD</span><span class="bfa-arr">→</span>
            <span class="bfa-box">🔧 FIX</span><span class="bfa-arr">→</span>
            <span class="bfa-box">🔄 ADAPT</span>
          </div>
          <div class="timed-el logos-row" data-at="17.5">
            <span class="logo-chip">🪟 Microsoft</span>
            <span class="logo-chip">🔵 IBM</span>
            <span class="logo-chip">🟣 Accenture</span>
            <span class="logo-chip">🌐 Capgemini</span>
            <span class="logo-chip">🏦 Goldman Sachs</span>
          </div>
          <div class="timed-el thumb-card" data-at="23.0">
            <img src="assets/images/github-profile.png" alt="GitHub 600+ Repos"/>
            <div><b>🐙 github.com/rifaterdemsahin</b><span>600+ Repositories · Real-World AI Systems</span></div>
          </div>
          <div class="timed-el info-card" data-at="29.0"><b>🌉 Skills Gap → Transformation</b><span>Newcomers → Confident Self-Learning AI Builders</span></div>
        </div>`;
    case 'S3':
      return `
        <div class="lower-third timed-el" data-at="4.0">
          <div class="lt-name">✈️ DELIVERY PILOT</div>
          <div class="lt-sub">🧩 Integration = putting code together · 🚀 Delivery = creating meaningful value</div>
        </div>
        <div class="card-stack">
          <div class="timed-el svg-card" data-at="1.5">
            <div class="mini-title">📈 More Jobs · The AI J-Curve</div>
            <svg viewBox="0 0 360 95" class="jcurve">
              <path d="M 15 58 Q 75 88 135 72 T 340 14" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
              <circle cx="340" cy="14" r="7" fill="#f59e0b"/>
            </svg>
          </div>
          <div class="timed-el formula-box" data-at="7.5">UNKNOWN <span>&gt;</span> KNOWN <small>✈️ Pilots Bring Vast Resources → Abundance</small></div>
          <div class="timed-el two-col" data-at="12.5">
            <div class="col-box"><b>👑 Autocratic Order</b><span>Centralised control, fewer choices</span></div>
            <div class="col-box accent"><b>✈️ Pilots Creating Freedom</b><span>More pilots = shared abundance</span></div>
          </div>
          <div class="timed-el info-card" data-at="16.5"><b>🧠 Self-Learning → 🤝 Helping Others</b><span>Share GitHub &amp; web pages built to motivate the community</span></div>
        </div>`;
    case 'S4':
      return `
        <div class="lower-third timed-el" data-at="6.0">
          <div class="lt-name">🎯 IKIGAI</div>
          <div class="lt-sub">❤️ What you love × 💪 Skill × 🌍 World needs × 💰 What pays</div>
        </div>
        <div class="card-stack">
          <div class="timed-el two-col" data-at="1.0">
            <div class="col-box"><b>👔 Employee</b><span>1 Customer (Your Employer)</span></div>
            <div class="col-box accent"><b>🏢 1-Person Company</b><span>Multiple Customers · Same Roadmap</span></div>
          </div>
          <div class="timed-el svg-card" data-at="7.0" style="display:flex;align-items:center;gap:18px">
            <svg viewBox="0 0 120 120" width="92" height="92">
              <circle cx="60" cy="36" r="24" fill="rgba(245,158,11,0.32)" stroke="#f59e0b" stroke-width="2"/>
              <circle cx="60" cy="84" r="24" fill="rgba(56,189,248,0.32)" stroke="#38bdf8" stroke-width="2"/>
              <circle cx="36" cy="60" r="24" fill="rgba(52,211,153,0.32)" stroke="#34d399" stroke-width="2"/>
              <circle cx="84" cy="60" r="24" fill="rgba(248,113,113,0.32)" stroke="#f87171" stroke-width="2"/>
            </svg>
            <div><b>✨ AI Makes Reaching Ikigai Easier</b><div class="muted-sm">Find your own path without pressure</div></div>
          </div>
        </div>`;
    case 'S5':
      return `
        <div class="card-stack">
          <div class="timed-el step-pill" data-at="1.0">🛡️ Secure · 🔄 Adapt · 🎯 Train Your Bots</div>
          <div class="timed-el info-card" data-at="7.5"><b>🧭 Different Pilots, Different Ways of Working</b><span>Not just for business owners — for every AI builder</span></div>
          <div class="timed-el thumb-card" data-at="14.0">
            <img src="assets/images/skool-roadmap.png" alt="Skool Roadmap & Business Agent Courses"/>
            <div><b>🎓 Skool Roadmap &amp; Business Agent Courses</b><span>Classroom modules to manage, market &amp; sell</span></div>
          </div>
        </div>`;
    case 'S6':
      return `
        <div class="lower-third timed-el" data-at="5.0">
          <div class="lt-name">🚀 FORWARD DEPLOYED ENGINEER</div>
          <div class="lt-sub">Embedded AI builder closing enterprise deals · 🌐 gateway.deliverypilot.net</div>
        </div>
        <div class="card-stack">
          <div class="timed-el info-card" data-at="1.5"><b>🎓 Ultimate IT Contractor (Udemy) + 🔗 LinkedIn</b><span>30,000+ Network · Top 1% · 40+ Contracts Delivered</span></div>
          <div class="timed-el two-col" data-at="8.0">
            <div class="col-box"><b>📞 Recruiter Calls B-Roll</b><span>Enterprise interview pipeline</span></div>
            <div class="col-box accent"><b>🥽 Live Overlay HUD</b><span>Heads-up display to practice live</span></div>
          </div>
          <div class="timed-el thumb-card" data-at="15.0">
            <img src="assets/images/gateway-home.png" alt="gateway.deliverypilot.net"/>
            <div><b>🌐 gateway.deliverypilot.net</b><span>🤖 Humans + Agents Enterprise Gateway</span></div>
          </div>
        </div>`;
    case 'S7':
      return `
        <div class="card-stack">
          <div class="timed-el thumb-card" data-at="1.0">
            <img src="assets/images/S10-community.jpg" alt="Delivery Pilot Community"/>
            <div><b>🤝 Real Community, Zero Hype</b><span>Long-term friends growing together</span></div>
          </div>
          <div class="timed-el step-pill" data-at="4.5">📝 Note: No Hard Sales · No $10,000/month Promise</div>
        </div>`;
    case 'S8':
      return `
        <div class="card-stack">
          <div class="timed-el two-col" data-at="1.0">
            <div class="col-box"><b>🧩 No-Code Basics</b><span>Fast automation foundations</span></div>
            <div class="col-box accent"><b>💻 Coded Versions</b><span>Own &amp; fix your stack</span></div>
          </div>
          <div class="timed-el step-pill" data-at="4.5">🔓 No Single-Vendor Dependence</div>
        </div>`;
    case 'S9':
      return `
        <div class="card-stack">
          <div class="timed-el step-pill" data-at="1.0">📍 Cambridge · London · Reading · Oxford</div>
          <div class="timed-el thumb-card" data-at="5.0">
            <img src="assets/images/S10-community.jpg" alt="Onsite and Sunday Cohorts"/>
            <div><b>🔴 REC · Onsite &amp; Sunday Cohorts Recorded</b><span>Watch anytime in the community</span></div>
          </div>
          <div class="timed-el info-card" data-at="9.5"><b>📝 Active Community Feed</b><span>Complete assignments · Comment · Post &amp; show your work</span></div>
        </div>`;
    case 'S10':
      return `
        <div class="card-stack">
          <div class="timed-el step-pill" data-at="1.0">🎮 Real-Time Strategy · Trade Knowledge</div>
          <div class="timed-el step-pill" data-at="4.5">📅 Sunday Live Cohorts (Recorded)</div>
          <div class="timed-el step-pill" data-at="8.0">🎓 Free Courses for All Students</div>
        </div>`;
    case 'S11':
      return `
        <div class="card-stack">
          <div class="timed-el step-pill" data-at="1.0">📝 Note: Not a $10,000/month Get-Rich-Fast Offer</div>
          <div class="timed-el info-card" data-at="6.0"><b>🌊 Dramatic Change Footage · Reality Check</b><span>We accept the change &amp; grow together</span></div>
          <div class="timed-el cta-box" data-at="11.0">🎓 Students Always Free · skool.com/delivery-pilot-8938</div>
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
  const subsHtml = s.subs.map((sub) => {
    const wordsHtml = sub.words
      .map((w) => `<span id="${s.sid}-sub-${sub.idx}-w-${w.wi}" class="sub-w">${esc(w.word)}</span>`)
      .join(' ');
    return `<div id="${s.sid}-sub-${sub.idx}" class="sub-line">${wordsHtml}</div>`;
  }).join('\n          ');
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
  // Timed overlay elements
  const overlayHtml = sceneOverlayHTML(s);
  const atMatches = [...overlayHtml.matchAll(/class="([^"]*timed-el[^"]*)"[^>]*data-at="([\d.]+)"/g)];
  // We animate all .timed-el children by selector nth-of-type or assign ids? Let's use data-at via GSAP on DOM query in script!
  const subTweens = s.subs.map((sub) => {
    const wordTweens = sub.words.map((w) =>
      `        tl.to("#${s.sid}-sub-${sub.idx}-w-${w.wi}", { color: "#ff3b3b", scale: 1.08, duration: 0.08, ease: "power1.out" }, ${w.at});`
    ).join('\n');
    return `
        tl.fromTo("#${s.sid}-sub-${sub.idx}", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, ${sub.start});
${wordTweens}
        tl.to("#${s.sid}-sub-${sub.idx}", { opacity: 0, y: -6, duration: 0.16, ease: "power2.in" }, ${(sub.start + sub.dur - 0.16).toFixed(2)});`;
  }).join('');

  return `
        // ${s.id}: ${s.start}s -> ${(s.start + s.dur).toFixed(2)}s
        tl.fromTo("#${s.sid} .scene-inner", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${s.start});
        tl.fromTo("#${s.sid} .headline", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, ${(s.start + 0.1).toFixed(2)});
        tl.fromTo("#${s.sid} .bg-img", { scale: 1.0 }, { scale: 1.08, duration: ${s.dur}, ease: "none" }, ${s.start});
        document.querySelectorAll("#${s.sid} .timed-el").forEach((el) => {
          const at = ${s.start} + parseFloat(el.dataset.at || "0.4");
          tl.fromTo(el, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" }, at);
        });${subTweens}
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
        --bg: #0b1020; --panel: #101a33; --line: #22304f;
        --ink: #e7ecf7; --muted: #9aa6c4; --brand: #f59e0b; --accent: #38bdf8;
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1920px; height: 1080px; overflow: hidden; background: var(--bg); color: var(--ink); font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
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
      .headline { position: absolute; left: 96px; right: 96px; top: 144px; height: 104px; display: flex; align-items: center; }
      .headline h2 { font-size: 44px; line-height: 1.15; font-weight: 800; color: #fff; text-shadow: 0 4px 18px rgba(0,0,0,0.6); }
      .presenter {
        position: absolute; left: 96px; top: 270px; width: 350px; height: 465px;
        border-radius: 20px; overflow: hidden; border: 3px solid var(--brand);
        background: #0d1426; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
      }
      .presenter img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .overlay-zone { position: absolute; left: 486px; right: 96px; top: 270px; bottom: 180px; display: flex; flex-direction: column; gap: 10px; }
      .card-stack { display: flex; flex-direction: column; gap: 10px; }
      .step-pill {
        background: rgba(16, 26, 51, 0.92); border: 1px solid var(--accent); border-left: 6px solid var(--brand);
        border-radius: 14px; padding: 12px 20px; font-size: 24px; font-weight: 700; color: #fff;
        box-shadow: 0 12px 30px rgba(0,0,0,0.4);
      }
      .info-card {
        background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line);
        border-radius: 14px; padding: 11px 18px; display: flex; flex-direction: column; gap: 2px;
      }
      .info-card b { font-size: 22px; color: var(--brand); }
      .info-card span { font-size: 18px; color: var(--ink); }
      .bfa-row { display: flex; align-items: center; gap: 10px; }
      .bfa-box { flex: 1; text-align: center; background: rgba(16, 26, 51, 0.92); border: 2px solid var(--accent); border-radius: 12px; padding: 10px; font-size: 22px; font-weight: 800; }
      .bfa-arr { font-size: 24px; color: var(--brand); font-weight: 800; }
      .logos-row { display: flex; gap: 8px; flex-wrap: wrap; }
      .logo-chip { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.22); border-radius: 10px; padding: 7px 14px; font-size: 18px; font-weight: 700; color: #fff; }
      .gh-card { background: #0d1117; border: 1px solid #30363d; border-radius: 14px; padding: 10px 18px; }
      .gh-head { font-size: 20px; font-weight: 800; color: #58a6ff; display: flex; justify-content: space-between; }
      .gh-head span { color: var(--brand); }
      .gh-bars { display: flex; gap: 8px; margin-top: 6px; }
      .gh-bars span { background: #161b22; border: 1px solid #30363d; border-radius: 999px; padding: 3px 10px; font-size: 15px; color: #c9d1d9; }
      .svg-card { background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line); border-radius: 14px; padding: 12px 20px; }
      .mini-title { font-size: 21px; font-weight: 700; color: var(--accent); margin-bottom: 4px; }
      .jcurve { width: 100%; height: 82px; }
      .formula-box {
        background: rgba(16, 26, 51, 0.94); border: 2px solid var(--brand);
        border-radius: 14px; padding: 14px 22px; font-size: 32px; font-weight: 800; color: #fff;
        display: flex; align-items: center; gap: 14px;
      }
      .formula-box span { color: var(--brand); }
      .formula-box small { margin-left: auto; font-size: 19px; color: var(--accent); font-weight: 600; }
      .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .col-box { background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line); border-radius: 14px; padding: 14px 18px; display: flex; flex-direction: column; gap: 4px; }
      .col-box.accent { border-color: var(--accent); }
      .col-box b { font-size: 22px; color: var(--brand); }
      .col-box span { font-size: 19px; color: var(--ink); }
      .muted-sm { font-size: 19px; color: var(--muted); margin-top: 4px; }
      .thumb-card { display: flex; align-items: center; gap: 16px; background: rgba(16, 26, 51, 0.92); border: 1px solid var(--line); border-radius: 14px; padding: 10px 16px; }
      .thumb-card img { width: 165px; height: 94px; object-fit: cover; border-radius: 10px; }
      .thumb-card b { display: block; font-size: 22px; color: var(--brand); }
      .thumb-card span { font-size: 19px; color: var(--ink); }
      .cta-box { background: var(--brand); color: #111; border-radius: 14px; padding: 16px 24px; font-size: 28px; font-weight: 800; text-align: center; }
      .lower-third {
        position: absolute; left: -390px; top: 482px; width: 350px;
        background: rgba(11, 18, 36, 0.95); border: 1px solid var(--line); border-left: 6px solid var(--brand);
        border-radius: 12px; padding: 10px 14px; z-index: 20;
      }
      .lt-name { font-size: 18px; font-weight: 800; color: #fff; line-height: 1.2; }
      .lt-sub { font-size: 14px; color: var(--accent); margin-top: 4px; line-height: 1.25; }
      .subtitles-zone {
        position: absolute; left: 140px; right: 140px; bottom: 52px; height: 104px;
        display: flex; align-items: center; justify-content: center; pointer-events: none; z-index: 30;
      }
      .sub-line {
        position: absolute; opacity: 0;
        background: rgba(5, 8, 18, 0.78); border-radius: 12px; padding: 12px 28px;
        font-size: 34px; font-weight: 800; color: #ffffff; text-align: center;
        text-shadow: 0 3px 12px rgba(0, 0, 0, 0.95), 0 0 22px rgba(0, 0, 0, 0.85);
        box-shadow: 0 10px 28px rgba(0,0,0,0.65);
      }
      .sub-w { display: inline-block; color: #ffffff; transition: none; }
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
console.log(`Built public/video/index.html v3 (${timelineScenes.length} scenes, totalDuration=${totalDuration}s)`);
