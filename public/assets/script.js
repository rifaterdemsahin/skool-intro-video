// Script workshop: edit scenes, save versions, restore versions.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WPM = 150;

  let doc = $('doc').value;
  let scenes = [];
  let versions = [];
  let meta = {};

  const setStatus = (msg, cls = '') => {
    const el = $('status');
    el.textContent = msg;
    el.className = 'status ' + cls;
  };

  async function loadDoc(key) {
    setStatus('Loading…');
    const res = await fetch(`/api/scripts?doc=${encodeURIComponent(key)}`);
    if (!res.ok) throw new Error('load failed: ' + res.status);
    const data = await res.json();
    versions = data.versions;
    const latest = versions[versions.length - 1];
    scenes = JSON.parse(JSON.stringify(latest.scenes));
    meta = await fetch(`/skills/skool-intro-video/example/script-${key}.json`).then(r => r.json()).catch(() => ({}));
    $('docTitle').textContent = meta.title || key;
    $('docFormat').textContent = meta.format || '';
    $('docSource').textContent = meta.source || '';
    setStatus(`Loaded ${versions.length} version(s). Editing latest: ${latest.label}`, 'ok');
    render();
    renderVersions();
  }

  function wordCount(text) {
    return (text.match(/\b[\w’'-]+\b/g) || []).length;
  }

  function stats() {
    const words = scenes.reduce((n, s) => n + wordCount(s.vo || ''), 0);
    const secs = Math.round((words / WPM) * 60);
    $('sceneCount').textContent = scenes.length;
    $('wordCount').textContent = words;
    $('runtime').textContent = `${secs}s`;
    const placeholders = scenes.filter(s => /\[(PROOF|MEMBER|BRACKET|RECORD|TODO)/i.test((s.vo || '') + (s.onscreen || '')) || /\[[^\]]*\]/.test(s.vo || '') || /\[[^\]]*\]/.test(s.onscreen || '')).length;
    $('flags').textContent = placeholders ? `⚠ ${placeholders} scene(s) still have [placeholders] to fill` : '';
  }

  function render() {
    const editable = true; // both the ours and competitor scripts are iterable
    $('scenes').innerHTML = scenes.map((s, i) => `
      <div class="scene" data-i="${i}">
        <div class="scene-head">
          <input type="text" data-f="id" value="${esc(s.id)}" style="max-width:80px" ${editable ? '' : 'disabled'}>
          <input type="text" data-f="name" value="${esc(s.name)}" ${editable ? '' : 'disabled'}>
          <input type="text" data-f="time" value="${esc(s.time)}" style="max-width:150px" ${editable ? '' : 'disabled'}>
          <input type="text" data-f="path" value="${esc(s.path)}" placeholder="Path" style="min-width:200px" ${editable ? '' : 'disabled'}>
          <input type="text" data-f="framing" value="${esc(s.framing)}" placeholder="Framing" style="max-width:170px" ${editable ? '' : 'disabled'}>
          ${editable ?`<button class="btn" data-act="up" title="Move up">↑</button>
          <button class="btn" data-act="down" title="Move down">↓</button>
          <button class="btn" data-act="dup" title="Duplicate">⧉</button>
          <button class="btn danger" data-act="del" title="Delete">🗑</button>` : ''}
        </div>
        <label>Voiceover <span class="stat">(${wordCount(s.vo || '')} words)</span></label>
        <textarea data-f="vo" ${editable ? '' : 'disabled'}>${esc(s.vo)}</textarea>
        <label>On-screen text</label>
        <textarea data-f="onscreen" style="min-height:44px" ${editable ? '' : 'disabled'}>${esc(s.onscreen)}</textarea>
        <label>Visual / shot</label>
        <textarea data-f="visual" style="min-height:44px" ${editable ? '' : 'disabled'}>${esc(s.visual)}</textarea>
      </div>`).join('');
    stats();
  }

  // Inputs: keep the in-memory model in sync as you type.
  $('scenes').addEventListener('input', (e) => {
    const card = e.target.closest('.scene');
    if (!card) return;
    const s = scenes[Number(card.dataset.i)];
    s[e.target.dataset.f] = e.target.value;
    if (e.target.dataset.f === 'vo') {
      const label = card.querySelector('label');
      label.innerHTML = `Voiceover <span class="stat">(${wordCount(s.vo)} words)</span>`;
    }
    stats();
  });

  $('scenes').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const i = Number(btn.closest('.scene').dataset.i);
    const act = btn.dataset.act;
    if (act === 'del') scenes.splice(i, 1);
    if (act === 'dup') scenes.splice(i + 1, 0, JSON.parse(JSON.stringify(scenes[i])));
    if (act === 'up' && i > 0) [scenes[i - 1], scenes[i]] = [scenes[i], scenes[i - 1]];
    if (act === 'down' && i < scenes.length - 1) [scenes[i + 1], scenes[i]] = [scenes[i], scenes[i + 1]];
    render();
  });

  $('addScene').onclick = () => {
    const n = scenes.length + 1;
    scenes.push({ id: `S${n}`, time: '', name: 'New scene', vo: '', onscreen: '', visual: '' });
    render();
  };

  // Teleprompter: one scene at a time, large text, arrow keys to step.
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

  $('copyText').onclick = async () => {
    const text = scenes.map(s => `${s.id} · ${s.time} · ${s.name}\nVO: ${s.vo}\nON-SCREEN: ${s.onscreen}\nVISUAL: ${s.visual}`).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied script text to clipboard.', 'ok');
    } catch {
      setStatus('Clipboard blocked by the browser.', 'err');
    }
  };

  $('save').onclick = async () => {
    const label = $('label').value.trim() || `v${versions.length + 1}`;
    const notes = $('notes').value.trim();
    $('save').disabled = true;
    try {
      const res = await fetch(`/api/scripts?doc=${encodeURIComponent(doc)}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ label, notes, scenes }),
      });
      if (!res.ok) throw new Error((await res.json()).error || res.status);
      $('label').value = '';
      $('notes').value = '';
      await loadDoc(doc);
      setStatus(`Saved as ${label}.`, 'ok');
    } catch (err) {
      setStatus('Save failed: ' + err.message, 'err');
    } finally {
      $('save').disabled = false;
    }
  };

  $('reset').onclick = () => loadDoc(doc);

  function renderVersions() {
    $('versions').innerHTML = [...versions].reverse().map((v) => `
      <div class="card">
        <div><span class="pill gold">${esc(v.label)}</span><span class="stat">${new Date(v.createdAt).toLocaleString()}</span></div>
        <p class="stat" style="margin:8px 0">${esc(v.notes) || '<i>no notes</i>'}</p>
        <p class="stat">${v.scenes.length} scenes · ${v.scenes.reduce((n, s) => n + wordCount(s.vo || ''), 0)} words</p>
        <button class="btn" data-restore="${esc(v.id)}">Restore into editor</button>
      </div>`).join('');
  }

  $('versions').addEventListener('click', (e) => {
    const id = e.target.dataset.restore;
    if (!id) return;
    const v = versions.find(x => x.id === id);
    if (!v) return;
    scenes = JSON.parse(JSON.stringify(v.scenes));
    render();
    setStatus(`Restored ${v.label} into the editor. Save to keep it as the newest version.`, 'ok');
  });

  $('doc').addEventListener('change', (e) => {
    doc = e.target.value;
    loadDoc(doc).catch(err => setStatus(err.message, 'err'));
  });

  loadDoc(doc).catch(err => setStatus(err.message, 'err'));
})();
