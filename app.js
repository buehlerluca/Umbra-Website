/* =====================================================
   UMBRA – product data
   Add a new piece: put the image in /images and add one
   object to PRODUCTS. Empty slots refill automatically.
   ===================================================== */
const COLLECTIONS = [
  { id: 'syzygy',  label: 'SYZYGY 2026' },
  { id: 'perigee', label: 'PERIGEE 2027' },
  { id: 'nadir',   label: 'NADIR 2027' },
  { id: 'apsis',   label: 'APSIS 2028' }
];

const MIN_SLOTS = 8; // grid always shows at least this many cards (rest = empty slots)

const PRODUCTS = [
  { id: 'hecate', name: "JACKET", short: "JACKET", category: 'OUTERWEAR', collection: 'syzygy',
    price: 0, img: 'images/hecate-brown-1.webp', colors: [
      { name: 'BROWN GREY', gallery: ['images/hecate-brown-1.webp', 'images/hecate-brown-2.webp', 'images/hecate-brown-3.webp'] },
      { name: 'WASHED GREY', gallery: ['images/hecate-grey-1.webp', 'images/hecate-grey-2.webp', 'images/hecate-grey-3.webp'] },
      { name: 'RED', gallery: ['images/hecate-cut.webp', 'images/hecate-back.webp', 'images/hecate-side.webp'] }
    ], isNew: false,
    desc: "Kurze Jacke mit Stehkragen und Reissverschluss vorne. Die Schultern sind im Labyrinth-Muster gesteppt, die Ärmel haben erhabene Punkte, und die Brust hat senkrechte Falten. Weite Ärmel enden in spitzen Abschlüssen, an den Schultern sitzen Metallösen.",
    sketch: "images/sketch-hecate.jpg" },
  { id: 'mare',   name: "BAG", short: "BAG", category: 'BAGS', collection: 'syzygy',
    price: 0, oneSize: true, img: 'images/bag-grey-1.webp', colors: [
      { name: 'GREY', gallery: ['images/bag-grey-1.webp', 'images/bag-grey-4.webp', 'images/bag-grey-5.webp'] },
      { name: 'BEIGE', gallery: ['images/bag-beige-1.webp', 'images/bag-beige-2.webp', 'images/bag-beige-3.webp'] }
    ], isNew: true,
    desc: "Kleine Umhängetasche mit weichem, gepolstertem Körper. Die Vorderseite ist mit Knöpfen abgesteppt, oben schliesst ein Reissverschluss, und der Gurt ist verstellbar und mit Karabinern befestigt.",
    sketch: "images/sketch-mare.jpg" },
  { id: 'selene', name: "PANTS IN FADED BLACK", short: "PANTS BLACK", category: 'PANTS', collection: 'syzygy',
    price: 0, img: 'images/selene-cut.webp', gallery: ['images/selene-cut.webp', 'images/selene-back.webp'], isNew: false,
    desc: "Weite Jeans mit gerundetem Fassbein. Erhabene Wellen-Nähte laufen vorne und hinten über beide Beine. Koi sind über die Beine und auf eine Gesässtasche gestickt, am hinteren Bund sitzt ein kleines Lederpatch.",
    sketch: "images/sketch-selene.jpg" },
  { id: 'shirt', name: "T-SHIRT IN WASHED BROWN", short: "T-SHIRT BROWN", category: 'TOPS', collection: 'syzygy',
    price: 0, img: 'images/shirt-cut.webp', isNew: true,
    desc: "Kastiges, oversized T-Shirt mit kurzen Ärmeln und gerippter Rundhals. Der Körper ist aus mehreren Teilen mit rohen, ausgefransten Nähten geschnitten, der Stoff hat eine gesprenkelte Säurewäsche.",
    sketch: "images/sketch-shirt.jpg" },
  { id: 'cap', name: "CAP IN WASHED BROWN", short: "CAP BROWN", category: 'CAPS', collection: 'syzygy',
    price: 0, oneSize: true, img: 'images/cap-cut.webp', isNew: true,
    desc: "Kappe mit sechs Segmenten, gebogenem Schirm, Ösen an den Seiten und verstellbarem Band mit Metallschnalle hinten. Moosartige Stickerei sitzt in Flecken auf Kopfteil und Schirm.",
    sketch: "images/sketch-cap.jpg" },
  { id: 'tycho',  name: "PANTS", short: "PANTS", category: 'PANTS', collection: 'syzygy',
    price: 0, img: 'images/tycho-cut.webp', colors: [
      { name: 'RAW INDIGO', gallery: ['images/tycho-cut.webp'] },
      { name: 'BLACK', gallery: ['images/tycho-black.webp'] },
      { name: 'GREY', gallery: ['images/tycho-grey.webp'] },
      { name: 'DARK BROWN GREY', gallery: ['images/tycho-brown.webp'] }
    ], isNew: true,
    desc: "Weite Hose mit hohem Bund und V-förmiger Passe. Geschwungene Teilungsnähte mit Kontrastnähten laufen über die Beine, grosse Cargo-Taschen schliessen mit Schnallenriemen.",
    sketch: "images/sketch-tycho.jpg" },
  // new pieces: cut-out images in images/cut/; the photos with background (lifestyle shots) are shown as they are.
  // file names with spaces or "%" are URL-encoded (%20 = space, %25 = %)
  { id: 'moonrock', name: "MOONROCK CAP", short: "MOONROCK CAP", category: 'CAPS', collection: 'syzygy',
    price: 0, oneSize: true, img: 'images/cut/moonrock-grey-front.webp', colors: [
      { name: 'WASHED GREY', gallery: ['images/cut/moonrock-grey-front.webp', 'images/cut/moonrock-grey-back.webp', 'images/cut/moonrock-grey-float.webp'] },
      { name: 'WASHED VIOLET GREY', gallery: ['images/cut/moonrock-violet-front.webp', 'images/cut/moonrock-violet-back.webp', 'images/cut/moonrock-violet-float.webp'] }
    ], isNew: true,
    desc: "Kappe mit sechs Segmenten aus verwaschenem Baumwoll-Twill. Dichte, erhabene Moos-Stickerei sitzt Ton in Ton in Flecken auf Kopfteil, Schirm und Seiten, wie Gestein auf der Mondoberfläche. Metallösen an den Seiten, verstellbares Band mit Metallschnalle hinten." },
  { id: 'sweatpants', name: "SWEATPANTS IN WASHED CHARCOAL", short: "SWEATPANTS", category: 'PANTS', collection: 'syzygy',
    price: 0, img: 'images/cut/sweatpants-front.webp',
    gallery: ['images/cut/sweatpants-front.webp', 'images/cut/sweatpants-back.webp', 'images/House%20plus%20Schuhe.jpg'], isNew: true,
    desc: "Sehr weite Jogginghose aus schwerem, verwaschenem Baumwoll-Fleece. Doppelter Bund mit glänzender schwarzer Nylon-Lage, Taschen mit kleinen Sternnieten, geschwungene erhabene Streifen an den Seiten, ein ausgefranster Riss am Oberschenkel und ein gestickter UMBRA-Schriftzug Ton in Ton. Kordelzug mit Stoppern am Saum." },
  { id: 'boot', name: "BOOT IN CHOCOLATE SUEDE", short: "BOOT", category: 'SHOES', collection: 'syzygy',
    price: 0, img: 'images/cut/boot-45.webp', sizes: ['39', '40', '41', '42', '43', '44', '45', '46'],
    gallery: ['images/cut/boot-45.webp', 'images/Umbra%20Boot%20tuff%20af.webp', 'images/Umbra%20Sweat%20Pants.jpg'], isNew: true,
    desc: "Kurzer, kräftiger Stiefel aus schokobraunem Veloursleder, das sich weich am Schaft rafft. Der obere Rand ist nach aussen umgeschlagen und zeigt das glatte Lederfutter. Glatte Lederkappe vorne und hinten, cremefarbene Kordel durch silberne Haken und eine dicke Profilsohle mit hellem Rahmen." }
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const MOON = 'images/umbra-moon.png';

/* ---------------- helpers ---------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => Number(n) > 0 ? '$' + Number(n).toFixed(2) + ' USD' : 'PREIS FOLGT';
const CAT_LABEL = { ALL: 'ALLE', PANTS: 'HOSEN', BAGS: 'TASCHEN', OUTERWEAR: 'JACKEN', TOPS: 'OBERTEILE', CAPS: 'KAPPEN', SHOES: 'SCHUHE' };
const pad2 = n => String(n).padStart(2, '0');
const isTouch = matchMedia('(hover: none)').matches;

let state = { coll: COLLECTIONS[0].id, cat: 'ALL', cart: [], current: null, size: null };

/* ---------------- stars ---------------- */
(() => {
  const box = $('#stars');
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i');
    s.className = 'star';
    const z = Math.random() * 2 + 1;
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${z}px;height:${z}px;animation-delay:${Math.random()*4}s`;
    box.appendChild(s);
  }
})();

/* ---------------- cursor ---------------- */
const cursor = $('#cursor'), cLabel = $('#cursorLabel');
let cx = 0, cy = 0, tx = 0, ty = 0;
if (!isTouch) {
  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cursor.classList.add('on'); });
  (function loop() {
    cx += (tx - cx) * .22; cy += (ty - cy) * .22;
    cursor.style.transform = `translate(${cx}px,${cy}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    const t = e.target.closest('[data-cursor], .card:not(.slot), .hs-item:not(.slot)');
    const small = e.target.closest('button, a, input, textarea');
    if (t) { cursor.classList.add('big'); cursor.classList.remove('small'); cLabel.textContent = t.dataset.cursor || 'ANSEHEN'; }
    else { cursor.classList.remove('big'); cursor.classList.toggle('small', !!small); }
  });
}

/* ---------------- header ---------------- */
let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY, h = $('#header');
  h.classList.toggle('scrolled', y > 40);
  h.classList.toggle('hide', y > lastY && y > 400 && !document.body.classList.contains('locked'));
  lastY = y;
}, { passive: true });

