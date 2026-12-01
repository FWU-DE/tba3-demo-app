// Das Custom Elements Manifest der Bausteine (custom-elements.json, Schema
// https://github.com/webcomponents/custom-elements-manifest): je Web Component
// Tag-Name, Klasse, Eigenschaften mit Vorgabe und Beschreibung, Ereignisse und
// die CSS-Variablen des Themas.
//
// Editoren, Storybook und Sprachmodelle lesen dieses Format. Erzeugt wird es
// aus denselben Quellen wie die Bausteine selbst: den Bauplänen
// (webcomponents/), den Vorgaben samt ihren Kommentaren (kern/<name>.js), dem
// Thema (kern/thema.js) und dem Katalog des Konsortiums (Zweck). Eingecheckt
// unter packages/bausteine/custom-elements.json, weil package.json über
// `customElements` darauf zeigt; ausgeliefert unter /bausteine/.
//
//   npm run bausteine:manifest

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BAUSTEINE } from '../apps/shared/konsortium.js';
import { THEMA } from '../packages/bausteine/kern/thema.js';
import { bauplaene } from './skill.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const paket = join(root, 'packages/bausteine');
export const ZIEL = join(paket, 'custom-elements.json');
export const PRAEFIX = 'tba3-';

/** Die Kommentare `/** … *\/` vor den Schlüsseln des STANDARD-Blocks in kern/<name>.js. */
export function vorgabenKommentare(quelltext) {
  const block = /export const STANDARD = \{([\s\S]*?)\n\};/.exec(quelltext.replace(/\r\n/g, '\n'));
  if (!block) return {};
  const kommentare = {};
  for (const [, text, name] of block[1].matchAll(/\/\*\*([\s\S]*?)\*\/\s*\n\s*([A-Za-z_$][\w$]*)\s*:/g)) {
    kommentare[name] = text.split('\n').map((z) => z.replace(/^\s*\*?\s?/, '').trim()).filter(Boolean).join(' ');
  }
  return kommentare;
}

const typVon = (wert) => {
  if (Array.isArray(wert)) return 'array';
  if (wert === null) return 'unknown';
  return typeof wert;
};

const lies = (datei) => readFileSync(join(paket, datei), 'utf8');

/**
 * Die Thema-Variablen, die ein Quelltext liest: als privater Name im CSS
 * (`--tba3-_farbe-text`), über `v('farbe-text')`, oder die Stufenfarben über
 * `stufenFlaeche()`/`stufenSchrift()`. Nur Namen, die das Thema kennt.
 */
export function genutzteVariablen(quelltext) {
  const namen = new Set([
    ...[...quelltext.matchAll(/--tba3-_([a-z0-9-]+)/g)].map((m) => m[1]),
    ...[...quelltext.matchAll(/\bv\('([a-z0-9-]+)'\)/g)].map((m) => m[1]),
  ]);
  if (/stufenFlaeche|stufenSchrift|stufe-\$\{/.test(quelltext)) {
    for (let i = 1; i <= 5; i += 1) namen.add(`stufe-${i}`).add(`stufe-${i}-text`);
  }
  return Object.keys(THEMA).filter((name) => namen.has(name));
}

const cssVariable = (name) => {
  const { hell, dunkel } = THEMA[name];
  return {
    name: `--${PRAEFIX}${name}`,
    description: hell === dunkel ? `Vorgabe: ${hell}` : `Vorgabe hell: ${hell}, dunkel: ${dunkel}`,
  };
};

export async function manifest() {
  globalThis.HTMLElement ??= class {};
  const plaene = await bauplaene();
  // Was jedes Element über die gemeinsame Grundlage liest (Schrift, Text, Fokus …).
  const grundlage = lies('webcomponents/baustein-element.js');
  const modules = [];
  for (const plan of plaene) {
    const pfad = `webcomponents/${plan.name}.js`;
    const modul = await import(`../packages/bausteine/${pfad}`);
    const klasse = Object.keys(modul).find((k) => k.endsWith('Element') && typeof modul[k] === 'function');
    const kommentare = vorgabenKommentare(readFileSync(join(paket, 'kern', `${plan.name}.js`), 'utf8'));
    const katalog = BAUSTEINE.find((b) => b.element === plan.name);
    const tagName = PRAEFIX + plan.name;
    const beschreibung = [
      plan.titel,
      katalog ? katalog.zweck.de : null,
      `Daten aus: ${plan.endpunkt}`,
    ].filter(Boolean).join('. ').replace(/([.?!])\. /g, '$1 ');
    modules.push({
      kind: 'javascript-module',
      path: pfad,
      declarations: [{
        kind: 'class',
        name: klasse,
        tagName,
        customElement: true,
        summary: plan.titel,
        description: beschreibung,
        members: Object.entries(plan.standard ?? {})
          .filter(([, w]) => typeof w !== 'function')
          .map(([name, wert]) => ({
            kind: 'field',
            name,
            type: { text: typVon(wert) },
            default: JSON.stringify(wert),
            ...(kommentare[name] ? { description: kommentare[name] } : {}),
          })),
        events: (plan.ereignisse ?? []).map((name) => ({ name, type: { text: 'CustomEvent' } })),
        cssProperties: genutzteVariablen([
          grundlage, lies(pfad), lies(`kern/${plan.name}.js`), plan.stil ?? '',
        ].join('\n')).map(cssVariable),
      }],
      exports: [
        { kind: 'js', name: klasse, declaration: { name: klasse, module: pfad } },
        { kind: 'custom-element-definition', name: tagName, declaration: { name: klasse, module: pfad } },
      ],
    });
  }
  return { schemaVersion: '2.1.0', readme: 'README.md', modules };
}

export const manifestText = async () => `${JSON.stringify(await manifest(), null, 2)}\n`;

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeFileSync(ZIEL, await manifestText());
  console.log('✓ packages/bausteine/custom-elements.json');
}
