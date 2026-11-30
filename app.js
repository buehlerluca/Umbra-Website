/* =====================================================
   UMBRA – product data
   Add a new piece: put the image in /images and add one
   object to PRODUCTS. The order here is also the article
   number (UMB-01, UMB-02, ...) and matches designs.js.
   ===================================================== */
const PRODUCTS = [
  { id: 'hecate', name: "CRATER JACKET", short: "CRATER JACKET", category: 'OUTERWEAR',
    price: 0, img: 'images/hecate-brown-1.webp', colors: [
      { name: 'BROWN GREY', gallery: ['images/hecate-brown-1.webp', 'images/hecate-brown-2.webp', 'images/hecate-brown-3.webp'] },
      { name: 'WASHED GREY', gallery: ['images/hecate-grey-1.webp', 'images/hecate-grey-2.webp', 'images/hecate-grey-3.webp'] },
      { name: 'RED', gallery: ['images/hecate-cut.webp', 'images/hecate-back.webp', 'images/hecate-side.webp'] }
    ], isNew: false,
    desc: "Kurze Jacke mit Stehkragen und Reissverschluss vorne. Die Schultern sind im Labyrinth-Muster gesteppt, die Ärmel haben erhabene Punkte, und die Brust hat senkrechte Falten. Weite Ärmel enden in spitzen Abschlüssen, an den Schultern sitzen Metallösen.",
    sketch: "images/sketch-hecate.jpg" },
  { id: 'mare',   name: "TÄSCHH", short: "TÄSCHH", category: 'BAGS',
    price: 0, oneSize: true, img: 'images/bag-grey-1.webp', colors: [
      { name: 'GREY', gallery: ['images/bag-grey-1.webp', 'images/bag-grey-4.webp', 'images/bag-grey-5.webp'] },
      { name: 'BEIGE', gallery: ['images/bag-beige-1.webp', 'images/bag-beige-2.webp', 'images/bag-beige-3.webp'] }
    ], isNew: true,
    desc: "Kleine Umhängetasche mit weichem, gepolstertem Körper. Die Vorderseite ist mit Knöpfen abgesteppt, oben schliesst ein Reissverschluss, und der Gurt ist verstellbar und mit Karabinern befestigt.",
    sketch: "images/sketch-mare.jpg" },
  { id: 'selene', name: "KOI DRIFT JEANS", short: "KOI DRIFT JEANS", category: 'PANTS',
    price: 0, img: 'images/selene-cut.webp', gallery: ['images/selene-cut.webp', 'images/selene-back.webp'], isNew: false,
    desc: "Weite Jeans mit gerundetem Fassbein. Erhabene Wellen-Nähte laufen vorne und hinten über beide Beine. Koi sind über die Beine und auf eine Gesässtasche gestickt, am hinteren Bund sitzt ein kleines Lederpatch.",
    sketch: "images/sketch-selene.jpg" },
  { id: 'shirt', name: "DUST TEE", short: "DUST TEE", category: 'TOPS',
    price: 0, img: 'images/shirt-cut.webp', isNew: true,
    desc: "Kastiges, oversized T-Shirt mit kurzen Ärmeln und gerippter Rundhals. Der Körper ist aus mehreren Teilen mit rohen, ausgefransten Nähten geschnitten, der Stoff hat eine gesprenkelte Säurewäsche.",
    sketch: "images/sketch-shirt.jpg" },
  { id: 'cap', name: "OVERGROWN CAP", short: "OVERGROWN CAP", category: 'CAPS',
    price: 0, oneSize: true, img: 'images/cap-cut.webp', isNew: true,
    desc: "Kappe mit sechs Segmenten, gebogenem Schirm, Ösen an den Seiten und verstellbarem Band mit Metallschnalle hinten. Moosartige Stickerei sitzt in Flecken auf Kopfteil und Schirm.",
    sketch: "images/sketch-cap.jpg" },
  { id: 'tycho',  name: "CONTOUR CARGO", short: "CONTOUR CARGO", category: 'PANTS',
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
  { id: 'moonrock', name: "MOONROCK CAP", short: "MOONROCK CAP", category: 'CAPS',
    price: 0, oneSize: true, img: 'images/cut/moonrock-grey-front.webp',
    gallery: ['images/cut/moonrock-grey-front.webp', 'images/cut/moonrock-grey-back.webp', 'images/cut/moonrock-grey-float.webp'], isNew: true,
    desc: "Kappe mit sechs Segmenten aus verwaschenem Baumwoll-Twill. Dichte, erhabene Moos-Stickerei sitzt Ton in Ton in Flecken auf Kopfteil, Schirm und Seiten, wie Gestein auf der Mondoberfläche. Metallösen an den Seiten, verstellbares Band mit Metallschnalle hinten." },
  { id: 'sweatpants', name: "ERODED SWEATPANTS", short: "ERODED SWEATPANTS", category: 'PANTS',
    price: 0, img: 'images/cut/sweatpants-front.webp',
    gallery: ['images/cut/sweatpants-front.webp', 'images/cut/sweatpants-back.webp', 'images/House%20plus%20Schuhe.jpg'], isNew: true,
    desc: "Sehr weite Jogginghose aus schwerem, verwaschenem Baumwoll-Fleece. Doppelter Bund mit glänzender schwarzer Nylon-Lage, Taschen mit kleinen Sternnieten, geschwungene erhabene Streifen an den Seiten, ein ausgefranster Riss am Oberschenkel und ein gestickter UMBRA-Schriftzug Ton in Ton. Kordelzug mit Stoppern am Saum." },
  { id: 'boot', name: "BASECAMP BOOT", short: "BASECAMP BOOT", category: 'SHOES',
    price: 0, img: 'images/cut/boot-45.webp', sizes: ['39', '40', '41', '42', '43', '44', '45', '46'],
    gallery: ['images/cut/boot-45.webp', 'images/Brown%20Boot%20pair.jpg', 'images/Umbra%20Boot%20tuff%20af.webp', 'images/Umbra%20Sweat%20Pants.jpg'], isNew: true,
    desc: "Kurzer, kräftiger Stiefel aus schokobraunem Veloursleder, das sich weich am Schaft rafft. Der obere Rand ist nach aussen umgeschlagen und zeigt das glatte Lederfutter. Glatte Lederkappe vorne und hinten, cremefarbene Kordel durch silberne Haken und eine dicke Profilsohle mit hellem Rahmen." },
  { id: 'sweater', name: "THERMAL KNIT", short: "THERMAL KNIT", category: 'TOPS',
    price: 0, img: 'images/cut/sweater-front.webp',
    gallery: ['images/cut/sweater-front.webp', 'images/cut/sweater-back.webp', 'images/Pulli%20auf%20dem%20Boden%24.jpg'], isNew: true,
    desc: "Kastiger Strickpullover mit Raglanärmeln und gerippten Bündchen. Ein weiches, verlaufendes Muster in Weiss, Grau und Schwarz zieht sich über Vorder- und Rückseite, wie Rauch oder eine Wärmebildaufnahme. Der Saum ist leicht ausgefranst." },
  { id: 'bootblack', name: "OIL SLICK BOOT", short: "OIL SLICK BOOT", category: 'SHOES',
    price: 0, img: 'images/cut/boot-black.webp', sizes: ['39', '40', '41', '42', '43', '44', '45', '46'],
    gallery: ['images/cut/boot-black.webp', 'images/Both%20shoe%20pairs.jpg', 'images/Black%20shoes%20x%20Pants.jpg'], isNew: true,
    desc: "Hoher Stiefel mit glänzender schwarzer Schale, die im Licht leicht regenbogenfarben schimmert. Darüber ein weicher, leicht faseriger Schaft mit drei gewellten Steppnähten und einem locker umgeschlagenen Rand. Kräftige graue Profilsohle mit UMBRA-Schriftzug." }
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

/* ---------------- size guide (EU) ----------------
   Body measurements in cm, based on common European size tables
   (letter size = EU men's size 44-52; jeans: W30 = 76 cm waist = EU 46). */
const SIZE_GUIDE = {
  tops: {
    title: 'OBERTEILE & JACKEN',
    head: ['GRÖSSE', 'EU', 'BRUST (CM)', 'TAILLE (CM)'],
    rows: [['XS', '44', '86–89', '74–77'], ['S', '46', '90–93', '78–81'], ['M', '48', '94–97', '82–85'], ['L', '50', '98–101', '86–89'], ['XL', '52', '102–105', '90–93']],
    how: ['Brust: waagrecht an der breitesten Stelle unter den Armen messen.', 'Taille: an der schmalsten Stelle, etwa auf Höhe des Bauchnabels messen.'],
    fit: { shirt: 'Der Dust Tee ist bewusst oversized geschnitten. Für eine normale Passform eine Grösse kleiner wählen.', sweater: 'Der Thermal Knit ist kastig und etwas kurz geschnitten. Er fällt normal aus.', hecate: 'Die Crater Jacket ist kurz geschnitten mit weiten Ärmeln. Sie fällt normal aus.' }
  },
  pants: {
    title: 'HOSEN',
    head: ['GRÖSSE', 'EU', 'JEANS (W)', 'BUND (CM)', 'HÜFTE (CM)'],
    rows: [['XS', '44', '28', '71–73', '90–93'], ['S', '46', '30', '76–78', '94–97'], ['M', '48', '32', '81–83', '98–101'], ['L', '50', '34', '86–88', '102–105'], ['XL', '52', '36', '91–93', '106–109']],
    how: ['Bund: dort messen, wo die Hose sitzt, meist knapp unter dem Bauchnabel.', 'Hüfte: an der breitesten Stelle über dem Gesäss messen.', 'Alle Hosen haben eine Innenbeinlänge von etwa 81 cm (L32).'],
    fit: { selene: 'Die Koi Drift Jeans hat ein weites Fassbein und fällt normal aus.', tycho: 'Die Contour Cargo hat einen hohen Bund und ein weites Bein. Sie fällt normal aus.', sweatpants: 'Die Eroded Sweatpants hat einen elastischen Bund mit Kordel. Zwischen zwei Grössen die kleinere wählen.' }
  },
  shoes: {
    title: 'SCHUHE',
    head: ['EU', 'UK', 'US', 'FUSSLÄNGE (CM)'],
    rows: [['39', '6', '7', '24,5'], ['40', '6,5', '7,5', '25'], ['41', '7,5', '8,5', '25,5'], ['42', '8,5', '9,5', '26'], ['43', '9,5', '10,5', '27'], ['44', '10,5', '11,5', '28'], ['45', '11,5', '12,5', '29'], ['46', '12,5', '13,5', '30']],
    how: ['Fusslänge: barfuss an eine Wand stellen und von der Ferse bis zur längsten Zehe messen.', 'Am besten abends messen, dann sind die Füsse am grössten.'],
    fit: { boot: 'Der Basecamp Boot fällt normal aus. Mit dicken Socken eine halbe bis ganze Grösse grösser wählen.', bootblack: 'Der Oil Slick Boot fällt etwas weit aus. Zwischen zwei Grössen die kleinere wählen.' }
  }
};
const guideType = p => p.category === 'PANTS' ? 'pants' : p.category === 'SHOES' ? 'shoes' : (p.category === 'TOPS' || p.category === 'OUTERWEAR') ? 'tops' : null;
const MOON = 'images/umbra-moon.png';

/* ---------------- helpers ---------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => Number(n) > 0 ? '$' + Number(n).toFixed(2) + ' USD' : 'PREIS FOLGT';
const CAT_LABEL = { ALL: 'ALLE', PANTS: 'HOSEN', BAGS: 'TASCHEN', OUTERWEAR: 'JACKEN', TOPS: 'OBERTEILE', CAPS: 'KAPPEN', SHOES: 'SCHUHE' };
const pad2 = n => String(n).padStart(2, '0');
const isTouch = matchMedia('(hover: none)').matches;

let state = { cat: 'ALL', cart: [], current: null, size: null };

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
    const t = e.target.closest('[data-cursor], .hs-item');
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
  track.innerHTML = PRODUCTS.map((p, i) => `
    <a class="hs-item" href="#shop" data-id="${p.id}">
      <span class="tag">${pad2(i + 1)}</span>
      <img src="${p.img}" alt="${p.short}" loading="lazy">
      <span class="nm">${p.short}</span>
    </a>`).join('');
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

/* ---------------- filters (highlight pieces on the rack) ---------------- */
function buildFilters() {
  const cats = ['ALL', ...new Set(PRODUCTS.map(p => p.category))];
  $('#filters').innerHTML = cats.map(c => `<button class="${c === state.cat ? 'active' : ''}" aria-pressed="${c === state.cat}" data-c="${c}">${CAT_LABEL[c] || c}</button>`).join('');
  $$('#filters button').forEach(b => b.onclick = () => { state.cat = b.dataset.c; buildFilters(); updateRack(); });
}
/* ---------------- wardrobe rack ----------------
   The rack is one photo (images/garderobe.jpg, 1200 x 896). Every piece on it
   gets an invisible button (box = x, y, width, height in photo pixels).
   On hover, the clean product image comes out of the photo:
   - mode 'pop':    grows out of the piece (centre cx / cy, width w)
   - mode 'unfold': trousers unfold downwards from the rod (y = top, at the rod)
   pair: the boot image is shown twice, the second one mirrored. */
const RACK_W = 1200, RACK_H = 896;
const RACK = [
  // top shelf: caps
  { id: 'cap',      box: [372, 42, 122, 86],   img: 'images/cap-cut.webp',                 cx: 433, cy: 82,  w: 190 },
  { id: 'moonrock', box: [700, 42, 128, 86],   img: 'images/cut/moonrock-grey-front.webp', cx: 764, cy: 84,  w: 165 },
  // upper rod
  { id: 'hecate', color: 'BROWN GREY', box: [340, 186, 150, 302], img: 'images/hecate-brown-1.webp', cx: 415, cy: 332, w: 285 },
  { id: 'sweater',  box: [492, 186, 220, 322], img: 'images/cut/sweater-front.webp',       cx: 603, cy: 350, w: 285 },
  { id: 'shirt',    box: [714, 186, 176, 312], img: 'images/shirt-cut.webp',               cx: 792, cy: 342, w: 262 },
  // bag on the side peg
  { id: 'mare', color: 'GREY', box: [935, 112, 118, 378], img: 'images/bag-grey-1.webp',   cx: 985, cy: 400, w: 300 },
  // lower rod: trousers unfold
  { id: 'selene',     box: [405, 508, 112, 90],  img: 'images/selene-cut.webp',            cx: 461, y: 506, w: 190, mode: 'unfold' },
  { id: 'tycho', color: 'RAW INDIGO', box: [586, 508, 114, 196], img: 'images/tycho-cut.webp', cx: 643, y: 506, w: 215, mode: 'unfold' },
  { id: 'sweatpants', box: [706, 508, 112, 196], img: 'images/cut/sweatpants-front.webp',  cx: 762, y: 506, w: 132, mode: 'unfold' },
  // shoe shelves
  { id: 'bootblack',  box: [396, 600, 210, 120], img: 'images/cut/boot-black.webp',        cx: 501, cy: 655, w: 250, pair: true },
  { id: 'boot',       box: [394, 706, 152, 108], img: 'images/cut/boot-45.webp',           cx: 470, cy: 756, w: 165 },
  { id: 'boot',       box: [680, 702, 140, 112], img: 'images/cut/boot-45.webp',           cx: 750, cy: 756, w: 165, flip: true }
];

function buildRack() {
  const box = $('#rackItems'); if (!box) return;
  box.innerHTML = RACK.map((r, i) => {
    const p = PRODUCTS.find(x => x.id === r.id); if (!p) return '';
    const [bx, by, bw, bh] = r.box, pc = v => (v * 100).toFixed(2) + '%';
    const unfold = r.mode === 'unfold';
    // the pop-out image, positioned relative to the button
    const popStyle = `left:${pc((r.cx - r.w / 2 - bx) / bw)};width:${pc(r.w / bw)};top:${pc(((unfold ? r.y : r.cy) - by) / bh)}`;
    const img = flip => `<img src="${r.img}" alt="" loading="lazy"${flip ? ' style="transform:scaleX(-1)"' : ''}>`;
    const inner = r.pair ? img(false) + img(true) : img(r.flip);
    const label = p.short + (r.color ? ' · ' + r.color : '');
    return `<button class="ri ${unfold ? 'unfold' : 'pop'}${r.pair ? ' pair' : ''}" data-i="${i}" data-cursor="${p.short}" aria-label="${label} ansehen"
      style="left:${pc(bx / RACK_W)};top:${pc(by / RACK_H)};width:${pc(bw / RACK_W)};height:${pc(bh / RACK_H)}">
      <span class="ri-pop" style="${popStyle}"><span class="ri-in">${inner}</span></span>
      <span class="ri-dot" aria-hidden="true"></span>
      <span class="ri-tag">${label}</span></button>`;
  }).join('');
  $$('.ri', box).forEach(b => {
    const r = RACK[+b.dataset.i];
    b.addEventListener('click', () => openProduct(r.id, r.color));
  });
  updateRack();
}
/* category filter: the matching pieces on the rack get a pulsing dot */
function updateRack() {
  const rack = $('#rack'); if (!rack) return;
  rack.classList.toggle('filtering', state.cat !== 'ALL');
  $$('#rackItems .ri').forEach(b => {
    const p = PRODUCTS.find(x => x.id === RACK[+b.dataset.i].id);
    b.classList.toggle('hit', state.cat !== 'ALL' && p.category === state.cat);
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
  $('#pColl').textContent = CAT_LABEL[p.category] || p.category;
  $('#pName').textContent = p.name;
  $('#pRef').textContent = 'ART.-NR. UMB-' + pad2(PRODUCTS.indexOf(p) + 1);
  $('#pPrice').textContent = money(p.price);
  $('#pDesc').textContent = p.desc;
  $('#pMore').href = 'design.html#' + p.id;
  $('#pNote').textContent = '';
  state.size = p.oneSize ? 'EINHEITSGRÖSSE' : null;
  $('#pSizes').innerHTML = p.oneSize ? '<button class="active" data-s="ONE SIZE" disabled>EINHEITSGRÖSSE</button>' : (p.sizes || SIZES).map(s => `<button data-s="${s}">${s}</button>`).join('');
  $$('#pSizes button').forEach(b => b.onclick = () => { state.size = b.dataset.s; $$('#pSizes button').forEach(x => x.classList.toggle('active', x === b)); $('#pNote').textContent = ''; markGuideRow(); });
  renderSizeGuide(p);
  $('#addBtn span').textContent = 'IN DEN WARENKORB';
  $('#addBtn').classList.remove('done');
  openPanel($('#product'));
}
/* size guide inside the product window: a button opens the table for this kind of piece,
   the chosen size is highlighted in the table */
function renderSizeGuide(p) {
  const btn = $('#sgBtn'), box = $('#sizeGuide');
  const t = guideType(p);
  btn.setAttribute('aria-expanded', 'false'); box.hidden = true;
  if (!t) {   // caps and bag: one size
    btn.hidden = true;
    box.innerHTML = '';
    if (p.category === 'CAPS') { btn.hidden = false; box.innerHTML = '<p class="sg-title">KAPPEN</p><p class="sg-text">Einheitsgrösse. Das Band hinten ist verstellbar und passt für einen Kopfumfang von etwa 55 bis 60 cm.</p>'; }
    return;
  }
  const g = SIZE_GUIDE[t];
  btn.hidden = false;
  box.innerHTML = `<p class="sg-title">${g.title} · KÖRPERMASSE</p>
    <div class="sg-scroll"><table><thead><tr>${g.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${g.rows.map(r => `<tr data-s="${r[0]}">${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${g.fit[p.id] ? `<p class="sg-fit">${g.fit[p.id]}</p>` : ''}
    <ul class="sg-how">${g.how.map(h => `<li>${h}</li>`).join('')}</ul>
    <p class="sg-small">Richtwerte nach gängigen europäischen Grössentabellen. Zwischen zwei Grössen: für eine lockere Passform die grössere wählen.</p>`;
  markGuideRow();
}
function markGuideRow() { $$('#sizeGuide tbody tr').forEach(tr => tr.classList.toggle('on', tr.dataset.s === state.size)); }
$('#sgBtn').onclick = () => {
  const box = $('#sizeGuide'), open = box.hidden;
  box.hidden = !open; $('#sgBtn').setAttribute('aria-expanded', open);
  if (open) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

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

/* ---------------- lookbook ----------------
   Photos where the pieces are worn or styled. Click opens the product. */
const LOOKBOOK = [
  { img: 'images/Black%20boot%20floating.jpg',        id: 'bootblack',  label: 'OIL SLICK BOOT',              cls: 'lb-a' },
  { img: 'images/Pulli%20auf%20dem%20Boden%24.jpg',   id: 'sweater',    label: 'THERMAL KNIT',            cls: 'lb-c' },
  { img: 'images/Umbra%20Sweat%20Pants.jpg',          id: 'boot',       label: 'ERODED SWEATPANTS × BASECAMP BOOT', cls: 'lb-d' },
  { img: 'images/Both%20shoe%20pairs.jpg',            id: 'bootblack',  label: 'OIL SLICK BOOT · PAAR',       cls: 'lb-e' },
  { img: 'images/Umbra%20Boot%20tuff%20af.webp',      id: 'boot',       label: 'BASECAMP BOOT',              cls: 'lb-f' }
];
(function buildLookbook() {
  const g = $('#lbGrid'); if (!g) return;
  g.innerHTML = LOOKBOOK.map((l, i) => `
    <a class="lb ${l.cls} reveal" href="#" data-id="${l.id}" data-cursor="ANSEHEN">
      <span class="lb-frame"><img src="${l.img}" alt="${l.label}" loading="lazy"></span>
      <span class="lb-cap"><b>${pad2(i + 1)}</b>${l.label}</span>
    </a>`).join('');
  $$('.lb', g).forEach(a => { io.observe(a); a.addEventListener('click', e => { e.preventDefault(); openProduct(a.dataset.id); }); });
})();
const lbImgs = $$('.lb img');
function lookbookScroll() {   // slow parallax inside each frame
  const vh = innerHeight;
  lbImgs.forEach(im => {
    const r = im.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    im.style.setProperty('--py', (((r.top + r.height / 2) / vh - .5) * -8).toFixed(2) + '%');
  });
}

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
  lookbookScroll();
  const r = stMoon.getBoundingClientRect();
  if (r.top < vh && r.bottom > 0) stMoon.style.transform = `translate(-50%,-50%) rotate(${(r.top - vh) * .05}deg) scale(${1 + (vh - r.top) / vh * .08})`;
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('mousemove', () => { if (scrollY < innerHeight) requestAnimationFrame(onScroll); });
addEventListener('resize', onScroll);

/* ---------------- init ---------------- */
buildFilters(); buildRack(); updateCount(); onScroll();
if ($('#rackWrap')) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect(); } }), { threshold: .2 }).observe($('#rackWrap'));

/* intro curtain */
(function () { const el = $('#intro'); if (!el) return; const hide = () => el.classList.add('done'); addEventListener('load', () => setTimeout(hide, 1100)); setTimeout(hide, 3500); })();
