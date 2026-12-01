// Auszeichnungen nach offengelegter Regel als Custom Element: je erfüllte
// Regel ein Abzeichen mit Text und Regel, darunter wie viele Regeln geprüft
// wurden.
//
//   el.addEventListener('auszeichnung-gewaehlt', (e) => e.detail); // { id, text, regel }

import { STANDARD, auszeichnungen } from '../kern/auszeichnungen.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.liste { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: var(--tba3-_abstand); }
.abzeichen { all: unset; box-sizing: border-box; cursor: pointer; display: grid; gap: 4px; max-width: 280px; border: 2px solid var(--tba3-_farbe-ueber); border-radius: var(--tba3-_radius); padding: 8px var(--tba3-_abstand); }
.abzeichen:hover, .abzeichen:focus-visible { background: var(--tba3-_farbe-hervorhebung); outline: 2px solid var(--tba3-_farbe-fokus); }
.text { font-weight: 600; color: var(--tba3-_farbe-text); }
.regel { font-family: var(--tba3-_schrift-mono); font-size: 0.8em; color: var(--tba3-_farbe-text-gedaempft); }
.stand, .leer { font-size: 0.85em; color: var(--tba3-_farbe-text-gedaempft); margin: var(--tba3-_abstand) 0 0; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = auszeichnungen(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (!g.leer) {
    wurzel.append(h('ul', { class: 'liste' }, g.auszeichnungen.map((a) => h('li', {}, [
      h('button', {
        class: 'abzeichen', type: 'button',
        onclick: () => el.melden('auszeichnung-gewaehlt', { id: a.id, text: a.text, regel: a.regel }),
      }, [
        h('span', { class: 'text', text: a.text }),
        h('span', { class: 'regel', text: `${t('auszeichnung.regel')}: ${a.regel}` }),
      ]),
    ]))));
  }
  wurzel.append(h('p', { class: g.leer ? 'leer' : 'stand', text: t('auszeichnung.stand', { erfuellt: g.auszeichnungen.length, geprueft: g.geprueft }) }));
}

export const BAUPLAN = {
  name: 'auszeichnungen',
  titel: 'Auszeichnungen nach offengelegter Regel',
  titelEn: TITEL_EN.auszeichnungen,
  endpunkt: 'Kennzahlen aus /aggregations oder /competence-levels, Regeln von außen',
  endpunktEn: ENDPUNKT_EN.auszeichnungen,
  standard: STANDARD,
  ereignisse: ['auszeichnung-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const AuszeichnungenElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
