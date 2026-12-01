// „Als Tabelle anzeigen“ (webcomponents/tabellen.js): jedes Diagramm bietet
// dieselben Zahlen als Tabelle an, wie die zepf-Rückmeldungen an jedem
// Diagramm. Wer das Bild nicht sehen kann, braucht die Werte.

import { describe, it, expect } from 'vitest';
import { BAUPLAENE, registrieren } from '../webcomponents/index.js';
import { TABELLEN, tabelleFuer } from '../webcomponents/tabellen.js';
import { uebersetzer } from '../kern/texte.js';
import { DEMODATEN, lokal } from '../../../apps/portal/bausteine/demodaten.js';

/** Selbst Tabelle oder Text — dort wäre ein Umschalter doppelt. */
const OHNE = ['aufgaben-tabelle', 'schueler-tabelle', 'aufgaben-heatmap', 'teilgruppen-tabelle', 'glossar', 'zeugnissaetze', 'hinweise', 'lernpfade',
  'materialanbindung', 'auszeichnungen', 'einzelbericht', 'gefuehrter-ablauf', 'gebietskarte', 'aufgabenbrowser', 'aufgabenvorschau'];
const t = uebersetzer('de');

describe('Als Tabelle anzeigen', () => {
  it('gibt es für jedes Diagramm, und nur für Diagramme', () => {
    const diagramme = BAUPLAENE.map((b) => b.name).filter((n) => !OHNE.includes(n)).sort();
    expect(Object.keys(TABELLEN).sort()).toEqual(diagramme);
  });

  it('macht aus den Beispieldaten jedes Diagramms eine Tabelle mit Zeilen', () => {
    for (const name of Object.keys(TABELLEN)) {
      // Wie im Element: Vorgaben des Bauplans, darüber die Daten.
      const plan = BAUPLAENE.find((b) => b.name === name);
      const daten = { ...plan.standard, ...lokal(DEMODATEN.find((d) => d[name])?.[name], 'de') };
      const tab = tabelleFuer(name, daten, t);
      expect(tab.kopf.length, name).toBeGreaterThan(1);
      expect(tab.zeilen.length, name).toBeGreaterThan(0);
      for (const zeile of tab.zeilen) expect(zeile.length, name).toBe(tab.kopf.length);
    }
  });

  it('übersteht kaputte Daten', () => {
    for (const name of Object.keys(TABELLEN)) {
      for (const kaputt of [{}, null, { rows: 'x', items: 5, punkte: [null], zeilen: [1], gruppen: {}, ringe: [{ aufgaben: 'x' }] }]) {
        expect(() => tabelleFuer(name, kaputt, t), name).not.toThrow();
      }
    }
    expect(tabelleFuer('gibt-es-nicht', {}, t)).toBeNull();
  });

  it('schaltet im Element zwischen Diagramm und Tabelle um', async () => {
    registrieren();
    const el = document.createElement('tba3-kompetenzstufen-leiste');
    document.body.append(el);
    el.rows = [{ label: '3a', total: 25, levels: [{ nameShort: 'I', pct: 12 }, { nameShort: 'II', pct: 88 }] }];
    await Promise.resolve();
    const knopf = el.shadowRoot.querySelector('.tabelle-umschalter');
    expect(knopf.textContent).toBe('Als Tabelle anzeigen');
    expect(el.shadowRoot.querySelector('svg')).not.toBeNull();
    knopf.click();
    expect(el.shadowRoot.querySelector('svg')).toBeNull();
    const zellen = [...el.shadowRoot.querySelectorAll('.datentabelle tbody tr')[0].children].map((c) => c.textContent);
    expect(zellen).toEqual(['3a', '25', '12 %', '88 %']);
    expect(el.shadowRoot.querySelector('.tabelle-umschalter').getAttribute('aria-pressed')).toBe('true');
    el.shadowRoot.querySelector('.tabelle-umschalter').click();
    expect(el.shadowRoot.querySelector('svg')).not.toBeNull();
    el.remove();
  });
});
