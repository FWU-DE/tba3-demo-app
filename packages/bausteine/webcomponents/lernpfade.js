// Lernpfade aus Aufgabenempfehlungen als Custom Element.
//
// Aus dem ISQ-Rückmeldeportal („Fördern & Lernpfade“): je Pfad ein Kasten mit
// Fortschritt und seinen Schritten; in der Ansicht 'schueler' lassen sich
// Schritte abhaken.
//
//   el.addEventListener('schritt-erledigt', (e) => e.detail); // { pfad, schritt, erledigt, pfade }
//   el.addEventListener('pfad-gewaehlt', (e) => e.detail);

import { STANDARD, lernpfade, umschalten } from '../kern/lernpfade.js';
import { elementKlasse } from './baustein-element.js';
import { h } from './svg.js';
import { ENDPUNKT_EN, TITEL_EN } from '../kern/texte.js';

const STIL = `
.titel { font-weight: 600; margin-bottom: var(--tba3-_abstand); }
.pfade { display: grid; gap: var(--tba3-_abstand); grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
.pfad { border: 1px solid var(--tba3-_farbe-linie); border-radius: var(--tba3-_radius); padding: var(--tba3-_abstand); display: grid; gap: 6px; align-content: start; }
.pfad.fertig { border-color: var(--tba3-_farbe-ueber); }
.kopf { all: unset; cursor: pointer; font-weight: 600; color: var(--tba3-_farbe-text); }
.kopf:focus-visible { outline: 2px solid var(--tba3-_farbe-fokus); }
.fuer { font-size: 0.85em; color: var(--tba3-_farbe-text-gedaempft); }
.leiste { height: 8px; border-radius: 4px; background: var(--tba3-_farbe-flaeche); overflow: hidden; }
.leiste i { display: block; height: 100%; background: var(--tba3-_farbe-ueber); }
.stand { font-size: 0.85em; color: var(--tba3-_farbe-text-gedaempft); font-variant-numeric: tabular-nums; }
ol { margin: 0; padding-left: 1.2em; display: grid; gap: 4px; }
li.erledigt .schritt-titel { text-decoration: line-through; color: var(--tba3-_farbe-text-gedaempft); }
.art { font-size: 0.8em; color: var(--tba3-_farbe-text-gedaempft); margin-left: 4px; }
a { color: var(--tba3-_farbe-marke); }
.leer { color: var(--tba3-_farbe-text-gedaempft); font-size: 0.9em; }
`;

function aufbauen(wurzel, zustand, el, t) {
  const g = lernpfade(zustand);
  if (g.titel) wurzel.append(h('div', { class: 'titel', text: g.titel }));
  if (g.leer) {
    wurzel.append(h('p', { class: 'leer', text: t('lernpfade.leer') }));
    return;
  }
  wurzel.append(h('div', { class: 'pfade' }, g.pfade.map((p) => h('section', {
    class: `pfad${p.fertig ? ' fertig' : ''}`, 'aria-label': p.titel,
  }, [
    h('button', {
      class: 'kopf', type: 'button', text: p.titel,
      onclick: () => el.melden('pfad-gewaehlt', { id: p.id, titel: p.titel, erledigt: p.erledigt, gesamt: p.gesamt }),
    }),
    p.fuer ? h('div', { class: 'fuer', text: p.fuer }) : null,
    h('div', {
      class: 'leiste', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(p.gesamt), 'aria-valuenow': String(p.erledigt),
      'aria-label': t('lernpfade.stand', { erledigt: p.erledigt, gesamt: p.gesamt }),
    }, [h('i', { style: `width:${p.anteil}%` })]),
    h('div', { class: 'stand', text: t('lernpfade.stand', { erledigt: p.erledigt, gesamt: p.gesamt }) }),
    h('ol', {}, p.schritte.map((s) => {
      const titel = s.link
        ? h('a', { class: 'schritt-titel', href: s.link, target: '_blank', rel: 'noopener noreferrer', text: s.titel })
        : h('span', { class: 'schritt-titel', text: s.titel });
      const art = s.art ? h('span', { class: 'art', text: `(${s.art})` }) : null;
      if (g.ansicht !== 'schueler') {
        return h('li', { class: s.erledigt ? 'erledigt' : '' }, [titel, art,
          s.erledigt ? h('span', { class: 'art', text: `· ${t('lernpfade.erledigt')}` }) : null]);
      }
      const kasten = h('input', {
        type: 'checkbox', 'aria-label': t('lernpfade.abhaken', { schritt: s.titel }),
        onchange: () => {
          const pfade = umschalten(zustand.pfade, p.id, s.id);
          el.props = { pfade };
          el.melden('schritt-erledigt', { pfad: p.id, schritt: s.id, erledigt: !s.erledigt, pfade });
        },
      });
      kasten.checked = s.erledigt;
      return h('li', { class: s.erledigt ? 'erledigt' : '' }, [h('label', {}, [kasten, ' ', titel]), art]);
    })),
  ]))));
}

export const BAUPLAN = {
  name: 'lernpfade',
  titel: 'Lernpfade aus Aufgabenempfehlungen',
  titelEn: TITEL_EN.lernpfade,
  endpunkt: 'Aufgabenkatalog und Empfehlungen, nicht Teil der Schnittstelle',
  endpunktEn: ENDPUNKT_EN.lernpfade,
  standard: STANDARD,
  ereignisse: ['schritt-erledigt', 'pfad-gewaehlt'],
  stil: STIL,
  aufbauen,
};

export const LernpfadeElement = elementKlasse(BAUPLAN);
export default BAUPLAN;
