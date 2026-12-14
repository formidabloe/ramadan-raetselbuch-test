import { $, merke, schicke, zeigeFehler } from './gemeinsam.js';
import { blaetterbuch } from './blaettern.js';
import { genitiv, FARBEN } from './titel.js';
const angaben = merke.hole();
// Wer direkt hierher kommt oder nur den Namen eingetippt hat, braucht erst das Formular
if (!angaben?.themen) location.replace('/ramadan-raetselbuch-test/bestellen');
else start();
async function start() {
  $('ueberschrift').textContent = `${genitiv(angaben.name)} Rätselbuch`;
  $('angaben').textContent = `Für ${angaben.name}, ${angaben.alter} Jahre`;
  document.documentElement.style.setProperty('--akzent', FARBEN[angaben.farbe].line);
  const namen = ['Titelseite', 'Persönliche Begrüßung', 'Rätsel für Tag 2', 'Der Name zum Ausmalen', 'Urkunde'];
  try {
    const { seiten } = await schicke('/api/vorschau', { angaben });
    blaetterbuch($('buch'), { namen, fuelle(i, platz) {
      const r = document.createElement('iframe'); r.title = namen[i]; r.sandbox = 'allow-same-origin'; r.tabIndex = -1; r.srcdoc = seiten[i]; platz.append(r);
    } });
    $('buch').firstElementChild.setAttribute('aria-busy', 'false');
  } catch (x) { $('buch').hidden = true; zeigeFehler($('vfehler'), x.message); }
}
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
