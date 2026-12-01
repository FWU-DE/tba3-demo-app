// Homogenität der Lerngruppe als Custom Element.
//
// Aus dem Klassenbericht Mathematik des kompetenztest.de herausgezogen: eine
// Marke je Gruppe auf der Strecke von „eher homogen“ bis „eher heterogen“.
//
//   el.addEventListener('gruppe-gewaehlt', (e) => e.detail);

import { STANDARD, homogenitaet } from '../kern/homogenitaet.js';
import { elementKlasse } from './baustein-element.js';
import { h, s } from './svg.js';
import { TITEL_EN } from '../kern/texte.js';

const STIL = `
svg { display: block; max-width: 100%; height: auto; overflow: visible; }
.titel { font-weight: 600; margin-bottom: 6px; }
.strecke { stroke: var(--tba3-_farbe-linie); stroke-width: 6; stroke-linecap: round; }
.strich { stroke: var(--tba3-_farbe-raster); }
.strich-text, .ende { fill: var(--tba3-_farbe-text-gedaempft); font-size: 11px; }
.zeile { cursor: pointer; outline: none; }
.zeile:hover .hinter, .zeile:focus-visible .hinter { fill: var(--tba3-_farbe-hervorhebung); }
.hinter { fill: transparent; }
.label { fill: var(--tba3-_farbe-text); font-size: 12px; }
.marke { fill: var(--tba3-_farbe-grund); stroke: var(--tba3-_farbe-text-gedaempft); stroke-width: 2; }
.haupt .marke { fill: var(--tba3-_farbe-marke); stroke: var(--tba3-_farbe-marke); }
.haupt .label { font-weight: 600; }
.wert { fill: var(--tba3-_farbe-text-gedaempft); font-size: 11px; font-variant-numeric: tabular-nums; }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = homogenitaet(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('homogenitaet.leer') }));
    return;
  }
  const m = g.masse;
  const svg = s('svg', {
    viewBox: `0 0 ${g.breite} ${g.hoehe}`, width: g.breite, height: g.hoehe,
    role: 'img', 'aria-label': g.titel || t('homogenitaet.aria'),
  });

  // Die Enden beschriften die Strecke in Worten, nicht in Zahlen.
  svg.append(
    s('text', { class: 'ende', x: m.labelBreite, y: m.oben - 14, 'text-anchor': 'start', text: t('homogenitaet.homogen') }),
    s('text', { class: 'ende', x: m.labelBreite + m.strecke, y: m.oben - 14, 'text-anchor': 'end', text: t('homogenitaet.heterogen') }),
  );
  for (const strich of g.striche) {
    svg.append(
      s('line', { class: 'strich', x1: strich.x, y1: m.oben - 6, x2: strich.x, y2: g.hoehe - m.unten + 4 }),
      s('text', { class: 'strich-text', x: strich.x, y: g.hoehe - m.unten + 18, 'text-anchor': 'middle', text: String(strich.wert).replace('.', ',') }),
    );
  }

  for (const z of g.zeilen) {
    const melden = () => el.melden('gruppe-gewaehlt', { id: z.id, label: z.label, streuung: z.streuung, anteil: z.anteil });
    const gruppe = s('g', {
      class: `zeile${z.haupt ? ' haupt' : ''}`, tabindex: 0, role: 'button',
      'aria-label': t('homogenitaet.zeile', { label: z.label, streuung: z.streuungText }),
    });
    gruppe.addEventListener('click', melden);
    gruppe.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); melden(); } });
    gruppe.append(
      s('rect', { class: 'hinter', x: 0, y: z.y - m.zeile / 2, width: g.breite, height: m.zeile }),
      s('text', { class: 'label', x: 4, y: z.y, 'dominant-baseline': 'central', text: z.label }),
      s('line', { class: 'strecke', x1: m.labelBreite, y1: z.y, x2: m.labelBreite + m.strecke, y2: z.y }),
      s('circle', { class: 'marke', cx: z.x, cy: z.y, r: m.radius }),
      s('text', {
        class: 'wert', x: m.labelBreite + m.strecke + 12, y: z.y, 'dominant-baseline': 'central',
        text: `${z.ueberMaximum ? '>' : ''}${z.streuungText}`,
      }),
    );
    svg.append(gruppe);
  }
  wurzel.append(svg);
}

export const BAUPLAN = {
  name: 'homogenitaet',
  titel: 'Homogenität der Lerngruppe',
  titelEn: TITEL_EN.homogenitaet,
  endpunkt: '/groups/{id}/aggregations',
  standard: STANDARD,
  ereignisse: ['gruppe-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const HomogenitaetElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
