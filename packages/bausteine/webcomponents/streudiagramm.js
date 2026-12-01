// Streudiagramm als Custom Element — Punkte mit Überlagerung.
//
// Der Baustein, an dem der Tooltip hängt. Er liegt bewusst **außerhalb** des
// SVG: ein Tooltip im SVG wird am Rand des viewBox abgeschnitten, und genau
// daran ist die Katalog-Ansicht hängen geblieben. Hier ist das SVG in einem
// positionierten Behälter, und die Überlagerung ist ein HTML-Knoten darüber.
//
//   el.addEventListener('punkt-gewaehlt', (e) => e.detail);
//   el.addEventListener('punkt-betreten', (e) => e.detail);
//   el.addEventListener('auswahl-geaendert', (e) => e.detail); // { auswahl }, mit auswahlRahmen

import { MASSE, STANDARD, geometrie, imRahmen } from '../kern/streudiagramm.js';
import { stufenFlaeche, stufenSchrift } from '../kern/thema.js';
import { elementKlasse } from './baustein-element.js';
import { h, s } from './svg.js';
import { TITEL_EN } from '../kern/texte.js';

const STIL = `
.buehne { position: relative; }
.punkt { cursor: pointer; }
.punkt circle { transition: r 90ms ease; }
.punkt:hover circle, .punkt:focus-visible circle { stroke: var(--tba3-_farbe-text); stroke-width: 2; }
.initialen { font-size: 10px; font-weight: 700; pointer-events: none; }

.hinweis {
  position: absolute; z-index: 2; pointer-events: none;
  transform: translate(-50%, -115%);
  background: var(--tba3-_farbe-grund);
  color: var(--tba3-_farbe-text);
  border: 1px solid var(--tba3-_farbe-linie);
  border-radius: var(--tba3-_radius);
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.18);
  padding: calc(var(--tba3-_abstand) * 0.75) var(--tba3-_abstand);
  font-size: 0.9em; min-width: 140px;
}
.hinweis .name { font-weight: 600; margin-bottom: 4px; }
.hinweis dl { margin: 0; display: grid; grid-template-columns: 1fr auto; gap: 2px var(--tba3-_abstand); }
.hinweis dt { color: var(--tba3-_farbe-text-gedaempft); }
.hinweis dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }

.achse { stroke: var(--tba3-_farbe-linie); }
.raster { stroke: var(--tba3-_farbe-linie); stroke-dasharray: 3 3; opacity: 0.6; }
.achsenschrift { font-size: 11px; fill: var(--tba3-_farbe-text-gedaempft); }
.mittelwert { stroke: var(--tba3-_farbe-marke); stroke-dasharray: 5 4; }
.schwelle { stroke: var(--tba3-_farbe-text-gedaempft); stroke-dasharray: 2 4; }
.rahmen { fill: color-mix(in srgb, var(--tba3-_farbe-marke) 12%, transparent); stroke: var(--tba3-_farbe-marke); stroke-dasharray: 4 3; pointer-events: none; }
.punkt.gewaehlt circle { stroke: var(--tba3-_farbe-text); stroke-width: 3; }
.ziehen { cursor: crosshair; touch-action: none; }
.auswahl-zeile { display: flex; gap: var(--tba3-_abstand); align-items: center; font-size: 0.9em; color: var(--tba3-_farbe-text-gedaempft); margin-top: 4px; }
.auswahl-zeile button { font: inherit; }

.leer {
  padding: calc(var(--tba3-_abstand) * 3); text-align: center;
  color: var(--tba3-_farbe-text-gedaempft);
  border: 1px dashed var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius);
}
`;

const stufe = (wertX) => Math.max(1, Math.min(5, Math.round(wertX ?? 1)));
const STUFENFARBE = (wertX) => stufenFlaeche(stufe(wertX));
const STUFENSCHRIFT = (wertX) => stufenSchrift(stufe(wertX));

