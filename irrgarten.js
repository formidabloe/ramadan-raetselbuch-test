// Kleines Labyrinth auf der Startseite. Der Weg lässt sich mit Finger, Maus oder Pfeiltasten ziehen.
// Nur der Stift selbst fängt Wischbewegungen ab, sonst ließe sich die Seite am Handy nicht mehr scrollen.
const B = 11, H = 9, NS = 'http://www.w3.org/2000/svg';
const R = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]]; // oben, rechts, unten, links
export function irrgarten(el, meldung, knopf) {
  // Immer dasselbe Labyrinth: jede Zelle wird genau einmal angeschlossen, also gibt es genau einen Weg
  let z = 4711; const zufall = (n) => (z = (z * 16807) % 2147483647) % n;
  const offen = new Uint8Array(B * H), stapel = [0], da = new Set([0]);
  while (stapel.length) {
    const c = stapel.at(-1), x = c % B, y = (c / B) | 0;
    const frei = R.filter(([dx, dy]) => x + dx >= 0 && x + dx < B && y + dy >= 0 && y + dy < H && !da.has(c + dx + dy * B));
    if (!frei.length) { stapel.pop(); continue; }
    const [dx, dy, bit] = frei[zufall(frei.length)], n = c + dx + dy * B;
    offen[c] |= bit; offen[n] |= bit < 4 ? bit * 4 : bit / 4; da.add(n); stapel.push(n);
  }
  const ziel = B * H - 1, mitte = (c) => [(c % B) * 10 + 5, ((c / B) | 0) * 10 + 5];
  const nachbarn = (c) => R.filter((r) => offen[c] & r[2]).map(([dx, dy]) => c + dx + dy * B);
  const suche = (von, nach) => { const vor = new Map([[von, -1]]), q = [von]; while (q.length) { const c = q.shift(); if (c === nach) break; for (const n of nachbarn(c)) if (!vor.has(n)) { vor.set(n, c); q.push(n); } } const w = []; for (let c = nach; c !== -1; c = vor.get(c)) w.unshift(c); return w; };
  let wand = 'M0 0H110V80M0 10V90H110';
  for (let c = 0; c < B * H; c++) { const x = (c % B) * 10, y = ((c / B) | 0) * 10; if (x < (B - 1) * 10 && !(offen[c] & 2)) wand += `M${x + 10} ${y}v10`; if (y < (H - 1) * 10 && !(offen[c] & 4)) wand += `M${x} ${y + 10}h10`; }
  el.innerHTML = `<svg viewBox="-9 -4 136 98" tabindex="0" role="group" aria-label="Labyrinth. Mit den Pfeiltasten zeichnest du den Weg."><path class="wand" d="${wand}"/><path class="zug"/><image class="ziel" href="/ramadan-raetselbuch-test/gemalt/mosque.webp" x="109" y="73" width="18" height="18"/><g class="griff"><circle r="9" fill="transparent"/><g transform="rotate(35)"><path d="M0 0L-2.200-5V-18H2.200V-5Z" fill="#a94f2d" stroke="#453429" stroke-width=".9" stroke-linejoin="round"/><path d="M0 0L-2.200-5H2.200Z" fill="#fff" stroke="#453429" stroke-width=".9" stroke-linejoin="round"/><path d="M0 0L-.9-2H.9Z" fill="#a94f2d"/></g></g></svg>`;
  const svg = el.firstChild, zug = svg.querySelector('.zug'), griff = svg.querySelector('.griff');
  let weg = [0], fertig = false;
  function male() {
    const p = weg.map((c) => mitte(c).join(' ')), [x, y] = fertig ? [114, 85] : mitte(weg.at(-1));
    zug.setAttribute('d', `M-9 5L${p.join('L')}${fertig ? 'H108' : ''}`); griff.setAttribute('transform', `translate(${x} ${y})`); griff.style.display = fertig ? 'none' : '';
  }
  // Nimmt nur Zellen an, die der Strich ohne Umweg erreicht. Zurückziehen geht immer.
  function zu(c, weit = 4) {
    if (fertig || c < 0 || c >= B * H) return; const i = weg.indexOf(c);
    if (i >= 0) { if (i === weg.length - 1) return; weg.length = i + 1; }
    else { const w = suche(weg.at(-1), c); if (w.length - 1 > weit) return; for (const n of w.slice(1)) { const k = weg.indexOf(n); if (k >= 0) weg.length = k + 1; else weg.push(n); } }
    if (weg.at(-1) === ziel) { fertig = true; meldung.textContent = 'Geschafft! Du hast den Weg gefunden.'; knopf.textContent = 'Noch einmal'; }
    male();
  }
  const zelle = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()), x = Math.floor(p.x / 10), y = Math.floor(p.y / 10); return x < 0 || y < 0 || x >= B || y >= H ? -1 : x + y * B; };
  let zieht = false;
  griff.addEventListener('pointerdown', (e) => { zieht = true; griff.setPointerCapture(e.pointerId); e.preventDefault(); });
  griff.addEventListener('pointermove', (e) => { if (zieht) zu(zelle(e)); });
  for (const t of ['pointerup', 'pointercancel']) griff.addEventListener(t, () => { zieht = false; });
  svg.addEventListener('click', (e) => zu(zelle(e), 12));
  svg.addEventListener('keydown', (e) => { const r = R[['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(e.key)]; if (!r) return; e.preventDefault(); const c = weg.at(-1); if (offen[c] & r[2]) zu(c + r[0] + r[1] * B); });
  knopf.addEventListener('click', () => {
    if (fertig) { fertig = false; weg = [0]; meldung.textContent = ''; knopf.textContent = 'Zeig mir den Weg'; return male(); }
    const w = suche(0, ziel); let i = 0; knopf.disabled = true; weg = [0];
    const tick = () => { zu(w[i++]); if (i < w.length) setTimeout(tick, 45); else knopf.disabled = false; }; tick();
  });
  male();
}
