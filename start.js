import { $, merke } from './gemeinsam.js';
import { zeichneTitel, zeichneAuswahl, passeAn } from './titelbild.js';
import { blaetterbuch } from './blaettern.js';
import { irrgarten } from './irrgarten.js';
import { grossName } from './titel.js';

const tippt = () => grossName(feld.value.trim());
const feld = $('kind'), gemerkt = merke.hole();
const zeige = () => { const name = tippt() || 'Mina'; zeichneTitel($('titelbild'), { name }); zeichneAuswahl(name); };
passeAn($('titelbild')); document.querySelectorAll('.mini').forEach(passeAn); irrgarten($('irrgarten'), $('geschafft'), $('weg'));
if (gemerkt?.name) { feld.value = gemerkt.name; zeige(); }
feld.addEventListener('input', zeige);
// Der Name bleibt im Browser (sessionStorage) und kommt nie in die Adresszeile
$('namenfeld').addEventListener('submit', (e) => { e.preventDefault(); const name = tippt(); if (name) merke.setze({ ...merke.hole(), name }); location.href = '/ramadan-raetselbuch-test/bestellen'; });

// Gewähltes Titelbild ins Formular mitnehmen
document.querySelectorAll('a.cover').forEach((a) => a.addEventListener('click', () => { const name = tippt(); merke.setze({ ...merke.hole(), ...(name && { name }), cover: a.dataset.cover }); }));

// ---------- Buch zum Durchblättern: erst laden, wenn es fast zu sehen ist ----------
const SEITEN = [['titel', 'Titelseite'], ['vorwort', 'Persönliche Begrüßung'], ['kalender', 'Gute-Taten-Kalender'], ['dua', 'Dua zum Auswendiglernen'], ['ausmalen', 'Ausmalbild zum Lieblingsthema'], ['suchsel', 'Suchsel'], ['geschichten', 'Rechengeschichten'], ['name', 'Der Name zum Ausmalen'], ['urkunde', 'Urkunde']];
new IntersectionObserver((e, w) => {
  if (!e[0].isIntersecting) return; w.disconnect();
  blaetterbuch($('buch'), { start: 1, namen: SEITEN.map((s) => s[1]), fuelle(i, platz) { const b = new Image(794, 1122); b.src = `/ramadan-raetselbuch-test/bilder/${SEITEN[i][0]}.webp?v=d019692b`; b.alt = `Buchseite: ${SEITEN[i][1]}`; b.draggable = false; platz.append(b); } });
}, { rootMargin: '600px' }).observe($('buch'));
