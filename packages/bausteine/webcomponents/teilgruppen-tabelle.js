// Tabelle der Teilgruppen als Custom Element: feste Zeilen oben, sortierbare
// Teilgruppen darunter, Kennzahl-Menü, Abstand zum Vergleich.
//
//   el.addEventListener('gruppe-gewaehlt', (e) => e.detail);
//   el.addEventListener('sortiert', (e) => e.detail);          // { sortierung, richtung }
//   el.addEventListener('kennzahl-gewaehlt', (e) => e.detail); // { id }

import { STANDARD, tabelle } from '../kern/teilgruppen-tabelle.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: 6px; }
.menue { display: block; margin-bottom: 6px; font-size: 0.9em; color: var(--tba3-_farbe-text-gedaempft); }
.kennzahl { font: inherit; color: var(--tba3-_farbe-text); }
table { border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; }
th, td { padding: 4px 8px; border-bottom: 1px solid var(--tba3-_farbe-linie); text-align: left; }
td.zahl, th.zahl { text-align: right; }
th button { all: unset; cursor: pointer; font-weight: 600; }
th button:focus-visible { outline: 2px solid var(--tba3-_farbe-fokus); }
tr.fest td { background: var(--tba3-_farbe-flaeche); font-weight: 600; }
tr.zeile { cursor: pointer; }
tr.zeile:hover td, tr.zeile:focus-visible td { background: var(--tba3-_farbe-hervorhebung); outline: none; }
.guenstig { color: var(--tba3-_farbe-ueber); font-weight: 600; }
.unguenstig { color: var(--tba3-_farbe-unter); font-weight: 600; }
.im-rahmen { color: var(--tba3-_farbe-text-gedaempft); }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = tabelle(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('teilgruppen.leer') }));
    return;
  }
  if (g.kennzahlen.length > 1) {
    const menue = h('select', {
      class: 'kennzahl', 'aria-label': t('abweichung.kennzahl'),
      onchange: (ev) => {
        const id = g.kennzahlen[ev.target.selectedIndex]?.id;
        el.props = { kennzahl: id };
        el.melden('kennzahl-gewaehlt', { id });
      },
    }, g.kennzahlen.map((k) => h('option', { text: k.label })));
    menue.selectedIndex = Math.max(0, g.kennzahlen.findIndex((k) => k.aktiv));
    wurzel.append(h('label', { class: 'menue' }, [`${t('abweichung.kennzahl')}: `, menue]));
  }

  const kopf = (schluessel, text, zahlSpalte) => {
    const aktiv = g.sortierung === schluessel;
    return h('th', {
      class: zahlSpalte ? 'zahl' : '', scope: 'col',
      'aria-sort': aktiv ? (g.richtung === 'auf' ? 'ascending' : 'descending') : 'none',
    }, [h('button', {
      type: 'button', text: `${text}${aktiv ? (g.richtung === 'auf' ? ' ▲' : ' ▼') : ''}`,
      onclick: () => {
        // Namen zuerst A–Z, Zahlen zuerst die größten.
        const erste = schluessel === 'label' ? 'auf' : 'ab';
        const richtung = aktiv ? (g.richtung === 'ab' ? 'auf' : 'ab') : erste;
        el.props = { sortierung: schluessel, richtung };
        el.melden('sortiert', { sortierung: schluessel, richtung });
      },
    })]);
  };

  const zeileHtml = (z) => {
    const melden = () => el.melden('gruppe-gewaehlt', { id: z.id, label: z.label, wert: z.wert, abstand: z.abstand, fest: z.fest });
    return h('tr', {
      class: z.fest ? 'fest' : 'zeile', tabindex: z.fest ? undefined : '0',
      onclick: z.fest ? undefined : melden,
      onkeydown: z.fest ? undefined : (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); melden(); } },
    }, [
      h('td', { text: z.label }),
      h('td', { class: 'zahl', text: z.n === null ? '' : String(z.n) }),
      h('td', { class: 'zahl', text: z.wertText }),
      h('td', {
        class: `zahl ${z.wertung ?? ''}`, text: z.abstandText,
        'aria-label': z.wertung ? `${z.abstandText}, ${t(`abweichung.${z.wertung}`)}` : undefined,
      }),
    ]);
  };

  wurzel.append(h('div', { class: 'scroll' }, [h('table', {}, [
    h('thead', {}, [h('tr', {}, [
      kopf('label', t('teilgruppen.gruppe'), false),
      h('th', { class: 'zahl', scope: 'col', text: 'n' }),
      kopf('wert', g.kennzahl.label, true),
      kopf('abstand', g.bezug ? t('teilgruppen.abstand', { bezug: g.bezug.label }) : t('teilgruppen.abstand-kurz'), true),
    ])]),
    h('tbody', {}, [...g.oben.map(zeileHtml), ...g.zeilen.map(zeileHtml)]),
  ])]));
}

export const BAUPLAN = {
  name: 'teilgruppen-tabelle',
  titel: 'Tabelle der Teilgruppen',
  titelEn: TITEL_EN['teilgruppen-tabelle'],
  endpunkt: '/schools/{id}/competence-levels?type=group · /states/{id}/competence-levels?type=school',
  standard: STANDARD,
  ereignisse: ['gruppe-gewaehlt', 'sortiert', 'kennzahl-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const TeilgruppenTabelleElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
