// Materialanbindung — Berechnung.
//
// Aus den Sachberichten des Konsortiums: Von einem Befund zu passendem
// Fördermaterial, ohne die Anwendung zu verlassen. Hier entscheidet sich, ob
// eine Rückmeldung etwas verändert oder nur beschreibt.
//
// Die TBA3-Schnittstelle hat dafür einen Entwurf (/materials). Der Baustein
// bekommt die Materialien von außen und eine Anfrage aus dem Befund (Fach,
// Stufe, Bereich); er ordnet sie danach, wie gut sie passen. Ein Material aus
// einem anderen Fach passt nie.

import { sichererLink } from './lernpfade.js';

export const NAME = 'materialanbindung';

export const STANDARD = {
  titel: '',
  /** Der Befund in Worten, etwa „12 Kinder auf Stufe I im Leseverstehen“. */
  befund: '',
  /** { fach?, stufe?, bereich? } — woraus die Suche besteht. */
  anfrage: {},
  /** [{ id, titel, beschreibung?, art?, fach?, stufen?: [], bereiche?: [], link? }] — etwa aus /materials. */
  materialien: [],
  hoechstens: 6,
};

const klein = (w) => String(w ?? '').trim().toLowerCase();
const liste = (w) => (Array.isArray(w) ? w.map(klein).filter(Boolean) : []);

/** Wie gut ein Material zur Anfrage passt: null, wenn gar nicht; sonst Punkte und Gründe. */
export function passung(material, anfrage = {}) {
  if (!material || typeof material !== 'object') return null;
  const a = anfrage && typeof anfrage === 'object' ? anfrage : {};
  if (a.fach && material.fach && klein(a.fach) !== klein(material.fach)) return null;
  const gruende = [];
  if (a.fach && material.fach) gruende.push('fach');
  if (a.stufe && liste(material.stufen).includes(klein(a.stufe))) gruende.push('stufe');
  if (a.bereich && liste(material.bereiche).includes(klein(a.bereich))) gruende.push('bereich');
  const gefragt = ['stufe', 'bereich'].filter((k) => a[k]).length;
  if (gefragt > 0 && !gruende.some((g) => g !== 'fach')) return null;
  return { punkte: gruende.length, gruende };
}

export function materialanbindung(props = {}) {
  const { titel, befund, anfrage, materialien, hoechstens } = { ...STANDARD, ...props };
  const grenze = Number.isFinite(hoechstens) && hoechstens > 0 ? Math.floor(hoechstens) : STANDARD.hoechstens;
  const passend = (Array.isArray(materialien) ? materialien : [])
    .map((m, i) => {
      const p = passung(m, anfrage);
      if (!p || (m.titel ?? m.id) === undefined) return null;
      return {
        id: String(m.id ?? i),
        titel: String(m.titel ?? m.id),
        beschreibung: m.beschreibung ? String(m.beschreibung) : '',
        art: m.art ? String(m.art) : '',
        link: sichererLink(m.link),
        punkte: p.punkte,
        gruende: p.gruende,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.punkte - a.punkte || a.titel.localeCompare(b.titel, 'de'));
  return {
    titel,
    befund: befund ? String(befund) : '',
    materialien: passend.slice(0, grenze),
    weitere: Math.max(0, passend.length - grenze),
    leer: passend.length === 0,
  };
}

export default materialanbindung;
