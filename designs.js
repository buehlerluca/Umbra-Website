/* UMBRA: texts and images for the designs page (design.html).
   To change a text, edit it here. Sketch images are optional: put the file in images/ with the name given in "sketch". */
const DESIGNS = [
  {
    id: 'hecate', ref: 'UMB-01', name: 'JACKET', category: 'JACKEN',
    images: ['images/hecate-brown-1.webp', 'images/hecate-brown-2.webp', 'images/hecate-brown-3.webp'],
    sketch: 'images/sketch-hecate.jpg',
    idea: "Kurze Jacke, bei der die Schultern das Design tragen: gestepptes Labyrinth-Muster und erhabene Punkte. Die Brust bleibt mit senkrechten Falten ruhig.",
    material: "Gewaschener Baumwoll-Twill, Schultern gepolstert und gesteppt. Reissverschluss und Ösen aus Metall.",
    colours: "Braungrau, verwaschenes Grau und Rot.",
    details: ["Stehkragen mit Reissverschluss", "Labyrinth-Steppung auf den Schultern", "Erhabene Punkte an den Ärmeln", "Weite Ärmel mit spitzen Abschlüssen"],
    inspiration: "Hirnkorallen und die Krater der Mondoberfläche."
  },
  {
    id: 'mare', ref: 'UMB-02', name: 'BAG', category: 'TASCHEN',
    images: ['images/bag-grey-1.webp', 'images/bag-beige-1.webp', 'images/bag-grey-4.webp', 'images/bag-beige-2.webp'],
    sketch: 'images/sketch-mare.jpg',
    idea: "Kleine Umhängetasche, die wie ein Kissen aussieht: rund, gepolstert und mit Knöpfen abgesteppt. Die Metallteile sorgen dafür, dass sie nicht wie Spielzeug wirkt.",
    material: "Gewaschener Baumwoll-Twill mit weicher Polsterung. Reissverschluss, Karabiner und Gurtversteller aus Metall.",
    colours: "Grau und Beige, leicht verwaschen.",
    details: ["Gepolsterter Körper mit Knöpfen", "Reissverschluss oben", "Verstellbarer, abnehmbarer Gurt", "Einheitsgrösse"],
    inspiration: "Gepolsterte Sofas und die Form von Wolken."
  },
  {
    id: 'selene', ref: 'UMB-03', name: 'PANTS IN FADED BLACK', category: 'HOSEN',
    images: ['images/selene-cut.webp', 'images/selene-back.webp'],
    sketch: 'images/sketch-selene.jpg',
    idea: "Weite Jeans mit rundem Fassbein. Erhabene Wellen-Nähte folgen dem Bein, und gestickte Koi scheinen an ihnen entlangzuschwimmen.",
    material: "Schwerer Denim, verblichen schwarz gewaschen. Koi aus Gold- und Kobaltgarn gestickt.",
    colours: "Verblichenes Schwarz, Koi in Gold und Kobaltblau.",
    details: ["Fassbein", "Erhabene Wellen-Nähte vorne und hinten", "Koi-Stickerei auf Beinen und Gesässtasche", "Lederpatch am hinteren Bund"],
    inspiration: "Japanische Koi und bewegtes Wasser."
  },
  {
    id: 'shirt', ref: 'UMB-04', name: 'T-SHIRT IN WASHED BROWN', category: 'OBERTEILE',
    images: ['images/shirt-cut.webp'],
    sketch: 'images/sketch-shirt.jpg',
    idea: "Ein Shirt ohne Print und ohne Logo. Es lebt von seinem Schnitt: viele Teile, die aussen mit offenen, ausgefransten Nähten verbunden sind.",
    material: "Schwerer Baumwoll-Jersey mit Säurewäsche, gerippter Kragen.",
    colours: "Verwaschenes Braun und Schwarz, jedes Shirt etwas anders.",
    details: ["Kastig und oversized", "Gerippter Rundhals", "Offene, rohe Nähte aussen"],
    inspiration: "Verwitterter Stein und abgetragene Arbeitskleidung."
  },
  {
    id: 'cap', ref: 'UMB-05', name: 'CAP IN WASHED BROWN', category: 'KAPPEN',
    images: ['images/cap-cut.webp'],
    sketch: 'images/sketch-cap.jpg',
    idea: "Eine klassische Kappe, auf der Moos wächst, als hätte sie jahrelang draussen gelegen. Statt eines Logos sitzt grüne Stickerei in Flecken.",
    material: "Gewaschener Baumwoll-Twill, erhabene Moos-Stickerei, Ösen und Schnalle aus Metall.",
    colours: "Verwaschenes Braun mit Moosgrün.",
    details: ["Sechs Segmente, gebogener Schirm", "Moos-Stickerei auf Kopfteil und Schirm", "Verstellbares Band hinten", "Einheitsgrösse"],
    inspiration: "Moos und Flechten auf altem Stein."
  },
  {
    id: 'tycho', ref: 'UMB-06', name: 'PANTS', category: 'HOSEN',
    images: ['images/tycho-cut.webp','images/tycho-black.webp','images/tycho-grey.webp','images/tycho-brown.webp'],
    sketch: 'images/sketch-tycho.jpg',
    idea: "Cargohose mit geschwungenen Nähten statt gerader Linien. Die grossen Taschen geben dem weiten Bein Struktur.",
    material: "Steifer, roher Denim mit hellen Kontrastnähten. Schnallen und Nieten aus Metall.",
    colours: "Rohes Indigo, Schwarz, Grau und Dunkelbraungrau.",
    details: ["Hoher Bund mit V-Passe", "Geschwungene Kontrastnähte", "Cargo-Taschen mit Schnallen", "Weites Bein"],
    inspiration: "Klassische Cargo- und Arbeitshosen."
  },
  {
    id: 'moonrock', ref: 'UMB-07', name: 'MOONROCK CAP', category: 'KAPPEN',
    images: ['images/cut/moonrock-grey-front.webp', 'images/cut/moonrock-grey-back.webp', 'images/cut/moonrock-grey-float.webp'],
    sketch: 'images/sketch-moonrock.jpg',
    idea: "Die Weiterentwicklung der Moos-Kappe: Das Moos ist jetzt Ton in Ton. Aus der Nähe sieht die Kappe aus wie ein Stück Mondgestein.",
    material: "Verwaschener Baumwoll-Twill mit dichter, erhabener Stickerei in Stofffarbe.",
    colours: "Verwaschenes Grau.",
    details: ["Sechs Segmente, gebogener Schirm", "Moos-Stickerei Ton in Ton", "Verstellbares Band hinten", "Einheitsgrösse"],
    inspiration: "Die raue Oberfläche des Mondes."
  },
  {
    id: 'sweatpants', ref: 'UMB-08', name: 'SWEATPANTS IN WASHED CHARCOAL', category: 'HOSEN',
    images: ['images/cut/sweatpants-front.webp', 'images/cut/sweatpants-back.webp', 'images/House%20plus%20Schuhe.jpg'],
    sketch: 'images/sketch-sweatpants.jpg',
    idea: "Bequeme Jogginghose, die trotzdem nach Design aussieht. Geschwungene Streifen, ein Riss am Oberschenkel und ein dezenter UMBRA-Schriftzug.",
    material: "Schweres, gewaschenes Baumwoll-Fleece mit glänzendem Nylon-Bund und Sternnieten.",
    colours: "Verwaschenes Anthrazit mit schwarzem Bund.",
    details: ["Sehr weites Bein", "Doppelter Bund", "Ausgefranster Riss am Oberschenkel", "Kordelzug am Saum"],
    inspiration: "Vintage-Sportkleidung und abgetragene Workwear."
  },
  {
    id: 'boot', ref: 'UMB-09', name: 'BOOT IN CHOCOLATE SUEDE', category: 'SCHUHE',
    images: ['images/cut/boot-45.webp', 'images/Brown%20Boot%20pair.jpg', 'images/Umbra%20Boot%20tuff%20af.webp', 'images/Umbra%20Sweat%20Pants.jpg'],
    sketch: 'images/sketch-boot.jpg',
    idea: "Ein Stiefel, der weich aussieht, aber robust ist. Das Veloursleder rafft sich am Schaft, unten geben Lederkappe und Profilsohle Halt.",
    material: "Veloursleder und Glattleder, Baumwollkordel, silberne Haken, Gummi-Profilsohle.",
    colours: "Schokobraun mit cremefarbener Kordel.",
    details: ["Weich geraffter Schaft", "Umgeschlagener Rand mit Lederfutter", "Kordel durch silberne Haken", "Grössen EU 39 bis 46"],
    inspiration: "Winterstiefel und Bergschuhe."
  },
  {
    id: 'sweater', ref: 'UMB-10', name: 'KNIT SWEATER IN SMOKE', category: 'OBERTEILE',
    images: ['images/cut/sweater-front.webp', 'images/cut/sweater-back.webp', 'images/Pulli%20auf%20dem%20Boden%24.jpg'],
    sketch: 'images/sketch-sweater.jpg',
    idea: "Ein schlichter Strickpullover mit einem Muster wie Rauch oder ein Wärmebild. Vorne und hinten ist es verschieden, der Saum ist leicht ausgefranst.",
    material: "Strick aus einer Woll-Mischung mit weich verlaufender Färbung, gerippter Kragen und Bündchen.",
    colours: "Schwarz, Grau und Off-White.",
    details: ["Kastiger, leicht kurzer Schnitt", "Raglanärmel", "Ausgefranster Saum", "Saubere, gerippte Bündchen"],
    inspiration: "Wärmebildkameras und Rauch."
  },
  {
    id: 'bootblack', ref: 'UMB-11', name: 'BOOT IN BLACK SHELL', category: 'SCHUHE',
    images: ['images/cut/boot-black.webp', 'images/Both%20shoe%20pairs.jpg', 'images/Black%20shoes%20x%20Pants.jpg'],
    sketch: 'images/sketch-bootblack.jpg',
    idea: "Unten eine harte, glänzende Schale, oben ein weicher Schaft wie eine hochgeschobene Socke. Gedacht für unter weite Hosen.",
    material: "Glänzende Gummischale, weicher Veloursstoff am Schaft, graue Profilsohle.",
    colours: "Schwarz und Anthrazit, die Schale schimmert regenbogenfarben.",
    details: ["Schale mit Rillen über der Zehe", "Drei gewellte Steppnähte", "Umgeschlagener oberer Rand", "Grössen EU 39 bis 46"],
    inspiration: "Gummistiefel und das Schimmern einer Ölpfütze."
  }
];

