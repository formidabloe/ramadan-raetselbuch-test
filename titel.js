// Titelseite des Buchs. Läuft auf dem Server und im Browser (Live-Titelbild im Formular),
// deshalb ohne weitere Importe. Beim Bauen wird die Datei nach dist/ kopiert.
export const INK = '#453429';
const B = 794, H = 1122; // A4 bei 96 dpi
export const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ic = (n, x, y, s) => `<img class="a" src="/ramadan-raetselbuch-test/gemalt/${n}.webp" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;object-fit:contain">`;
export const A = (x, y, inner, st = '') => `<div class="a" style="left:${x}px;top:${y}px;${st}">${inner}</div>`;

// Im Buch gibt es Dunkelbraun, gemalte Bilder und eine gedeckte Farbe, die sich das Kind aussucht.
export const BEIGE = '#e9dcc6', BRAUN = '#8a6547';
const TON = { acc2: '#6b5a4a', soft: '#f7f1e6', soft2: '#f0e6d5' };
export const FARBEN = {
  rot: { acc: '#a94f2d', line: '#9a4526', ...TON },
  blau: { acc: '#466a85', line: '#3d5f79', ...TON },
  gruen: { acc: '#586a42', line: '#4f603a', ...TON },
  lila: { acc: '#745e8e', line: '#675180', ...TON },
  rosa: { acc: '#a34d6b', line: '#93415e', ...TON },
  tuerkis: { acc: '#39706f', line: '#326463', ...TON },
};

// Am Handy wird der Name schnell klein getippt. Im Buch beginnt er immer groß
export const grossName = (n) => n.replace(/^\p{L}/u, (z) => z.toLocaleUpperCase('de'));
export const genitiv = (n) => (/[sßxz]$/i.test(n) ? n + '’' : n + 's');
const stern = (x, y, s, farbe, deck = 0.8) => `<svg class="a" style="left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill="${farbe}" opacity="${deck}"/></svg>`;
export const sterne = (f, liste) => liste.map(([x, y, s]) => stern(x, y, s, f)).join('');
export const mitte = (y, text, stil) => A(50, y, text, `width:694px;text-align:center;${stil}`);
export const schrift = (text, max, breite) => Math.min(max, Math.floor(breite / (text.length * 0.66)));

// Achtzackiger Stern wie auf Fliesen und Teppichen, Mittelpunkt x/y, Radius r
export const achtstern = (x, y, r) => 'M' + Array.from({ length: 16 }, (_, i) => { const w = (i * 22.5 - 90) * Math.PI / 180, q = i % 2 ? r * 0.765 : r; return (x + q * Math.cos(w)).toFixed(1) + ' ' + (y + q * Math.sin(w)).toFixed(1); }).join('L') + 'Z';