$('#burger').onclick = () => { const o = $('#burger').classList.toggle('open'); $('#mobileMenu').classList.toggle('open', o); $('#burger').setAttribute('aria-expanded', o); };
$$('#mobileMenu a').forEach(a => a.onclick = () => { $('#burger').classList.remove('open'); $('#mobileMenu').classList.remove('open'); });

/* ---------------- hero: scroll + mouse ---------------- */
const heroL = $('#heroL'), heroR = $('#heroR'), heroMoon = $('#heroMoon'), letters = $$('#heroTitle span');
let mx = 0, my = 0;
addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

/* ---------------- horizontal strip ---------------- */
const track = $('#hstripTrack');
function buildStrip() {
  const items = PRODUCTS.slice();
  const slots = Math.max(0, 7 - items.length);
  track.innerHTML = items.map((p, i) => `
    <a class="hs-item" href="#shop" data-id="${p.id}">
      <span class="tag">${pad2(i + 1)}</span>
      <img src="${p.img}" alt="${p.short}" loading="lazy">
      <span class="nm">${p.short}</span>
    </a>`).join('') +
    Array.from({ length: slots }, (_, i) => `
    <div class="hs-item slot"><span class="tag">${pad2(items.length + i + 1)}</span><img src="${MOON}" alt=""><span class="nm">BALD VERFÜGBAR</span></div>`).join('');
  $$('.hs-item[data-id]', track).forEach(a => a.addEventListener('click', e => { e.preventDefault(); openProduct(a.dataset.id); }));
}
buildStrip();

