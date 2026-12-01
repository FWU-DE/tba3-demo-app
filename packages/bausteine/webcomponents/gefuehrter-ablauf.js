// Geführter Ablauf als Custom Element: nummerierte Schritte, einer offen,
// mit Zurück und Weiter. Was ein Schritt zeigt, steckt die Seite als Kind mit
// slot="<id des Schritts>" hinein, etwa einen anderen Baustein:
//
//   <tba3-gefuehrter-ablauf>
//     <tba3-kompetenzstufen-leiste slot="stufen"></tba3-kompetenzstufen-leiste>
//   </tba3-gefuehrter-ablauf>
//
//   el.addEventListener('schritt-gewechselt', (e) => e.detail); // { index, id, titel }

import { STANDARD, ablauf } from '../kern/gefuehrter-ablauf.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.schritte { list-style: none; margin: 0 0 var(--tba3-_abstand); padding: 0; display: flex; flex-wrap: wrap; gap: 6px; counter-reset: schritt; }
.schritt { all: unset; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--tba3-_farbe-linie); font-size: 0.9em; }
.schritt:focus-visible { outline: 2px solid var(--tba3-_farbe-fokus); }
.schritt[aria-current="step"] { background: var(--tba3-_farbe-marke); color: var(--tba3-_farbe-text-invers); border-color: var(--tba3-_farbe-marke); }
.nr { font-variant-numeric: tabular-nums; font-weight: 600; }
.inhalt { border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); padding: var(--tba3-_abstand); display: grid; gap: var(--tba3-_abstand); }
.inhalt h3 { margin: 0; font-size: 1em; }
.inhalt p { margin: 0; }
.fuss { display: flex; justify-content: space-between; gap: var(--tba3-_abstand); }
.fuss button { font: inherit; padding: 4px 12px; border-radius: var(--tba3-_radius); border: 1px solid var(--tba3-_farbe-linie); background: var(--tba3-_farbe-grund); color: var(--tba3-_farbe-text); cursor: pointer; }
.fuss button:disabled { opacity: 0.4; cursor: default; }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = ablauf(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('ablauf.leer') }));
    return;
  }
  const gehe = (index) => {
    const s = g.schritte[index];
    if (!s) return;
    el.props = { aktiv: index };
    el.melden('schritt-gewechselt', { index, id: s.id, titel: s.titel });
  };
  const aktiv = g.schritte[g.aktiv];
  wurzel.append(h('ol', { class: 'schritte', 'aria-label': t('ablauf.schritte') }, g.schritte.map((s, i) => h('li', {}, [
    h('button', {
      class: 'schritt', type: 'button', 'aria-current': i === g.aktiv ? 'step' : null,
      onclick: () => gehe(i),
    }, [h('span', { class: 'nr', text: String(i + 1) }), s.titel]),
  ]))));
  wurzel.append(h('section', { class: 'inhalt', 'aria-label': aktiv.titel }, [
    h('h3', { text: t('ablauf.schritt', { nr: g.aktiv + 1, gesamt: g.schritte.length, titel: aktiv.titel }) }),
    aktiv.text ? h('p', { text: aktiv.text }) : null,
    h('slot', { name: aktiv.id }),
    h('div', { class: 'fuss' }, [
      h('button', { type: 'button', disabled: g.erster, text: t('ablauf.zurueck'), onclick: () => gehe(g.aktiv - 1) }),
      h('button', { type: 'button', disabled: g.letzter, text: t('ablauf.weiter'), onclick: () => gehe(g.aktiv + 1) }),
    ]),
  ]));
}

export const BAUPLAN = {
  name: 'gefuehrter-ablauf',
  titel: 'Geführter Ablauf',
  titelEn: TITEL_EN['gefuehrter-ablauf'],
  endpunkt: 'keine eigenen Daten, ordnet andere Bausteine in Schritte',
  endpunktEn: ENDPUNKT_EN['gefuehrter-ablauf'],
  standard: STANDARD,
  ereignisse: ['schritt-gewechselt'],
  stil: STIL,
  aufbauen,
};

export const GefuehrterAblaufElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
