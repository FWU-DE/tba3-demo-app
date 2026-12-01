// Aufgaben-Heatmap als Custom Element — ein Raster aus Knöpfen, kein Bild.
//
// Erfunden für die Bibliothek. Bewusst HTML statt SVG: jede Zelle ist ein
// Knopf, also mit Tabulator erreichbar und vorlesbar. Ein SVG-Raster sieht
// gleich aus und ist für eine Tastatur eine einzige Fläche.
//
//   el.addEventListener('zelle-gewaehlt', (e) => e.detail);
//   el.addEventListener('auswahl-geaendert', (e) => e.detail); // { auswahl, zuletzt }, mit auswaehlbar

import { STANDARD, ZUSTAENDE, raster, zustandFarbe } from '../kern/aufgaben-heatmap.js';
import { auswahlUmschalten } from '../kern/schueler-tabelle.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { TITEL_EN } from '../kern/texte.js';

const STIL = `
table { border-collapse: separate; border-spacing: 2px; font-variant-numeric: tabular-nums; }
caption { text-align: left; padding-bottom: var(--tba3-_abstand); }
th { font-weight: 600; font-size: 0.9em; color: var(--tba3-_farbe-text-gedaempft); }
th.spalte { writing-mode: vertical-rl; transform: rotate(180deg); padding: 0 2px;
  height: 64px; white-space: nowrap; text-align: left; }
th.zeile { text-align: left; padding-right: var(--tba3-_abstand); white-space: nowrap;
  color: var(--tba3-_farbe-text); }

.zelle {
  all: unset; cursor: pointer; display: block;
  width: 38px; height: 34px; border-radius: 3px;
  text-align: center; line-height: 34px; font-size: 0.85em;
  color: var(--tba3-_farbe-text);
}
.zelle:hover { outline: 2px solid var(--tba3-_farbe-text); outline-offset: -2px; }
.zelle.leer { color: var(--tba3-_farbe-text-gedaempft); cursor: default; }

.skala { display: flex; align-items: center; gap: var(--tba3-_abstand);
  margin-top: var(--tba3-_abstand); font-size: 0.9em; color: var(--tba3-_farbe-text-gedaempft); }
.verlauf { display: flex; }
.verlauf i { width: 18px; height: 10px; display: block; }

.leer-tafel {
  padding: calc(var(--tba3-_abstand) * 3); text-align: center;
  color: var(--tba3-_farbe-text-gedaempft);
  border: 1px dashed var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius);
}
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = raster(zustand);

  if (!g.zeilen.length || !g.spalten.length) {
    wurzel.append(h('p', { class: 'leer-tafel', text: t('heatmap.leer') }));
    return;
  }

  const kopf = h('tr', {}, [
    h('th', { scope: 'col', 'aria-label': t('heatmap.aufgabe') }),
    ...g.spalten.map((sp) => h('th', { class: 'spalte', scope: 'col', text: sp.label })),
  ]);

  // Antwortmatrix: ein Zeichen und ein Wort je Zustand, nicht nur eine Farbe.
  const ZEICHEN = { richtig: '+', falsch: '−', unbearbeitet: '○' };
  const zellText = (zelle) => {
    if (zelle.leer) return '·';
    if (g.skala === 'zustand') return ZEICHEN[zelle.zustand];
    return String(Math.round(zelle.wert));
  };
  const zellTitel = (zeile, zelle) => {
    if (zelle.leer) return t('heatmap.ohne-wert', { zeile: zeile.label, spalte: zelle.spaltenLabel });
    if (g.skala === 'zustand') return `${zeile.label} · ${zelle.spaltenLabel}: ${t(`heatmap.${zelle.zustand}`)}`;
    return `${zeile.label} · ${zelle.spaltenLabel}: ${Math.round(zelle.wert)} %` +
      (zelle.erwartet === null ? '' : t('heatmap.erwartet', { soll: Math.round(zelle.erwartet) }));
  };

  const koerper = g.zeilen.map((zeile) =>
    h('tr', {}, [
      zustand.auswaehlbar
        ? h('th', { class: 'zeile', scope: 'row' }, [
            h('label', {}, [
              (() => {
                const kasten = h('input', {
                  type: 'checkbox',
                  'aria-label': t('heatmap.waehlen', { zeile: zeile.label }),
                  onchange: () => {
                    const auswahl = auswahlUmschalten(zustand.auswahl, zeile.id);
                    el.props = { auswahl };
                    el.melden('auswahl-geaendert', { auswahl, zuletzt: zeile.id });
                  },
                });
                kasten.checked = zeile.gewaehlt;
                return kasten;
              })(),
              ` ${zeile.label}`,
            ]),
          ])
        : h('th', { class: 'zeile', scope: 'row', text: zeile.label }),
      ...zeile.zellen.map((zelle) =>
        h('td', {}, [
          h('button', {
            class: `zelle${zelle.leer ? ' leer' : ''}`,
            type: 'button',
            disabled: zelle.leer,
            style: `background:${zelle.farbe}`,
            title: zellTitel(zeile, zelle),
            'aria-label': zellTitel(zeile, zelle),
            text: zellText(zelle),
            onclick: () => {
              if (!zelle.leer) el.melden('zelle-gewaehlt', { ...zelle, zeileLabel: zeile.label });
            },
          }),
        ]),
      ),
    ]),
  );

  const merkmalLegende = g.merkmale.length
    ? h('div', { class: 'skala' }, [
        h('span', { text: t('heatmap.richtig-nach') }),
        ...g.merkmale.map((mk) => h('span', { class: 'verlauf' }, [
          h('i', { style: `background:${mk.farbe};width:14px;height:14px;border-radius:3px` }),
          h('span', { text: ` ${mk.label}` }),
        ])),
      ])
    : null;

  const skala = g.skala === 'zustand' ? h('div', { class: 'skala' }, ZUSTAENDE.map((z) =>
    h('span', { class: 'verlauf' }, [
      h('i', { style: `background:${zustandFarbe(z)};width:14px;height:14px;border-radius:3px` }),
      h('span', { text: ` ${ZEICHEN[z]} ${t(`heatmap.${z}`)}` }),
    ]),
  )) : h('div', { class: 'skala' }, [
    h('span', { text: g.skala === 'wert' ? t('heatmap.niedrig') : t('heatmap.unter') }),
    h('span', { class: 'verlauf' },
      [-1, -0.5, 0, 0.5, 1].map((wert) =>
        h('i', {
          style: `background:color-mix(in srgb, ${wert >= 0 ? 'var(--tba3-_farbe-ueber)' : 'var(--tba3-_farbe-unter)'} ` +
            `${Math.round(Math.abs(wert) * 100)}%, var(--tba3-_farbe-flaeche))`,
        }),
      ),
    ),
    h('span', { text: g.skala === 'wert' ? t('heatmap.hoch') : t('heatmap.ueber') }),
  ]);

  wurzel.append(
    h('div', { class: 'scroll' }, [
      h('table', {}, [
        zustand.title ? h('caption', { text: zustand.title }) : null,
        h('thead', {}, [kopf]),
        h('tbody', {}, koerper),
      ]),
    ]),
    skala,
  );
  // Element.append schriebe ein null als Text „null“ hinein.
  if (merkmalLegende) wurzel.append(merkmalLegende);
}

export const BAUPLAN = {
  name: 'aufgaben-heatmap',
  titel: 'Aufgaben-Heatmap',
  titelEn: TITEL_EN['aufgaben-heatmap'],
  endpunkt: '/groups/{id}/items',
  standard: STANDARD,
  ereignisse: ['zelle-gewaehlt', 'auswahl-geaendert'],
  stil: STIL,
  aufbauen,
};

export const AufgabenHeatmapElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
