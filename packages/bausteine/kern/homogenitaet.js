// Homogenität der Lerngruppe — Berechnung.
//
// Aus dem Klassenbericht Kompetenzstand Mathematik des kompetenztest.de
// (`ConclusionView.vue`, `useAggregations.ts`): Wie unterschiedlich sind die
// Ergebnisse in der Klasse? Nicht als Bänder je Merkmal, sondern als **eine
// Marke** auf einer Strecke von „eher homogen“ bis „eher heterogen“. Das
// Original teilt die Standardabweichung der Klasse durch 25 und setzt die Marke
// entsprechend; 25 Prozentpunkte stehen am rechten Ende.
//
// Die Zahl kommt aus der Schnittstelle: `descriptiveStatistics.standardDeviation`
// in `/groups/{id}/aggregations`. Weitere Gruppen (Schule, Parallelklassen)
// stehen als Vergleich darunter — die erste ist die Hauptgruppe.
//
// Eine Wertung nimmt der Baustein nicht vor. „Heterogen“ ist kein Mangel,
// sondern ein Hinweis darauf, wie stark Unterricht differenzieren muss.

export const NAME = 'homogenitaet';

export const STANDARD = {
  titel: '',
  /** [{ id?, label, streuung, n? }] — streuung: Standardabweichung der Lösungsquoten in Prozentpunkten; die erste ist die Hauptgruppe. */
  gruppen: [],
  /** Streuung in Prozentpunkten, die am rechten Ende („eher heterogen“) steht. */
  maximum: 25,
};

export const MASSE = { labelBreite: 130, strecke: 380, zeile: 34, oben: 30, unten: 34, rechts: 70, radius: 7 };

/** Wo die Marke steht: 0 (ganz homogen) bis 1 (am rechten Ende oder darüber). */
export function lage(streuung, maximum = STANDARD.maximum) {
  if (!Number.isFinite(streuung)) return null;
  return Math.max(0, Math.min(1, streuung / Math.max(1, maximum)));
}

export function homogenitaet(props = {}) {
  const { titel, gruppen, maximum } = { ...STANDARD, ...props };
  const m = MASSE;
  const liste = (Array.isArray(gruppen) ? gruppen : [])
    .filter((g) => g && Number.isFinite(g.streuung));

  const zeilen = liste.map((g, i) => {
    const anteil = lage(g.streuung, maximum);
    const streuung = Math.round(g.streuung * 10) / 10;
    return {
      id: g.id ?? g.label ?? String(i),
      label: g.label ?? '',
      n: g.n ?? null,
      streuung,
      streuungText: String(streuung).replace('.', ','),
      anteil,
      haupt: i === 0,
      y: m.oben + i * m.zeile + m.zeile / 2,
      x: m.labelBreite + anteil * m.strecke,
      ueberMaximum: g.streuung > maximum,
    };
  });

  return {
    titel,
    maximum,
    zeilen,
    leer: zeilen.length === 0,
    striche: [0, 0.5, 1].map((a) => ({ x: m.labelBreite + a * m.strecke, wert: Math.round(a * maximum * 10) / 10 })),
    breite: m.labelBreite + m.strecke + m.rechts,
    hoehe: m.oben + zeilen.length * m.zeile + m.unten,
    masse: m,
  };
}

export default homogenitaet;