const hstrip = $('#hstrip'), hNum = $('#hstripNum');
function stripScroll() {
  const r = hstrip.getBoundingClientRect();
  const total = hstrip.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, -r.top / total));
  const dist = track.scrollWidth - innerWidth;
  track.style.transform = `translate3d(${-p * dist}px,0,0)`;
  const n = Math.min(PRODUCTS.length, Math.max(1, Math.round(p * (PRODUCTS.length - 1)) + 1));
  hNum.textContent = pad2(n);
}

/* ---------------- collections + filters + grid ---------------- */
function buildCollections() {
  $('#collSwitch').innerHTML = COLLECTIONS.map(c =>
    `<button class="${c.id === state.coll ? 'active' : ''}" aria-pressed="${c.id === state.coll}" data-id="${c.id}">${c.label}</button>`).join('');
  $$('#collSwitch button').forEach(b => b.onclick = () => { state.coll = b.dataset.id; state.cat = 'ALL'; buildCollections(); buildFilters(); buildGrid(); updateRack(); $('#shop').scrollIntoView({ behavior: 'smooth' }); });
}
function buildFilters() {
  const cats = ['ALL', ...new Set(PRODUCTS.filter(p => p.collection === state.coll).map(p => p.category))];
  $('#filters').innerHTML = cats.map(c => `<button class="${c === state.cat ? 'active' : ''}" aria-pressed="${c === state.cat}" data-c="${c}">${CAT_LABEL[c] || c}</button>`).join('');
  $$('#filters button').forEach(b => b.onclick = () => { state.cat = b.dataset.c; buildFilters(); buildGrid(); updateRack(); });
}
function buildGrid() {
  const list = PRODUCTS.filter(p => p.collection === state.coll && (state.cat === 'ALL' || p.category === state.cat));
  const slots = Math.max(0, MIN_SLOTS - list.length);
  const grid = $('#grid');
  grid.innerHTML = list.map((p, i) => `
    <a class="card" href="#" data-id="${p.id}" style="transition-delay:${(i % 4) * 90}ms">
      <div class="card-frame">
        <span class="card-no">${pad2(i + 1)}</span>${p.isNew ? '<span class="card-new">NEU</span>' : ''}
        <img src="${p.img}" alt="${p.short}" loading="lazy">
      </div>
      <div class="card-meta"><span class="card-name">${p.name}</span><span class="card-price">${money(p.price)}</span></div>
    </a>`).join('') +
    Array.from({ length: slots }, (_, i) => `
    <div class="card slot" style="transition-delay:${((list.length + i) % 4) * 90}ms">
      <div class="card-frame"><span class="card-no">${pad2(list.length + i + 1)}</span><img src="${MOON}" alt=""></div>
      <div class="card-meta"><span class="card-name">BALD VERFÜGBAR</span><span class="card-price">—</span></div>
    </div>`).join('');

  $$('.card', grid).forEach(card => {
    io.observe(card);
    if (card.classList.contains('slot')) return;
    card.addEventListener('click', e => { e.preventDefault(); openProduct(card.dataset.id); });
    const img = $('img', card), frame = $('.card-frame', card);
    card.addEventListener('mousemove', e => {
      const r = frame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      img.style.setProperty('--tx', (x * 26) + 'px');
      img.style.setProperty('--ty', (y * 26 - 8) + 'px');
      frame.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      img.style.setProperty('--tx', '0px'); img.style.setProperty('--ty', '0px');
      frame.style.transform = '';
    });
  });
}

