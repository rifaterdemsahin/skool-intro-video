#!/usr/bin/env python3
"""Previsualisation: one frame per scene, built from the script and the storyboard.

Usage:
  python3 previs.py --manifest-only          # write public/previs/manifest.json (no API calls)
  python3 previs.py --dry-run                # show what would be generated and the cost cap
  DEEPINFRA_API_KEY=... python3 previs.py    # generate pending frames, capped at BUDGET_USD

Rules:
- Existing footage is used first where it is usable (see FOOTAGE).
- Only scenes with no usable footage are generated.
- The API key is read from the DEEPINFRA_API_KEY environment variable. It is never written to disk.
"""
import base64
import json
import os
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SEED = ROOT / 'skills/skool-intro-video/example/script-ours.json'
OUT = ROOT / 'public/previs'
MODEL = 'black-forest-labs/FLUX-1-schnell'
BUDGET_USD = 2.00
COST_PER_IMAGE_USD = 0.01   # planning estimate; check the DeepInfra dashboard for the real price
MAX_IMAGES = 20

# Usable existing footage, by scene id. Frames were taken from video.mp4.
FOOTAGE = {
    'S8': 'footage/S8-classroom.jpg',   # classroom course screens
    'S10': 'footage/S10-sunday.jpg',    # "Every Sunday" live card
    'S11': 'footage/S11-app.jpg',       # Skool app download
}
# Scenes that show you on camera: they need your footage, not a generated face.
PRESENTER_SCENES = {'S2', 'S7'}

STYLE = ('clean editorial 2D illustration, dark navy background #0b1020, amber #f59e0b and cyan #38bdf8 accents, '
         'wide 16:9 composition, lots of empty space for captions, no text, no logos, no real people, no faces')
PROMPTS = {
    'S1': 'a glowing doorway opening onto a bright horizon, a path of small lights leading forward',
    'S3': 'a city skyline with new towers rising, new job icons and resource crates appearing from distant unknown places',
    'S4': 'a split scene: on the left a single small office with one desk, on the right a large enterprise building',
    'S5': 'an AI bot secured inside a glass shield, a small business storefront, bot gears being tuned',
    'S6': 'a contractor badge, a network of connected people nodes, a briefcase and a rising arrow of contracts',
    'S9': 'a bright meetup room with people in silhouette around a table, map pin markers for four UK cities',
}


def load_scenes():
    return json.loads(SEED.read_text())['scenes']


def build_manifest(scenes):
    OUT.mkdir(parents=True, exist_ok=True)
    items = []
    for s in scenes:
        sid = s['id']
        entry = {
            'id': sid, 'time': s['time'], 'name': s['name'], 'path': s.get('path', 'Core'),
            'framing': s.get('framing', ''), 'stage': f"{sid} · {s['name']}",
            'title': s.get('onscreen', ''), 'vo': s['vo'], 'visual': s.get('visual', ''),
        }
        gen_img = f'generated/{sid}.jpg'
        if sid in FOOTAGE:
            entry.update(source='footage', image=FOOTAGE[sid], prompt=None)
        elif sid in PRESENTER_SCENES:
            entry.update(source='presenter', image=None, prompt=None)
        elif sid in PROMPTS:
            done = (OUT / gen_img).exists()
            entry.update(source='generated' if done else 'pending',
                         image=gen_img if done else None,
                         prompt=f'{PROMPTS[sid]}, {STYLE}')
        else:
            entry.update(source='placeholder', image=None, prompt=None)
        items.append(entry)
    (OUT / 'manifest.json').write_text(json.dumps(
        {'model': MODEL, 'budget_usd': BUDGET_USD, 'frames': items}, indent=2, ensure_ascii=False))
    return items


def generate(items, dry_run):
    pending = [f for f in items if f['source'] == 'pending']
    planned = pending[:MAX_IMAGES]
    cost = len(planned) * COST_PER_IMAGE_USD
    print(f'pending frames: {len(pending)} · planned: {len(planned)} · estimated cost ${cost:.2f} (cap ${BUDGET_USD:.2f})')
    if cost > BUDGET_USD:
        sys.exit('estimated cost is over budget; reduce MAX_IMAGES')
    if dry_run:
        for f in planned:
            print(' -', f['id'], f['prompt'][:90] + '…')
        return
    key = os.environ.get('DEEPINFRA_API_KEY')
    if not key:
        sys.exit('DEEPINFRA_API_KEY is not set. Nothing generated.')
    spent = 0.0
    (OUT / 'generated').mkdir(parents=True, exist_ok=True)
    for f in planned:
        if spent + COST_PER_IMAGE_USD > BUDGET_USD:
            print('budget reached, stopping')
            break
        body = json.dumps({'prompt': f['prompt'], 'width': 1280, 'height': 720, 'num_inference_steps': 4}).encode()
        req = urllib.request.Request(
            f'https://api.deepinfra.com/v1/inference/{MODEL}', data=body,
            headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'}, method='POST')
        res = json.load(urllib.request.urlopen(req, timeout=180))
        img = res['images'][0]
        if img.startswith('data:'):
            img = img.split(',', 1)[1]
        (OUT / f['image']).write_bytes(base64.b64decode(img))
        spent += COST_PER_IMAGE_USD
        print('generated', f['id'])
    build_manifest(load_scenes())
    print(f'done · estimated spend ${spent:.2f}')


if __name__ == '__main__':
    scenes = load_scenes()
    items = build_manifest(scenes)
    if '--manifest-only' in sys.argv:
        print('manifest written:', len(items), 'frames')
    else:
        generate(items, dry_run='--dry-run' in sys.argv)
