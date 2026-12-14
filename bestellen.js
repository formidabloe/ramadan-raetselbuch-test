import { $, merke, schicke, zeigeFehler } from './gemeinsam.js';
import { zeichneTitel, zeichneAuswahl, passeAn } from './titelbild.js';
import { FARBEN, grossName } from './titel.js';
const f = $('f'), themen = [...f.querySelectorAll('[name=themen]')];
let seed, reihenfolge = []; // Themen in der Reihenfolge, in der sie gewählt wurden, so stehen sie auch im Buch
const stufe = (a) => (a <= 5 ? 0 : a === 6 ? 1 : a === 7 ? 2 : a === 8 ? 3 : 4);
const name = () => grossName(f.elements.name.value.trim());

function setzeThemen(liste) { reihenfolge = liste; themen.forEach((t) => { t.checked = liste.includes(t.value); }); if (themen.some((t) => t.checked && t.closest('.mehr'))) zeigeAlle(); }
function zeigeAlle() { $('themen').classList.add('alle'); $('alle').hidden = true; $('alle').setAttribute('aria-expanded', 'true'); }

// Zeigt den aktuellen Stand: Titelbild, Farbe der Seite, Begrüßung mit Namen und was noch fehlt
function zeige() {
  const n = reihenfolge.length, farbe = f.farbe.value;
  zeichneTitel($('titelbild'), { name: name(), cover: f.cover.value });
  document.documentElement.style.setProperty('--akzent', FARBEN[farbe].line);
  for (const [w, t] of [['liebe', 'Liebe'], ['lieber', 'Lieber']]) f.querySelector(`[value=${w}]+span`).textContent = `${t} ${name() || '…'}`;
  themen.forEach((t) => { t.disabled = n >= 3 && !t.checked; });
  $('zahl').textContent = ['Wähle 2 oder 3 Themen.', 'Noch ein Thema, bitte. Dann kann ein drittes dazu.', '2 gewählt. Ein drittes ist möglich.', '3 gewählt. Zum Tauschen eines abwählen.'][n];
  const fehlt = [!name() && 'Name', !f.anrede.value && 'Begrüßung', !f.alter.value && 'Alter', n < 2 && (n ? '1 Thema' : '2 Themen')].filter(Boolean);
  $('offen').textContent = fehlt.length === 4 ? 'Hier entsteht dein Buch.' : fehlt.length ? `Noch offen: ${fehlt.join(', ')}` : 'Alles da! Sieh dir jetzt die Vorschau an.';
}
// ---------- Fehler direkt beim Feld ----------
const REGELN = {
  name: () => (!name() ? 'Bitte gib den Vornamen deines Kindes ein.' : !/^\p{Script=Latin}[\p{Script=Latin}\p{M}'’ -]*$/u.test(name()) ? 'Bitte schreib den Namen mit lateinischen Buchstaben, ohne Zahlen und Sonderzeichen.' : ''),
  anrede: () => (f.anrede.value ? '' : 'Bitte wähle „Liebe“ oder „Lieber“.'),
  alter: () => (f.alter.value ? '' : 'Bitte wähle das Alter.'),
  themen: () => (reihenfolge.length >= 2 ? '' : 'Bitte wähle mindestens 2 Themen.'),
};
function pruefe(feld) {
  const text = REGELN[feld](), p = $('f-' + feld); p.textContent = text; p.hidden = !text;
  if (feld === 'name') $('name').setAttribute('aria-invalid', Boolean(text));
  return !text;
}
const ersteStelle = { name: () => $('name'), anrede: () => f.anrede[0], alter: () => f.alter[0], themen: () => themen[0] };

const alt = merke.hole();
if (alt) {
  seed = alt.seed; f.elements.name.value = alt.name || ''; f.von.value = alt.von || '';
  if (alt.anrede) f.anrede.value = alt.anrede;
  if (alt.cover) f.cover.value = alt.cover;
  if (alt.farbe) f.farbe.value = alt.farbe;
  if (alt.alter) { f.alter.value = alt.alter; $('stufe').value = alt.stufe; $('stufe-feld').hidden = false; }
  if (alt.themen) setzeThemen(alt.themen);
}
passeAn($('titelbild')); f.querySelectorAll('.mini').forEach(passeAn); zeige(); if (name()) zeichneAuswahl(name());
f.addEventListener('input', (e) => { if (e.target.id !== 'name') return; zeige(); zeichneAuswahl(name()); if (!$('f-name').hidden) pruefe('name'); }); // schon beim Tippen, sonst springt die Seite unter dem nächsten Klick weg
f.addEventListener('change', (e) => {
  const { name: feld, value, checked } = e.target;
  if (feld === 'name') e.target.value = name();
  if (feld === 'themen') reihenfolge = checked ? [...reihenfolge, value] : reihenfolge.filter((t) => t !== value);
  if (feld === 'alter') { $('stufe').value = stufe(+value); $('stufe-feld').hidden = false; }
  zeige(); if (feld in REGELN && feld !== 'name' && !$('f-' + feld).hidden) pruefe(feld);
});
$('alle').addEventListener('click', () => { zeigeAlle(); f.querySelector('.mehr input').focus(); });
$('mischen').addEventListener('click', () => {
  const topf = themen.filter((t) => $('themen').classList.contains('alle') || !t.closest('.mehr')).map((t) => t.value), wahl = [];
  while (wahl.length < 3) wahl.push(...topf.splice(Math.floor(Math.random() * topf.length), 1));
  setzeThemen(wahl); zeige(); pruefe('themen');
});
f.addEventListener('submit', async (e) => {
  e.preventDefault(); zeigeFehler($('fehler'));
  const falsch = Object.keys(REGELN).filter((x) => !pruefe(x));
  if (falsch.length) { const z = ersteStelle[falsch[0]](); z.focus({ preventScroll: true }); z.closest('.feld,fieldset').scrollIntoView({ block: 'start' }); return; }
  const k = f.querySelector('[type=submit]'); k.disabled = true; k.textContent = 'Vorschau wird gemacht …';
  try {
    const { angaben } = await schicke('/api/vorschau', { angaben: { name: name(), von: f.von.value, anrede: f.anrede.value, alter: f.alter.value, stufe: $('stufe').value, farbe: f.farbe.value, cover: f.cover.value, themen: reihenfolge, seed } });
    merke.setze(angaben); location.href = '/ramadan-raetselbuch-test/vorschau';
  } catch (x) { zeigeFehler($('fehler'), x.message); k.disabled = false; k.textContent = 'Vorschau ansehen'; }
});
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
