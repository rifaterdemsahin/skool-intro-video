#!/usr/bin/env node
// Generate the music bed and sound-effect sources with DeepInfra (ACE-Step text-to-music).
//   DEEPINFRA_API_KEY=... node tools/deepinfra/gen-audio.mjs [music|sfx|all]
// The key comes from the environment or tools/deepinfra/.env (git-ignored: .env*). Never commit it.
// Outputs (raw, before mixing; tools/hyperframes/build-audio.mjs ducks and places them):
//   public/video/assets/audio/deepinfra/music.mp3        motivational instrumental bed, ~video length
//   public/video/assets/audio/deepinfra/sfx-source.mp3   30 s of whooshes / risers / impacts
//   public/video/assets/audio/deepinfra/prompts.json     the exact prompts, seeds and cost estimate
// DeepInfra has no dedicated SFX model (Dec 2026), so SFX are cut from an ACE-Step sound-design track.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const OUT = join(ROOT, 'public/video/assets/audio/deepinfra');
const MODEL = 'ACE-Step/acestep-v15-xl-sft'; // $0.001 per second of generated audio
const envFile = join(ROOT, 'tools/deepinfra/.env');
const KEY = process.env.DEEPINFRA_API_KEY || (existsSync(envFile) ? (readFileSync(envFile, 'utf8').match(/DEEPINFRA_API_KEY=(\S+)/) || [])[1] : '');
if (!KEY) { console.error('Set DEEPINFRA_API_KEY (env or tools/deepinfra/.env)'); process.exit(1); }

const scenes = JSON.parse(await readFile(join(ROOT, 'public/video/scenes.json'), 'utf8'));
const total = Math.min(500, Number(process.env.MUSIC_SECONDS) || Math.ceil(scenes.totalDuration) + 4);

const JOBS = {
  music: {
    file: 'music.mp3', seed: 4207,
    input: {
      prompt: 'uplifting motivational cinematic electronic instrumental for a founder video: warm felt piano motif, soft pulsing synth arpeggio, ' +
        'light four-on-the-floor kick and claps that build, airy pads, rising strings in the final third, hopeful and determined, ' +
        'clean modern mix that leaves space for a spoken voice, no vocals, 104 bpm, D major',
      lyrics: '', instrumental: true, duration: total, bpm: 104, negative_prompt: 'vocals, singing, choir, harsh distortion, lo-fi noise, sad, dark',
      response_format: 'mp3',
    },
  },
  sfx: {
    file: 'sfx-source.mp3', seed: 1203,
    input: {
      prompt: 'cinematic sound design hits only, separated by silence: fast airy whoosh swipes, short rising risers, deep sub impacts, bright digital UI pops, ' +
        'each sound one second long followed by two seconds of silence, no melody, no drums groove, no vocals',
      lyrics: '', instrumental: true, duration: 30, negative_prompt: 'melody, chords, singing, continuous music, beat', response_format: 'mp3',
    },
  },
};

async function run(name) {
  const j = JOBS[name];
  const t = Date.now();
  const res = await fetch(`https://api.deepinfra.com/v1/inference/${MODEL}`, {
    method: 'POST', headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...j.input, seed: j.seed }),
  });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  const out = await res.json();
  const audio = out.audio || out.output || out.audio_url || (out.outputs && out.outputs[0]);
  let buf;
  if (typeof audio === 'string' && audio.startsWith('data:')) buf = Buffer.from(audio.split(',')[1], 'base64');
  else if (typeof audio === 'string' && /^https?:/.test(audio)) buf = Buffer.from(await (await fetch(audio)).arrayBuffer());
  else if (typeof audio === 'string') buf = Buffer.from(audio, 'base64');
  else throw new Error(`${name}: unexpected response keys ${Object.keys(out).join(',')}`);
  await writeFile(join(OUT, j.file), buf);
  console.log(`${j.file}  ${(buf.length / 1e6).toFixed(1)} MB  ${((Date.now() - t) / 1000).toFixed(0)} s  ~$${(j.input.duration * 0.001).toFixed(2)}`);
  return { name, model: MODEL, file: j.file, seed: j.seed, ...j.input, estCostUsd: j.input.duration * 0.001, inferenceStatus: out.inference_status || null };
}

await mkdir(OUT, { recursive: true });
const which = process.argv[2] || 'all';
const done = [];
for (const n of which === 'all' ? Object.keys(JOBS) : [which]) done.push(await run(n));
const pf = join(OUT, 'prompts.json');
const prev = existsSync(pf) ? JSON.parse(readFileSync(pf, 'utf8')) : {};
for (const d of done) prev[d.name] = d;
await writeFile(pf, JSON.stringify(prev, null, 1));
