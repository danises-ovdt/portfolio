/* Daniel Otero van der Tuuk — Portfolio. Vanilla JS, works from file:// and any static host. */
(function () {
  'use strict';
  const D = window.PORTFOLIO_DATA, C = window.PORTFOLIO_CONTENT, I = window.I18N;
  const body = document.body;
  const ROOT = body.dataset.root || '';
  const PAGE = body.dataset.page;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- language ---------- */
  function detectLang() {
    // 1) ?lang= in the URL (carried between pages, works even where browsers isolate storage for local files)
    try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'es' || q === 'en') { store.set('dovdt-lang', q); return q; } } catch (e) { /* ignore */ }
    const saved = store.get('dovdt-lang');
    if (saved === 'es' || saved === 'en') return saved;
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    return String(langs[0] || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
  }
  let LANG = detectLang();
  let instant = false; // true while re-rendering after a language switch (no entrance animations)
  const t = (k, ...a) => { const v = I[LANG][k]; return typeof v === 'function' ? v(...a) : (v ?? k); };
  const tx = o => (o == null ? '' : typeof o === 'string' ? o : (o[LANG] ?? o.en ?? ''));

  /* ---------- helpers ---------- */
  const u = p => (/^(https?:)?\/\//.test(p) ? p : ROOT + p);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Same as esc(), but every mention of the team links to its itch.io page (the one in the footer, from content.js → socials)
  const TEAM = 'Raining Pixels';
  const teamUrl = (C.about.socials.find(s => s.icon === 'itch') || {}).url;
  const rich = s => teamUrl ? esc(s).split(TEAM).join(`<a class="team-link" href="${esc(teamUrl)}" target="_blank" rel="noopener">${TEAM}</a>`) : esc(s);
  const paras = s => tx(s).split(/\n\s*\n/).map(p => `<p>${rich(p.trim())}</p>`).join('');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const mb = b => (b / 1048576 >= 100 ? Math.round(b / 1048576) : (b / 1048576).toFixed(1)) + ' MB';
  const projects = D.projects.map(p => Object.assign({}, p, C.projects[p.id] || {}));
  const byId = Object.fromEntries(projects.map(p => [p.id, p]));
  const pageUrl = p => `${ROOT}projects/${p.id}.html`;
  const tagsOf = p => {
    const tg = [];
    if (p.spanishOnly) tg.push('es');
    if (p.cat === 'videogames' || p.cat === 'board_games') { if (p.inDev) tg.push('dev'); }
    if (p.cat === 'videogames') {
      if (p.inDev && !p.build) tg.push('nodl');
      if (p.itch) tg.push('itch');
    }
    return tg;
  };
  const tagHTML = (p, size = '') => tagsOf(p).map(k =>
    `<span class="tag tag--${k} ${size}" data-tip="${esc(t('tip_' + k))}" tabindex="0">${esc(t('tag_' + k))}</span>`).join('');
  const catLabel = p => t('cat_' + p.cat);

  const ICONS = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    // GitHub's own icon, from its Octicons library (MIT)
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg>',
    itch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.13 1.34C2.08 1.96.02 4.33 0 4.95v1.03c0 1.3 1.22 2.45 2.33 2.45 1.33 0 2.44-1.1 2.44-2.41 0 1.31 1.07 2.41 2.4 2.41 1.33 0 2.36-1.1 2.36-2.41 0 1.31 1.14 2.41 2.47 2.41h.02c1.33 0 2.47-1.1 2.47-2.41 0 1.31 1.03 2.41 2.36 2.41 1.33 0 2.4-1.1 2.4-2.41 0 1.31 1.11 2.41 2.44 2.41C22.8 8.43 24 7.28 24 5.98V4.95c-.02-.62-2.08-2.99-3.13-3.61-3.27-.11-5.54-.13-8.87-.13-3.33 0-7.87.05-8.87.13zm6.3 6.4a2.8 2.8 0 0 1-.48.62 2.79 2.79 0 0 1-1.96.8c-.76 0-1.45-.3-1.96-.8-.19-.18-.32-.38-.46-.6-.14.22-.33.42-.52.6a2.8 2.8 0 0 1-1.96.8c-.1 0-.2-.03-.28-.05-.11 1.18-.16 2.3-.18 3.13v.01l-.01 1.04c.02 2.18-.22 7.05.96 8.25 1.83.43 5.2.62 8.57.62h.01c3.37 0 6.74-.19 8.57-.62 1.18-1.2.94-6.07.96-8.25l-.01-1.04v-.01c-.02-.82-.07-1.95-.18-3.13-.08.02-.18.05-.28.05-.76 0-1.45-.3-1.96-.8a2.85 2.85 0 0 1-.52-.6c-.14.22-.27.42-.46.6-.51.5-1.2.8-1.96.8s-1.45-.3-1.96-.8a2.8 2.8 0 0 1-.48-.61 2.8 2.8 0 0 1-.47.6c-.51.5-1.2.81-1.96.81h-.09c-.76 0-1.45-.3-1.96-.8a2.8 2.8 0 0 1-.47-.62zm-1.65 3.4c.75 0 1.41 0 2.24.9.65-.07 1.33-.1 2.01-.1.68 0 1.36.03 2.01.1.83-.9 1.49-.9 2.24-.9.35 0 1.76 0 2.74 2.76l1.06 3.79c.78 2.82-.25 2.89-1.54 2.89-1.91-.07-2.97-1.46-2.97-2.85-1.06.17-2.29.26-3.53.26h-.02c-1.24 0-2.47-.09-3.53-.26 0 1.39-1.06 2.78-2.97 2.85-1.29 0-2.32-.07-1.54-2.89l1.06-3.79c.98-2.76 2.39-2.76 2.74-2.76zM12 13.2c-.01 0-2.02 1.86-2.39 2.52l1.32-.05v1.15c0 .05.53.03 1.07.01h.01c.54.02 1.07.04 1.07-.01v-1.15l1.32.05C14.03 15.06 12 13.2 12 13.2z"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5m-6 6 6-6 6 6"/></svg>',
    expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M8 7 3 12l5 5M16 7l5 5-5 5M13.5 4l-3 16"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/></svg>',
    box: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor"/><path d="M3 8h18" stroke="#fff" stroke-width="1.4"/><path d="M6 13h7M6 16h4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>'
  };

  /* ---------- layout chrome ---------- */
  function renderChrome() {
    const header = $('#site-header');
    header.innerHTML = `
      <a class="skip" href="#main">${t('skip')}</a>
      <div class="hdr-inner">
        <a class="brand" href="${ROOT}index.html" aria-label="Daniel Otero van der Tuuk">
          <span class="brand-mark">D<span>O</span></span>
          <span class="brand-name">Daniel Otero <em>van der Tuuk</em></span>
        </a>
        <nav class="nav" aria-label="Main">
          <a href="${ROOT}index.html" class="${PAGE === 'home' || PAGE === 'project' ? 'is-active' : ''}">${t('nav_projects')}</a>
          <a href="${ROOT}about.html" class="${PAGE === 'about' ? 'is-active' : ''}">${t('nav_about')}</a>
        </nav>
        <button class="lang" type="button" aria-label="${t('lang_label')}" data-lang="${LANG}">
          <span class="lang-opt ${LANG === 'en' ? 'on' : ''}">EN</span><span class="lang-opt ${LANG === 'es' ? 'on' : ''}">ES</span><span class="lang-knob"></span>
        </button>
      </div>
      <div class="progress"><span></span></div>`;
    $('.lang', header).addEventListener('click', () => setLang(LANG === 'en' ? 'es' : 'en'));

    $('#site-footer').innerHTML = `
      <div class="ftr-inner">
        <div>
          <div class="ftr-name">Daniel Otero van der Tuuk</div>
          <div class="ftr-sub">${t('role_title')}</div>
        </div>
        <div class="ftr-links">
          <a href="${ROOT}index.html">${t('nav_projects')}</a>
          <a href="${ROOT}about.html">${t('nav_about')}</a>
          ${C.about.socials.map(s => `<a class="ftr-social" href="${s.url}" target="_blank" rel="noopener" data-tip="${esc(s.name)}" aria-label="${esc(s.name)}">${ICONS[s.icon]}</a>`).join('')}
        </div>
        <div class="ftr-copy"><span>Daniel Otero van der Tuuk</span><span class="ftr-dot"> · </span><span class="ftr-site">danieloterovandertuuk.com</span><span> · ${new Date().getFullYear()}</span></div>
      </div>`;
  }

  /* ---------- project card ---------- */
  function cardHTML(p, i = 0) {
    return `
    <article class="card reveal" style="--d:${Math.min(i, 8) * 60}ms" data-id="${p.id}" data-year="${p.year}" data-order="${p.order}">
      <a class="card-media" href="${pageUrl(p)}" data-tip="${esc(tx(p.title))} · ${p.year}" aria-label="${esc(tx(p.title))} (${p.year})">
        <img src="${u(p.thumb)}" alt="${esc(tx(p.title))}" loading="lazy" width="630" height="500">
        <span class="card-over"><span class="card-sum">${esc(tx(p.tooltip))}</span><span class="card-go">${t('view_project')} ${ICONS.arrow}</span></span>
        <span class="card-year">${p.year}</span>
      </a>
      <div class="card-body">
        <h4 class="card-title"><a href="${pageUrl(p)}">${esc(tx(p.title))}</a></h4>
        <div class="tags">${tagHTML(p, 'tag--sm')}</div>
      </div>
    </article>`;
  }

  /* ---------- sorting ---------- */
  const sortState = {};
  function sortControls(gid, n) {
    if (n < 2) return '';
    const s = sortState[gid] || (sortState[gid] = { key: 'year', dir: 'desc' });
    const yLabel = s.key === 'year' ? t(s.dir === 'desc' ? 'sort_year_desc' : 'sort_year_asc') : t('sort_year');
    const nLabel = s.key === 'name' ? t(s.dir === 'asc' ? 'sort_name_asc' : 'sort_name_desc') : t('sort_name');
    return `<div class="sort" role="group" aria-label="${t('sort_by')}" data-group="${gid}">
      <span class="sort-label">${t('sort_by')}</span>
      <button type="button" class="sort-btn ${s.key === 'year' ? 'on' : ''}" data-key="year" aria-pressed="${s.key === 'year'}">
        <span>${t('sort_year')}</span><i class="dir ${s.key === 'year' ? s.dir : ''}">${s.key === 'year' ? (s.dir === 'desc' ? '↓' : '↑') : '↕'}</i></button>
      <button type="button" class="sort-btn ${s.key === 'name' ? 'on' : ''}" data-key="name" aria-pressed="${s.key === 'name'}">
        <span>${t('sort_name')}</span><i class="dir">${s.key === 'name' ? (s.dir === 'asc' ? 'A–Z' : 'Z–A') : '↕'}</i></button>
      <span class="sort-state" aria-live="polite">${s.key === 'year' ? yLabel : nLabel}</span>
    </div>`;
  }
  function sortList(list, s) {
    const arr = list.slice();
    if (s.key === 'year') {
      arr.sort((a, b) => (b.year - a.year) || (a.order - b.order));
      if (s.dir === 'asc') arr.reverse();
    } else {
      arr.sort((a, b) => tx(a.title).localeCompare(tx(b.title), LANG, { sensitivity: 'base', numeric: true }));
      if (s.dir === 'desc') arr.reverse();
    }
    return arr;
  }
  function applySort(gid, animate) {
    const grid = $(`.grid[data-group="${gid}"]`);
    if (!grid) return;
    const s = sortState[gid] || { key: 'year', dir: 'desc' };
    const cards = $$('.card', grid);
    const first = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
    sortList(cards.map(c => byId[c.dataset.id]), s).forEach(p => grid.appendChild($(`.card[data-id="${p.id}"]`, grid)));
    if (animate && !reduceMotion) {
      cards.forEach(c => {
        const a = first.get(c), b = c.getBoundingClientRect();
        const dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    }
  }
  function bindSort(root) {
    $$('.sort', root).forEach(box => box.addEventListener('click', e => {
      const btn = e.target.closest('.sort-btn'); if (!btn) return;
      const gid = box.dataset.group, s = sortState[gid];
      if (btn.dataset.key === 'year') { s.dir = s.key === 'year' && s.dir === 'desc' ? 'asc' : 'desc'; s.key = 'year'; }
      else { s.dir = s.key === 'name' && s.dir === 'asc' ? 'desc' : 'asc'; s.key = 'name'; }
      box.outerHTML = sortControls(gid, 2);
      bindSort($(`[data-sortwrap="${gid}"]`));
      applySort(gid, true);
    }));
  }

  /* ---------- HOME ---------- */
  const YEARS_CREATING = 5; // includes small projects that are not listed
  // Thumbnail strips: every row holds ALL projects in its own fixed shuffle, so a project only repeats
  // after a full lap. Neighbours never share category/subcategory (nor the two near-identical Invasions covers).
  const LOOKALIKE = ['antifantasy-invasions', 'antifantasy-invasions-creative-focus'];
  const clash = (a, b) => (a.cat + (a.sub || '')) === (b.cat + (b.sub || '')) || (LOOKALIKE.includes(a.id) && LOOKALIKE.includes(b.id));
  function shuffledRow(seed) {
    const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let tries = 0; tries < 20000; tries++) {
      const a = projects.slice();
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      if (a.every((p, i) => !clash(p, a[(i + 1) % a.length]))) return a;
    }
    return projects.slice();
  }
  const STRUCTURE = [
    { cat: 'videogames', subs: ['black_box', 'solo', 'other'] },
    { cat: 'board_games' },
    { cat: 'docs' }
  ];
  function groupHTML(gid, list, head) {
    return `<div class="group" id="g-${gid}">
      <div class="group-head reveal" data-sortwrap="${gid}">
        ${head}
        ${sortControls(gid, list.length)}
      </div>
      <div class="grid" data-group="${gid}">${sortList(list, sortState[gid] || { key: 'year', dir: 'desc' }).map(cardHTML).join('')}</div>
    </div>`;
  }
  function renderHome() {
    const main = $('#main');
    const count = c => projects.filter(p => p.cat === c).length;
    const nYears = YEARS_CREATING;
    // one lap must be wider than the screen (tilted + scaled), otherwise repeat it until it is
    const ITEM = 234, laps = Math.max(1, Math.ceil((Math.max(innerWidth, 1280) * 1.3) / (projects.length * ITEM)));
    const lap = row => Array.from({ length: laps }, () => row).flat();
    const mRow = (row, cls, dur) => `<div class="marquee-row ${cls}"><div class="marquee-track" style="animation-duration:${dur}s">${[...lap(row), ...lap(row)].map((p, i) =>
      `<a class="m-item" href="${pageUrl(p)}" ${i >= row.length * laps ? 'tabindex="-1" aria-hidden="true"' : ''} data-tip="${esc(tx(p.title))} · ${p.year}"><img src="${u(p.thumb)}" alt="" loading="lazy"></a>`).join('')}</div></div>`;
    const rowA = shuffledRow(20261219), rowB = shuffledRow(777);
    main.innerHTML = `
    <section class="hero">
      <div class="hero-bg" aria-hidden="true"><span class="orb o1"></span><span class="orb o2"></span><span class="gridlines"></span></div>
      <div class="wrap hero-inner">
        <h1 class="hero-name reveal"><span>Daniel Otero</span> <span class="thin">van der Tuuk</span></h1>
        <p class="hero-role reveal" style="--d:160ms"><span class="role-rot" aria-live="off"></span><span class="caret"></span></p>
        <div class="hero-cta reveal" style="--d:360ms">
          <a class="btn btn--primary" href="#projects">${t('hero_cta_projects')} ${ICONS.arrow}</a>
          <a class="btn btn--ghost" href="${ROOT}about.html">${t('hero_cta_about')}</a>
        </div>
        <dl class="stats reveal" style="--d:420ms">
          ${[['stat_projects', projects.length], ['stat_videogames', count('videogames')], ['stat_board', count('board_games')], ['stat_docs', count('docs')], ['stat_years', nYears]]
            .map(([k, n]) => `<div><dt>${t(k, n)}</dt><dd data-count="${n}">0</dd></div>`).join('')}
        </dl>
      </div>
      <div class="marquee" aria-label="${t('marquee_label')}">
        ${mRow(rowA, '', rowA.length * laps * 6)}${mRow(rowB, 'rev', rowB.length * laps * 7)}
      </div>
    </section>

    <section class="wrap index" id="projects">
      <div class="index-head reveal">
        <h2 class="display">${t('index_title')}</h2>
        <p class="muted">${t('index_sub')}</p>
      </div>
      <div class="index-cards">
        ${STRUCTURE.map((s, i) => {
          const list = projects.filter(p => p.cat === s.cat);
          const thumbs = list.slice(0, 4).map(p => `<img src="${u(p.thumb)}" alt="" loading="lazy">`).join('');
          return `<a class="icard reveal" style="--d:${i * 90}ms" href="#cat-${s.cat}">
            <span class="icard-num">0${i + 1}</span>
            <span class="icard-stack">${thumbs}</span>
            <span class="icard-title">${t('cat_' + s.cat)}</span>
            <span class="icard-count">${t('projects_count', list.length)}</span>
          </a>`;
        }).join('')}
      </div>
    </section>

    ${STRUCTURE.map((s, i) => {
      const list = projects.filter(p => p.cat === s.cat);
      let inner;
      if (s.subs) {
        inner = s.subs.map(sub => {
          const sl = list.filter(p => p.sub === sub);
          const head = `<div class="group-title">
              <h3>${t('sub_' + sub)}</h3>
              <p>${t('sub_' + sub + '_sub')} <span class="count-pill">${sl.length}</span></p>
            </div>`;
          return groupHTML(sub, sl, head);
        }).join('');
      } else {
        inner = groupHTML(s.cat, list, `<div class="group-title"></div>`);
      }
      return `<section class="cat" id="cat-${s.cat}">
        <div class="wrap">
          <header class="cat-head reveal">
            <span class="cat-num">0${i + 1}</span>
            <div><h2 class="display">${t('cat_' + s.cat)}</h2></div>
          </header>
          <p class="cat-count reveal"><span class="count-pill">${t('projects_count', list.length)}</span></p>
          ${inner}
        </div>
      </section>`;
    }).join('')}`;
    bindSort(main);
    startRoleRotator();
  }

  let rotTimer;
  function startRoleRotator() {
    clearTimeout(rotTimer);
    const el = $('.role-rot'); if (!el) return;
    const roles = I[LANG].hero_roles;
    if (reduceMotion) { el.textContent = roles[0]; return; }
    let i = 0, j = 0, del = false;
    (function tick() {
      const w = roles[i];
      el.textContent = w.slice(0, j);
      if (!del && j < w.length) { j++; rotTimer = setTimeout(tick, 55); }
      else if (!del) { del = true; rotTimer = setTimeout(tick, 1700); }
      else if (j > 0) { j--; rotTimer = setTimeout(tick, 28); }
      else { del = false; i = (i + 1) % roles.length; rotTimer = setTimeout(tick, 250); }
    })();
  }

  /* ---------- ABOUT ---------- */
  function renderAbout() {
    const A = C.about;
    document.title = `${t('about_title')} — Daniel Otero van der Tuuk`;
    $('#main').innerHTML = `
    <section class="about-hero">
      <div class="hero-bg" aria-hidden="true"><span class="orb o1"></span><span class="orb o2"></span><span class="gridlines"></span></div>
      <div class="wrap about-grid">
        <div class="about-photo reveal">
          <div class="photo-frame"><img src="${u(D.profile)}" alt="Daniel Otero van der Tuuk" width="720" height="720" draggable="false"></div>
        </div>
        <div class="about-text">
          <p class="eyebrow reveal">${t('about_kicker')}</p>
          <h1 class="display about-name reveal" style="--d:80ms">Daniel Otero <span class="thin">van der Tuuk</span></h1>
          <div class="about-copy desc-wrap reveal" style="--d:160ms">
            <div class="desc-text"><div class="prose lead">${paras(A.intro)}</div><div class="prose">${paras(A.professional)}</div></div>
            <button class="desc-more" type="button" aria-expanded="false" hidden>${t('read_more')}</button>
          </div>
          <div class="chips reveal" style="--d:280ms" aria-label="${t('about_specialties')}">
            ${I[LANG].specialties.map((s, i) => `<span class="chip" style="--i:${i}">${esc(s)}</span>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="wrap awards">
      <header class="sec-head reveal"><span class="sec-num">${ICONS.trophy}</span><h2>${t('awards_title')}</h2></header>
      <div class="award-grid">
        ${D.awards.map((a, i) => {
          const info = A.awards[a.n] || { title: '', year: '' };
          return `<figure class="award reveal" style="--d:${i * 90}ms">
            <button class="award-img lb-trigger" type="button" data-lb="awards" data-src="${u(a.src)}" data-w="${a.w}" data-h="${a.h}" data-cap="${esc(tx(info.title))} (${info.year})">
              <img src="${u(a.thumb)}" alt="${esc(tx(info.title))}" loading="lazy">
            </button>
            <figcaption><span class="award-year">${info.year}</span><span class="award-title">${esc(tx(info.title))}</span></figcaption>
          </figure>`;
        }).join('')}
      </div>
    </section>

    <section class="wrap socials reveal">
      <h2>${t('socials_title')}</h2>
      <div class="social-row">
        ${A.socials.map(s => `<a class="social social--${s.icon}" href="${s.url}" target="_blank" rel="noopener" data-tip="${esc(s.name)}" aria-label="${esc(s.name)}">${ICONS[s.icon]}</a>`).join('')}
      </div>
    </section>`;
    bindAboutMore();
  }

  /* ---------- PROJECT ---------- */
  function hexToRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function lum(h) { const [r, g, b] = hexToRgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; }
  function applyTheme(th) {
    if (!th) return;
    const s = body.style;
    s.setProperty('--bg', th.bg); s.setProperty('--surface', th.surface); s.setProperty('--text', th.text);
    s.setProperty('--accent', th.accent); s.setProperty('--accent2', th.accent2);
    s.setProperty('--accent-rgb', hexToRgb(th.accent).join(','));
    s.setProperty('--text-rgb', hexToRgb(th.text).join(','));
    s.setProperty('--bg-rgb', hexToRgb(th.bg).join(','));
    s.setProperty('--on-accent', lum(th.accent) > .32 ? '#111111' : '#ffffff');
    body.classList.toggle('theme-light', th.mode === 'light');
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = th.bg;
  }

  function lbImg(img, group, cap, cls = '') {
    return `<button class="lb-trigger ${cls}" type="button" data-lb="${group}" data-src="${u(img.src)}" data-w="${img.w}" data-h="${img.h}" data-cap="${esc(cap || '')}">
      <img src="${u(img.thumb || img.src)}" alt="${esc(cap || '')}" loading="lazy"${img.x != null ? ` style="object-position:${img.x}% 50%"` : ''}></button>`;
  }

  function ctaHTML(p, big) {
    const cls = big ? 'btn--xl' : '';
    if (p.cat === 'videogames') {
      const itch = (p.itch ? `<a class="link-itch" href="${p.itch}" target="_blank" rel="noopener">${ICONS.itch}<span>${t('play_itch')}</span></a>` : '')
        + (p.trailer ? `<a class="link-itch link-trailer" href="${p.trailer}" target="_blank" rel="noopener">${ICONS.play}<span>${t('watch_trailer')}</span></a>` : '');
      if (p.build) {
        const url = p.buildUrl || (C.buildsUrl ? C.buildsUrl + encodeURIComponent(p.build.name) : u(p.build.url));
        return `<div class="cta-row"><a class="btn btn--primary ${cls}" href="${url}" download="${esc(p.build.name)}">${ICONS.download}<span>${t('download_build')}</span><small>${mb(p.build.size)} · .zip</small></a>${itch}</div>`;
      }
      return `<div class="cta-row"><span class="btn btn--disabled ${cls}" aria-disabled="true">${ICONS.clock}<span>${t('coming_soon')}</span></span>${itch}</div>`;
    }
    const f = p.cat === 'board_games' ? p.manual : p.pdf;
    if (!f) return '';
    return `<div class="cta-row"><a class="btn btn--primary ${cls}" href="${u(f.url)}" download="${esc(f.name)}">${ICONS.download}<span>${t(p.cat === 'board_games' ? 'download_manual' : 'download_doc')}</span><small>${mb(f.size)} · PDF</small></a></div>`;
  }

  function sectionHead(id, n, title) {
    return `<header class="sec-head reveal"><span class="sec-num">${String(n).padStart(2, '0')}</span><h2>${title}</h2></header>`;
  }

  function renderProject() {
    const p = byId[body.dataset.project];
    if (!p) { $('#main').innerHTML = '<p class="wrap">Project not found.</p>'; return; }
    applyTheme(p.theme);
    const title = tx(p.title);
    document.title = `${title} — Daniel Otero van der Tuuk`;
    const isGame = p.cat === 'videogames', isBoard = p.cat === 'board_games', isDoc = p.cat === 'docs';
    const solo = p.sub === 'solo';
    const secs = [];
    let n = 0;
    const add = (id, label, html) => { n++; secs.push({ id, label, html: `<section class="psec" id="${id}">${sectionHead(id, n, label)}${html}</section>` }); };

    // description
    add('description', t('sec_description'), `<div class="desc-grid">
        <div>
          <div class="desc-wrap reveal">
            <div class="prose big desc-text">${paras(p.description)}</div>
            <button type="button" class="desc-more" hidden aria-expanded="false">${t('read_more')}</button>
          </div>
          ${p.disclaimer ? `<aside class="disclaimer reveal" role="note"><span class="disclaimer-icon">${ICONS.info}</span><p>${rich(tx(p.disclaimer))}</p></aside>` : ''}
        </div>
        <aside class="facts reveal" style="--d:120ms">
          <dl>
            <div><dt>${t('year')}</dt><dd>${p.year}</dd></div>
            <div><dt>${t('category')}</dt><dd>${esc(catLabel(p))}</dd></div>
            ${isDoc && p.authors ? `<div><dt>${t('authors')}</dt><dd><ul class="people">${p.authors.map(a => `<li>${esc(a)}</li>`).join('')}</ul></dd></div>` : ''}
            ${isGame ? `<div><dt>${t('engine')}</dt><dd>${esc(tx(p.engine))}</dd></div>` : ''}
          </dl>
        </aside>
      </div>`);

    const gallery = () => {
      if (!p.shots || !p.shots.length) return;
      const item = (s, i) => `<div class="g-item reveal ${i === 0 ? 'g-feature' : ''}" style="--d:${Math.min(i, 6) * 50}ms">${lbImg(s, 'gallery', `${title} — ${i + 1}/${p.shots.length}`)}</div>`;
      const all = p.shots.map(item);
      add('gallery', t('sec_gallery'), `<div class="gallery"><div class="gallery-top">${all.slice(0, 5).join('')}</div>${all.length > 5 ? `<div class="gallery-rest">${all.slice(5).join('')}</div>` : ''}</div>`);
    };

    const made = () => {
      if (isDoc) return;
      add('made', t('sec_made'), `<div class="made-grid">
        ${isGame ? `<div class="made-card reveal"><span class="made-k">${t('engine')}</span><span class="made-v">${esc(tx(p.engine))}</span></div>` : ''}
        <div class="made-card reveal ${isGame ? '' : 'made-card--full'}" style="--d:90ms"><span class="made-k">${t('team')}</span>
          ${solo ? `<span class="made-v">${t('solo')}</span><span class="made-note">${t('made_by_me')}</span>`
                 : `<ul class="people">${(p.team || []).map(m => `<li>${esc(m)}</li>`).join('')}</ul>`}
        </div>
      </div>`);
    };

    const roles = () => {
      if (!p.roles || !p.roles.length) return;
      add('role', t('sec_role'), `<div class="roles">${p.roles.map((r, i) => {
        const img = r.image && p.dev ? p.dev[String(r.image)] : null;
        const fig = img ? `<figure class="role-fig ${r.side === 'left' ? 'left' : 'right'} reveal">${lbImg(img, 'dev', tx(r.title))}</figure>` : '';
        return `<article class="role reveal">
          <div class="role-head"><span class="role-n">${t('role_n', i + 1)}</span><h3>${esc(tx(r.title))}</h3></div>
          <div class="role-body prose">${fig}${paras(r.text)}</div>
          ${r.bullets && r.bullets.length ? (() => {
            // one grid, 3 per row, in document order; row heights are balanced by levelRoleRows()
            // image: 3 → one screenshot · image: [3, 4] → two, side by side in the same space
            // { n: 5, x: 20 } instead of a number → same screenshot, cropped around that horizontal point (0 left – 100 right)
            const items = r.bullets.map((bl, j) => ({ bl, j, imgs: [].concat(bl.image || []).map(v => { const o = typeof v === 'object' ? v : { n: v }, im = p.dev && p.dev[String(o.n)]; return im && Object.assign({}, im, { x: o.x }); }).filter(Boolean) }));
            const card = ({ bl, j, imgs }, k) => `<li class="rb reveal" value="${j + 1}" style="--d:${Math.min(k, 5) * 70}ms">
              ${imgs.length ? `<div class="rb-media ${imgs.length > 1 ? 'rb-media--multi' : ''}">${imgs.map(im => lbImg(im, 'dev', tx(bl.text))).join('')}</div>` : ''}
              <div class="rb-body"><span class="rb-n">${String(j + 1).padStart(2, '0')}</span><p>${rich(tx(bl.text))}</p></div>
            </li>`;
            return `<ol class="role-bullets">${items.map(card).join('')}</ol>`;
          })() : ''}
        </article>`;
      }).join('')}</div>`);
    };

    const pdfViewer = f => `<div class="pdf reveal">
          <div class="pdf-bar">
            <span class="pdf-name">${esc(f.name)}</span>
            <div class="pdf-actions">
              <button type="button" class="pbtn pdf-expand">${ICONS.expand}<span>${t('pdf_expand')}</span></button>
              <a class="pbtn" href="${u(f.url)}" target="_blank" rel="noopener">${ICONS.ext}<span>${t('pdf_newtab')}</span></a>
              <a class="pbtn" href="${u(f.url)}" download="${esc(f.name)}">${ICONS.download}<span>${t('download')}</span></a>
            </div>
          </div>
          <iframe class="pdf-frame" src="${u(f.url)}#view=FitH" title="${esc(title)}" loading="lazy"></iframe>
          <p class="pdf-fallback">${t('pdf_fallback')} <a href="${u(f.url)}" target="_blank" rel="noopener">${t('pdf_fallback_link')}</a>.</p>
        </div>`;
    if (isGame) {
      gallery(); made(); roles();
      if (p.art && p.art.length) add('art', t('sec_art'), `<div class="masonry">${p.art.map((a, i) =>
        `<div class="m-cell reveal" style="--d:${Math.min(i, 6) * 50}ms">${lbImg(a, 'art', `${t('sec_art')} — ${i + 1}/${p.art.length}`)}</div>`).join('')}</div>`);
      if (p.poster) add('poster', t('sec_poster'), `<div class="poster-wrap reveal">${lbImg(p.poster, 'poster', `${title} — ${t('sec_poster')}`, 'poster')}</div>`);
    } else if (isBoard) {
      made(); roles(); gallery();
      if (p.manual) add('manual', t('sec_manual'), pdfViewer(p.manual));
    } else {
      add('document', t('sec_document'), pdfViewer(p.pdf));
    }

    // more projects: same category first, then the rest
    const others = projects.filter(o => o.id !== p.id).sort((a, b) => ((a.cat === p.cat ? 0 : 1) - (b.cat === p.cat ? 0 : 1)) || (a.order - b.order));
    const ordered = projects.slice().sort((a, b) => a.order - b.order);
    const idx = ordered.indexOf(p);
    const prev = ordered[(idx - 1 + ordered.length) % ordered.length], next = ordered[(idx + 1) % ordered.length];
    const heroBg = p.shots && p.shots[0] ? u(p.shots[0].thumb) : u(p.thumb);
    const ctaTitle = isGame ? t('cta_play_title') : isBoard ? t('cta_manual_title') : t('cta_read_title');

    $('#main').innerHTML = `
    <section class="phero ${isBoard ? 'phero--text-first' : ''}">
      <div class="phero-bg" aria-hidden="true" style="background-image:url('${heroBg}')"></div>
      <div class="wrap phero-grid">
        <div class="phero-media reveal">
          <div class="tilt">${lbImg(Object.assign({}, p.big, { thumb: p.big.src }), 'big', title, 'big-thumb')}</div>
        </div>
        <div class="phero-info">
          <nav class="crumbs reveal" aria-label="breadcrumb"><a href="${ROOT}index.html#projects">${t('crumb_projects')}</a><span>/</span><a href="${ROOT}index.html#cat-${p.cat}">${t('cat_' + p.cat)}</a></nav>
          <h1 class="ptitle reveal ${title.length > 60 ? 'ptitle--long' : ''}" style="--d:60ms">${esc(title)}</h1>
          <div class="tags reveal" style="--d:120ms">${tagHTML(p)}<span class="tag tag--year">${p.year}</span></div>
          <p class="psum reveal" style="--d:180ms">${esc(tx(p.tooltip))}</p>
          <div class="reveal" style="--d:240ms">${ctaHTML(p)}</div>
          ${p.artCredit ? `<p class="credit reveal" style="--d:300ms">✎ ${t('art_credit')}</p>` : ''}
        </div>
      </div>
    </section>

    <nav class="subnav" aria-label="sections"><div class="wrap subnav-inner">
      ${secs.map(s => `<a href="#${s.id}" data-sec="${s.id}">${s.label}</a>`).join('')}
    </div></nav>

    <div class="wrap pbody">${secs.map(s => s.html).join('')}</div>

    <section class="wrap end-cta reveal">
      <div class="end-cta-box">
        <img src="${u(p.thumb)}" alt="" aria-hidden="true">
        <div><h2>${ctaTitle}</h2><p class="muted">${esc(title)} · ${p.year}</p></div>
        ${ctaHTML(p, true)}
      </div>
    </section>

    <section class="more">
      <div class="wrap">
        <div class="more-head reveal">
          <h2>${t('more_projects')}</h2>
          <div class="pn">
            <a class="pn-btn" href="${pageUrl(prev)}" data-tip="${esc(tx(prev.title))}">← ${t('prev')}</a>
            <a class="pn-btn" href="${pageUrl(next)}" data-tip="${esc(tx(next.title))}">${t('next')} →</a>
            <a class="pn-btn" href="${ROOT}index.html#projects">${t('all_projects')}</a>
          </div>
        </div>
        <div class="rail-wrap">
          <button type="button" class="rail-btn rail-prev" aria-label="${t('prev')}" data-tip="${t('prev')}">${ICONS.arrow}</button>
          <div class="rail">${others.map((o, i) => cardHTML(o, i)).join('')}</div>
          <button type="button" class="rail-btn rail-next" aria-label="${t('next')}" data-tip="${t('next')}">${ICONS.arrow}</button>
        </div>
      </div>
    </section>`;

    bindPdf();
    levelRoleRows();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(levelRoleRows);
    bindReadMore();
    bindRail();
    bindSubnav();
    bindTilt();
  }

  // Long descriptions: collapsed with a fade + "Read more" once they pass COLLAPSE_EM (the disclaimer is outside and always visible)
  const COLLAPSE_EM = 28;
  // About me: if the specialties don't fit on the screen, the text is cut to the first two lines of the second paragraph,
  // or to fewer lines when that is still too much. The specialties themselves are never cut.
  function bindAboutMore() {
    const wrap = $('.about-copy'); if (!wrap) return;
    const text = $('.desc-text', wrap), btn = $('.desc-more', wrap), chips = $('.about-text .chips'), col = $('.about-text');
    const MIN_LINES = 3, GAP = 16;
    const topOf = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };   // ignores the entrance animation
    let open = false, height = 0;
    const label = () => { btn.setAttribute('aria-expanded', String(open)); btn.textContent = t(open ? 'read_less' : 'read_more'); };
    const check = () => {
      wrap.classList.remove('is-collapsed'); text.style.maxHeight = 'none'; btn.hidden = true;
      const vh = innerHeight - GAP, end = () => topOf(chips) + chips.offsetHeight;
      if (end() <= vh) { open = false; label(); return; }                                         // everything fits: no button
      btn.hidden = false; label();
      const ps = [...text.querySelectorAll('p')], base = topOf(text), lh = parseFloat(getComputedStyle(ps[0]).lineHeight);
      const first = topOf(ps[0]) - base, second = topOf(ps[1]) - base, firstLines = Math.round(ps[0].offsetHeight / lh);
      const spare = text.scrollHeight - (end() - vh);                                             // height left for the text
      const least = first + MIN_LINES * lh;
      // With the photo on top (phones) the specialties can't be on the first screen: make name + text + specialties fit in one
      const room = spare >= least ? spare : spare + topOf(col) - ($('#site-header') || col).offsetHeight - GAP;
      if (room >= second + 2 * lh) height = second + 2 * lh;
      else if (room >= second + lh) height = second + lh;
      else height = first + Math.max(MIN_LINES, Math.min(firstLines, Math.floor((room - first) / lh))) * lh;
      if (open) return;
      wrap.classList.add('is-collapsed'); text.style.maxHeight = height + 'px';
    };
    btn.addEventListener('click', () => {
      open = !open; label();
      wrap.classList.toggle('is-collapsed', !open);
      text.style.maxHeight = (open ? height : text.scrollHeight) + 'px'; text.offsetHeight;        // starting point of the animation
      text.style.maxHeight = (open ? text.scrollHeight : height) + 'px';
      if (!open) { const top = wrap.getBoundingClientRect().top; if (top < 0) scrollBy({ top: top - 140, behavior: reduceMotion ? 'auto' : 'smooth' }); }
    });
    check();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => wrap.isConnected && check());
    let rt, w = innerWidth;
    addEventListener('resize', function onResize() {
      if (!wrap.isConnected) return removeEventListener('resize', onResize);
      if (innerWidth === w && matchMedia('(hover: none)').matches) return;                        // phone address bar showing/hiding
      w = innerWidth; clearTimeout(rt); rt = setTimeout(check, 120);
    });
  }

  function bindReadMore() {
    const wrap = $('.desc-wrap'); if (!wrap) return;
    const text = $('.desc-text', wrap), btn = $('.desc-more', wrap);
    let open = false;
    const limit = () => parseFloat(getComputedStyle(text).fontSize) * COLLAPSE_EM;
    const check = () => {
      if (open) return;
      const long = text.scrollHeight > limit() + 8;
      wrap.classList.toggle('is-collapsible', long);
      wrap.classList.toggle('is-collapsed', long);
      text.style.maxHeight = long ? limit() + 'px' : '';
      btn.hidden = !long;
    };
    btn.addEventListener('click', () => {
      open = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = t(open ? 'read_less' : 'read_more');
      wrap.classList.toggle('is-collapsed', !open);
      text.style.maxHeight = (open ? text.scrollHeight : limit()) + 'px';
      if (!open) { const top = wrap.getBoundingClientRect().top; if (top < 0) scrollBy({ top: top - 140, behavior: reduceMotion ? 'auto' : 'smooth' }); }
    });
    check();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (open) text.style.maxHeight = text.scrollHeight + 'px'; else check(); }, 150); });
  }

  // Role cards: every row is as tall as its tallest card. A row far below the average (e.g. only text)
  // is raised to ROW_MIN of the average, so it does not look squashed next to the others.
  const ROW_MIN = 0.8;
  function levelRoleRows() {
    $$('.role-bullets').forEach(g => {
      g.style.gridTemplateRows = '';
      const cs = getComputedStyle(g);
      if (cs.gridTemplateColumns.split(' ').length < 2) return; // one column on phones: natural heights
      const rows = cs.gridTemplateRows.split(' ').map(parseFloat).filter(n => n > 0);
      if (rows.length < 2) return;
      const min = ROW_MIN * rows.reduce((x, y) => x + y, 0) / rows.length;
      g.style.gridTemplateRows = rows.map(h => h < min ? `minmax(${Math.round(min)}px, auto)` : 'auto').join(' ');
    });
  }
  let rowsT; addEventListener('resize', () => { clearTimeout(rowsT); rowsT = setTimeout(levelRoleRows, 120); });

  // Arrow buttons for the "More projects" rail
  function bindRail() {
    const rail = $('.rail'); if (!rail) return;
    const prev = $('.rail-prev'), next = $('.rail-next');
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= max;
    };
    const step = dir => {
      const card = $('.card', rail); const w = card ? card.getBoundingClientRect().width + 20 : 280;
      const n = Math.max(1, Math.floor(rail.clientWidth / w) - 1);
      rail.scrollBy({ left: dir * n * w, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    rail.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }

  function bindPdf() {
    const box = $('.pdf'); if (!box) return;
    const btn = $('.pdf-expand', box);
    btn.addEventListener('click', () => {
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      if (box.requestFullscreen) box.requestFullscreen().catch(() => box.classList.toggle('pdf--max'));
      else box.classList.toggle('pdf--max');
    });
    document.addEventListener('fullscreenchange', () => {
      const on = document.fullscreenElement === box;
      $('span', btn).textContent = on ? t('pdf_exit') : t('pdf_expand');
    });
  }

  // Highlights the section you are reading: the last one whose top has passed a line near the top of the screen
  let subnavUpdate = null;
  function bindSubnav() {
    const bar = $('.subnav-inner'), links = $$('.subnav a'); if (!links.length) { subnavUpdate = null; return; }
    const secs = links.map(l => document.getElementById(l.dataset.sec)).filter(Boolean);
    let active = null, goal = false, goalTimer = 0;
    // The bar scrolls sideways when the buttons don't fit: the current one goes to the middle (or as close as the ends allow)
    const center = smooth => {
      const l = links.find(x => x.dataset.sec === active); if (!l) return;
      const b = bar.getBoundingClientRect(), r = l.getBoundingClientRect();
      bar.scrollTo({ left: bar.scrollLeft + (r.left + r.width / 2) - (b.left + b.width / 2), behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
    };
    const edges = () => {
      bar.classList.toggle('more-left', bar.scrollLeft > 2);
      bar.classList.toggle('more-right', bar.scrollLeft < bar.scrollWidth - bar.clientWidth - 2);
      bar.classList.toggle('can-scroll', bar.scrollWidth > bar.clientWidth + 2);
    };
    const set = (id, smooth = true) => {
      if (id === active) return;
      active = id;
      links.forEach(l => { const on = l.dataset.sec === id; l.classList.toggle('on', on); if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
      center(smooth);
    };
    const holdGoal = ms => { clearTimeout(goalTimer); goalTimer = setTimeout(() => { goal = false; }, ms); };
    subnavUpdate = first => {
      if (goal) { holdGoal(160); return; }                    // travelling to a clicked section: ignore the ones passed on the way
      const line = Math.max(innerHeight * 0.35, 170);
      let cur = secs[0];
      secs.forEach(sec => { if (sec.getBoundingClientRect().top <= line) cur = sec; });
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const last = secs[secs.length - 1];
      if (atBottom && last.getBoundingClientRect().top < innerHeight) cur = last;
      set(cur.id, first !== true);
    };
    // jump without writing #section into the address, so a reload starts at the top of the page
    links.forEach(l => l.addEventListener('click', e => {
      const sec = document.getElementById(l.dataset.sec); if (!sec) return;
      e.preventDefault(); set(l.dataset.sec);
      goal = true; holdGoal(400);
      scrollTo({ top: sec.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(sec).scrollMarginTop) || 0), behavior: reduceMotion ? 'auto' : 'smooth' });
    }));
    ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => { goal = false; }, { passive: true }));

    // Mouse: drag the bar or use the wheel over it (touch screens already scroll it with the finger)
    let from = null, moved = false;
    bar.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0 && bar.scrollWidth > bar.clientWidth) { from = { x: e.clientX, left: bar.scrollLeft }; moved = false; } });
    addEventListener('pointermove', e => {
      if (!from) return;
      if (!moved && Math.abs(e.clientX - from.x) < 5) return;
      moved = true; bar.classList.add('dragging');
      bar.scrollLeft = from.left - (e.clientX - from.x);
    });
    addEventListener('pointerup', () => { from = null; bar.classList.remove('dragging'); });
    bar.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);   // a drag is not a click
    bar.addEventListener('dragstart', e => e.preventDefault());
    bar.addEventListener('wheel', e => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const d = e.deltaY * (e.deltaMode === 1 ? 32 : 1), max = bar.scrollWidth - bar.clientWidth;
      if ((d < 0 && bar.scrollLeft <= 1) || (d > 0 && bar.scrollLeft >= max - 1)) return;   // at the end: let the page scroll
      e.preventDefault(); bar.scrollLeft += d;
    }, { passive: false });

    bar.addEventListener('scroll', edges, { passive: true });
    addEventListener('resize', () => { if (bar.isConnected) { center(false); edges(); } });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { center(false); edges(); });
    subnavUpdate(true); edges();
  }

  function bindTilt() {
    const el = $('.tilt'); if (!el || reduceMotion || matchMedia('(hover: none)').matches) return;
    const parent = el.parentElement;
    parent.addEventListener('mousemove', e => {
      const r = parent.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateZ(0)`;
    });
    parent.addEventListener('mouseleave', () => { el.style.transform = ''; });
  }

  /* ---------- global behaviours ---------- */
  let revealIO;
  function setupReveal() {
    const els = $$('.reveal:not(.in)');
    if (instant || reduceMotion || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    if (revealIO) revealIO.disconnect();
    revealIO = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(e => revealIO.observe(e));
  }

  function setupCounters() {
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count;
      if (instant || reduceMotion) { el.textContent = end; return; }
      const io = new IntersectionObserver(es => {
        if (!es[0].isIntersecting) return; io.disconnect();
        const t0 = performance.now(), dur = 1100;
        (function f(now) { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
      });
      io.observe(el);
    });
  }

  // tooltip
  const tip = document.createElement('div'); tip.className = 'tooltip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
  let tipEl = null;
  function showTip(el, x, y) {
    tipEl = el; tip.textContent = el.dataset.tip; tip.classList.add('on'); moveTip(x, y);
  }
  function moveTip(x, y) {
    const r = tip.getBoundingClientRect();
    let left = x + 16, top = y + 18;
    if (left + r.width > innerWidth - 10) left = x - r.width - 12;
    if (top + r.height > innerHeight - 10) top = y - r.height - 12;
    tip.style.transform = `translate(${Math.max(8, left)}px,${Math.max(8, top)}px)`;
  }
  function hideTip() { tipEl = null; tip.classList.remove('on'); }
  document.addEventListener('mouseover', e => { const el = e.target.closest('[data-tip]'); if (el && el !== tipEl) showTip(el, e.clientX, e.clientY); else if (!el && tipEl) hideTip(); });
  document.addEventListener('mousemove', e => { if (tipEl) moveTip(e.clientX, e.clientY); });
  document.addEventListener('focusin', e => { const el = e.target.closest('[data-tip]'); if (el) { const r = el.getBoundingClientRect(); showTip(el, r.left, r.bottom - 6); } });
  document.addEventListener('focusout', hideTip);
  addEventListener('scroll', () => { if (tipEl) hideTip(); }, { passive: true });

  // lightbox
  const lb = document.createElement('div');
  lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.hidden = true;
  document.body.appendChild(lb);
  let lbList = [], lbIdx = 0, lbReturn = null;
  function lbRender() {
    const it = lbList[lbIdx];
    lb.innerHTML = `
      <div class="lb-backdrop"></div>
      <figure class="lb-fig"><img src="${it.dataset.src}" alt="${esc(it.dataset.cap || '')}">${it.dataset.cap ? `<figcaption>${esc(it.dataset.cap)}</figcaption>` : ''}</figure>
      <button class="lb-close" type="button" aria-label="${t('lb_close')}">✕</button>
      ${lbList.length > 1 ? `<button class="lb-nav lb-prev" type="button" aria-label="${t('lb_prev')}">‹</button><button class="lb-nav lb-next" type="button" aria-label="${t('lb_next')}">›</button><div class="lb-count">${lbIdx + 1} / ${lbList.length}</div>` : ''}`;
    $('.lb-close', lb).focus({ preventScroll: true });
  }
  function lbOpen(trigger) {
    lbList = $$(`.lb-trigger[data-lb="${trigger.dataset.lb}"]`); lbIdx = Math.max(0, lbList.indexOf(trigger)); lbReturn = trigger;
    lbRender(); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('on'));
    document.documentElement.classList.add('no-scroll');
  }
  function lbClose() {
    lb.classList.remove('on'); document.documentElement.classList.remove('no-scroll');
    setTimeout(() => { lb.hidden = true; lb.innerHTML = ''; }, 220);
    if (lbReturn) lbReturn.focus({ preventScroll: true });
  }
  const lbStep = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbRender(); };
  document.addEventListener('click', e => {
    const tr = e.target.closest('.lb-trigger'); if (tr) { e.preventDefault(); lbOpen(tr); return; }
    if (lb.hidden) return;
    if (e.target.closest('.lb-close') || e.target.classList.contains('lb-backdrop') || e.target === lb) lbClose();
    else if (e.target.closest('.lb-prev')) lbStep(-1);
    else if (e.target.closest('.lb-next')) lbStep(1);
  });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    else if (e.key === 'ArrowLeft' && lbList.length > 1) lbStep(-1);
    else if (e.key === 'ArrowRight' && lbList.length > 1) lbStep(1);
  });

  // back to top + header state + progress
  const toTop = document.createElement('button');
  toTop.className = 'to-top'; toTop.type = 'button'; toTop.innerHTML = ICONS.up;
  document.body.appendChild(toTop);
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    body.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('on', y > innerHeight * 1.1);
    const bar = $('.progress span'); if (bar) bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (subnavUpdate) subnavUpdate();
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- render / language switch ---------- */
  function render() {
    document.documentElement.lang = LANG;
    toTop.setAttribute('aria-label', t('to_top')); toTop.dataset.tip = t('to_top');
    renderChrome();
    if (PAGE === 'home') { document.title = `Daniel Otero van der Tuuk — ${t('role_title')}`; renderHome(); }
    else if (PAGE === 'about') renderAbout();
    else if (PAGE === 'project') renderProject();
    setupReveal(); setupCounters(); onScroll();
    carryLang(); setMeta();
  }
  // Search engines: description and canonical address in the current language (addresses come from the hreflang links in each page)
  function setMeta() {
    const d = $('meta[name="description"]'), alt = $(`link[rel="alternate"][hreflang="${LANG}"]`);
    const text = PAGE === 'project' ? tx((byId[body.dataset.project] || {}).tooltip) : t(PAGE === 'about' ? 'meta_about' : 'meta_home');
    if (d && text) d.content = text;
    if (!alt) return;
    let c = $('link[rel="canonical"]');
    if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.append(c); }
    c.href = alt.href;
  }
  // Adds ?lang=xx to every internal link so the chosen language survives navigation
  function carryLang() {
    $$('a[href]').forEach(a => {
      const h = a.getAttribute('href');
      if (!/\.html(\?|#|$)/.test(h) || /^(https?:)?\/\//.test(h)) return;
      const [path, hash] = h.split('#');
      const base = path.replace(/([?&])lang=(es|en)&?/, '$1').replace(/[?&]$/, '');
      a.setAttribute('href', base + (base.includes('?') ? '&' : '?') + 'lang=' + LANG + (hash !== undefined ? '#' + hash : ''));
    });
    try {
      const url = new URL(location.href); url.searchParams.set('lang', LANG);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
  }
  function setLang(l) {
    if (l === LANG) return;
    LANG = l; store.set('dovdt-lang', l);
    const y = scrollY; instant = true; render(); instant = false; scrollTo(0, y);
  }

  render();
  // honour #hash after dynamic render
  // Reloading always starts at the top (browsers would otherwise restore the old scroll position).
  // Only real links into the projects list (#projects, #cat-…) jump to their section.
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
  const jump = PAGE === 'home' && location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (jump) setTimeout(() => jump.scrollIntoView(), 30);
  else {
    if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ } }
    scrollTo(0, 0);
  }
  requestAnimationFrame(() => body.classList.add('ready'));
})();