// Breite der Buchstaben in Goudy (Hundertstel der Schriftgröße, ab Leerzeichen bis ſ). Damit passt jeder Name,
// ohne dass man ihn im Browser messen muss. Unbekannte Zeichen zählen vorsichtshalber breit.
const BREITEN = '21 28 46 53 53 77 95 26 33 33 43 53 25 34 25 42 53 34 47 40 50 34 50 50 50 49 26 26 53 53 53 35 82 81 63 81 79 60 55 82 79 33 29 72 60 92 80 85 56 84 72 60 70 82 81 111 75 71 56 29 42 29 33 21 44 46 55 45 57 47 35 49 59 28 28 55 28 83 59 55 56 56 38 39 34 58 52 75 55 50 38 27 21 27 38 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 81 81 81 81 81 81 99 81 60 60 60 60 33 33 33 33 79 80 85 85 85 85 85 53 85 82 82 82 82 71 57 53 46 46 46 46 46 46 72 45 47 47 47 47 28 28 28 28 55 59 55 55 55 55 55 53 55 58 58 58 58 50 54 50 81 46 81 46 81 46 81 45 81 45 81 45 81 45 79 57 79 57 60 47 60 47 60 47 60 47 60 47 82 49 82 49 82 49 82 49 79 59 79 59 33 28 33 28 33 28 33 28 33 28 62 56 29 28 72 55 60 60 28 60 28 60 28 60 51 60 28 80 59 80 59 80 59 83 60 60 85 55 85 55 85 55 104 86 72 38 72 38 72 38 60 39 60 39 60 39 60 39 70 34 70 34 70 34 82 58 82 58 82 58 82 58 82 58 82 58 111 75 71 50 71 56 38 56 38 56 38 24'.split(' ').map(Number);
const breit = (text) => [...text.normalize('NFC')].reduce((b, z) => b + (z === '’' ? 26 : /\p{M}/u.test(z) ? 0 : BREITEN[z.codePointAt(0) - 32] || 90) - 1.2, 0) / 100;
export const goudy = (gr, farbe = INK, zeile = 1.15, st = 'normal') => `font:${st} 400 ${gr}px/${zeile} Goudy,Andika;color:${farbe};`;
// So groß wie möglich. Wird der Name zu klein, bricht er am Leerzeichen oder Bindestrich um.
export function passe(text, breite, max, min = 0) {
  const gr = (z, m) => Math.min(m, Math.floor(breite / (Math.max(...z.map(breit)) + 0.03)));
  const eine = gr([text], max), teile = text.match(/^(.+?)(?:(-)| )(.+)$/);
  if (eine >= min || !teile) return { gr: eine, zeilen: [text] };
  const zeilen = [teile[1] + (teile[2] || ''), teile[3]];
  return { gr: gr(zeilen, Math.floor(max * 0.72)), zeilen };
}
// Der Name steht mit der Unterkante auf y, mehrere Zeilen wachsen nach oben
export const nameAuf = (x, y, breite, max, min, text, st = '') => { const { gr, zeilen } = passe(text, breite, max, min); return A(x, y, zeilen.map(esc).join('<br>'), `width:${breite}px;white-space:nowrap;transform:translateY(-100%);letter-spacing:-.015em;${goudy(gr, INK, 0.98)}${st}`); };

// Drei Titelbilder zur Auswahl. Nur der Name ändert sich. Ohne Namen (Formular noch leer) steht „Dein“ oder „dich“ da.
export const COVER = { mond: 'Unterm Mond', tisch: 'Ein Platz für dich', ast: 'Laterne im Ölbaum' };
const TITEL = {
  mond: (wem) => nameAuf(72, 262, 505, 150, 74, wem) + A(78, 280, 'Ramadan-Rätselbuch', `width:480px;white-space:nowrap;${goudy(43, BRAUN)}`),
  tisch: (_, n) => { const { gr, zeilen } = passe(n || 'dich', 554, 126, 66); return A(110, 118, 'Mein Ramadan', `width:574px;text-align:center;letter-spacing:-.01em;${goudy(62, INK, 1.05)}`) + A(110, 692, 'Ein Rätselbuch für', `width:574px;text-align:center;${goudy(30, BRAUN, 1.2, 'italic')}`) + A(120, 738, `<div>${zeilen.map(esc).join('<br>')}</div>`, `width:554px;height:150px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;letter-spacing:-.015em;${goudy(gr, INK, 0.98)}`); },
  ast: (wem) => nameAuf(64, 470, 400, 124, 70, wem) + A(69, 486, 'Ramadan-<br>Rätselbuch', `width:400px;${goudy(40, BRAUN, 1.12)}`),
};
// klein: kleine Bilddatei für die Auswahl im Formular
export function titel(c, klein = false) {
  const cover = Object.hasOwn(COVER, c.cover || '') ? c.cover : 'mond';
  return `<img class="a" src="/ramadan-raetselbuch-test/titel/${cover}${klein ? '-klein' : ''}.webp" alt="" style="left:0;top:0;width:${B}px;height:${H}px">${TITEL[cover](c.name ? genitiv(c.name) : 'Dein', c.name)}`;
}
