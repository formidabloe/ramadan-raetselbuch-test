// Auf jeder Seite: Animationen ein- und ausschalten. Die Wahl bleibt nur in diesem Browser gespeichert.
const knopf = document.getElementById('ruhe'), wurzel = document.documentElement;
const merkeRuhe = (an) => { try { if (an) localStorage.setItem('ruhe', '1'); else localStorage.removeItem('ruhe'); } catch { /* privater Modus */ } };
let ruhig = false;
try { ruhig = localStorage.getItem('ruhe') === '1'; } catch { /* privater Modus */ }
function zeige() { wurzel.classList.toggle('ruhig', ruhig); knopf.textContent = ruhig ? 'Animationen einschalten' : 'Animationen ausschalten'; }
// Wer im Gerät schon „Bewegung reduzieren“ eingestellt hat, braucht den Knopf nicht
knopf.hidden = matchMedia('(prefers-reduced-motion:reduce)').matches;
knopf.addEventListener('click', () => { ruhig = !ruhig; merkeRuhe(ruhig); zeige(); });
zeige();
