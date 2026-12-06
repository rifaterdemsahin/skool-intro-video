#!/usr/bin/env node
// Update the render-pipeline status shown on /progress.
//   node tools/pipeline/status.mjs init v9 "Own VO + DeepInfra music"
//   node tools/pipeline/status.mjs step <key> <todo|running|done|failed> ["note"]
//   node tools/pipeline/status.mjs render <percent> ["note"]
// Writes public/video/render-status.json (served statically, polled by public/progress.html).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const F = join(ROOT, 'public/video/render-status.json');
const STEPS = [
  ['source', 'Find the recording (SD card /Volumes/H2N_SD, newest ZOOM file)'],
  ['transcribe', 'Transcribe with Whisper medium.en (word timings)'],
  ['takes', 'Pick the last good take of every repeated line'],
  ['cut', 'Cut, clean and normalise the voice per scene'],
  ['script', 'Update script, captions and beat anchors to the spoken words'],
  ['music', 'Generate music + SFX with DeepInfra (ACE-Step)'],
  ['mix', 'Mix: duck music under the voice, place SFX'],
  ['compose', 'Build the HyperFrames composition'],
  ['check', 'HyperFrames check + snapshots'],
  ['render', 'Render MP4'],
  ['encode', 'Re-encode under 100 MB, verify loudness and frames'],
  ['publish', 'Update pages, spec and skill; commit, push, deploy'],
];
const now = () => new Date().toISOString();
let s = existsSync(F) ? JSON.parse(readFileSync(F, 'utf8')) : null;
const [cmd, a, b, c] = process.argv.slice(2);
if (cmd === 'init' || !s) s = { version: a || 'v?', title: b || '', started: now(), updated: now(), renderPercent: 0, steps: STEPS.map(([key, label]) => ({ key, label, state: 'todo', note: '', at: null })) };
if (cmd === 'step') { const st = s.steps.find((x) => x.key === a); if (!st) throw new Error('unknown step ' + a); st.state = b; if (c !== undefined) st.note = c; st.at = now(); }
if (cmd === 'render') { s.renderPercent = Number(a); if (b) s.renderNote = b; const st = s.steps.find((x) => x.key === 'render'); st.state = Number(a) >= 100 ? 'done' : 'running'; st.at = now(); }
s.updated = now();
writeFileSync(F, JSON.stringify(s, null, 1));
console.log(`${s.version}: ${s.steps.filter((x) => x.state === 'done').length}/${s.steps.length} done, render ${s.renderPercent}%`);
