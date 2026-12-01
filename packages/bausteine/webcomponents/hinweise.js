// Hinweise nach offengelegten Regeln als Custom Element: Karten, sortiert
// nach Priorität, je mit Text, Impuls und der Regel, die ihn ausgelöst hat.
//
//   el.addEventListener('hinweis-gewaehlt', (e) => e.detail);

import { STANDARD, hinweise } from '../kern/hinweise.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.liste { display: grid; gap: var(--tba3-_abstand); list-style: none; margin: 0; padding: 0; }
.karte {
  border: 1px solid var(--tba3-_farbe-linie); border-left-width: 5px;
  border-radius: var(--tba3-_radius); padding: calc(var(--tba3-_abstand) * 0.75) var(--tba3-_abstand);
  background: var(--tba3-_farbe-grund); cursor: pointer; display: grid; gap: 4px; outline: none;
}
.karte:hover, .karte:focus-visible { background: var(--tba3-_farbe-hervorhebung); }
.karte.hoch { border-left-color: var(--tba3-_farbe-unter); }
.karte.mittel { border-left-color: var(--tba3-_stufe-3); }
.karte.niedrig { border-left-color: var(--tba3-_farbe-text-gedaempft); }
.karte.ruhig { opacity: 0.6; }
.kopf { display: flex; gap: var(--tba3-_abstand); align-items: baseline; }
.prio { font-size: 0.75em; text-transform: uppercase; letter-spacing: .04em; color: var(--tba3-_farbe-text-gedaempft); }
.text { color: var(--tba3-_farbe-text); }
.impuls { color: var(--tba3-_farbe-text); font-style: italic; }
.regel { font-family: var(--tba3-_schrift-mono); font-size: 0.8em; color: var(--tba3-_farbe-text-gedaempft); }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = hinweise(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('hinweise.leer') }));
    return;
  }
  wurzel.append(h('ul', { class: 'liste' }, g.hinweise.map((hw) => {
    const r = hw.regel;
    const regelText = `${r.kennzahl}${r.bezug ? ` − ${r.bezug}` : ''} = ${r.istText} ${r.vergleich} ${r.wert}`;
    const melden = () => el.melden('hinweis-gewaehlt', { id: hw.id, prioritaet: hw.prioritaet, ausgeloest: hw.ausgeloest, text: hw.text });
    return h('li', {
      class: `karte ${hw.prioritaet}${hw.ausgeloest ? '' : ' ruhig'}`, tabindex: '0', role: 'button',
      onclick: melden,
      onkeydown: (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); melden(); } },
    }, [
      h('div', { class: 'kopf' }, [
        h('span', { class: 'prio', text: `${t(`hinweise.${hw.prioritaet}`)}${hw.ausgeloest ? '' : ` · ${t('hinweise.ruhig')}`}` }),
      ]),
      h('div', { class: 'text', text: hw.text }),
      hw.impuls ? h('div', { class: 'impuls', text: hw.impuls }) : null,
      h('div', { class: 'regel', text: `${t('hinweise.regel')}: ${regelText}` }),
    ]);
  })));
}

export const BAUPLAN = {
  name: 'hinweise',
  titel: 'Hinweise nach offengelegten Regeln',
  titelEn: TITEL_EN.hinweise,
  endpunkt: 'Kennzahlen aus /competence-levels oder /aggregations, Regeln von außen',
  endpunktEn: ENDPUNKT_EN.hinweise,
  standard: STANDARD,
  ereignisse: ['hinweis-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const HinweiseElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