/* ---------------- wardrobe rack ----------------
   Positions are in pixels of images/rack.jpg (1200 x 896).
   rod   = height of the rod the piece hangs on (hanger hook sits on it)
   shelf = height of the shelf surface the piece stands on
   neck  = where the garment starts in its image (0..1 of image height)
   pad   = empty space under the piece in its image (0..1 of image height) */
const RACK_W = 1200, RACK_H = 896;
const RACK = [
  { id: 'moonrock', color: 'WASHED GREY',        img: 'images/cut/moonrock-grey-front.webp',   ratio: 759 / 857, x: 455, w: 138, shelf: 117, pad: .016 },
  { id: 'moonrock', color: 'WASHED VIOLET GREY', img: 'images/cut/moonrock-violet-front.webp', ratio: 690 / 893, x: 745, w: 138, shelf: 117, pad: .017 },
  { id: 'cap',    img: 'images/cap-cut.webp', ratio: 1024 / 820, x: 600, w: 158, shelf: 117, pad: .22 },
  // top rod: tops hang close together, like on a real rail
  { id: 'hecate', color: 'BROWN GREY',  img: 'images/hecate-brown-1.webp', ratio: 1024 / 819,  x: 476, w: 218, rod: 194, neck: .11, hanger: 'top' },
  { id: 'hecate', color: 'WASHED GREY', img: 'images/hecate-grey-1.webp',  ratio: 1024 / 819,  x: 726, w: 218, rod: 194, neck: .11, hanger: 'top' },
  { id: 'shirt',  img: 'images/shirt-cut.webp',                             ratio: 1298 / 1212, x: 562, w: 206, rod: 194, neck: .05, hanger: 'top' },
  { id: 'hecate', color: 'RED',         img: 'images/hecate-cut.webp',     ratio: 1024 / 819,  x: 642, w: 218, rod: 194, neck: .11, hanger: 'top' },
  // lower rod: trousers
  { id: 'tycho',  color: 'RAW INDIGO',      img: 'images/tycho-cut.webp',   ratio: 1152 / 921,  x: 470, w: 146, rod: 527, neck: .03, hanger: 'clip' },
  { id: 'tycho',  color: 'DARK BROWN GREY', img: 'images/tycho-brown.webp', ratio: 1152 / 921,  x: 730, w: 146, rod: 527, neck: .03, hanger: 'clip' },
  { id: 'selene', img: 'images/selene-cut.webp',                            ratio: 1403 / 1121, x: 557, w: 146, rod: 527, neck: .02, hanger: 'clip' },
  { id: 'sweatpants', img: 'images/cut/sweatpants-front.webp', ratio: 1111 / 596, x: 643, w: 100, rod: 527, neck: .012, hanger: 'clip' },
  // bottom shelf: bags
  { id: 'mare',   color: 'GREY',  img: 'images/bag-grey-1.webp',  ratio: 672 / 1580,  x: 470, w: 205, shelf: 810, pad: .085 },
  { id: 'mare',   color: 'BEIGE', img: 'images/bag-beige-1.webp', ratio: 768 / 1376,  x: 738, w: 190, shelf: 810, pad: .075 },
  // the boot pair: the same cut-out twice, the second one mirrored
  { id: 'boot', img: 'images/cut/boot-45.webp', ratio: 971 / 757, x: 578, w: 74, shelf: 812, pad: .012, flip: true },
  { id: 'boot', img: 'images/cut/boot-45.webp', ratio: 971 / 757, x: 626, w: 74, shelf: 812, pad: .012 }
];
const HOOK = '<path class="hook" d="M50 27 V13 C50 9 55 8.5 55 4.8 C55 .6 45 .4 45 4.8"/>';
const HANGER = {
  top:  { hw: .62, attach: 24, svg: '<svg class="top-hanger" viewBox="0 0 100 40" aria-hidden="true">' + HOOK + '<path class="bar" d="M50 25 L9 36.5 Q5 38.5 9 39.5 H91 Q95 38.5 91 36.5 Z"/></svg>' },
  clip: { hw: .66, attach: 30, svg: '<svg class="clip-hanger" viewBox="0 0 100 40" aria-hidden="true">' + HOOK + '<rect class="bar" x="7" y="27" width="86" height="4.5" rx="2"/><rect class="bar" x="11" y="29" width="9" height="10" rx="1.5"/><rect class="bar" x="80" y="29" width="9" height="10" rx="1.5"/></svg>' }
};
const HOOK_Y = 5 / 40; // where the rod sits inside the hanger drawing

