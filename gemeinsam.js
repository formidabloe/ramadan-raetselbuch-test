export const $ = (id) => document.getElementById(id);
export const merke = { hole() { try { return JSON.parse(sessionStorage.getItem('buch') || 'null'); } catch { return null; } }, setze(a) { try { sessionStorage.setItem('buch', JSON.stringify(a)); } catch { /* privater Modus */ } } };
export function zeigeFehler(el, text) { el.textContent = text || ''; el.hidden = !text; if (text) el.scrollIntoView({ block: 'center' }); }
export { schicke } from './testversion.js';
