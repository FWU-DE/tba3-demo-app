// Einzelbericht — Berechnung.
//
// Aus den Sachberichten: die Rückmeldung einer einzelnen Person. Was konnte
// ich schon, wo liegt der nächste Schritt, ohne Rangliste und ohne Note.
// Dieselben Daten wie die Gruppensicht, eine andere Verantwortung: Der
// Baustein kennt deshalb absichtlich keinen Vergleich mit anderen.

export const NAME = 'einzelbericht';

export const STANDARD = {
  /** Name oder Code der Person. */
  name: '',
  /** Die Stufen in Reihenfolge. */
  stufen: ['I', 'II', 'III', 'IV', 'V'],
  /** [{ id, label, stufe, gekonnt?: [Text], naechsterSchritt? }] */
  bereiche: [],
};

export function einzelbericht(props = {}) {
  const { name, stufen, bereiche } = { ...STANDARD, ...props };
  const reihe = (Array.isArray(stufen) && stufen.length ? stufen : STANDARD.stufen).map(String);
  const liste = (Array.isArray(bereiche) ? bereiche : [])
    .filter((b) => b && typeof b === 'object' && (b.label ?? b.id) !== undefined)
    .map((b, i) => ({
      id: String(b.id ?? i),
      label: String(b.label ?? b.id),
      stufe: b.stufe === undefined || b.stufe === null ? '' : String(b.stufe),
      index: reihe.indexOf(String(b.stufe)),
      gekonnt: (Array.isArray(b.gekonnt) ? b.gekonnt : []).map(String).filter(Boolean),
      naechsterSchritt: b.naechsterSchritt ? String(b.naechsterSchritt) : '',
    }));
  return { name: name ? String(name) : '', stufen: reihe, bereiche: liste, leer: liste.length === 0 };
}

export default einzelbericht;
