import { BUSINESS, HOURS, PRICE_GROUPS, GALLERY } from './config.js?v=3';
import { T } from './i18n.js?v=3';

document.documentElement.classList.add('js');

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Idioma ----------
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
};
const urlLang = new URLSearchParams(location.search).get('lang');
let lang = T[urlLang] ? urlLang
  : store.get('lang') || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
if (!T[lang]) lang = 'es';
const t = (k) => T[lang][k] ?? T.es[k] ?? '';

// ---------- Contacto ----------
function fillContact() {
  const tel = 'tel:' + BUSINESS.phone.replace(/\s+/g, '');
  const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(t('waMsg'))}`;
  $$('.js-tel').forEach((a) => { a.href = tel; });
  $$('.js-wa').forEach((a) => { a.href = wa; });
  $$('.js-ig').forEach((a) => { a.href = BUSINESS.instagram; });
  $$('.js-phone').forEach((el) => { el.textContent = BUSINESS.phone; });
  $$('.js-mail').forEach((a) => { a.href = 'mailto:' + BUSINESS.email; a.textContent = BUSINESS.email; });
  $$('.js-address').forEach((el) => { el.textContent = BUSINESS.address; });
  $$('.js-dir').forEach((a) => { a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(BUSINESS.mapsQuery); });
  const map = $('#mapFrame');
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.mapsQuery)}&z=15&output=embed&hl=${lang}`;
  if (map.getAttribute('src') !== src) map.setAttribute('src', src);
}

// ---------- Precios ----------
function renderPrices() {
  $('#priceMenu').innerHTML = PRICE_GROUPS.map((g) => `
    <div class="menu-group">
      <h3>${esc(g[lang])}</h3>
      <ul>${g.items.map((i) => `
        <li><span class="name">${esc(i[lang])}</span>
        <span class="price">${i.from ? `<small>${t('from')}</small>` : ''}${i.price} ${BUSINESS.currency}</span></li>`).join('')}
      </ul>
    </div>`).join('');
}

// ---------- Galería + visor ----------
function renderGallery() {
  $('#gallery').innerHTML = GALLERY.map((g, i) => `
    <li><button type="button" data-i="${i}">
      <span class="thumb"><img src="${g.img}" alt="${esc(g[lang])}" loading="lazy" width="640" height="640" /></span>
      <span class="cap">${esc(g[lang])}</span>
    </button></li>`).join('');
}
const lb = $('#lightbox');
$('#gallery').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const g = GALLERY[+b.dataset.i];
  $('#lbImg').src = g.img; $('#lbImg').alt = g[lang]; $('#lbCap').textContent = g[lang];
  if (typeof lb.showModal === 'function') lb.showModal(); else window.open(g.img, '_blank');
});
$('#lbClose').addEventListener('click', () => lb.close());
lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });

// ---------- Horario ----------
function renderHours() {
  const now = new Date();
  const today = now.getDay();
  $('#hoursTable').innerHTML = '<tbody>' + [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const h = HOURS[d];
    return `<tr class="${d === today ? 'today' : ''}"><td>${t('days')[d]}</td><td>${h ? `${h[0]} – ${h[1]}` : t('closed')}</td></tr>`;
  }).join('') + '</tbody>';
  const h = HOURS[today];
  const hm = now.toTimeString().slice(0, 5);
  const open = h && hm >= h[0] && hm < h[1];
  const badge = $('#openBadge');
  badge.textContent = open ? t('openNow') : t('closedNow');
  badge.className = 'badge ' + (open ? 'on' : 'off');
}

// ---------- Aplicar idioma ----------
function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('#shopList').innerHTML = t('shopList').map((x) => `<li>${esc(x)}</li>`).join('');
  document.title = lang === 'es'
    ? 'Jimmy Peluqueros · Barbería en La Cala de Mijas'
    : 'Jimmy Peluqueros · Barbershop in La Cala de Mijas';
  fillContact();
  renderPrices();
  renderGallery();
  renderHours();
}
$$('.lang button').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.lang === lang) return;
  lang = b.dataset.lang; store.set('lang', lang); applyLang();
}));

// ---------- Aviso demo ----------
$('#demoClose').addEventListener('click', () => { $('#demoBar').hidden = true; });

// ---------- Menú móvil ----------
const burger = $('#burger'), nav = $('#nav');
const desktop = matchMedia('(min-width: 960px)');
function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
}
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
desktop.addEventListener('change', () => setMenu(false));

// ---------- Aparición suave al hacer scroll ----------
const reveals = $$('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('in'));
}

$('#year').textContent = new Date().getFullYear();
applyLang();
