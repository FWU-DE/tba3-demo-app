// Das übernommene Glossar der zepf-Rückmeldungen (tools/glossar-zepf.mjs).
// Es geht als Erklärtext an Lehrkräfte und an Sprachmodelle: kein HTML, keine
// Platzhalter, jeder Begriff einmal, und der Lizenzhinweis reist mit.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { GLOSSAR_QUELLE, GLOSSAR_ZEPF } from '../apps/shared/glossar-zepf.js';
import { ZIEL, alsText, eintraegeAus, zusammenlegen } from './glossar-zepf.mjs';

describe('Glossar der zepf-Rückmeldungen', () => {
  it('ist sauberer Text im Format von <tba3-glossar>', () => {
    expect(GLOSSAR_ZEPF.length).toBeGreaterThan(40);
    for (const e of GLOSSAR_ZEPF) {
      expect(e.begriff, e.id).toBeTruthy();
      expect(e.erklaerung, e.id).toBeTruthy();
      expect(e.erklaerung, e.id).not.toMatch(/<[a-z/]|\{\{/i);
      expect(Array.isArray(e.auch)).toBe(true);
    }
    const begriffe = GLOSSAR_ZEPF.map((e) => e.begriff.toLowerCase());
    expect(new Set(begriffe).size).toBe(begriffe.length);
  });

  it('trägt Quelle und MIT-Hinweis mit', () => {
    expect(GLOSSAR_QUELLE.lizenz).toBe('MIT');
    expect(readFileSync(ZIEL, 'utf8')).toMatch(/MIT License — Copyright \(c\) 2026 Zentrum für empirische pädagogische/);
  });
});

describe('Übernahme', () => {
  it('macht aus HTML lesbaren Text', () => {
    expect(alsText('<p>Eins &amp; zwei</p><ul><li>A</li><li>B&#8209;C</li></ul>')).toBe('Eins & zwei\n– A\n– B‑C');
  });

  it('übersteht fremde Formate und lässt Vorlagen weg', () => {
    expect(eintraegeAus(null, 'x')).toEqual([]);
    expect(eintraegeAus({ element_texts: { a: { title: '{{Stufe}}', body: 'x' }, b: { title: 'B', body: '' }, c: 'kaputt' } }, 'x')).toEqual([]);
  });

  it('legt gleiche Begriffe zusammen und behält die Bereiche', () => {
    const e = (bereich, auch) => ({ id: 'ks', begriff: 'Kompetenzstufe', erklaerung: 'x', auch, bereich: [bereich] });
    const [eins] = zusammenlegen([[e('mathematik', ['KS'])], [e('englisch', ['Stufe'])]]);
    expect(eins.bereich).toEqual(['mathematik', 'englisch']);
    expect(eins.auch).toEqual(['KS', 'Stufe']);
  });
});