function buildRack() {
  const box = $('#rackItems'); if (!box) return;
  box.innerHTML = RACK.map((r, i) => {
    const p = PRODUCTS.find(x => x.id === r.id); if (!p) return '';
    const left = (r.x - r.w / 2) / RACK_W * 100, width = r.w / RACK_W * 100;
    let top, inner;
    if (r.hanger) {
      const h = HANGER[r.hanger], svgH = h.hw * .4;             // hanger height, in item widths
      top = (r.rod - svgH * HOOK_Y * r.w) / RACK_H * 100;
      const mt = (svgH * h.attach / 40 - r.neck * r.ratio - svgH) * 100;
      inner = h.svg.replace('<svg ', `<svg style="width:${h.hw * 100}%" `) + `<img src="${r.img}" alt="" loading="lazy" style="margin-top:${mt.toFixed(2)}%">`;
    } else {
      top = (r.shelf - (1 - r.pad) * r.w * r.ratio) / RACK_H * 100;
      inner = `<img src="${r.img}" alt="" loading="lazy"${r.flip ? ' style="transform:scaleX(-1)"' : ''}>`;
    }
    const label = p.short + (r.color ? ' · ' + r.color : '');
    return `<button class="ri ${r.hanger ? 'hanging' : 'on-shelf'}" data-i="${i}" data-cursor="${p.short}" aria-label="${label} ansehen"
      style="left:${left.toFixed(2)}%;top:${top.toFixed(2)}%;width:${width.toFixed(2)}%;transition-delay:${180 + i * 90}ms,${180 + i * 90}ms,0ms">
      <span class="ri-sway" style="animation-delay:${(-i * 1.3).toFixed(1)}s"><span class="ri-tilt">${inner}</span></span>
      <span class="ri-tag">${label}</span></button>`;
  }).join('');

  $$('.ri', box).forEach(b => {
    const r = RACK[+b.dataset.i], tilt = $('.ri-tilt', b);
    b.addEventListener('click', () => openProduct(r.id, r.color));
    if (isTouch) return;
    b.addEventListener('mousemove', e => {
      const rc = b.getBoundingClientRect();
      const x = (e.clientX - rc.left) / rc.width - .5, y = (e.clientY - rc.top) / rc.height - .5;
      tilt.style.setProperty('--ry', (x * 34).toFixed(1) + 'deg');
      tilt.style.setProperty('--rx', (-y * 10).toFixed(1) + 'deg');
    });
    b.addEventListener('mouseleave', () => { tilt.style.setProperty('--ry', '0deg'); tilt.style.setProperty('--rx', '0deg'); });
  });
  updateRack();
}
function updateRack() {
  $$('#rackItems .ri').forEach(b => {
    const p = PRODUCTS.find(x => x.id === RACK[+b.dataset.i].id);
    const on = p.collection === state.coll && (state.cat === 'ALL' || p.category === state.cat);
    b.classList.toggle('dim', !on);
    b.tabIndex = on ? 0 : -1;
  });
}

/* ---------------- reveal ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- panels ---------------- */
const overlay = $('#overlay');
let lastFocus = null;
function openPanel(el) {
  if (!document.body.classList.contains('locked')) lastFocus = document.activeElement;
  closePanels(true);
  el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
  overlay.classList.add('on'); document.body.classList.add('locked');
  setTimeout(() => { const f = $('[data-close]', el); if (f) f.focus({ preventScroll: true }); }, 60);
}
function closePanels(silent) {
  $$('.product.open, .drawer.open').forEach(p => { p.classList.remove('open'); p.setAttribute('aria-hidden', 'true'); });
  if (!silent) { overlay.classList.remove('on'); document.body.classList.remove('locked'); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); lastFocus = null; }
}
overlay.onclick = () => closePanels();
addEventListener('keydown', e => {   // Tab stays inside the open product window / drawer
  if (e.key !== 'Tab') return;
  const panel = $('.product.open, .drawer.open'); if (!panel) return;
  const f = $$('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])', panel).filter(el => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
});
$$('[data-close]').forEach(b => b.onclick = () => closePanels());
addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(); });
const openContact = () => { $('#mobileMenu').classList.remove('open'); $('#burger').classList.remove('open'); openPanel($('#contactDrawer')); };
['openContact', 'openContactM', 'openContactF'].forEach(id => $('#' + id).onclick = openContact);
$('#openCart').onclick = () => { renderCart(); openPanel($('#cartDrawer')); };

