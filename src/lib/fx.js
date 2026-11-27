// Desktop-only cinema effects. Imported on demand from client.js; never loaded on phones/tablets.
import '../styles/fx.css';

const path = location.pathname.replace(/\/$/, '') || '/';
const page = path.split('/')[1] || 'home';
const store = { get(k) { try { return sessionStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (_) {} } };
const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 1));

/* 3 · Clapperboard slate (once per page per visit, never blocks content) */
const SCENES = { home: 'SCREEN Academy', about: 'About', programmes: 'Programmes', fellowship: 'The Fellowship', masterclasses: 'Masterclasses', filmclub: 'Film Club', awards: 'SCREEN Awards', members: 'Academy Members', member: 'Academy Members', patrons: 'Patrons', 'become-a-patron': 'Become a Patron', institutes: 'Institutes', fellows: 'Fellows', impact: 'Impact', news: 'Stories', event: 'Programmes', contact: 'Contact' };
const ORDER = Object.keys(SCENES);
function slate() {
  const host = document.querySelector('.page-hero, .hc');
  if (!host || store.get('fx-slate' + path)) return;
  store.set('fx-slate' + path, 1);
  const n = String(ORDER.indexOf(page) + 1).padStart(2, '0');
  const el = document.createElement('div');
  el.className = 'fx-slate'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="fx-slate-bar fx-slate-top"></div><div class="fx-slate-bar" style="margin-top:3px"></div><div class="fx-slate-body"><small>SCENE ${n} · TAKE 1</small><b>${SCENES[page] || document.title.split(' | ')[0]}</b></div>`;
  host.appendChild(el);
  setTimeout(() => el.remove(), 2300);
}

/* 1 · Camera mascot */
const TIPS = {
  home: ['Next Film Club: Toh Ti Ani Fuji, 8 Dec at NCPA.', '/filmclub', 'See screenings'],
  members: ['Hover over a member to see them through my lens.', null],
  member: ['Meet the rest of the Academy.', '/members', 'All members'],
  filmclub: ['Drag the film strip to browse every screening.', null],
  masterclasses: ['Press play and I’ll dim the house lights.', null],
  patrons: ['Patrons fund fellowships for new filmmakers.', '/become-a-patron', 'Become a patron'],
  fellowship: ['Fellows are nominated by partner film schools.', '/institutes', 'See institutes'],
};
function camera() {
  if (store.get('fx-cam-off')) return;
  const tip = TIPS[page] || ['Tap me to see how you can get involved.', null];
  const wrap = document.createElement('div');
  wrap.className = 'fx-cam';
  wrap.innerHTML = `<button type="button" class="fx-cam-btn" aria-label="Get involved"><svg width="74" height="62" viewBox="0 0 74 62" aria-hidden="true"><rect x="4" y="16" width="56" height="40" rx="7" fill="#6e1f26"/><rect x="14" y="8" width="18" height="10" rx="3" fill="#6e1f26"/><circle cx="32" cy="36" r="13" fill="#f3ebe1"/><circle cx="32" cy="36" r="8" fill="#4a1419"/><circle cx="35" cy="33" r="2.5" fill="#fff"/><rect class="fx-shutter" x="19" y="23" width="26" height="26" fill="#4a1419"/><polygon points="60,28 72,22 72,50 60,44" fill="#b52121"/><circle cx="50" cy="22" r="3" fill="#ff5a4f"/></svg></button><div class="fx-cam-tip" role="status">${tip[0]}${tip[1] ? ` <a href="${tip[1]}">${tip[2]} →</a>` : ''}<button type="button" class="fx-cam-x" aria-label="Hide camera">×</button></div>`;
  document.body.appendChild(wrap);
  const tipEl = wrap.querySelector('.fx-cam-tip');
  setTimeout(() => tipEl.classList.add('on'), 1500);
  setTimeout(() => tipEl.classList.remove('on'), 9500);
  wrap.querySelector('.fx-cam-x').addEventListener('click', () => { store.set('fx-cam-off', 1); wrap.remove(); });
  wrap.querySelector('.fx-cam-btn').addEventListener('click', (e) => {
    const t = document.querySelector('[data-cta-toggle]');
    if (t) { e.stopPropagation(); t.click(); } else location.href = '/contact';
  });
}

/* 6 · "Screened" stamp on past event tickets */
function tickets() {
  document.querySelectorAll('.card-compact .card-content').forEach((c) => {
    if (!c.querySelector('.fx-stamp')) c.insertAdjacentHTML('beforeend', '<span class="fx-stamp" aria-hidden="true">SCREENED</span>');
  });
}

/* 8 · Screenplay eyebrows: type once when scrolled into view */
function screenplay() {
  const els = [...document.querySelectorAll('.section-top .eyebrow, .sect > .container > .eyebrow')].filter((e) => !e.closest('.hc') && e.textContent.trim());
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    const s = en.target; io.unobserve(s);
    s.classList.add('go');
    s.addEventListener('animationend', (ev) => { if (ev.animationName === 'fxType') s.classList.add('done'); });
  }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach((e) => {
    const txt = e.textContent.trim().toUpperCase();
    const span = document.createElement('span');
    span.className = 'fx-type'; span.textContent = txt; span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--n', txt.length); span.style.setProperty('--d', Math.min(1.4, txt.length * 0.045) + 's');
    e.setAttribute('aria-label', e.textContent.trim());
    e.textContent = ''; e.appendChild(span);
    io.observe(span);
  });
}

/* 10 · Film-strip rows with drag to scroll */
function filmstrips() {
  const rows = [];
  const fg = document.getElementById('film-grid'); if (fg) rows.push(fg);
  if (page === 'home') document.querySelectorAll('.section-title').forEach((t) => {
    if (/latest from our programmes/i.test(t.textContent)) { const g = t.closest('.sect, section')?.querySelector('.grid'); if (g) rows.push(g); }
  });
  rows.forEach((g) => {
    g.classList.add('fx-strip');
    let down = false, sx = 0, sl = 0, moved = false;
    g.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = g.scrollLeft; });
    g.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; g.classList.add('drag'); } g.scrollLeft = sl - dx; });
    const up = () => { down = false; requestAnimationFrame(() => g.classList.remove('drag')); };
    g.addEventListener('pointerup', up); g.addEventListener('pointerleave', up);
    g.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    g.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && g.scrollWidth > g.clientWidth) { const max = g.scrollWidth - g.clientWidth; if ((e.deltaY > 0 && g.scrollLeft < max) || (e.deltaY < 0 && g.scrollLeft > 0)) { e.preventDefault(); g.scrollLeft += e.deltaY; } } }, { passive: false });
  });
}

/* 11 · House lights dim while a video plays */
function houseLights() {
  const ov = document.createElement('div'); ov.className = 'fx-house';
  const hint = document.createElement('div'); hint.className = 'fx-house-hint'; hint.textContent = 'Click anywhere to bring the lights up';
  document.body.append(ov, hint);
  let lit = null;
  const off = () => { ov.classList.remove('on'); if (lit) { const l = lit; setTimeout(() => l.classList.remove('fx-lit'), 600); lit = null; } };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-yt]'); if (!b) return;
    lit = b.closest('.yt-wrap') || b.parentElement; lit.classList.add('fx-lit'); ov.classList.add('on');
  }, true);
  ov.addEventListener('click', off);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') off(); });
}

slate();
idle(() => { camera(); tickets(); screenplay(); filmstrips(); houseLights(); });
