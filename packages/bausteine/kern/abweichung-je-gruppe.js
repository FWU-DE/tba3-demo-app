// Abweichung je Lerngruppe — Berechnung.
//
// Aus der Schulleitungsrückmeldung des zepf (`classDeviationConfig`, seit
// TBA3 1.0 `groupDeviationConfig` mit Kennzahl-Menü und Färbung nach
// „günstig/ungünstig“ statt nach Richtung): ein
// Balken je Klasse um eine Nulllinie, die der Wert der Schule ist. Für die
// Schulleitung die schnellste Antwort auf die Frage, wo es sich zu reden lohnt.
//
// Gezeigt wird die Differenz in Prozentpunkten, nicht der Wert selbst — der
// steht als Zahl daneben. Eine Schwelle trennt „auffällig“ von „im Rahmen“,
// dieselbe Sprache wie Aufgaben-Tabelle und Kennzahl-Kachel.

export const NAME = 'abweichung-je-gruppe';

export const STANDARD = {
  titel: '',
  /** Der Bezugswert, etwa die Schule: { label, wert } */
  bezug: { label: 'Schule', wert: null },
  /** [{ id, label, wert, n? }] */
  gruppen: [],
  einheit: '%',
  /** Ab welcher Abweichung in Prozentpunkten ein Balken als auffällig gilt. */
  schwelle: 5,
  /**
   * 'hoeher-besser' oder 'niedriger-besser' — ob ein höherer Wert günstig ist.
   * Beim Anteil unter dem Mindeststandard ist ein Balken nach oben ungünstig;
   * gefärbt wird nach günstig und ungünstig, nicht nach Richtung (zepf 1.0).
   */
  richtung: 'hoeher-besser',
  /**
   * [{ id, label, bezug, gruppen, richtung?, einheit? }] — mehrere Kennzahlen
   * zum Umschalten, etwa „Anteil ab Stufe III“ und „Anteil unter dem
   * Mindeststandard“ (zepf 1.0, Kennzahl-Menü). Leer: nur die Werte oben.
   */
  kennzahlen: [],
  /** Id der gezeigten Kennzahl; ohne Angabe die erste. */
  kennzahl: null,
};

/** Die gezeigte Kennzahl samt der Werte, die sie mitbringt. */
export function aktiveKennzahl(props = {}) {
  const { kennzahlen, kennzahl } = { ...STANDARD, ...props };
  const liste = (Array.isArray(kennzahlen) ? kennzahlen : []).filter((k) => k && k.id !== undefined);
  if (!liste.length) return null;
  return liste.find((k) => k.id === kennzahl) ?? liste[0];
}

/** 'guenstig' | 'unguenstig' | 'im-rahmen' — die Färbung eines Balkens. */
export function wertung(delta, schwelle = STANDARD.schwelle, richtung = STANDARD.richtung) {
  const b = bewertung(delta, schwelle);
  if (b === 'im-rahmen') return b;
  const hoeherGut = richtung !== 'niedriger-besser';
  return (b === 'ueber') === hoeherGut ? 'guenstig' : 'unguenstig';
}

export const MASSE = { labelBreite: 130, chartBreite: 360, zeile: 30, oben: 28, unten: 30, rechts: 70 };

export function bewertung(delta, schwelle = STANDARD.schwelle) {
  if (delta > schwelle) return 'ueber';
  if (delta < -schwelle) return 'unter';
  return 'im-rahmen';
}

export function abweichung(props = {}) {
  const aktiv = aktiveKennzahl(props);
  const { titel, bezug, gruppen, einheit, schwelle, richtung, kennzahlen } = {
    ...STANDARD,
    ...props,
    // Eine gewählte Kennzahl bringt Bezug, Gruppen, Richtung und Einheit mit.
    ...(aktiv ? Object.fromEntries(Object.entries(aktiv).filter(([key]) => ['bezug', 'gruppen', 'richtung', 'einheit'].includes(key))) : {}),
  };
  const m = MASSE;
  const liste = (Array.isArray(gruppen) ? gruppen : [])
    .filter((g) => g && Number.isFinite(g.wert));
  const basis = bezug && Number.isFinite(bezug.wert) ? bezug.wert : null;

  const deltas = liste.map((g) => (basis === null ? 0 : g.wert - basis));
  // Symmetrische Skala, damit gleiche Abweichungen gleich lang sind — und nie
  // enger als ±10, sonst wirkt ein Punkt Unterschied wie ein Ereignis.
  const reichweite = Math.max(10, ...deltas.map((d) => Math.ceil(Math.abs(d) / 5) * 5));
  const mitte = m.labelBreite + m.chartBreite / 2;
  const x = (d) => mitte + (d / reichweite) * (m.chartBreite / 2);

  const zeilen = liste.map((g, i) => {
    const delta = Math.round(deltas[i] * 10) / 10;
    const y = m.oben + i * m.zeile;
    return {
      id: g.id, label: g.label, wert: g.wert, n: g.n ?? null,
      delta,
      deltaText: `${delta > 0 ? '+' : ''}${delta}`,
      bewertung: bewertung(delta, schwelle),
      wertung: wertung(delta, schwelle, richtung),
      y,
      x: Math.min(x(0), x(delta)),
      breite: Math.abs(x(delta) - x(0)),
      wertText: `${Math.round(g.wert)}${einheit}`,
    };
  });

  return {
    titel, einheit,
    kennzahlen: (Array.isArray(kennzahlen) ? kennzahlen : []).filter((kz) => kz && kz.id !== undefined).map((kz) => ({ id: kz.id, label: kz.label ?? String(kz.id), aktiv: aktiv?.id === kz.id })),
    kennzahl: aktiv ? { id: aktiv.id, label: aktiv.label ?? String(aktiv.id) } : null,
    bezug: basis === null ? null : { label: bezug.label, wert: basis, wertText: `${Math.round(basis)}${einheit}` },
    zeilen,
    mitte,
    ticks: [-reichweite, -reichweite / 2, 0, reichweite / 2, reichweite]
      .map((d) => ({ wert: d, x: x(d), text: `${d > 0 ? '+' : ''}${d}` })),
    breite: m.labelBreite + m.chartBreite + m.rechts,
    hoehe: m.oben + liste.length * m.zeile + m.unten,
    masse: m,
  };
}

export default abweichung;
