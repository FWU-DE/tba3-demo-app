// Materialanbindung als Custom Element: der Befund oben, darunter die
// passenden Materialien mit dem Grund, warum sie passen.
//
//   el.addEventListener('material-gewaehlt', (e) => e.detail); // { id, titel, link }

import { STANDARD, materialanbindung } from '../kern/materialanbindung.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { AUSSEN_STIL, aussen } from './aussen.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.befund { background: var(--tba3-_farbe-flaeche); border-radius: var(--tba3-_radius); padding: calc(var(--tba3-_abstand) * 0.75) var(--tba3-_abstand); margin-bottom: var(--tba3-_abstand); }
.liste { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.material { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: grid; gap: 2px; border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); padding: 6px var(--tba3-_abstand); }
.material:hover, .material:focus-visible { background: var(--tba3-_farbe-hervorhebung); outline: 2px solid var(--tba3-_farbe-fokus); }
.name { font-weight: 600; color: var(--tba3-_farbe-marke); }
.art, .grund, .weitere, .leer { font-size: 0.85em; color: var(--tba3-_farbe-text-gedaempft); }
${AUSSEN_STIL}
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = materialanbindung(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.befund) wurzel.append(h('div', { class: 'befund', text: g.befund }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('material.leer') }));
  } else {
    wurzel.append(h('ul', { class: 'liste' }, g.materialien.map((m) => h('li', {}, [
      h('button', {
        class: 'material', type: 'button',
        onclick: () => el.melden('material-gewaehlt', { id: m.id, titel: m.titel, link: m.link }),
      }, [
        h('span', { class: 'name', text: m.titel }),
        m.art ? h('span', { class: 'art', text: m.art }) : null,
        m.beschreibung ? h('span', { text: m.beschreibung }) : null,
        m.gruende.length ? h('span', { class: 'grund', text: t('material.passt', { gruende: m.gruende.map((x) => t(`material.grund.${x}`)).join(', ') }) }) : null,
      ]),
    ]))));
    if (g.weitere) wurzel.append(h('p', { class: 'weitere', text: t('material.weitere', { anzahl: g.weitere }) }));
  }
  wurzel.append(aussen(t, 'material.aussen'));
}

export const BAUPLAN = {
  name: 'materialanbindung',
  titel: 'Materialanbindung',
  titelEn: TITEL_EN.materialanbindung,
  endpunkt: '/materials (Entwurf), Anfrage aus Fach, Stufe und Bereich',
  endpunktEn: ENDPUNKT_EN.materialanbindung,
  standard: STANDARD,
  ereignisse: ['material-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const MaterialanbindungElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
