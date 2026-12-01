// Hinweise nach offengelegten Regeln — Berechnung.
//
// Alle vier Einrichtungen erzeugen Hinweise automatisch (Messwiederholung,
// Schülerbericht Mathematik, indibit „Empfohlene Handlungsfelder“, zepf
// Infoboxen, ISQ). Gemeinsam ist ihnen, was diesen Baustein ausmacht:
//
//   - Die **Regel ist sichtbar**: Bedingung und Schwelle stehen am Hinweis.
//   - Der Hinweis **nennt seine Zahlen** im Satz.
//   - Er gibt einen **Impuls** für das Gespräch und hat eine **Priorität**.
//
// Die Deutung gehört nicht in die Schnittstelle (indibit legt sie bewusst in
// eine Einstellung je Land). Deshalb kommen Regeln und Kennzahlen von außen;
// der Baustein wertet nur aus — ohne eval, nur die Vergleiche unten.

export const NAME = 'hinweise';

/** Erlaubte Vergleiche — mehr nicht, damit eine Regel nie Code ist. */
export const VERGLEICHE = {
  '>': (a, b) => a > b,
  '>=': (a, b) => a >= b,
  '<': (a, b) => a < b,
  '<=': (a, b) => a <= b,
};

export const PRIORITAETEN = ['hoch', 'mittel', 'niedrig'];

export const STANDARD = {
  titel: '',
  /** { name: zahl } — die Kennzahlen, auf die die Regeln schauen, etwa { unterMindest: 41, schuleUnterMindest: 17 }. */
  kennzahlen: {},
  /**
   * [{ id, kennzahl, vergleich: '>'|'>='|'<'|'<=', wert, text, impuls?, prioritaet?, bezug? }]
   * `wert` ist eine Zahl oder der Name einer Kennzahl; `bezug` (optional) eine
   * Kennzahl, die abgezogen wird, bevor verglichen wird (Abstand zum Vergleich).
   * `text` und `impuls` dürfen {kennzahl-name} und {abstand} enthalten.
   */
  regeln: [],
  /** Hinweise ohne Treffer als „nicht ausgelöst“ mitzeigen — zum Prüfen der Regeln. */
  alleZeigen: false,
};

const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);
const runden = (w) => (Number.isInteger(w) ? String(w) : String(Math.round(w * 10) / 10).replace('.', ','));

/** {name} durch Kennzahlen ersetzen; Unbekanntes bleibt sichtbar stehen. */
export function fuellen(vorlage, werte) {
  return String(vorlage ?? '').replace(/\{([\w-]+)\}/g, (ganz, name) => {
    const w = zahl(werte?.[name]);
    return w === null ? ganz : runden(w);
  });
}

/** Eine Regel auswerten: { ausgeloest, istWert, sollWert, abstand } oder null, wenn sie nicht auswertbar ist. */
export function auswerten(regel, kennzahlen = {}) {
  if (!regel || typeof regel !== 'object') return null;
  const pruefen = VERGLEICHE[regel.vergleich];
  if (!pruefen) return null;
  const ist = zahl(kennzahlen[regel.kennzahl]);
  if (ist === null) return null;
  const bezug = regel.bezug === undefined ? 0 : zahl(kennzahlen[regel.bezug]);
  if (bezug === null) return null;
  const soll = typeof regel.wert === 'string' ? zahl(kennzahlen[regel.wert]) : zahl(regel.wert);
  if (soll === null) return null;
  const abstand = ist - bezug;
  return { ausgeloest: pruefen(abstand, soll), istWert: ist, sollWert: soll, abstand };
}

export function hinweise(props = {}) {
  const { titel, kennzahlen, regeln, alleZeigen } = { ...STANDARD, ...props };
  const werte = kennzahlen && typeof kennzahlen === 'object' ? kennzahlen : {};
  const liste = (Array.isArray(regeln) ? regeln : [])
    .map((regel, i) => {
      const ergebnis = auswerten(regel, werte);
      if (!ergebnis) return null;
      const prioritaet = PRIORITAETEN.includes(regel.prioritaet) ? regel.prioritaet : 'mittel';
      const mitAbstand = { ...werte, abstand: ergebnis.abstand };
      return {
        id: regel.id ?? String(i),
        prioritaet,
        rang: PRIORITAETEN.indexOf(prioritaet),
        ausgeloest: ergebnis.ausgeloest,
        text: fuellen(regel.text, mitAbstand),
        impuls: regel.impuls ? fuellen(regel.impuls, mitAbstand) : '',
        // Die Regel in Worten: was verglichen wurde, womit, und das Ergebnis.
        regel: {
          kennzahl: String(regel.kennzahl),
          bezug: regel.bezug === undefined ? null : String(regel.bezug),
          vergleich: regel.vergleich,
          wert: typeof regel.wert === 'string' ? String(regel.wert) : runden(ergebnis.sollWert),
          istText: runden(ergebnis.abstand),
        },
      };
    })
    .filter((h) => h && (h.ausgeloest || alleZeigen))
    .sort((a, b) => Number(b.ausgeloest) - Number(a.ausgeloest) || a.rang - b.rang);

  return {
    titel,
    hinweise: liste,
    ausgeloest: liste.filter((h) => h.ausgeloest).length,
    leer: liste.length === 0,
  };
}

export default hinweise;
