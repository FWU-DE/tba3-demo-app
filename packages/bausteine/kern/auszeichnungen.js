// Auszeichnungen nach offengelegter Regel — Berechnung.
//
// Aus den Sachberichten: regelbasierte Hervorhebungen wie „deutlich über dem
// Bezirksdurchschnitt“. Sie wirken nur, solange die Regel offenliegt; sonst
// sind sie eine Rangliste mit freundlichem Namen. Deshalb nennt jede
// Auszeichnung ihre Regel und ihre Zahlen, und der Baustein sagt, wie viele
// Regeln er geprüft hat. Die Auswertung teilt er mit <tba3-hinweise>.

import { auswerten, fuellen } from './hinweise.js';

export const NAME = 'auszeichnungen';

export const STANDARD = {
  titel: '',
  /** { name: zahl } — etwa { regelstandard: 71, bezirk: 58 }. */
  kennzahlen: {},
  /** [{ id, kennzahl, vergleich: '>'|'>='|'<'|'<=', wert, bezug?, text }] wie bei <tba3-hinweise>. */
  regeln: [],
};

export function auszeichnungen(props = {}) {
  const { titel, kennzahlen, regeln } = { ...STANDARD, ...props };
  const werte = kennzahlen && typeof kennzahlen === 'object' ? kennzahlen : {};
  let geprueft = 0;
  const liste = [];
  for (const [i, regel] of (Array.isArray(regeln) ? regeln : []).entries()) {
    const e = auswerten(regel, werte);
    if (!e) continue;
    geprueft += 1;
    if (!e.ausgeloest) continue;
    liste.push({
      id: String(regel.id ?? i),
      text: fuellen(regel.text, { ...werte, abstand: e.abstand }),
      regel: `${regel.kennzahl}${regel.bezug === undefined ? '' : ` − ${regel.bezug}`} ${regel.vergleich} ${regel.wert}`,
    });
  }
  return { titel, auszeichnungen: liste, geprueft, leer: liste.length === 0 };
}

export default auszeichnungen;