function aufbauen(wurzel, zustand, el, t) {
  const g = geometrie(zustand);

  if (!g.punkte.length) {
    wurzel.append(h('p', { class: 'leer', text: t('leer.schueler') }));
    return;
  }

  const buehne = h('div', { class: 'buehne' });
  const hinweis = h('div', { class: 'hinweis', hidden: true });

  const zeigen = (punkt) => {
    hinweis.replaceChildren(
      h('div', { class: 'name', text: punkt.name }),
      h('dl', {}, [
        h('dt', { text: g.xSkala === 'prozent' ? g.yTitel : t('streu.quote') }),
        h('dd', { text: `${Math.round(punkt.wertY ?? 0)} %` }),
        h('dt', { text: g.xSkala === 'prozent' ? g.xTitel : t('streu.stufe') }),
        h('dd', { text: g.xSkala === 'prozent' ? `${Math.round(punkt.wertX ?? 0)} %` : String(punkt.wertX ?? '—') }),
        ...punkt.details.flatMap((d) => [
          h('dt', { text: d.label ?? d.domain ?? '' }),
          h('dd', { text: `${Math.round(d.wert ?? d.pct ?? 0)} %` }),
        ]),
      ]),
    );
    hinweis.style.left = `${punkt.tooltipLinks}%`;
    hinweis.style.top = `${punkt.tooltipOben}%`;
    hinweis.hidden = false;
  };

  const verbergen = () => {
    hinweis.hidden = true;
  };

  const svg = s('svg', {
    width: '100%',
    viewBox: `0 0 ${g.breite} ${g.hoehe}`,
    role: 'group',
    'aria-label': g.titel || t('streu.aria'),
  });

  for (const strich of g.teilstriche) {
    svg.append(
      s('line', {
        class: 'raster', x1: g.feld.x, x2: g.feld.x + g.feld.breite, y1: strich.y, y2: strich.y,
      }),
      s('text', {
        class: 'achsenschrift', x: g.feld.x - 8, y: strich.y + 4, 'text-anchor': 'end',
        text: `${strich.pct}`,
      }),
    );
  }

  for (const strich of g.xTeilstriche) {
    svg.append(s('text', {
      class: 'achsenschrift', x: strich.x, y: g.feld.y + g.feld.hoehe + 18, 'text-anchor': 'middle', text: `${strich.pct}`,
    }));
  }
  for (const sw of g.schwellenX) {
    svg.append(
      s('line', { class: 'schwelle', x1: sw.x, x2: sw.x, y1: g.feld.y, y2: g.feld.y + g.feld.hoehe }),
      s('text', { class: 'achsenschrift', x: sw.x + 3, y: g.feld.y + 10, text: sw.label }),
    );
  }
  for (const sw of g.schwellenY) {
    svg.append(
      s('line', { class: 'schwelle', x1: g.feld.x, x2: g.feld.x + g.feld.breite, y1: sw.y, y2: sw.y }),
      s('text', { class: 'achsenschrift', x: g.feld.x + g.feld.breite - 3, y: sw.y - 3, 'text-anchor': 'end', text: sw.label }),
    );
  }

  for (const stufe of g.stufen) {
    svg.append(
      s('text', {
        class: 'achsenschrift', x: stufe.x, y: g.feld.y + g.feld.hoehe + 18, 'text-anchor': 'middle',
        text: stufe.label,
      }),
    );
  }

  svg.append(
    s('line', {
      class: 'achse', x1: g.feld.x, x2: g.feld.x + g.feld.breite,
      y1: g.feld.y + g.feld.hoehe, y2: g.feld.y + g.feld.hoehe,
    }),
    s('text', {
      class: 'achsenschrift', x: g.feld.x + g.feld.breite / 2, y: g.hoehe - 6,
      'text-anchor': 'middle', text: g.xTitel,
    }),
    s('text', {
      class: 'achsenschrift', x: 12, y: g.feld.y + g.feld.hoehe / 2,
      'text-anchor': 'middle', transform: `rotate(-90 12 ${g.feld.y + g.feld.hoehe / 2})`,
      text: g.yTitel,
    }),
  );

  if (g.mittelwert) {
    svg.append(
      s('line', {
        class: 'mittelwert', x1: g.feld.x, x2: g.feld.x + g.feld.breite,
        y1: g.mittelwert.y, y2: g.mittelwert.y,
      }),
    );
  }

  for (const punkt of g.punkte) {
    const gruppe = s('g', {
      class: `punkt${punkt.gewaehlt ? ' gewaehlt' : ''}`,
      'aria-pressed': zustand.auswahlRahmen ? String(punkt.gewaehlt) : undefined,
      tabindex: '0',
      role: 'button',
      'aria-label': t('streu.punkt', { name: punkt.name, wert: Math.round(punkt.wertY ?? 0) }),
    }, [
      s('circle', { cx: punkt.x, cy: punkt.y, r: g.radius, fill: g.xSkala === 'prozent' ? 'var(--tba3-_farbe-marke)' : STUFENFARBE(punkt.wertX) }),
      s('text', {
        class: 'initialen', x: punkt.x, y: punkt.y + 3.5, 'text-anchor': 'middle',
        fill: g.xSkala === 'prozent' ? 'var(--tba3-_farbe-text-invers)' : STUFENSCHRIFT(punkt.wertX), text: punkt.initialen,
      }),
    ]);

    gruppe.addEventListener('pointerenter', () => {
      zeigen(punkt);
      el.melden('punkt-betreten', { ...punkt });
    });
    gruppe.addEventListener('pointerleave', () => {
      verbergen();
      el.melden('punkt-verlassen', { ...punkt });
    });
    gruppe.addEventListener('focus', () => zeigen(punkt));
    gruppe.addEventListener('blur', verbergen);
    gruppe.addEventListener('click', () => el.melden('punkt-gewaehlt', { ...punkt }));
    gruppe.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        el.melden('punkt-gewaehlt', { ...punkt });
      }
    });

    svg.append(gruppe);
  }

  if (zustand.auswahlRahmen) {
    // Ziehen auf freier Fläche zeichnet einen Rahmen; beim Loslassen ist die
    // Auswahl alles, was darin liegt. Koordinaten in die des SVG umrechnen.
    svg.classList.add('ziehen');
    const imSvg = (ev) => {
      const matrix = svg.getScreenCTM?.();
      if (!matrix) return null;
      const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(matrix.inverse());
      return { x: pt.x, y: pt.y };
    };
    let start = null;
    const rahmen = s('rect', { class: 'rahmen', x: 0, y: 0, width: 0, height: 0, hidden: true });
    svg.append(rahmen);
    svg.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest?.('.punkt')) return;
      start = imSvg(ev);
      if (!start) return;
      svg.setPointerCapture?.(ev.pointerId);
      rahmen.removeAttribute('hidden');
    });
    svg.addEventListener('pointermove', (ev) => {
      if (!start) return;
      const jetzt = imSvg(ev);
      if (!jetzt) return;
      rahmen.setAttribute('x', Math.min(start.x, jetzt.x));
      rahmen.setAttribute('y', Math.min(start.y, jetzt.y));
      rahmen.setAttribute('width', Math.abs(jetzt.x - start.x));
      rahmen.setAttribute('height', Math.abs(jetzt.y - start.y));
    });
    svg.addEventListener('pointerup', (ev) => {
      if (!start) return;
      const ende = imSvg(ev) ?? start;
      const auswahl = imRahmen(g.punkte, { x1: start.x, y1: start.y, x2: ende.x, y2: ende.y });
      start = null;
      rahmen.setAttribute('hidden', '');
      el.props = { auswahl };
      el.melden('auswahl-geaendert', { auswahl });
    });
  }

  buehne.append(svg, hinweis);
  wurzel.append(
    h('figure', {}, [
      zustand.title ? h('figcaption', { text: zustand.title }) : null,
      buehne,
    ]),
  );
  if (zustand.auswahlRahmen) {
    const anzahl = g.punkte.filter((p) => p.gewaehlt).length;
    wurzel.append(h('div', { class: 'auswahl-zeile' }, [
      h('span', { text: anzahl ? t('streu.ausgewaehlt', { n: anzahl }) : t('streu.ziehen') }),
      anzahl ? h('button', {
        type: 'button', text: t('streu.aufheben'),
        onclick: () => { el.props = { auswahl: [] }; el.melden('auswahl-geaendert', { auswahl: [] }); },
      }) : null,
    ]));
  }
}

export const BAUPLAN = {
  name: 'streudiagramm',
  titel: 'Streudiagramm der Schüler:innen',
  titelEn: TITEL_EN.streudiagramm,
  endpunkt: '/groups/{id}/items?type=students',
  standard: STANDARD,
  ereignisse: ['punkt-gewaehlt', 'punkt-betreten', 'punkt-verlassen', 'auswahl-geaendert'],
  stil: STIL,
  aufbauen,
};

export const StreudiagrammElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
