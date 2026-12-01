// Der Skill „tba3-rueckmeldung“ für Sprachmodelle (Agent Skills: SKILL.md mit
// Nachschlageteil), unter skills/tba3-rueckmeldung/ eingecheckt und unter
// /skill/tba3-rueckmeldung/ ausgeliefert, dazu /llms.txt als Einstieg.
//
// SKILL.md ist von Hand geschrieben: Ablauf, Regeln, Datenschutz. Die beiden
// Nachschlagedateien unter references/ werden erzeugt, aus denselben Quellen
// wie die Seite — apps/shared/konsortium.js (Rückmeldungen, Katalog) und den
// Bauplänen der Web Components mit ihren Beispieldaten. Ein Skill, der eine
// Eigenschaft nennt, die der Baustein nicht mehr hat, lässt ein Modell Seiten
// bauen, die leer bleiben; deshalb erzeugt und von einem Test bewacht
// (`npm run skill:update`).
//
// Eingecheckt statt nur gebaut, damit sich der Skill auch direkt aus dem
// Repository einbinden lässt.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BAUSTEINE, EINRICHTUNGEN, RUECKMELDUNGEN, SCHICHTEN, ZIELGRUPPEN, rueckmeldungenZu,
} from '../apps/shared/konsortium.js';
import { DEMODATEN, lokal } from '../apps/portal/bausteine/demodaten.js';
import { GLOSSAR_QUELLE, GLOSSAR_ZEPF } from '../apps/shared/glossar-zepf.js';
import { DOKUMENTE, ORDNER as DOKUMENT_ORDNER, seitenPfad } from './dokumente.mjs';
import { BASIS } from './maschinenlesbar.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const NAME = 'tba3-rueckmeldung';
export const ORDNER = join(root, 'skills', NAME);
export const REFERENZEN = {
  'references/bausteine.md': () => referenzBausteine(),
  'references/katalog.md': () => referenzKatalog(),
  'references/glossar.md': () => referenzGlossar(),
};

// Die Web Components erben von HTMLElement; zum Lesen ihrer Baupläne genügt in
// Node eine leere Klasse. Gezeichnet wird hier nichts.
export async function bauplaene() {
  globalThis.HTMLElement ??= class {};
  const { BAUPLAENE } = await import('../packages/bausteine/webcomponents/index.js');
  return BAUPLAENE;
}

/** Höchstens so viele Einträge je Liste im Beispiel — die Form zählt, nicht die Menge. */
const BEISPIEL_EINTRAEGE = 3;

/**
 * JSON, das sich lesen lässt, ohne Seiten zu füllen: eine Eigenschaft je
 * Zeile, ein Listeneintrag je Zeile, alles darunter kompakt.
 */
function json(wert) {
  const zeile = (w) => JSON.stringify(w);
  const wertText = (w) => (Array.isArray(w) && w.length
    ? `[\n${w.map((e) => `    ${zeile(e)}`).join(',\n')}\n  ]`
    : zeile(w));
  if (!wert || typeof wert !== 'object' || Array.isArray(wert)) return wertText(wert);
  const eintraege = Object.entries(wert).map(([k, w]) => `  ${zeile(k)}: ${wertText(w)}`);
  return eintraege.length ? `{\n${eintraege.join(',\n')}\n}` : '{}';
}

/** Das erste Beispiel eines Bausteins aus den Demodaten, auf Deutsch, Listen gekürzt. */
function beispiel(name) {
  const satz = DEMODATEN.find((d) => d[name]);
  if (!satz) return null;
  const daten = lokal(satz[name], 'de');
  const gekuerzt = [];
  const kurz = Object.fromEntries(Object.entries(daten).map(([k, w]) => {
    if (Array.isArray(w) && w.length > BEISPIEL_EINTRAEGE) {
      gekuerzt.push(`\`${k}\`: ${BEISPIEL_EINTRAEGE} von ${w.length}`);
      return [k, w.slice(0, BEISPIEL_EINTRAEGE)];
    }
    return [k, w];
  }));
  return { daten: kurz, gekuerzt };
}

export async function referenzBausteine() {
  const plaene = await bauplaene();
  const teile = [
    '# TBA3-Bausteine: Eigenschaften und Beispiele',
    '',
    '<!-- Erzeugt von tools/skill.mjs aus packages/bausteine — nicht von Hand ändern, `npm run skill:update`. -->',
    '',
    'Laden: `import { registrieren } from \'' + BASIS + '/bausteine/webcomponents/index.js\'; registrieren();`',
    '',
    'Daten als Eigenschaft setzen (`el.rows = […]`), nicht als Attribut. Einfache Texte',
    '(`title`, `domain` …) gehen auch als Attribut. Mehrere Zuweisungen zeichnen einmal.',
    'Ereignisse kommen als `CustomEvent` mit den Angaben in `detail`.',
    '',
  ];
  for (const plan of plaene) {
    const element = `tba3-${plan.name}`;
    const vorgaben = Object.fromEntries(
      Object.entries(plan.standard ?? {}).filter(([, w]) => typeof w !== 'function'),
    );
    const daten = beispiel(plan.name);
    teile.push(
      `## \`<${element}>\` — ${plan.titel}`,
      '',
      `- Daten aus: \`${plan.endpunkt}\``,
      `- Ereignisse: ${(plan.ereignisse ?? []).map((e) => `\`${e}\``).join(', ') || 'keine'}`,
      '',
      'Eigenschaften mit Vorgabe:',
      '',
      '```json',
      json(vorgaben),
      '```',
      '',
    );
    if (daten) {
      const hinweis = daten.gekuerzt.length ? ` (Listen gekürzt — ${daten.gekuerzt.join(', ')})` : '';
      teile.push(`Beispiel${hinweis}:`, '', '```json', json(daten.daten), '```', '');
    }
  }
  return `${teile.join('\n').trimEnd()}\n`;
}