/* ---------------- product modal ---------------- */
function showGallery(gal0) {
  resetZoom();
  const cur = state.current;
  const gal = cur && cur.sketch ? gal0.concat(cur.sketch) : gal0;   // the hand-drawn sketch is the last view, if its file exists
  $('#pImg').classList.remove('is-sketch');
  $('#pImg').src = gal[0];
  $('#pThumbs').innerHTML = gal.length > 1 ? gal.map((g, i) => '<button class="' + (i ? '' : 'active') + (g.indexOf('sketch-') > -1 ? ' sk' : '') + '" data-i="' + i + '" aria-label="' + (g.indexOf('sketch-') > -1 ? 'Skizze' : 'Ansicht ' + (i + 1)) + '"><img src="' + g + '" alt=""></button>').join('') : '';
  $$('#pThumbs button.sk img').forEach(im => im.onerror = () => im.parentElement.remove());   // no sketch uploaded yet: hide that thumbnail
  $$('#pThumbs button').forEach(b => b.onclick = () => { resetZoom(); $('#pImg').src = gal[+b.dataset.i]; $('#pImg').classList.toggle('is-sketch', b.classList.contains('sk')); $$('#pThumbs button').forEach(x => x.classList.toggle('active', x === b)); });
}
function openProduct(id, color) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  state.current = p; state.size = null;
  const col = COLLECTIONS.find(c => c.id === p.collection);
  const ci = p.colors ? Math.max(0, p.colors.findIndex(c => c.name === color)) : 0;   // open in the colour that was clicked (rack)
  state.color = p.colors ? p.colors[ci].name : null;
  $('#pImg').alt = p.short;
  showGallery(p.colors ? p.colors[ci].gallery : (p.gallery || [p.img]));
  const cbox = $('#pColors');
  cbox.innerHTML = p.colors ? '<span class="lbl">FARBE</span>' + p.colors.map((c, i) => '<button class="' + (i === ci ? 'active' : '') + '" data-c="' + c.name + '">' + c.name + '</button>').join('') : '';
  $$('#pColors button').forEach(b => b.onclick = () => {
    state.color = b.dataset.c;
    $$('#pColors button').forEach(x => x.classList.toggle('active', x === b));
    showGallery(p.colors.find(c => c.name === b.dataset.c).gallery);
  });
  $('#pColl').textContent = col ? col.label : '';
  $('#pName').textContent = p.name;
  $('#pRef').textContent = 'ART.-NR. UMB-' + pad2(PRODUCTS.indexOf(p) + 1) + ' · ' + (col ? col.label : '');
  $('#pPrice').textContent = money(p.price);
  $('#pDesc').textContent = p.desc;
  $('#pMore').href = 'design.html#' + p.id;
  $('#pNote').textContent = '';
  state.size = p.oneSize ? 'EINHEITSGRÖSSE' : null;
  $('#pSizes').innerHTML = p.oneSize ? '<button class="active" data-s="ONE SIZE" disabled>EINHEITSGRÖSSE</button>' : (p.sizes || SIZES).map(s => `<button data-s="${s}">${s}</button>`).join('');
  $$('#pSizes button').forEach(b => b.onclick = () => { state.size = b.dataset.s; $$('#pSizes button').forEach(x => x.classList.toggle('active', x === b)); $('#pNote').textContent = ''; });
  $('#addBtn span').textContent = 'IN DEN WARENKORB';
  $('#addBtn').classList.remove('done');
  openPanel($('#product'));
}
/* product image: zoom is switched off (no hover zoom, no mouse-wheel zoom, no dragging) */
const pWrap = $('#pImgWrap'), pImg = $('#pImg');
function resetZoom() { pImg.style.transform = ''; }

$('#addBtn').onclick = () => {
  if (!state.size) { $('#pNote').textContent = 'GRÖSSE WÄHLEN'; return; }
  state.cart.push({ id: state.current.id, size: state.size, color: state.color });
  updateCount();
  $('#addBtn span').textContent = 'HINZUGEFÜGT ✓';
  $('#addBtn').classList.add('done');
  setTimeout(() => { closePanels(true); renderCart(); openPanel($('#cartDrawer')); }, 650);
};

