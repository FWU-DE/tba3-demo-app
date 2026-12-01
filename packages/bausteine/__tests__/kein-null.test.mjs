// Ein `append(null)` schreibt im Browser das Wort „null“ in die Seite. Hier
// wird jedes Element mit beiden Sätzen Demodaten gezeichnet und nach solchen
// Resten gesucht.

import { describe, it, expect } from 'vitest';
import { BAUPLAENE, PRAEFIX, registrieren } from '../webcomponents/index.js';
import { DEMODATEN, lokal } from '../../../apps/portal/bausteine/demodaten.js';

const reste = (wurzel) => {
  const funde = [];
  const gehen = (knoten) => {
    for (const k of knoten.childNodes) {
      if (k.nodeType === 3 && /^\s*(null|undefined|\[object Object\])\s*$/.test(k.textContent)) funde.push(k.textContent.trim());
      if (k.nodeType === 1 && k.tagName !== 'STYLE') gehen(k);
    }
  };
  gehen(wurzel);
  return funde;
};

describe('Kein „null“ in der Seite', () => {
  it('schreibt kein null, undefined oder [object Object] in ein Element', async () => {
    registrieren();
    const funde = [];
    for (const [i, satz] of DEMODATEN.entries()) {
      for (const plan of BAUPLAENE) {
        for (const daten of [lokal(satz[plan.name], 'de'), { ...lokal(satz[plan.name], 'de'), titel: '', title: '' }, {}]) {
          const el = document.createElement(PRAEFIX + plan.name);
          document.body.append(el);
          el.props = daten;
          await new Promise((r) => queueMicrotask(r));
          for (const f of reste(el.shadowRoot)) funde.push(`${i}/${plan.name}${Object.keys(daten).length ? '' : ' (leer)'}: ${f}`);
          el.remove();
        }
      }
    }
    expect(funde).toEqual([]);
  });
});