/* ---------------- page ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

function li(items) { return '<ul>' + items.map(t => '<li>' + t + '</li>').join('') + '</ul>'; }

$('#designs').innerHTML = DESIGNS.map((d, i) => `
  <article class="design reveal ${i % 2 ? 'flip' : ''}" id="${d.id}">
    <div class="design-media">
      <figure class="design-main"><img id="main-${d.id}" src="${d.images[0]}" alt="${d.name}"></figure>
      ${d.images.length > 1 ? '<div class="design-views">' + d.images.map((src, k) => '<button type="button" class="' + (k ? '' : 'active') + '" data-for="' + d.id + '" data-src="' + src + '" aria-label="Ansicht ' + (k + 1) + '"><img src="' + src + '" alt=""></button>').join('') + '</div>' : ''}
      <figure class="design-sketch" hidden><img src="${d.sketch}" alt="Skizze von ${d.name}"><figcaption>SKIZZE</figcaption></figure>
    </div>
    <div class="design-text">
      <p class="design-ref">${d.ref} · ${d.category}</p>
      <h2>${d.name}</h2>
      <p class="design-idea">${d.idea}</p>
      <dl>
        <div><dt>MATERIAL</dt><dd>${d.material}</dd></div>
        <div><dt>FARBEN</dt><dd>${d.colours}</dd></div>
        <div><dt>DETAILS</dt><dd>${li(d.details)}</dd></div>
        <div><dt>INSPIRATION</dt><dd>${d.inspiration}</dd></div>
      </dl>
    </div>
  </article>`).join('');

/* show the sketch only if the file exists */
$$('.design-sketch').forEach(f => {
  const im = $('img', f);
  im.addEventListener('load', () => { f.hidden = false; });
  if (im.complete && im.naturalWidth) f.hidden = false;
});

