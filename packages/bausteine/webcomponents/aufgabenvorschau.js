// Aufgabenvorschau als Custom Element: die Aufgabe in einem
// Überlagerungsfenster mit Text, Bild und ihren Zahlen. Escape oder
// „Schließen“ schließt es.
//
//   el.offen = true; el.aufgabe = { id, titel, text, bild, … };
//   el.addEventListener('geschlossen', (e) => e.detail); // { id }

import { STANDARD, aufgabenvorschau } from '../kern/aufgabenvorschau.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { AUSSEN_STIL, aussen } from './aussen.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.hintergrund { position: fixed; inset: 0; background: rgb(0 0 0 / 0.45); display: grid; place-items: center; z-index: 1000; padding: 16px; }
.hintergrund.eingebettet { position: static; inset: auto; background: none; padding: 0; z-index: auto; }
.eingebettet .fenster { box-shadow: none; border: 1px solid var(--tba3-_farbe-linie); max-height: none; }
.fenster { background: var(--tba3-_farbe-grund); color: var(--tba3-_farbe-text); border-radius: var(--tba3-_radius); max-width: 640px; width: 100%; max-height: 90vh; overflow: auto; padding: calc(var(--tba3-_abstand) * 1.5); display: grid; gap: var(--tba3-_abstand); box-shadow: 0 10px 40px rgb(0 0 0 / 0.3); }
.kopf { display: flex; justify-content: space-between; align-items: start; gap: var(--tba3-_abstand); }
h2 { margin: 0; font-size: 1.1em; }
.zu { font: inherit; padding: 2px 10px; border-radius: var(--tba3-_radius); border: 1px solid var(--tba3-_farbe-linie); background: var(--tba3-_farbe-grund); color: var(--tba3-_farbe-text); cursor: pointer; }
.zu:focus-visible { outline: 2px solid var(--tba3-_farbe-fokus); }
.text { white-space: pre-wrap; margin: 0; }
img { max-width: 100%; height: auto; border-radius: var(--tba3-_radius); }
.zahlen { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 0; font-size: 0.9em; }
.zahlen dt { color: var(--tba3-_farbe-text-gedaempft); }
.zahlen dd { margin: 0; font-variant-numeric: tabular-nums; font-weight: 600; }
.zahlen div { display: grid; }
${AUSSEN_STIL}
`;

const prozent = (w) => `${Math.round(w)} %`;

function aufbauen(wurzel, zustand, el, t) {
  const g = aufgabenvorschau(zustand);
  if (!g.offen) return;
  const a = g.aufgabe;
  const schliessen = () => {
    el.props = { offen: false };
    el.melden('geschlossen', { id: a.id });
  };
  const zu = h('button', { class: 'zu', type: 'button', text: t('vorschau.schliessen'), onclick: schliessen });
  const zahlen = [
    a.stufe ? [t('tabelle.stufe'), a.stufe] : null,
    a.loesungshaeufigkeit !== null ? [t('vorschau.geloest'), prozent(a.loesungshaeufigkeit)] : null,
    a.erwartet !== null ? [t('tabelle.erwartet'), prozent(a.erwartet)] : null,
  ].filter(Boolean);
  const fenster = h('div', { class: 'fenster', role: 'dialog', 'aria-modal': g.eingebettet ? null : 'true', 'aria-label': a.titel }, [
    h('div', { class: 'kopf' }, [h('h2', { text: a.id && a.id !== a.titel ? `${a.titel} (${a.id})` : a.titel }), zu]),
    a.text ? h('p', { class: 'text', text: a.text }) : null,
    a.bild ? h('img', { src: a.bild, alt: a.bildText || a.titel, loading: 'lazy' }) : null,
    zahlen.length ? h('dl', { class: 'zahlen' }, zahlen.map(([k, w]) => h('div', {}, [h('dt', { text: k }), h('dd', { text: w })]))) : null,
    aussen(t, 'vorschau.aussen'),
  ]);
  const hintergrund = h('div', { class: g.eingebettet ? 'hintergrund eingebettet' : 'hintergrund' }, [fenster]);
  hintergrund.addEventListener('click', (e) => { if (e.target === hintergrund) schliessen(); });
  hintergrund.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); schliessen(); } });
  wurzel.append(hintergrund);
  if (!g.eingebettet) queueMicrotask(() => zu.focus?.());
}

export const BAUPLAN = {
  name: 'aufgabenvorschau',
  titel: 'Aufgabenvorschau',
  titelEn: TITEL_EN.aufgabenvorschau,
  endpunkt: 'Aufgabeninhalt von außen, Lösungshäufigkeit aus /items',
  endpunktEn: ENDPUNKT_EN.aufgabenvorschau,
  standard: STANDARD,
  ereignisse: ['geschlossen'],
  stil: STIL,
  aufbauen,
};

export const AufgabenvorschauElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