const t = (wert) => (wert && typeof wert === 'object' ? wert.de : wert ?? '');
const liste = (werte, worterbuch) => werte.map((w) => t(worterbuch[w]) || w).join(', ');

export function referenzKatalog() {
  const teile = [
    '# Rückmeldungen und Bausteine des Konsortiums',
    '',
    '<!-- Erzeugt von tools/skill.mjs aus apps/shared/konsortium.js — nicht von Hand ändern, `npm run skill:update`. -->',
    '',
    `Ausführlich mit Bildern: ${BASIS}/dokumentation/bausteine-der-rueckmeldungen · als Daten: ${BASIS}/gemeinsam/konsortium.json`,
    '',
    '## Nach Zielgruppe',
    '',
    'Welche Rückmeldungen sich an wen richten und welche Bausteine sie zeigen. Ein guter Ausgangspunkt für eine neue Rückmeldung.',
    '',
  ];
  const nameVon = Object.fromEntries(BAUSTEINE.map((b) => [b.id, b.name.de]));
  for (const [id, gruppe] of Object.entries(ZIELGRUPPEN)) {
    const passende = RUECKMELDUNGEN.filter((r) => r.zielgruppen.includes(id));
    if (passende.length === 0) continue;
    teile.push(`### ${gruppe.de}`, '');
    for (const r of passende) {
      const bausteine = (r.bausteine ?? []).map((b) => nameVon[b] ?? b).join(', ');
      teile.push(`- **${t(r.titel)}** (${t(EINRICHTUNGEN[r.einrichtung])})${r.demo ? ` — ${r.demo}` : ''}`);
      if (bausteine) teile.push(`  Bausteine: ${bausteine}`);
    }
    teile.push('');
  }
  teile.push('## Katalog der Bausteine', '');
  for (const [schicht, beschreibung] of Object.entries(SCHICHTEN)) {
    teile.push(`### ${beschreibung.kurz.de}`, '', t(beschreibung.beschreibung), '');
    for (const b of BAUSTEINE.filter((x) => x.schicht === schicht)) {
      const genutzt = rueckmeldungenZu(b.id).map((r) => t(r.titel));
      teile.push(
        `#### ${b.name.de}`,
        '',
        t(b.zweck),
        '',
        `- Daten: ${t(b.daten) || '—'}`,
        `- Web Component: ${b.element ? `\`<tba3-${b.element}>\`` : 'noch keine; als Text oder eigenes HTML bauen'}`,
      );
      if (genutzt.length) teile.push(`- In: ${genutzt.join('; ')}`);
      teile.push('');
    }
  }
  return `${teile.join('\n').trimEnd()}\n`;
}

/** Das Glossar der zepf-Rückmeldungen als Nachschlageteil: Begriffe, wie sie Lehrkräften erklärt werden. */
export function referenzGlossar() {
  const teile = [
    '# Glossar: Begriffe der Rückmeldungen',
    '',
    '<!-- Erzeugt von tools/skill.mjs aus apps/shared/glossar-zepf.js — nicht von Hand ändern, `npm run skill:update`. -->',
    '',
    `Aus den Rückmeldungen des zepf (TBA3 1.0, Commit ${GLOSSAR_QUELLE.commit}), Lizenz MIT, © ${GLOSSAR_QUELLE.urheber}. Als Daten für <tba3-glossar>: ${BASIS}/gemeinsam/glossar-zepf.js (Export GLOSSAR_ZEPF).`,
    '',
    'Nimm diese Erklärungen, wenn du Fachbegriffe für Lehrkräfte oder Eltern erklärst, statt eigene zu erfinden.',
    '',
  ];
  for (const e of GLOSSAR_ZEPF) {
    teile.push(`## ${e.begriff}`, '');
    const bereich = `Bereich: ${e.bereich.join(', ')}`;
    teile.push(e.auch.length ? `Auch: ${e.auch.join(', ')} · ${bereich}` : bereich, '');
    teile.push(e.erklaerung, '');
  }
  return `${teile.join('\n').trimEnd()}\n`;
}

/** /llms.txt — der Einstieg für Sprachmodelle, nach llmstxt.org. */
export const llmsTxt = (basis = BASIS) => `# TBA3

> Rückmeldung der Ergebnisse von Vergleichsarbeiten (VERA 3 und 8) an Lehrkräfte, Fachkonferenzen, Schulleitungen und Schulaufsicht: eine gemeinsame Schnittstelle, wiederverwendbare Bausteine und die Rückmeldungen des Konsortiums. Prototypen mit Beispieldaten, keine echten Testergebnisse.

## Alles auf einmal

- [llms-full.txt](${basis}/llms-full.txt): der Skill und alle Dokumente als ein Markdown, für Werkzeuge, die genau eine Adresse lesen

## Skill

- [tba3-rueckmeldung](${basis}/skill/${NAME}/SKILL.md): Ablauf, Regeln und Datenschutz, um aus TBA3-Daten eine Rückmeldung zu bauen
- [Bausteine: Eigenschaften und Beispiele](${basis}/skill/${NAME}/references/bausteine.md)
- [Rückmeldungen und Katalog nach Zielgruppe](${basis}/skill/${NAME}/references/katalog.md)
- [Glossar der Begriffe](${basis}/skill/${NAME}/references/glossar.md)

## Schnittstelle

- [OpenAPI-Spezifikation](${basis}/schnittstelle/tba3-spec.yml)
- [Endpunkt-Referenz](${basis}/dokumentation/endpunkt-referenz)
- [Konzepte](${basis}/dokumentation/konzepte)
- [Rezepte](${basis}/dokumentation/rezepte)

## Daten

- [Rückmeldungen und Bausteine als JSON](${basis}/gemeinsam/konsortium.json)
- [Web Components: Custom Elements Manifest](${basis}/bausteine/custom-elements.json)
- [Glossar als Daten für <tba3-glossar>](${basis}/gemeinsam/glossar-zepf.js)
- [Bausteine der Rückmeldungen](${basis}/dokumentation/bausteine-der-rueckmeldungen)

## Optional

- [Ein Assistent, der die Auswertung lesen kann (MCP)](${basis}/dokumentation/machbarkeitsstudie-assistent)
- [Quelltext](https://github.com/FWU-DE/tba3-demo-app)
`;

/** Ein Markdown-Abschnitt beginnt neu: Überschriften eine Ebene tiefer, damit sie unter dem Abschnittstitel stehen. */
export function eingerueckt(markdown) {
  let imCode = false;
  return markdown
    .replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .split('\n')
    .map((zeile) => {
      // Zeilen in Codeblöcken bleiben, wie sie sind: `# Kommentar` ist dort keine Überschrift.
      if (/^\s*(```|~~~)/.test(zeile)) imCode = !imCode;
      return !imCode && /^#{1,5} /.test(zeile) ? `#${zeile}` : zeile;
    })
    .join('\n')
    .trim();
}

/**
 * /llms-full.txt — der Skill und alle Dokumente der Seite als ein Markdown.
 * Für Werkzeuge, die genau eine Adresse lesen (eine URL im Chat, ein
 * einzelner Abruf). Dieselben Texte wie unter /dokumentation, nur am Stück;
 * jeder Abschnitt nennt die Adresse seiner Seite.
 */
export function llmsFullTxt(basis = BASIS) {
  // Ein Abschnitt trägt die Überschrift seines Dokuments; darunter steht, woher er kommt.
  const abschnitt = (markdown, titel, quelle) => {
    const text = eingerueckt(markdown);
    const [erste, ...rest] = text.split('\n');
    return erste.startsWith('## ')
      ? [erste, '', `Quelle: ${quelle}`, ...rest].join('\n')
      : [`## ${titel}`, '', `Quelle: ${quelle}`, '', text].join('\n');
  };
  const teile = [
    '# TBA3 — alles auf einer Seite',
    '',
    `> Der Skill „${NAME}“ und alle Dokumente von ${basis}, am Stück. Erzeugt aus FWU-DE/tba3-demo-app; die einzelnen Seiten und ihre Markdown-Fassungen stehen unter ${basis}/dokumentation. Prototypen mit Beispieldaten, keine echten Testergebnisse.`,
    '',
    abschnitt(readFileSync(join(ORDNER, 'SKILL.md'), 'utf8'), `Skill: ${NAME}`, `${basis}/skill/${NAME}/SKILL.md`),
    '',
  ];
  for (const dok of DOKUMENTE) {
    teile.push(abschnitt(
      readFileSync(join(DOKUMENT_ORDNER, dok.datei), 'utf8'),
      dok.kurz.de,
      `${basis}${seitenPfad(dok)} — ${dok.beschreibung.de}`,
    ), '');
  }
  return `${teile.join('\n').trimEnd()}\n`;
}

/** Die erzeugten Dateien: Pfad im Skill-Ordner → Inhalt. */
export async function erzeugt() {
  const dateien = {};
  for (const [pfad, inhalt] of Object.entries(REFERENZEN)) dateien[pfad] = await inhalt();
  return dateien;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const [pfad, inhalt] of Object.entries(await erzeugt())) {
    const ziel = join(ORDNER, pfad);
    mkdirSync(dirname(ziel), { recursive: true });
    writeFileSync(ziel, inhalt);
    console.log(`✓ skills/${NAME}/${pfad}`);
  }
}
