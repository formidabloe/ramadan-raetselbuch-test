// Zeichnet das Titelbild des Buchs direkt im Browser, mit demselben Code wie das echte PDF.
import { titel, genitiv } from './titel.js';
export function zeichneTitel(el, { name = '', cover = 'mond' }) {
  el.firstElementChild.innerHTML = titel({ name: name.trim(), cover });
  el.setAttribute('aria-label', `Titelbild: ${name.trim() ? genitiv(name.trim()) : 'Dein'} Ramadan-Rätselbuch`);
}
// Kleine Titelbilder in der Auswahl, alle mit demselben Namen
export function zeichneAuswahl(name) { document.querySelectorAll('.pg[data-cover]').forEach((e) => { e.innerHTML = titel({ name: name.trim(), cover: e.dataset.cover }, true); }); }
// Buchseiten sind 794 px breit gebaut. --s verkleinert sie auf den Platz, der da ist.
const waechter = new ResizeObserver((liste) => { for (const { target: t } of liste) t.style.setProperty('--s', t.clientWidth / 794); });
export const passeAn = (el) => { el.style.setProperty('--s', el.clientWidth / 794); waechter.observe(el); };