/* ---------------- cart ---------------- */
function updateCount() { $('#cartCount').textContent = state.cart.length; }
function renderCart() {
  const body = $('#cartBody');
  if (!state.cart.length) {
    body.innerHTML = `<div class="empty"><img src="${MOON}" alt="">DEIN WARENKORB IST LEER.</div>`;
  } else {
    body.innerHTML = state.cart.map((l, i) => {
      const p = PRODUCTS.find(x => x.id === l.id);
      return `<div class="line"><img src="${(p.colors && l.color ? p.colors.find(c => c.name === l.color).gallery[0] : p.img)}" alt=""><div><div class="n">${p.name}</div><div class="s">${l.size === 'EINHEITSGRÖSSE' ? 'EINHEITSGRÖSSE' : 'GRÖSSE ' + l.size}${l.color ? ' · ' + l.color : ''} · ${money(p.price)}</div></div><button class="rm" data-i="${i}" aria-label="Artikel entfernen" title="Entfernen"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 2 L14 14 M14 2 L2 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg></button></div>`;
    }).join('');
    $$('.rm', body).forEach(b => b.onclick = () => { state.cart.splice(+b.dataset.i, 1); updateCount(); renderCart(); });
  }
  const total = state.cart.reduce((s, l) => s + PRODUCTS.find(x => x.id === l.id).price, 0);
  $('#cartTotal').textContent = state.cart.length ? money(total) : '—';
}
$('#clearCart').onclick = () => { state.cart = []; updateCount(); renderCart(); };
$('#checkoutBtn').onclick = () => toast('KASSE NICHT AKTIV · PROTOTYP');

/* ---------------- contact + toast ---------------- */
$('#contactForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('PROTOTYP · NACHRICHT NICHT GESENDET'); });
const LEGAL = {
  terms: ['NUTZUNGSBEDINGUNGEN', ['UMBRA ist ein Konzeptprojekt. Die gezeigten Teile sind Designstudien und nicht käuflich.', 'Es werden keine Bestellungen angenommen oder bearbeitet. Produktnamen, Preise und Verfügbarkeit sind Platzhalter und können sich jederzeit ändern.', 'Alle Bilder sind Design-Visualisierungen. Es gibt keine Garantie, dass ein Teil produziert wird.']],
  privacy: ['DATENSCHUTZ', [
    'UMBRA ist ein nicht-kommerzielles Schulprojekt. Wir selbst erheben, speichern oder verkaufen keine Personendaten.',
    'Keine Cookies, kein Tracking, keine Analyse- oder Werbedienste. Die Seite speichert auch nichts in deinem Browser. Der Warenkorb wird beim Neuladen geleert.',
    'Das Kontaktformular ist ein Prototyp. Was du eingibst, wird weder gesendet noch gespeichert.',
    'Hosting: Die Seite liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technische Daten wie deine IP-Adresse, um die Seite auszuliefern und vor Missbrauch zu schützen. Details: <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a>.',
    'Schrift und Bilder liegen direkt auf dieser Seite. Es werden keine anderen fremden Dienste geladen.'
  ]],
  shipping: ['VERSAND', ['Zurzeit gibt es keinen Versand, weil keine Produkte verkauft werden.', 'Wenn die Kollektion in Produktion geht, werden Versandarten und Lieferzeiten hier veröffentlicht.']],
  returns: ['RÜCKGABE', ['Zurzeit gibt es keine Rückgaben, weil keine Produkte verkauft werden.', 'Wenn die Kollektion in Produktion geht, wird die Rückgaberegelung hier veröffentlicht.']]
};
function openLegal(key) {
  const [title, paras] = LEGAL[key];
  $('#legalTitle').textContent = title;
  $('#legalBody').innerHTML = paras.map(t => '<p>' + t + '</p>').join('') + '<p class="legal-note">KONZEPTPROJEKT · STAND 2026</p>';
  openPanel($('#legalDrawer'));
}
$$('[data-legal]').forEach(b => b.addEventListener('click', () => openLegal(b.dataset.legal)));
if (location.hash === '#datenschutz') openLegal('privacy');   // link from design.html
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }

/* ---------------- site-wide space background ---------------- */
(function () {
  const box = $('#spaceStars');
  const n = innerWidth < 700 ? 90 : 190;
  let html = '';
  for (let i = 0; i < n; i++) {
    const sz = Math.random() < .85 ? 1 : 2;
    html += `<i class="s" style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${sz}px;height:${sz}px;opacity:${(.25 + Math.random() * .6).toFixed(2)};animation-delay:${(Math.random() * 5).toFixed(1)}s;animation-duration:${(3 + Math.random() * 5).toFixed(1)}s"></i>`;
  }
  box.innerHTML = html;
})();
const spaceMoon = $('#spaceMoon'), progressBar = $('#progress');

