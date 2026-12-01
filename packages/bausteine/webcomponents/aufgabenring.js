// Aufgabenring je Leitidee als Custom Element.
//
// Aus der Mathematik-Rückmeldung des zepf: ein Ring je Leitidee, ein Segment
// je Teilaufgabe, darunter die auffälligen Teilaufgaben als Liste.
//
//   el.addEventListener('aufgabe-gewaehlt', (e) => e.detail);
//   el.addEventListener('ring-gewaehlt', (e) => e.detail);

import { STANDARD, ringe } from '../kern/aufgabenring.js';
import { farbe } from '../kern/aufgaben-heatmap.js';
import { elementKlasse } from './baustein-element.js';
import { h, s } from './svg.js';
import { TITEL_EN } from '../kern/texte.js';

const STIL = `
svg { display: block; max-width: 100%; height: auto; overflow: visible; }
.titel { font-weight: 600; margin-bottom: 6px; }
.segment { cursor: pointer; stroke: var(--tba3-_farbe-grund); stroke-width: 1; outline: none; }
.segment:hover, .segment:focus-visible { stroke: var(--tba3-_farbe-text); stroke-width: 2; }
.segment.auffaellig { stroke: var(--tba3-_farbe-unter); stroke-width: 2; }
.mitte { font-size: 20px; font-weight: 700; fill: var(--tba3-_farbe-text); font-variant-numeric: tabular-nums; }
.ring-name { font-size: 12px; font-weight: 600; fill: var(--tba3-_farbe-text); cursor: pointer; }
.ring-name:hover, .ring-name:focus-visible { fill: var(--tba3-_farbe-marke); outline: none; }
.liste { margin: var(--tba3-_abstand) 0 0; font-size: 0.9em; color: var(--tba3-_farbe-text); }
.liste dt { font-weight: 600; margin-top: 4px; }
.liste dd { margin: 0 0 0 1em; color: var(--tba3-_farbe-text-gedaempft); }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = ringe(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('ring.leer') }));
    return;
  }
  const m = g.masse;
  const svg = s('svg', {
    viewBox: `0 0 ${g.breite} ${g.hoehe}`, width: g.breite, height: g.hoehe,
    role: 'group', 'aria-label': g.titel || t('ring.aria'),
  });

  for (const ring of g.ringe) {
    for (const seg of ring.segmente) {
      const beschreibung = t('ring.aufgabe', { ring: ring.label, aufgabe: seg.label, wert: Math.round(seg.wert) })
        + (seg.erwartet === null ? '' : t('ring.erwartet', { soll: Math.round(seg.erwartet) }))
        + (seg.auffaellig ? `, ${t('ring.auffaellig')}` : '');
      const pfad = s('path', {
        class: `segment${seg.auffaellig ? ' auffaellig' : ''}`, d: seg.pfad,
        fill: seg.ausschlag === null
          ? `color-mix(in srgb, var(--tba3-_farbe-marke) ${Math.round(seg.wert)}%, var(--tba3-_farbe-flaeche))`
          : farbe(seg.ausschlag),
        tabindex: 0, role: 'button', 'aria-label': beschreibung,
      }, [s('title', { text: beschreibung })]);
      const melden = () => el.melden('aufgabe-gewaehlt', { ring: ring.id, ...seg, pfad: undefined });
      pfad.addEventListener('click', melden);
      pfad.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); melden(); } });
      svg.append(pfad);
    }
    const name = s('text', {
      class: 'ring-name', x: ring.cx, y: ring.cy + m.radius + 20, 'text-anchor': 'middle',
      tabindex: 0, role: 'button', text: ring.label,
    });
    const ringMelden = () => el.melden('ring-gewaehlt', { id: ring.id, label: ring.label, mittel: ring.mittel });
    name.addEventListener('click', ringMelden);
    name.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ringMelden(); } });
    svg.append(
      s('text', { class: 'mitte', x: ring.cx, y: ring.cy, 'text-anchor': 'middle', 'dominant-baseline': 'central', text: `${ring.mittel} %` }),
      name,
    );
  }
  wurzel.append(svg);

  const auffaellig = g.ringe.filter((r) => r.auffaellig.length);
  if (auffaellig.length) {
    wurzel.append(h('dl', { class: 'liste', 'aria-label': t('ring.liste') }, auffaellig.flatMap((r) => [
      h('dt', { text: `${r.label} (${r.mittel} %)` }),
      ...r.auffaellig.map((a) => h('dd', { text: t('ring.zeile', { aufgabe: a.label, wert: Math.round(a.wert) }) })),
    ])));
  }
}

export const BAUPLAN = {
  name: 'aufgabenring',
  titel: 'Aufgabenring je Leitidee',
  titelEn: TITEL_EN.aufgabenring,
  endpunkt: '/groups/{id}/items',
  standard: STANDARD,
  ereignisse: ['aufgabe-gewaehlt', 'ring-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const AufgabenringElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
