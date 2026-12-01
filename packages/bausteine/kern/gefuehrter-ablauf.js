// Geführter Ablauf — Berechnung.
//
// Aus den Sachberichten (kompetenztest.de, Kompetenzstand Mathematik: sieben
// Schritte): der Bericht als nummerierte Schrittfolge statt als Dashboard.
// Wer nicht täglich mit Testdaten umgeht, bekommt eine Reihenfolge. Der
// Baustein hat keine eigenen Daten; was ein Schritt zeigt, steckt die Seite
// als Kind mit slot="<id des Schritts>" hinein.

export const NAME = 'gefuehrter-ablauf';

export const STANDARD = {
  titel: '',
  /** [{ id, titel, text? }] — der Inhalt kommt als Kind mit slot="id" herein. */
  schritte: [],
  /** Index des offenen Schritts. */
  aktiv: 0,
};

export function ablauf(props = {}) {
  const { titel, schritte, aktiv } = { ...STANDARD, ...props };
  const liste = (Array.isArray(schritte) ? schritte : [])
    .filter((s) => s && typeof s === 'object' && (s.titel ?? s.id) !== undefined)
    .map((s, i) => ({ id: String(s.id ?? i), titel: String(s.titel ?? s.id), text: s.text ? String(s.text) : '' }));
  const zahl = Number.isFinite(Number(aktiv)) ? Math.floor(Number(aktiv)) : 0;
  const index = liste.length ? Math.min(Math.max(zahl, 0), liste.length - 1) : 0;
  return {
    titel,
    schritte: liste,
    aktiv: index,
    erster: index === 0,
    letzter: index >= liste.length - 1,
    leer: liste.length === 0,
  };
}

export default ablauf;
