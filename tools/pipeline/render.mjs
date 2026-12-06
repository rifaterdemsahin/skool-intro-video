#!/usr/bin/env node
// Render with live progress on /progress:  node tools/pipeline/render.mjs v9
// Runs the HyperFrames render in public/video, parses its progress output and updates render-status.json.
import { spawn, execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const v = process.argv[2] || 'v9';
const CLI = process.env.HF_CLI || '/Users/rifaterdemsahin/.claude/skills/hyperframes/scripts/plugin-cli.mjs';
const status = (...a) => execFileSync('node', [join(ROOT, 'tools/pipeline/status.mjs'), ...a]);
let last = -1;
const p = spawn('node', [CLI, 'render', '-o', `renders/skool-intro-${v}-master.mp4`, '--skill=hyperframes'], { cwd: join(ROOT, 'public/video') });
// The CLI prints machine-readable lines: @hf-progress {"code":"extract_video","done":3437,"total":8972,"pct":14}
const onData = (d) => {
  const s = d.toString();
  process.stdout.write(s);
  for (const m of s.matchAll(/@hf-progress (\{[^\n]*\})/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { continue; }
    const pct = Math.floor(Number(j.pct));
    if (Number.isFinite(pct) && pct !== last && pct < 100) {
      last = pct;
      status('render', String(pct), `${j.code}${j.total ? ` ${j.done}/${j.total}` : ''}`);
    }
  }
};
p.stdout.on('data', onData); p.stderr.on('data', onData);
p.on('close', (code) => {
  if (code === 0) status('render', '100', `renders/skool-intro-${v}-master.mp4`); else status('step', 'render', 'failed', `exit ${code}`);
  process.exit(code);
});
