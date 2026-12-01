// Das Custom Elements Manifest der Bausteine (tools/custom-elements.mjs).
// Editoren und Sprachmodelle füttern die Bausteine nach diesem Manifest; nennt
// es eine Eigenschaft, die es nicht mehr gibt, bleibt der Baustein leer. Daher:
// eingecheckt wie erzeugt, jeder Baustein darin, jede Vorgabe als Feld.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { ZIEL, genutzteVariablen, manifest, manifestText, vorgabenKommentare } from './custom-elements.mjs';
import { bauplaene } from './skill.mjs';

const eingecheckt = () => readFileSync(ZIEL, 'utf8').replace(/\r\n/g, '\n');

describe('custom-elements.json', () => {
  it('ist so eingecheckt, wie es erzeugt wird', async () => {
    expect(eingecheckt(), 'npm run bausteine:manifest ausführen').toBe(await manifestText());
  });

  it('beschreibt jeden Baustein mit allen Vorgaben und Ereignissen', async () => {
    const m = await manifest();
    for (const plan of await bauplaene()) {
      const d = m.modules.find((x) => x.declarations[0].tagName === `tba3-${plan.name}`)?.declarations[0];
      expect(d, plan.name).toBeTruthy();
      expect(d.name, `${plan.name}: Klasse`).toMatch(/Element$/);
      for (const name of Object.keys(plan.standard ?? {})) {
        if (typeof plan.standard[name] === 'function') continue;
        expect(d.members.map((f) => f.name), `${plan.name}.${name}`).toContain(name);
      }
      expect(d.events.map((e) => e.name)).toEqual(plan.ereignisse ?? []);
      expect(d.cssProperties.length, `${plan.name}: CSS-Variablen`).toBeGreaterThan(3);
    }
  });

  it('steht in package.json unter customElements', () => {
    const paket = JSON.parse(readFileSync(new URL('../packages/bausteine/package.json', import.meta.url), 'utf8'));
    expect(paket.customElements).toBe('custom-elements.json');
    expect(paket.files).toContain('custom-elements.json');
  });
});

describe('Hilfen des Manifests', () => {
  it('liest Kommentare vor den Vorgaben', () => {
    const quelle = 'export const STANDARD = {\n  /** [{ a, b }] — die Zeilen. */\n  zeilen: [],\n  title: \'\',\n};\n';
    expect(vorgabenKommentare(quelle)).toEqual({ zeilen: '[{ a, b }] — die Zeilen.' });
  });

  it('findet genutzte Thema-Variablen, auch die Stufenfarben', () => {
    const namen = genutzteVariablen("color: var(--tba3-_farbe-text); v('farbe-marke'); stufenFlaeche(2)");
    expect(namen).toEqual(expect.arrayContaining(['farbe-text', 'farbe-marke', 'stufe-1', 'stufe-5-text']));
    expect(genutzteVariablen('--tba3-_gibt-es-nicht')).toEqual([]);
  });
});
