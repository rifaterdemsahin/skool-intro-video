// Script workshop v2: our script (editable, versioned) beside the competitor reference (read only, versioned).
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WPM = 150;
  const NOTE_KEY = 'dp-script-notes-v2';

  let ours = { versions: [], selectedId: null };
  let scenes = [];
  let meta = {};
  let comp = { versions: [] };
  let notes = JSON.parse(localStorage.getItem(NOTE_KEY) || '{"general":"","scenes":{}}');
  notes.scenes = notes.scenes || {};
  notes.general = notes.general || '';

  const setStatus = (msg, cls = '') => { const el = $('status'); el.textContent = msg; el.className = 'status ' + cls; };
  const wordCount = (t) => ((t || '').match(/\b[\w’'-]+\b/g) || []).length;
  const saveNotes = () => {
    localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
    const n = Object.values(notes.scenes).filter(v => v && v.trim()).length + (notes.general.trim() ? 1 : 0);
    $('notesCount').textContent = n + ' feedback note(s)';
  };

  // ---------- activity log (your updates, stored on the server) ----------
  let actBuf = [];
  let actTimer = null;
  async function flushActivity() {
    clearTimeout(actTimer);
    actTimer = null;
    if (!actBuf.length) return;
    const detail = actBuf.join('; ');
    actBuf = [];
    try {
      await fetch('/api/activity', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'edit', detail }), keepalive: true });
      loadActivity();
    } catch (e) { /* offline: the next edit will retry with new text */ }
  }
  function logActivity(text) {
    actBuf.push(text);
    if (!actTimer) actTimer = setTimeout(flushActivity, 2500);
  }
  window.addEventListener('beforeunload', () => { if (actBuf.length) flushActivity(); });
  async function loadActivity() {
    try {
      const { activity } = await (await fetch('/api/activity')).json();
      $('activity').innerHTML = activity.length
        ? activity.map(a => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><span class="stat">${new Date(a.at).toLocaleString()}</span> <span class="pill ${a.action === 'version saved' ? 'gold' : ''}">${esc(a.action)}</span><div style="margin-top:4px;font-size:14px">${esc(a.detail)}</div></div>`).join('')
        : '<p class="stat">No updates yet.</p>';
    } catch (e) {
      $('activity').innerHTML = '<p class="stat flag">Could not load activity.</p>';
    }
  }

  // ---------- our script ----------
  async function loadOurs(keepSelection) {
    const res = await fetch('/api/scripts?doc=ours');
    if (!res.ok) throw new Error('load failed: ' + res.status);
    const data = await res.json();
    ours.versions = data.versions;
    if (!keepSelection || !ours.versions.find(v => v.id === ours.selectedId)) {
      ours.selectedId = ours.versions[ours.versions.length - 1].id;
    }
    meta = await fetch('/skills/skool-intro-video/example/script-ours.json').then(r => r.json()).catch(() => ({}));
    selectVersion(ours.selectedId, false);
    renderVersionSelect();
    loadActivity();
  }

  function selectVersion(id, announce = true) {
    const v = ours.versions.find(x => x.id === id);
    if (!v) return;
    ours.selectedId = id;
    scenes = JSON.parse(JSON.stringify(v.scenes));
    $('docTitle').textContent = meta.title || 'Our script';
    $('docFormat').textContent = `${v.label} · ${new Date(v.createdAt).toLocaleString()} · ${meta.format || ''}`;
    $('generalNote').value = notes.general;
    render();
    renderVersions();
    renderVersionSelect();
    if (announce) { setStatus(`Showing ${v.label}. Edits stay local until you save a version.`, 'ok'); logActivity(`opened ${v.label}`); }
  }

  function renderVersionSelect() {
    $('versionSelect').innerHTML = [...ours.versions].reverse().map(v =>
      `<option value="${esc(v.id)}" ${v.id === ours.selectedId ? 'selected' : ''}>${esc(v.label)} · ${new Date(v.createdAt).toLocaleDateString()}</option>`).join('');
  }

  function stats() {
    const words = scenes.reduce((n, s) => n + wordCount(s.vo), 0);
    $('sceneCount').textContent = scenes.length;
    $('wordCount').textContent = words;
    $('runtime').textContent = `${Math.round((words / WPM) * 60)}s`;
    const ph = scenes.filter(s => /\[[^\]]*\]/.test((s.vo || '') + ' ' + (s.onscreen || ''))).length;
    $('flags').textContent = ph ? `⚠ ${ph} scene(s) still have [placeholders]` : '';
  }

  function render() {
    $('scenes').innerHTML = scenes.map((s, i) => `
      <div class="scene" data-i="${i}">
        <div class="scene-head">
          <input type="text" data-f="id" value="${esc(s.id)}" style="max-width:70px">
          <input type="text" data-f="name" value="${esc(s.name)}">
          <input type="text" data-f="time" value="${esc(s.time)}" style="max-width:130px">
          <button class="btn" data-act="up" title="Move up">↑</button>
          <button class="btn" data-act="down" title="Move down">↓</button>
          <button class="btn" data-act="dup" title="Duplicate">⧉</button>
          <button class="btn danger" data-act="del" title="Delete">🗑</button>
        </div>
        <div class="scene-head">
          <input type="text" data-f="path" value="${esc(s.path)}" placeholder="Path" style="min-width:180px">
          <input type="text" data-f="framing" value="${esc(s.framing)}" placeholder="Framing" style="max-width:170px">
        </div>
        <label>Voiceover <span class="stat">(${wordCount(s.vo)} words)</span></label>
        <textarea data-f="vo">${esc(s.vo)}</textarea>
        <label>On-screen text</label>
        <textarea data-f="onscreen" style="min-height:44px">${esc(s.onscreen)}</textarea>
        <label>Visual / shot</label>
        <textarea data-f="visual" style="min-height:44px">${esc(s.visual)}</textarea>
        <label>Feedback on this scene <span class="stat">(not saved into the script)</span></label>
        <textarea class="scene-note" data-note="${esc(s.id)}" placeholder="Feedback for ${esc(s.id)}…" style="min-height:48px">${esc(notes.scenes[s.id] || '')}</textarea>
      </div>`).join('');
    stats();
    saveNotes();
  }

  $('scenes').addEventListener('input', (e) => {
    if (e.target.dataset.note) {
      notes.scenes[e.target.dataset.note] = e.target.value;
      saveNotes();
      logActivity(`feedback note on ${e.target.dataset.note}`);
      return;
    }
    const card = e.target.closest('.scene');
    if (!card || !e.target.dataset.f) return;
    const s = scenes[Number(card.dataset.i)];
    s[e.target.dataset.f] = e.target.value;
    const f = e.target.dataset.f;
    logActivity(`edited ${s.id} ${f}: "${String(e.target.value).slice(0, 120)}"`);
    if (e.target.dataset.f === 'vo') card.querySelector('label').innerHTML = `Voiceover <span class="stat">(${wordCount(s.vo)} words)</span>`;
    stats();
  });

  $('scenes').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const i = Number(btn.closest('.scene').dataset.i);
    const act = btn.dataset.act;
    logActivity(`${act === 'del' ? 'deleted' : act === 'dup' ? 'duplicated' : 'moved'} scene ${scenes[i].id} (${act})`);
    if (act === 'del') scenes.splice(i, 1);
    if (act === 'dup') scenes.splice(i + 1, 0, JSON.parse(JSON.stringify(scenes[i])));
    if (act === 'up' && i > 0) [scenes[i - 1], scenes[i]] = [scenes[i], scenes[i - 1]];
    if (act === 'down' && i < scenes.length - 1) [scenes[i + 1], scenes[i]] = [scenes[i], scenes[i + 1]];
    render();
  });

  $('generalNote').addEventListener('input', (e) => { notes.general = e.target.value; saveNotes(); logActivity('general feedback edited'); });
  $('versionSelect').addEventListener('change', (e) => selectVersion(e.target.value));
  $('addScene').onclick = () => {
    const n = scenes.length + 1;
    scenes.push({ id: `S${n}`, time: '', name: 'New scene', path: 'Core', framing: '', vo: '', onscreen: '', visual: '' });
    logActivity(`added scene S${n}`);
    render();
  };

  function versionsText() {
    return scenes.map(s => `${s.id} · ${s.time} · ${s.name}\nVO: ${s.vo}\nON-SCREEN: ${s.onscreen}\nVISUAL: ${s.visual}`).join('\n\n');
  }

  $('copyText').onclick = async () => {
    try { await navigator.clipboard.writeText(versionsText()); setStatus('Copied script text.', 'ok'); logActivity('copied script text'); }
    catch { setStatus('Clipboard blocked by the browser.', 'err'); }
  };

  $('copyFeedback').onclick = async () => {
    const v = ours.versions.find(x => x.id === ours.selectedId);
    const lines = ['# Script feedback', `Script: ${v ? v.label : 'current'}`, `Scenes: ${scenes.length} · ${$('wordCount').textContent} words · ${$('runtime').textContent}`, ''];
    if (notes.general.trim()) lines.push('## General', notes.general.trim(), '');
    const withNotes = scenes.filter(s => (notes.scenes[s.id] || '').trim());
    if (withNotes.length) {
      lines.push('## Scenes');
      for (const s of withNotes) lines.push(`- **${s.id} ${s.name}** (${s.time}, ${s.path || 'Core'}): ${notes.scenes[s.id].trim()}`);
    }
    if (!notes.general.trim() && !withNotes.length) { setStatus('No feedback notes to copy yet.', 'err'); return; }
    try { await navigator.clipboard.writeText(lines.join('\n')); setStatus('Feedback copied. Paste it to Claude.', 'ok'); logActivity(`copied feedback (${withNotes.length} scene notes)`); flushActivity(); }
    catch { setStatus('Clipboard blocked by the browser.', 'err'); }
  };

  // Field-level changes against the selected version, so visual/shot and other edits are recorded in the version.
  function changesSinceSelected() {
    const base = ours.versions.find(v => v.id === ours.selectedId);
    if (!base) return [];
    const fields = ['time', 'name', 'path', 'framing', 'vo', 'onscreen', 'visual'];
    const out = [];
    const baseById = Object.fromEntries(base.scenes.map(s => [s.id, s]));
    const curIds = new Set(scenes.map(s => s.id));
    for (const s of scenes) {
      const b = baseById[s.id];
      if (!b) { out.push(`${s.id} added`); continue; }
      for (const f of fields) {
        if ((b[f] || '') !== (s[f] || '')) out.push(f === 'visual' ? `${s.id} visual/shot → "${(s[f] || '').slice(0, 160)}"` : `${s.id} ${f}`);
      }
    }
    for (const b of base.scenes) if (!curIds.has(b.id)) out.push(`${b.id} removed`);
    return out;
  }

  $('save').onclick = async () => {
    await flushActivity();
    const label = $('label').value.trim() || `v${ours.versions.length + 1}`;
    const changes = changesSinceSelected();
    const userNotes = $('notes').value.trim();
    const autoNotes = changes.length ? `Changes: ${changes.join('; ')}` : '';
    const body = JSON.stringify({ label, notes: [userNotes, autoNotes].filter(Boolean).join(' · '), scenes });
    $('save').disabled = true;
    try {
      const res = await fetch('/api/scripts?doc=ours', { method: 'POST', headers: { 'content-type': 'application/json' }, body });
      if (!res.ok) throw new Error((await res.json()).error || res.status);
      const created = await res.json();
      $('label').value = '';
      $('notes').value = '';
      await loadOurs(false);
      ours.selectedId = created.id;
      selectVersion(created.id, false);
      setStatus(`Saved as ${label}.`, 'ok');
    } catch (err) {
      setStatus('Save failed: ' + err.message, 'err');
    } finally {
      $('save').disabled = false;
    }
  };

  $('reset').onclick = () => selectVersion(ours.selectedId);

  function renderVersions() {
    $('versions').innerHTML = [...ours.versions].reverse().map(v => `
      <div class="card">
        <div><span class="pill ${v.id === ours.selectedId ? 'green' : 'gold'}">${esc(v.label)}</span><span class="stat">${new Date(v.createdAt).toLocaleString()}</span></div>
        <p class="stat" style="margin:8px 0">${esc(v.notes) || '<i>no notes</i>'}</p>
        <p class="stat">${v.scenes.length} scenes · ${v.scenes.reduce((n, s) => n + wordCount(s.vo), 0)} words</p>
        <button class="btn" data-restore="${esc(v.id)}">Open this version</button>
      </div>`).join('');
  }
  $('versions').addEventListener('click', (e) => {
    const id = e.target.dataset.restore;
    if (id) selectVersion(id);
  });

  // ---------- competitor reference (right side) ----------
  async function loadComp() {
    const res = await fetch('/api/scripts?doc=competitor');
    comp.versions = (await res.json()).versions;
    const cmeta = await fetch('/skills/skool-intro-video/example/script-competitor.json').then(r => r.json()).catch(() => ({}));
    $('compTitle').textContent = cmeta.title || 'Competitor reference';
    $('compFormat').textContent = cmeta.format || '';
    $('compVersion').innerHTML = [...comp.versions].reverse().map(v =>
      `<option value="${esc(v.id)}">${esc(v.label)} · ${new Date(v.createdAt).toLocaleDateString()}</option>`).join('');
    showComp(comp.versions[comp.versions.length - 1]);
  }
  function showComp(v) {
    if (!v) return;
    $('compScenes').innerHTML = v.scenes.map(s => `
      <div class="scene">
        <div class="scene-head"><span class="pill">${esc(s.id)}</span><b>${esc(s.name)}</b><span class="stat">${esc(s.time)}</span></div>
        <p style="margin:6px 0">${esc(s.vo)}</p>
        <div class="stat" style="font-size:13px">ON-SCREEN: ${esc(s.onscreen)}</div>
        <div class="stat" style="font-size:13px;margin-top:4px">GAP FOR US: ${esc(s.visual)}</div>
      </div>`).join('');
  }
  $('compVersion').addEventListener('change', (e) => showComp(comp.versions.find(v => v.id === e.target.value)));

  // ---------- teleprompter (our script) ----------
  let tpIndex = 0;
  function showTeleprompter(i) {
    if (!scenes.length) return;
    tpIndex = Math.max(0, Math.min(scenes.length - 1, i));
    const s = scenes[tpIndex];
    $('tpScene').textContent = `${s.id} · ${s.name} · ${s.time}`;
    $('tpText').textContent = s.vo || '(empty voiceover)';
    $('tpFraming').textContent = s.framing ? `Framing: ${s.framing}` : '';
    $('tpCount').textContent = `${tpIndex + 1} / ${scenes.length}`;
    $('tp').style.display = 'flex';
  }
  $('teleprompt').onclick = () => showTeleprompter(0);
  $('tpPrev').onclick = () => showTeleprompter(tpIndex - 1);
  $('tpNext').onclick = () => showTeleprompter(tpIndex + 1);
  $('tpClose').onclick = () => { $('tp').style.display = 'none'; };
  document.addEventListener('keydown', (e) => {
    if ($('tp').style.display !== 'flex') return;
    if (e.key === 'ArrowRight') showTeleprompter(tpIndex + 1);
    if (e.key === 'ArrowLeft') showTeleprompter(tpIndex - 1);
    if (e.key === 'Escape') $('tp').style.display = 'none';
  });

  Promise.all([loadOurs(false), loadComp()])
    .then(() => setStatus(`Loaded ${ours.versions.length} version(s) of ours and ${comp.versions.length} of the competitor reference.`, 'ok'))
    .catch(err => setStatus(err.message, 'err'));
})();
