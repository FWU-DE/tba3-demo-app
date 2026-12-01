// Aufgabenbrowser als Custom Element: Suche und Stufe oben, darunter die
// Aufgaben mit „Ansehen“ und „Sammeln“. Die Suche filtert an Ort und Stelle,
// damit das Suchfeld beim Tippen nicht neu gezeichnet wird.
//
//   el.addEventListener('aufgabe-gewaehlt', (e) => e.detail);      // { id, titel }
//   el.addEventListener('sammlung-geaendert', (e) => e.detail);    // { id, gesammelt, sammlung }

import { STANDARD, aufgabenbrowser, passt, sammeln } from '../kern/aufgabenbrowser.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { AUSSEN_STIL, aussen } from './aussen.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.filter { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: var(--tba3-_abstand); }
input, select, button { font: inherit; }
input, select { padding: 4px 8px; border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); background: var(--tba3-_farbe-grund); color: var(--tba3-_farbe-text); }
input { flex: 1; min-width: 140px; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
li[hidden] { display: none; }
li { border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); padding: 6px var(--tba3-_abstand); display: grid; gap: 4px; }
.kopf { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; }
.name { font-weight: 600; }
.meta, .stand, .leer { font-size: 0.85em; color: var(--tba3-_farbe-text-gedaempft); }
.knoepfe { display: flex; gap: 6px; }
.knoepfe button { padding: 2px 10px; border-radius: var(--tba3-_radius); border: 1px solid var(--tba3-_farbe-linie); background: var(--tba3-_farbe-grund); color: var(--tba3-_farbe-text); cursor: pointer; }
.knoepfe button[aria-pressed="true"] { background: var(--tba3-_farbe-marke); color: var(--tba3-_farbe-text-invers); border-color: var(--tba3-_farbe-marke); }
${AUSSEN_STIL}
`;

const prozent = (w) => (w === null ? '' : `${Math.round(w)} %`);

function aufbauen(wurzel, zustand, el, t) {
  const g = aufgabenbrowser(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('browser.leer') }));
    wurzel.append(aussen(t, 'browser.aussen'));
    return;
  }
  const suche = h('input', { type: 'search', placeholder: t('browser.suche'), 'aria-label': t('browser.suche') });
  const stufe = h('select', { 'aria-label': t('browser.stufe') }, [
    h('option', { value: '', text: t('browser.alle-stufen') }),
    ...g.stufen.map((x) => h('option', { value: x, text: t('einzel.stufe', { stufe: x }) })),
  ]);
  const stand = h('p', { class: 'stand', role: 'status' });
  const zeilen = g.aufgaben.map((a) => h('li', {}, [
    h('div', { class: 'kopf' }, [
      h('span', { class: 'name', text: a.titel }),
      h('span', { class: 'meta', text: [a.id, a.bereich, a.stufe && t('einzel.stufe', { stufe: a.stufe }), prozent(a.loesungshaeufigkeit) && t('browser.geloest', { anteil: prozent(a.loesungshaeufigkeit) })].filter(Boolean).join(' · ') }),
    ]),
    a.text ? h('span', { text: a.text.length > 160 ? `${a.text.slice(0, 157)}…` : a.text }) : null,
    h('div', { class: 'knoepfe' }, [
      h('button', { type: 'button', text: t('browser.ansehen'), onclick: () => el.melden('aufgabe-gewaehlt', { id: a.id, titel: a.titel }) }),
      h('button', {
        type: 'button', 'aria-pressed': a.gesammelt ? 'true' : 'false', text: a.gesammelt ? t('browser.gesammelt') : t('browser.sammeln'),
        onclick: () => {
          const sammlung = sammeln(zustand.sammlung, a.id);
          el.props = { sammlung };
          el.melden('sammlung-geaendert', { id: a.id, gesammelt: !a.gesammelt, sammlung });
        },
      }),
    ]),
  ]));
  const filtern = () => {
    let sichtbar = 0;
    g.aufgaben.forEach((a, i) => {
      const ja = passt(a, suche.value, stufe.value);
      zeilen[i].hidden = !ja;
      if (ja) sichtbar += 1;
    });
    stand.textContent = t('browser.stand', { sichtbar, gesamt: g.aufgaben.length, gesammelt: g.gesammelt });
  };
  suche.addEventListener('input', filtern);
  stufe.addEventListener('change', filtern);
  wurzel.append(h('div', { class: 'filter' }, [suche, stufe]), stand, h('ul', {}, zeilen));
  filtern();
  wurzel.append(aussen(t, 'browser.aussen'));
}

export const BAUPLAN = {
  name: 'aufgabenbrowser',
  titel: 'Aufgabenbrowser',
  titelEn: TITEL_EN.aufgabenbrowser,
  endpunkt: 'Aufgabenkatalog mit Inhalt von außen, Lösungshäufigkeit aus /items',
  endpunktEn: ENDPUNKT_EN.aufgabenbrowser,
  standard: STANDARD,
  ereignisse: ['aufgabe-gewaehlt', 'sammlung-geaendert'],
  stil: STIL,
  aufbauen,
};

export const AufgabenbrowserElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
