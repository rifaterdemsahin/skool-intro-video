#!/usr/bin/env python3
"""Turn the presenter's own recording into per-scene voice-over files.

    python3 -I tools/voice/build_own_vo.py public/video/assets/audio/own-vo/cutlist.json
    (OUT_DIR=/tmp/x to write elsewhere, e.g. to verify a rebuild)

The cut list says, for every scene, which parts of the recording to keep (the LAST good take of any
repeated line) and the exact words spoken there. For each scene this writes
  public/video/assets/audio/<ID>.mp3         cleaned voice (high-pass, denoise, gentle compression)
  public/video/assets/audio/<ID>.words.json  word timings in the Kokoro format the composition uses
Word timings come from Whisper (word_timestamps) and are aligned to the cut-list text, so captions show
the corrected spelling (names, brands) while keeping the real timing. Build-audio.mjs normalizes loudness.
"""
import json, os, re, subprocess, sys, difflib, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
AUDIO = os.environ.get('OUT_DIR') or os.path.join(ROOT, 'public/video/assets/audio')
rel = lambda p: p if os.path.isabs(p) else os.path.join(ROOT, p)
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())


def run(args):
    subprocess.run(args, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def main(cut_path):
    cut = json.load(open(cut_path))
    src = rel(cut['source'])
    wj = json.load(open(rel(cut['whisperJson'])))
    allw = [(w['start'], w['end'], w['word'].strip()) for s in wj['segments'] for w in s.get('words', [])]
    pad_in, pad_out, gap = cut.get('padIn', 0.12), cut.get('padOut', 0.25), cut.get('joinGap', 0.22)
    report = []
    for sc in cut['scenes']:
        sid, ranges, text = sc['id'], sc['ranges'], sc['text']
        tmp = tempfile.mkdtemp()
        parts, words, t = [], [], 0.0
        for k, (a, b) in enumerate(ranges):
            a0, b0 = max(0, a - pad_in), b + pad_out
            p = os.path.join(tmp, f'p{k}.wav')
            run(['ffmpeg', '-y', '-ss', f'{a0:.3f}', '-to', f'{b0:.3f}', '-i', src, '-ac', '1', '-ar', '44100',
                 '-af', f'afade=t=in:st=0:d=0.03,afade=t=out:st={b0 - a0 - 0.06:.3f}:d=0.06', p])
            parts.append(p)
            for (ws, we, w) in allw:
                if ws >= a - 0.05 and we <= b + 0.3:
                    words.append({'w': w, 'start': round(t + ws - a0, 3), 'end': round(t + we - a0, 3)})
            t += (b0 - a0)
            if k < len(ranges) - 1:
                g = os.path.join(tmp, f'g{k}.wav')
                run(['ffmpeg', '-y', '-f', 'lavfi', '-i', f'anullsrc=r=44100:cl=mono', '-t', str(gap), g])
                parts.append(g)
                t += gap
        lst = os.path.join(tmp, 'list.txt')
        open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
        out = os.path.join(AUDIO, f'{sid}.mp3')
        clean = 'highpass=f=80,afftdn=nf=-28,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=180:makeup=2,alimiter=limit=0.95'
        run(['ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-af', clean, '-ar', '44100', '-ac', '1', '-b:a', '192k', out])

        # Align Whisper words to the cut-list text: matched words keep Whisper's timing, the rest interpolate.
        target = text.split()
        A, B = [norm(w['w']) for w in words], [norm(w) for w in target]
        times = [None] * len(target)
        for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
            for i in range(blk.size):
                times[blk.b + i] = (words[blk.a + i]['start'], words[blk.a + i]['end'])
        matched = sum(1 for x in times if x)
        total = t
        for i in range(len(target)):
            if times[i]:
                continue
            j = i
            while j < len(target) and not times[j]:
                j += 1
            lo = times[i - 1][1] if i > 0 and times[i - 1] else 0.05
            hi = times[j][0] if j < len(target) else total - pad_out
            n = j - i
            for k in range(n):
                times[i + k] = (round(lo + (hi - lo) * k / n, 3), round(lo + (hi - lo) * (k + 1) / n, 3))
        wout = [{'w': w, 'start': s, 'end': e} for w, (s, e) in zip(target, times)]
        json.dump(wout, open(os.path.join(AUDIO, f'{sid}.words.json'), 'w'), indent=1)
        report.append(f'{sid}: {total:6.2f}s  {len(target)} words, {matched} timed by Whisper ({matched * 100 // max(1, len(target))}%), {len(ranges)} range(s)')
    print('\n'.join(report))


if __name__ == '__main__':
    main(sys.argv[1])
