// Übernimmt das Glossar der zepf-Rückmeldungen (TBA3 1.0, MIT) als Daten im
// Format von <tba3-glossar>: [{ id, begriff, erklaerung, auch, bereich }].
//
// Gelesen wird ein fester Commit, damit die Übernahme nachvollziehbar bleibt;
// HTML im Erklärtext wird zu reinem Text, Dubletten über Mathematik, Englisch
// und Schulleitung werden zusammengelegt (die Bereiche bleiben vermerkt).
//
//   npm run glossar:zepf
//
// Lizenz des Originals: MIT, © 2026 Zentrum für empirische pädagogische
// Forschung (zepf), RPTU Kaiserslautern-Landau. Der Hinweis steht in der
// erzeugten Datei.

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const COMMIT = '88242d27';
export const REPO = 'zepf-RPTU/TBA3';
export const DATEIEN = {
  allgemein: 'packages/modules/src/common/glossary/glossary.json',
  mathematik: 'packages/modules/src/ma/maShared.glossary.json',
  englisch: 'packages/modules/src/en/enShared.glossary.json',
  schulleitung: 'packages/modules/src/sl/slShared.glossary.json',
};
export const ZIEL = join(dirname(fileURLToPath(import.meta.url)), '../apps/shared/glossar-zepf.js');

const ENTITAETEN = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '' };

/** HTML zu Text: Absätze und Listenpunkte werden Zeilenumbrüche bzw. „– “. */
export function alsText(html) {
  return String(html ?? '')
    .replace(/<li[^>]*>/gi, '\n– ')
    .replace(/<\/(p|li|ul|ol|div|h\d)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (ganz, name) => {
      if (name[0] === '#') {
        const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
        return Number.isFinite(code) ? String.fromCodePoint(code) : ganz;
      }
      return ENTITAETEN[name.toLowerCase()] ?? ganz;
    })
    .split('\n').map((z) => z.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
}

/** Einträge einer Glossardatei: { element_texts: { schluessel: { title, aliases, body } } } oder flach. */
export function eintraegeAus(json, bereich) {
  const tabelle = json && typeof json === 'object' && json.element_texts && typeof json.element_texts === 'object'
    ? json.element_texts : json;
  if (!tabelle || typeof tabelle !== 'object') return [];
  return Object.entries(tabelle)
    .filter(([, e]) => e && typeof e === 'object' && typeof e.title === 'string' && e.body)
    .map(([schluessel, e]) => ({
      id: schluessel,
      begriff: e.title.trim(),
      erklaerung: alsText(e.body),
      auch: (Array.isArray(e.aliases) ? e.aliases : []).filter((a) => typeof a === 'string' && a.trim() && a.trim() !== e.title.trim()),
      bereich: [bereich],
    }))
    // Vorlagen mit Platzhaltern ({{Stufe}}) sind keine Begriffe, sondern werden zur Laufzeit gefüllt.
    .filter((e) => e.begriff && e.erklaerung && !/{{/.test(e.begriff) && !/{{/.test(e.erklaerung));
}

/** Gleicher Begriff in mehreren Bereichen: einmal, mit allen Bereichen und Synonymen. */
export function zusammenlegen(listen) {
  const nachBegriff = new Map();
  for (const e of listen.flat()) {
    const schluessel = e.begriff.toLowerCase();
    const da = nachBegriff.get(schluessel);
    if (!da) { nachBegriff.set(schluessel, { ...e }); continue; }
    da.bereich = [...new Set([...da.bereich, ...e.bereich])];
    da.auch = [...new Set([...da.auch, ...e.auch])];
  }
  return [...nachBegriff.values()].sort((a, b) => a.begriff.localeCompare(b.begriff, 'de'));
}

async function holen(pfad) {
  const url = `https://raw.githubusercontent.com/${REPO}/${COMMIT}/${pfad}`;
  const antwort = await fetch(url);
  if (!antwort.ok) throw new Error(`${url}: ${antwort.status}`);
  return antwort.json();
}

export function modul(eintraege) {
  return `// Erzeugt von tools/glossar-zepf.mjs — nicht von Hand ändern, \`npm run glossar:zepf\`.
//
// Glossar der zepf-Rückmeldungen (Mathematik, Englisch, Schulleitung), Stand
// TBA3 1.0, Commit ${COMMIT}, im Format von <tba3-glossar>.
//
// MIT License — Copyright (c) 2026 Zentrum für empirische pädagogische
// Forschung (zepf), RPTU Kaiserslautern-Landau. Permission is hereby granted,
// free of charge, to any person obtaining a copy of this software and
// associated documentation files, to deal in them without restriction,
// subject to including this copyright and permission notice.

export const GLOSSAR_QUELLE = ${JSON.stringify({ repo: REPO, commit: COMMIT, dateien: Object.values(DATEIEN), lizenz: 'MIT', urheber: 'Zentrum für empirische pädagogische Forschung (zepf), RPTU Kaiserslautern-Landau' }, null, 2)};

export const GLOSSAR_ZEPF = ${JSON.stringify(eintraege, null, 2)};

export default GLOSSAR_ZEPF;
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const listen = [];
  for (const [bereich, pfad] of Object.entries(DATEIEN)) listen.push(eintraegeAus(await holen(pfad), bereich));
  const eintraege = zusammenlegen(listen);
  writeFileSync(ZIEL, modul(eintraege));
  console.log(`✓ ${eintraege.length} Begriffe → apps/shared/glossar-zepf.js`);
}