/* switch between views */
$$('.design-views button').forEach(b => b.addEventListener('click', () => {
  $('#main-' + b.dataset.for).src = b.dataset.src;
  $$('.design-views button[data-for="' + b.dataset.for + '"]').forEach(x => x.classList.toggle('active', x === b));
}));

/* background stars */
(function () {
  const box = $('#spaceStars'); let html = '';
  const n = innerWidth < 700 ? 90 : 190;
  for (let i = 0; i < n; i++) {
    const sz = Math.random() < .85 ? 1 : 2;
    html += `<i class="s" style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${sz}px;height:${sz}px;opacity:${(.25 + Math.random() * .6).toFixed(2)};animation-delay:${(Math.random() * 5).toFixed(1)}s;animation-duration:${(3 + Math.random() * 5).toFixed(1)}s"></i>`;
  }
  box.innerHTML = html;
})();

/* header, burger, progress, big moon, reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .08 });
$$('.reveal').forEach(el => io.observe(el));
const header = $('#header'), progress = $('#progress'), moon = $('#spaceMoon');
let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY, vh = innerHeight;
  header.classList.toggle('scrolled', y > 40);
  header.classList.toggle('hide', y > lastY && y > 400);
  lastY = y;
  progress.style.transform = 'scaleX(' + Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - vh)) + ')';
  moon.style.transform = 'translate(-50%, calc(-50% - ' + (y * .04) + 'px)) rotate(' + (y * .012) + 'deg)';
}, { passive: true });
$('#burger').onclick = () => { const o = $('#burger').classList.toggle('open'); $('#mobileMenu').classList.toggle('open', o); $('#burger').setAttribute('aria-expanded', o); };
$$('#mobileMenu a').forEach(a => a.onclick = () => { $('#burger').classList.remove('open'); $('#mobileMenu').classList.remove('open'); });


/* custom cursor (same dot as on the shop page): the normal mouse pointer is hidden by the stylesheet, so the page needs its own */
(function () {
  if (matchMedia('(hover: none)').matches) return;
  const cur = $('#cursor'); if (!cur) return;
  let cx = 0, cy = 0, tx = 0, ty = 0;
  addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); });
  document.addEventListener('mouseleave', () => cur.classList.remove('on'));
  document.addEventListener('mouseenter', () => cur.classList.add('on'));
  (function loop() {
    cx += (tx - cx) * .22; cy += (ty - cy) * .22;
    cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    const small = e.target.closest('button, a, input, textarea');
    cur.classList.remove('big');
    cur.classList.toggle('small', !!small);
  });
})();
