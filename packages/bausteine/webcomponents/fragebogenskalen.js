// Fragebogenskalen als Custom Element: je Skala ein Block, je Gruppe ein
// Boxplot auf der Antwortskala (Spannweite, mittlere Hälfte, Median).
//
//   el.addEventListener('skala-gewaehlt', (e) => e.detail); // { id, label }

import { STANDARD, fragebogenskalen } from '../kern/fragebogenskalen.js';
import { elementKlasse } from './baustein-element.js';
import { h, s } from './svg.js';
import { AUSSEN_STIL, aussen } from './aussen.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const BREITE = 480;
const LINKS = 110;
const RECHTS = 16;
const ZEILE = 22;

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.skala { all: unset; cursor: pointer; display: block; font-weight: 600; margin: var(--tba3-_abstand) 0 2px; }
.skala:focus-visible { outline: 2px solid var(--tba3-_farbe-fokus); }
svg { width: 100%; height: auto; display: block; }
text { fill: var(--tba3-_farbe-text); font-size: 12px; }
.achse text { fill: var(--tba3-_farbe-text-gedaempft); font-size: 11px; }
.raster { stroke: var(--tba3-_farbe-raster); }
.spanne { stroke: var(--tba3-_farbe-text-gedaempft); }
.box { fill: var(--tba3-_stufe-3); stroke: var(--tba3-_farbe-text-gedaempft); }
.median { stroke: var(--tba3-_farbe-text); stroke-width: 2; }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
${AUSSEN_STIL}
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = fragebogenskalen(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('fragebogen.leer') }));
    wurzel.append(aussen(t, 'fragebogen.aussen'));
    return;
  }
  const x = (anteil) => LINKS + anteil * (BREITE - LINKS - RECHTS);
  const { min, max } = g.antworten;
  const marken = [];
  for (let w = Math.ceil(min); w <= Math.floor(max); w += 1) marken.push(w);
  for (const z of g.zeilen) {
    wurzel.append(h('button', {
      class: 'skala', type: 'button', text: z.label,
      onclick: () => el.melden('skala-gewaehlt', { id: z.id, label: z.label }),
    }));
    const hoehe = z.boxen.length * ZEILE + 20;
    wurzel.append(s('svg', { viewBox: `0 0 ${BREITE} ${hoehe}`, role: 'img', 'aria-label': t('fragebogen.aria', { skala: z.label }) }, [
      s('g', { class: 'achse' }, marken.map((w) => {
        const px = x((w - min) / (max - min));
        return [s('line', { class: 'raster', x1: px, x2: px, y1: 0, y2: hoehe - 16 }), s('text', { x: px, y: hoehe - 3, 'text-anchor': 'middle', text: String(w) })];
      })),
      z.boxen.map((b, i) => {
        const y = i * ZEILE + 11;
        return s('g', {}, [
          s('title', { text: t('fragebogen.box', { gruppe: b.gruppe, median: String(b.median).replace('.', ','), q1: String(b.q1).replace('.', ','), q3: String(b.q3).replace('.', ',') }) }),
          s('text', { x: LINKS - 8, y: y + 4, 'text-anchor': 'end', text: b.gruppe }),
          s('line', { class: 'spanne', x1: x(b.lage.min), x2: x(b.lage.max), y1: y, y2: y }),
          s('rect', { class: 'box', x: x(b.lage.q1), y: y - 7, width: Math.max(1, x(b.lage.q3) - x(b.lage.q1)), height: 14, rx: 2 }),
          s('line', { class: 'median', x1: x(b.lage.median), x2: x(b.lage.median), y1: y - 7, y2: y + 7 }),
        ]);
      }),
    ]));
  }
  if (g.antworten.unten || g.antworten.oben) {
    wurzel.append(h('p', { class: 'aussen', style: 'border:0;padding:0', text: `${min} = ${g.antworten.unten} · ${max} = ${g.antworten.oben}` }));
  }
  wurzel.append(aussen(t, 'fragebogen.aussen'));
}

export const BAUPLAN = {
  name: 'fragebogenskalen',
  titel: 'Fragebogenskalen neben dem Testergebnis',
  titelEn: TITEL_EN.fragebogenskalen,
  endpunkt: 'Fragebogendaten von außen (nicht Teil der Schnittstelle)',
  endpunktEn: ENDPUNKT_EN.fragebogenskalen,
  standard: STANDARD,
  ereignisse: ['skala-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const FragebogenskalenElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
