// Ein Buch zum Durchblättern: am Computer als Doppelseite, am Handy Seite für Seite.
// Bedienbar mit Knöpfen, Wischen, Klick auf die Seite und den Pfeiltasten.
// fuelle(i, platz) setzt den Inhalt von Seite i in das Element platz.
import { passeAn } from './titelbild.js';
export function blaetterbuch(el, { namen, fuelle, start = 0 }) {
  const n = namen.length, schmal = matchMedia('(max-width:760px)');
  const buehne = el.querySelector('.buehne'), stand = el.querySelector('.stand'), [zurueck, weiter] = el.querySelectorAll('.pfeil'), gross = el.querySelector('.gross');
  const seiten = namen.map((name, i) => {
    const s = document.createElement('div');
    s.className = `seite ${i % 2 ? 'links' : 'rechts'}`; s.setAttribute('role', 'group'); s.setAttribute('aria-label', name);
    s.style.zIndex = i % 2 ? i : n - i; s.style.setProperty('--z', n - i); return s;
  });
  buehne.replaceChildren(...seiten); seiten.forEach(passeAn);
  let hier = start; // Nummer der Seite, die gerade aufgeschlagen ist (bei Doppelseiten die linke)
  const gefuellt = new Set(), sichtbar = () => (schmal.matches || hier === 0 ? [hier] : [hier, hier + 1].filter((i) => i < n));
  const schritt = (r) => (schmal.matches ? hier + r : hier + (r > 0 ? (hier ? 2 : 1) : (hier > 1 ? -2 : -1)));
  const hole = (i) => { if (i >= 0 && i < n && !gefuellt.has(i)) { gefuellt.add(i); fuelle(i, seiten[i]); } };
  function zeige(ansage = true) {
    if (!schmal.matches && hier && hier % 2 === 0) hier -= 1;
    const da = sichtbar();
    for (let i = da[0] - 1; i <= da.at(-1) + 2; i++) hole(i);
    seiten.forEach((s, i) => {
      s.classList.toggle('um', schmal.matches ? i < hier : i % 2 ? i > hier : i < hier);
      const weg = !da.includes(i); s.inert = weg; s.setAttribute('aria-hidden', weg);
    });
    buehne.classList.toggle('zu', !schmal.matches && hier === 0);
    zurueck.disabled = hier === 0; weiter.disabled = da.at(-1) === n - 1;
    if (ansage) stand.textContent = da.map((i) => namen[i]).join(' und ');
  }
  function geh(r) { const z = schritt(r); if (z < 0 || z >= n) return; hier = z; zeige(); }
  function vergroessere() {
    const d = document.createElement('dialog'); d.className = 'lupe'; d.setAttribute('aria-label', 'Buchseite groß');
    d.innerHTML = '<button type="button" class="knopf">Schließen</button><div class="bogen" tabindex="0"></div>';
    for (const i of sichtbar()) { const p = document.createElement('div'); p.className = 'seite'; d.lastChild.append(p); fuelle(i, p, true); passeAn(p); }
    d.firstChild.onclick = () => d.close(); d.onclick = (e) => { if (e.target === d) d.close(); };
    d.onclose = () => { d.remove(); gross.focus({ preventScroll: true }); };
    document.body.append(d); d.showModal();
  }
  zurueck.onclick = () => geh(-1); weiter.onclick = () => geh(1); gross.onclick = vergroessere;
  el.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); geh(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); geh(1); } });
  let x0 = null, y0 = 0, gewischt = false;
  buehne.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; gewischt = false; }, { passive: true });
  buehne.addEventListener('touchend', (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) { gewischt = true; geh(dx < 0 ? 1 : -1); }
  }, { passive: true });
  buehne.addEventListener('click', (e) => {
    if (gewischt) { gewischt = false; return; }
    if (schmal.matches) return vergroessere();
    const r = buehne.getBoundingClientRect(); geh(hier === 0 || e.clientX > r.left + r.width / 2 ? 1 : -1);
  });
  schmal.addEventListener('change', () => zeige());
  zeige(false); stand.textContent = sichtbar().map((i) => namen[i]).join(' und '); el.classList.add('bereit');
}
