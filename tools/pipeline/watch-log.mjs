#!/usr/bin/env node
// Follow a render log and mirror its @hf-progress lines into /progress:  node tools/pipeline/watch-log.mjs <log>
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const log = process.argv[2];
let last = -1;
const tick = () => {
  if (!existsSync(log)) return;
  const all = [...readFileSync(log, 'utf8').matchAll(/@hf-progress (\{[^\n]*\})/g)];
  const m = all.pop(); if (!m) return;
  let j; try { j = JSON.parse(m[1]); } catch { return; }
  if (j.pct !== last && j.pct < 100) { last = j.pct; execFileSync('node', [join(ROOT, 'tools/pipeline/status.mjs'), 'render', String(Math.floor(j.pct)), `${j.code}${j.total ? ` ${j.done}/${j.total}` : ''}`]); }
  if (/Render complete|Rendered to|✓.*\.mp4/i.test(readFileSync(log, 'utf8').slice(-2000))) process.exit(0);
};
setInterval(tick, 2000); tick();
