// Shared top menu with logical groups. Every page has <div id="nav"></div> and this fills it in.
(function () {
  const groups = [
    {
      id: 'plan',
      label: '✍️ Plan & Script',
      items: [
        { href: '/', label: '🏠 About', key: 'index' },
        { href: '/okr', label: '🎯 OKRs', key: 'okr' },
        { href: '/script', label: '✍️ Script', key: 'script' },
        { href: '/script?view=play', label: '🎞️ Screenplay', key: 'screenplay' },
        { href: '/competitor', label: '🆚 Competitor', key: 'competitor' },
      ],
    },
    {
      id: 'previs',
      label: '🎬 Previs & B-roll',
      items: [
        { href: '/storyboard', label: '🎞️ Storyboard', key: 'storyboard' },
        { href: '/format', label: '🖼️ Format', key: 'format' },
        { href: '/broll', label: '🎞️ B-roll', key: 'broll' },
        { href: '/previs', label: '🎬 Previs', key: 'previs' },
      ],
    },
    {
      id: 'video',
      label: '▶️ Video & Review',
      items: [
        { href: '/player', label: '▶️ Player', key: 'player' },
        { href: '/review', label: '📝 Review', key: 'review' },
        { href: '/ai-studio-feedback', label: '🤖 AI Studio', key: 'ai-studio-feedback' },
        { href: '/videos', label: '🎬 Videos', key: 'videos' },
      ],
    },
    {
      id: 'spec',
      label: '📐 Spec & Ops',
      items: [
        { href: '/sanity', label: '🩺 Sanity', key: 'sanity' },
        { href: '/cost', label: '💸 Cost', key: 'cost' },
        { href: '/workflow', label: '🔄 Workflow', key: 'workflow' },
        { href: '/spec', label: '📐 Master spec', key: 'spec' },
        { href: '/prerequisites', label: '✅ Prerequisites', key: 'prerequisites' },
        { href: '/tools', label: '🧰 Tools', key: 'tools' },
        { href: '/skills', label: '🧩 Skills', key: 'skills' },
        { href: 'https://github.com/rifaterdemsahin/skool-intro-video', label: '🐙 GitHub Repo ↗', key: 'github', external: true },
      ],
    },
  ];

  let page = document.body.dataset.page || 'index';
  if (page === 'script' && new URLSearchParams(location.search).get('view') === 'play') {
    page = 'screenplay';
  }
  const nav = document.getElementById('nav');
  if (!nav) return;

  const groupHtml = groups.map((g) => {
    const isActiveGroup = g.items.some((i) => i.key === page);
    const itemsHtml = g.items
      .map((l) => `<a href="${l.href}" class="${l.key === page ? 'active' : ''}"${l.external ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a>`)
      .join('');
    return `
      <div class="nav-group" data-group="${g.id}">
        <button type="button" class="nav-drop-btn ${isActiveGroup ? 'active' : ''}" aria-expanded="false">${g.label} ▾</button>
        <div class="nav-menu">${itemsHtml}</div>
      </div>`;
  }).join('');

  nav.innerHTML = `
    <header class="nav"><div class="nav-inner">
      <a class="brand" href="/">🚀 Delivery Pilot · Intro video</a>
      ${groupHtml}
      <a class="link" href="https://www.skool.com/delivery-pilot-8938" target="_blank" rel="noopener">Skool ↗</a>
    </div></header>`;

  nav.querySelectorAll('.nav-drop-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wrap = btn.closest('.nav-group');
      const wasOpen = wrap.classList.contains('open');
      nav.querySelectorAll('.nav-group.open').forEach((el) => el.classList.remove('open'));
      if (!wasOpen) wrap.classList.add('open');
    });
  });
  document.addEventListener('click', () => {
    nav.querySelectorAll('.nav-group.open').forEach((el) => el.classList.remove('open'));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') nav.querySelectorAll('.nav-group.open').forEach((el) => el.classList.remove('open'));
  });

  // Feedback badge on the OKRs menu item: count of items with collected feedback.
  window.refreshNavBadge = function () {
    const link = nav.querySelector('a[href="/okr"]');
    if (!link) return;
    let notes = {};
    try { notes = JSON.parse(localStorage.getItem('dp-okr-notes-v2') || '{}'); } catch (e) {}
    const items = Object.values(notes.items || {}).filter((v) => v && v.trim()).length;
    const general = notes.general && notes.general.trim() ? 1 : 0;
    const total = items + general;
    link.innerHTML = '🎯 OKRs' + (total ? ` <span style="background:#22c55e;color:#06210f;border-radius:999px;padding:0 7px;font-size:12px;font-weight:800">✓ ${total}</span>` : '');
  };
  window.refreshNavBadge();

  const pill = (text, title) => `<span title="${title}" style="margin-left:6px;background:var(--brand);color:#111;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:800;white-space:nowrap">${text}</span>`;
  fetch('/api/scripts?doc=ours').then((r) => r.json()).then((s) => {
    const latest = (s.versions || []).slice(-1)[0];
    const b = nav.querySelector('.brand');
    if (b && latest) b.insertAdjacentHTML('beforeend', pill('Script ' + latest.label.split(' ')[0], latest.label));
  }).catch(() => {});
  fetch('/healthz').then((r) => r.json()).then((d) => {
    const b = nav.querySelector('.brand');
    if (b && d.version) b.insertAdjacentHTML('beforeend', pill('App v' + d.version, 'App version'));
    window.APP_VERSION = d.version;
    document.querySelectorAll('[data-app-version]').forEach((el) => { el.textContent = 'v' + d.version; });
  }).catch(() => {});
})();
