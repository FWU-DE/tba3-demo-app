// Gebietskarte als Custom Element: die Schulen als Punkte nach ihrer Lage,
// gefärbt nach dem Wert, daneben dieselben Schulen als Liste mit Suche. Ein
// Treffer in der Suche hebt den Punkt hervor; Punkt und Zeile wählen dieselbe
// Schule. Ohne Kartenkacheln, also ohne Anfrage an fremde Server.
//
//   el.addEventListener('schule-gewaehlt', (e) => e.detail); // { id, name, wert }

import { STANDARD, gebietskarte, passt } from '../kern/gebietskarte.js';
import { elementKlasse } from './baustein-element.js';
import { h, s } from './svg.js';
import { AUSSEN_STIL, aussen } from './aussen.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const FARBE = ['var(--tba3-_stufe-1)', 'var(--tba3-_stufe-3)', 'var(--tba3-_stufe-5)'];
const GROESSE = 300;

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.flaeche { display: grid; grid-template-columns: minmax(200px, 1fr) minmax(180px, 1fr); gap: var(--tba3-_abstand); align-items: start; }
@media (max-width: 520px) { .flaeche { grid-template-columns: 1fr; } }
svg { width: 100%; height: auto; background: var(--tba3-_farbe-flaeche); border-radius: var(--tba3-_radius); }
circle { stroke: var(--tba3-_farbe-grund); stroke-width: 1.5; cursor: pointer; }
circle.ohne { fill: var(--tba3-_farbe-text-gedaempft); }
circle.blass { opacity: 0.2; }
circle:focus-visible { outline: none; stroke: var(--tba3-_farbe-fokus); stroke-width: 3; }
input { font: inherit; width: 100%; box-sizing: border-box; padding: 4px 8px; border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); background: var(--tba3-_farbe-grund); color: var(--tba3-_farbe-text); }
ul { list-style: none; margin: 6px 0 0; padding: 0; max-height: 260px; overflow: auto; }
li[hidden] { display: none; }
li button { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: flex; justify-content: space-between; gap: 8px; padding: 3px 4px; border-radius: 4px; }
li button:hover, li button:focus-visible { background: var(--tba3-_farbe-hervorhebung); }
.wert { font-variant-numeric: tabular-nums; color: var(--tba3-_farbe-text-gedaempft); }
.legende, .ohne-ort, .leer { font-size: 0.8em; color: var(--tba3-_farbe-text-gedaempft); margin: 4px 0 0; }
${AUSSEN_STIL}
`;

const zahlText = (w) => (w === null ? '–' : String(Math.round(w * 10) / 10).replace('.', ','));

function aufbauen(wurzel, zustand, el, t) {
  const g = gebietskarte(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('karte.leer') }));
    wurzel.append(aussen(t, 'karte.aussen'));
    return;
  }
  const waehlen = (sch) => el.melden('schule-gewaehlt', { id: sch.id, name: sch.name, wert: sch.wert });
  const punkte = g.schulen.map((sch) => {
    const c = s('circle', {
      cx: 12 + sch.x * (GROESSE - 24), cy: 12 + sch.y * (GROESSE - 24), r: 7,
      class: sch.klasse === null ? 'ohne' : null, fill: sch.klasse === null ? null : FARBE[sch.klasse],
      tabindex: 0, role: 'button', 'aria-label': `${sch.name}: ${zahlText(sch.wert)}`,
    }, [s('title', { text: `${sch.name}: ${zahlText(sch.wert)}` })]);
    c.addEventListener('click', () => waehlen(sch));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); waehlen(sch); } });
    return c;
  });
  const zeilen = g.schulen.map((sch) => h('li', {}, [
    h('button', { type: 'button', onclick: () => waehlen(sch) }, [h('span', { text: sch.name }), h('span', { class: 'wert', text: zahlText(sch.wert) })]),
  ]));
  const suche = h('input', { type: 'search', placeholder: t('karte.suche'), 'aria-label': t('karte.suche') });
  suche.addEventListener('input', () => {
    g.schulen.forEach((sch, i) => {
      const ja = passt(sch, suche.value);
      zeilen[i].hidden = !ja;
      punkte[i].classList.toggle('blass', !ja);
    });
  });
  wurzel.append(h('div', { class: 'flaeche' }, [
    s('svg', { viewBox: `0 0 ${GROESSE} ${GROESSE}`, role: 'group', 'aria-label': t('karte.aria') }, punkte),
    h('div', {}, [suche, h('ul', {}, zeilen)]),
  ]));
  if (g.kennzahl) wurzel.append(h('p', { class: 'legende', text: t('karte.legende', { kennzahl: g.kennzahl }) }));
  if (g.ohneOrt) wurzel.append(h('p', { class: 'ohne-ort', text: t('karte.ohne-ort', { anzahl: g.ohneOrt }) }));
  wurzel.append(aussen(t, 'karte.aussen'));
}

export const BAUPLAN = {
  name: 'gebietskarte',
  titel: 'Gebietskarte',
  titelEn: TITEL_EN.gebietskarte,
  endpunkt: 'Werte je Schule aus /schools/{id}/…, Ortsangaben von außen (nicht in der Schnittstelle)',
  endpunktEn: ENDPUNKT_EN.gebietskarte,
  standard: STANDARD,
  ereignisse: ['schule-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const GebietskarteElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
