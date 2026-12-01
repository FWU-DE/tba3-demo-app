// Einzelbericht als Custom Element: je Bereich die erreichte Stufe als
// Treppe, was schon gelingt und der nächste Schritt. Kein Vergleich, keine
// Rangliste, keine Note.
//
//   el.addEventListener('bereich-gewaehlt', (e) => e.detail); // { id, label, stufe }

import { STANDARD, einzelbericht } from '../kern/einzelbericht.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: 4px; }
.grundsatz { font-size: 0.85em; color: var(--tba3-_farbe-text-gedaempft); margin: 0 0 var(--tba3-_abstand); }
.bereiche { display: grid; gap: var(--tba3-_abstand); }
.bereich { all: unset; box-sizing: border-box; cursor: pointer; display: grid; gap: 6px; border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); padding: var(--tba3-_abstand); }
.bereich:hover, .bereich:focus-visible { background: var(--tba3-_farbe-hervorhebung); outline: 2px solid var(--tba3-_farbe-fokus); }
.kopf { display: flex; justify-content: space-between; gap: var(--tba3-_abstand); font-weight: 600; }
.treppe { display: flex; gap: 3px; align-items: flex-end; height: 28px; }
.treppe i { flex: 1; border-radius: 2px; background: var(--tba3-_farbe-flaeche); }
.treppe i.erreicht { background: var(--tba3-_farbe-ueber); }
ul { margin: 0; padding-left: 1.2em; }
.naechster { color: var(--tba3-_farbe-text); }
.naechster b { font-weight: 600; }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = einzelbericht(zustand);
  wurzel.append(h('div', { class: 'titel', text: g.name ? t('einzel.titel', { name: g.name }) : t('einzel.titel-ohne') }));
  wurzel.append(h('p', { class: 'grundsatz', text: t('einzel.grundsatz') }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('einzel.leer') }));
    return;
  }
  const n = g.stufen.length;
  wurzel.append(h('div', { class: 'bereiche' }, g.bereiche.map((b) => h('button', {
    class: 'bereich', type: 'button',
    onclick: () => el.melden('bereich-gewaehlt', { id: b.id, label: b.label, stufe: b.stufe }),
  }, [
    h('span', { class: 'kopf' }, [h('span', { text: b.label }), h('span', { text: b.stufe ? t('einzel.stufe', { stufe: b.stufe }) : '–' })]),
    h('span', { class: 'treppe', role: 'img', 'aria-label': b.stufe ? t('einzel.stufe-von', { stufe: b.stufe, letzte: g.stufen[n - 1] }) : t('einzel.ohne-stufe') },
      g.stufen.map((s, i) => h('i', { class: i <= b.index ? 'erreicht' : '', style: `height:${Math.round(((i + 1) / n) * 100)}%`, title: s }))),
    b.gekonnt.length ? h('ul', {}, b.gekonnt.map((k) => h('li', { text: k }))) : null,
    b.naechsterSchritt ? h('span', { class: 'naechster' }, [h('b', { text: `${t('einzel.naechster')}: ` }), b.naechsterSchritt]) : null,
  ]))));
}

export const BAUPLAN = {
  name: 'einzelbericht',
  titel: 'Einzelbericht',
  titelEn: TITEL_EN.einzelbericht,
  endpunkt: '/groups/{id}/items je Schüler:in, Stufen aus /competence-levels',
  endpunktEn: ENDPUNKT_EN.einzelbericht,
  standard: STANDARD,
  ereignisse: ['bereich-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const EinzelberichtElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