/* ---------------- engraving video + flowing line mesh ---------------- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

(function () {
  const cv = $('#mesh'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const COLS = innerWidth < 700 ? 44 : 78, ROWS = 70;
  let w = 0, h = 0, visible = false, last = 0;
  function size() {
    const r = cv.getBoundingClientRect(), s = Math.min(devicePixelRatio || 1, 1.5) * .75;
    w = cv.width = Math.max(2, Math.round(r.width * s)); h = cv.height = Math.max(2, Math.round(r.height * s));
  }
  // field: x offset of a mesh point (c = 0..1 across, r = 0..1 far to near)
  const field = (c, r, t) => {
    const far = 1 - r;
    const a = .012 + far * far * .05;
    return a * (Math.sin(c * 9 + r * 3.2 + t * .32) + .65 * Math.sin(c * 19 - r * 5.5 - t * .24) + .4 * Math.sin(r * 12 + c * 5 + t * .45));
  };
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const soft = new Path2D(), glow = new Path2D();
    for (let i = 0; i <= COLS; i++) {
      const c = i / COLS; let px = 0, py = 0;
      for (let j = 0; j <= ROWS; j++) {
        const r = j / ROWS;
        const x = (c + field(c, r, t)) * w, y = (r + Math.sin(c * 6 + t * .2 + r * 4) * .006 * (1 - r)) * h;
        if (j === 0) soft.moveTo(x, y); else {
          soft.lineTo(x, y);
          if (Math.abs(x - px) > w * .0042) { glow.moveTo(px, py); glow.lineTo(x, y); } // bright where the mesh folds
        }
        px = x; py = y;
      }
    }
    for (let j = 0; j <= ROWS; j += 2) {  // cross lines for the woven look
      const r = j / ROWS; let first = true;
      for (let i = 0; i <= COLS; i++) {
        const c = i / COLS, x = (c + field(c, r, t)) * w, y = (r + Math.sin(c * 6 + t * .2 + r * 4) * .006 * (1 - r)) * h;
        first ? (soft.moveTo(x, y), first = false) : soft.lineTo(x, y);
      }
    }
    ctx.lineWidth = Math.max(.5, w / 1500);
    ctx.strokeStyle = 'rgba(207,207,207,.32)'; ctx.stroke(soft);
    ctx.lineWidth *= 1.6; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(glow);
  }
  function loop(now) {
    if (!visible) return;
    requestAnimationFrame(loop);
    if (now - last < 33) return; last = now;
    draw(now / 1000);
  }
  size(); draw(0);
  addEventListener('resize', () => { size(); draw(last / 1000); });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !reduceMotion) requestAnimationFrame(loop); }, { threshold: 0 }).observe(cv);
})();

/* ---------------- main scroll loop ---------------- */
const stMoon = $('#stMoon'), footerBig = $('#footerBig');
let ticking = false;
function onScroll() {
  const y = scrollY, vh = innerHeight;
  if (y < vh * 1.2) {
    heroMoon.style.transform = `translate(calc(-50% + ${mx * 40}px), calc(-50% + ${y * .25 + my * 30}px)) rotate(${y * .06}deg) scale(${1 + y / vh * .25})`;
    heroL.style.translate = heroR.style.translate = '0 ' + (-y * .06) + 'px';
    letters.forEach((l, i) => l.style.transform = `translate(${mx * (i - 2) * 14}px, ${-y * (.08 + i * .03)}px)`);
  }
  progressBar.style.transform = 'scaleX(' + Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - vh)) + ')';
  spaceMoon.style.transform = `translate(-50%, calc(-50% - ${y * .04}px)) rotate(${y * .012}deg)`;
  stripScroll();
  const r = stMoon.getBoundingClientRect();
  if (r.top < vh && r.bottom > 0) stMoon.style.transform = `translate(-50%,-50%) rotate(${(r.top - vh) * .05}deg) scale(${1 + (vh - r.top) / vh * .08})`;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('mousemove', () => { if (scrollY < innerHeight) requestAnimationFrame(onScroll); });
addEventListener('resize', onScroll);

/* ---------------- init ---------------- */
buildCollections(); buildFilters(); buildGrid(); buildRack(); updateCount(); onScroll();
if ($('#rackWrap')) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .2 }).observe($('#rackWrap'));

/* intro curtain */
(function () { const el = $('#intro'); if (!el) return; const hide = () => el.classList.add('done'); addEventListener('load', () => setTimeout(hide, 1100)); setTimeout(hide, 3500); })();
