// Shared top menu. Every page has <div id="nav"></div> and this fills it in.
(function () {
  const links = [
    { href: '/', label: '🏠 About', key: 'index' },
    { href: '/script', label: '✍️ Script', key: 'script' },
    { href: '/storyboard', label: '🎞️ Storyboard', key: 'storyboard' },
    { href: '/videos', label: '🎬 Videos', key: 'videos' },
    { href: '/spec', label: '📐 Master spec', key: 'spec' },
    { href: '/okr', label: '🎯 OKRs', key: 'okr' },
    { href: '/prerequisites', label: '✅ Prerequisites', key: 'prerequisites' },
    { href: '/skills', label: '🧩 Skills', key: 'skills' },
  ];
  const page = document.body.dataset.page || 'index';
  const nav = document.getElementById('nav');
  if (!nav) return;
  nav.innerHTML = `
    <header class="nav"><div class="nav-inner">
      <a class="brand" href="/">🚀 Delivery Pilot · Intro video</a>
      ${links.map(l => `<a class="link ${l.key === page ? 'active' : ''}" href="${l.href}">${l.label}</a>`).join('')}
      <a class="link" href="https://www.skool.com/delivery-pilot-8938" target="_blank" rel="noopener">Skool ↗</a>
    </div></header>`;
})();
