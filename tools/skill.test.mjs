// Der Skill „tba3-rueckmeldung“ (tools/skill.mjs). Er sagt einem Sprachmodell,
// welche Bausteine es gibt und welche Eigenschaften sie nehmen. Stimmt das
// nicht mehr, baut das Modell Seiten, die leer bleiben — und niemand merkt es,
// weil der Skill für sich stimmig aussieht. Deshalb: erzeugte Teile wie
// erzeugt eingecheckt, jeder genannte Baustein existiert, jeder Verweis trifft.

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BAUSTEINE } from '../apps/shared/konsortium.js';
import { DOKUMENTE, seitenPfad } from './dokumente.mjs';
import { NAME, ORDNER, REFERENZEN, eingerueckt, erzeugt, llmsFullTxt, llmsTxt } from './skill.mjs';

// Zeilenenden wie im Repository: ein Windows-Checkout mit autocrlf liest CRLF.
const lesen = (pfad) => readFileSync(join(ORDNER, pfad), 'utf8').replace(/\r\n/g, '\n');
const skill = () => lesen('SKILL.md');

/** Frontmatter nach Agent Skills: `name` und `description` zwischen `---`. */
function kopf(text) {
  const treffer = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!treffer) return null;
  return Object.fromEntries(treffer[1].split('\n').map((z) => {
    const i = z.indexOf(':');
    return [z.slice(0, i).trim(), z.slice(i + 1).trim()];
  }));
}

describe('Skill tba3-rueckmeldung', () => {
  it('ist so eingecheckt, wie er erzeugt wird', async () => {
    for (const [pfad, inhalt] of Object.entries(await erzeugt())) {
      expect(lesen(pfad), `${pfad}: npm run skill:update ausführen`).toBe(inhalt);
    }
  });

  it('hat einen Kopf, den Agent-Skills-Werkzeuge lesen', () => {
    const k = kopf(skill());
    expect(k, 'Frontmatter fehlt').toBeTruthy();
    expect(k.name).toBe(NAME);
    expect(k.name).toMatch(/^[a-z0-9-]{1,64}$/);
    expect(k.description.length).toBeGreaterThan(50);
    expect(k.description.length).toBeLessThanOrEqual(1024);
  });

  it('nennt nur Bausteine, die es gibt', async () => {
    const vorhanden = new Set(Object.values(await erzeugt())
      .flatMap((t) => [...t.matchAll(/^## `<(tba3-[a-z-]+)>`/gm)].map((m) => m[1])));
    expect(vorhanden.size).toBeGreaterThan(10);
    for (const [, element] of skill().matchAll(/<(tba3-[a-z-]+)[\s>]/g)) {
      expect(vorhanden.has(element), `${element} steht in SKILL.md, ist aber kein Baustein`).toBe(true);
    }
  });

  it('führt jeden Baustein des Katalogs mit Web Component in der Referenz', async () => {
    const referenz = (await erzeugt())['references/bausteine.md'];
    for (const b of BAUSTEINE.filter((x) => x.element)) {
      expect(referenz, b.id).toContain(`<tba3-${b.element}>`);
    }
  });

  it('verweist nur auf Dateien, die im Skill liegen', () => {
    for (const [, ziel] of skill().matchAll(/\]\(((?!https?:)[^)]+)\)/g)) {
      expect(existsSync(join(ORDNER, ziel)), `${ziel} fehlt`).toBe(true);
    }
  });

  it('wird in llms.txt angeboten', () => {
    const text = llmsTxt('https://beispiel.test');
    expect(text).toContain(`https://beispiel.test/skill/${NAME}/SKILL.md`);
    for (const pfad of Object.keys(REFERENZEN)) {
      expect(text).toContain(`/skill/${NAME}/${pfad}`);
    }
  });
});

describe('llms-full.txt', () => {
  const text = llmsFullTxt('https://beispiel.test');

  it('enthält den Skill und jedes Dokument, mit Adresse', () => {
    expect(text).toContain(`Quelle: https://beispiel.test/skill/${NAME}/SKILL.md`);
    for (const dok of DOKUMENTE) expect(text, dok.slug).toContain(`Quelle: https://beispiel.test${seitenPfad(dok)}`);
  });

  it('hat genau eine Überschrift erster Ebene und keinen Frontmatter-Kopf', () => {
    expect(text.split('\n').filter((z) => /^# /.test(z))).toHaveLength(1);
    expect(text).not.toMatch(/^name: /m);
  });

  it('wird in llms.txt angeboten', () => {
    expect(llmsTxt('https://beispiel.test')).toContain('https://beispiel.test/llms-full.txt');
  });
});

describe('eingerueckt', () => {
  it('stuft Überschriften tiefer, aber nicht Kommentare in Codeblöcken', () => {
    const ein = '# Titel\n\n## Teil\n\n```bash\n# installieren\nnpm i\n```\n';
    expect(eingerueckt(ein)).toBe('## Titel\n\n### Teil\n\n```bash\n# installieren\nnpm i\n```');
  });
});
