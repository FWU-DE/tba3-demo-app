// Aufgaben-Heatmap — Berechnung.
//
// Erfunden für die Bibliothek: Aufgaben mal Gruppen (oder Klassen mal
// Teilbereiche) als Raster. Eine Tabelle mit dreißig Zahlen liest niemand
// quer; dieselben dreißig Zahlen als Farbfeld zeigen in einem Blick, ob eine
// Aufgabe überall hakt oder nur in einer Gruppe.
//
// Die Farbe kodiert die Abweichung von der Erwartung, nicht die Quote selbst:
// 40 % sind bei einer schweren Aufgabe gut und bei einer leichten schlecht,
// und eine Skala, die das nicht trennt, färbt vor allem die Schwierigkeit.
//
// Dritte Skala, 'zustand': die Antwortmatrix aus dem Klassenbericht Mathematik
// des kompetenztest.de („Ergebnisse im Detail“) — Schüler:innen mal Aufgaben,
// jede Zelle richtig, falsch oder nicht bearbeitet. „Nicht bearbeitet“ ist ein
// eigener Befund und kein Fehler; die Schnittstelle liefert ihn mit
// `descriptiveStatistics.other` (Vorschlag in indibit-eu/tba3 #57).

export const NAME = 'aufgaben-heatmap';

/** Die drei Zustände der Antwortmatrix. */
export const ZUSTAENDE = ['richtig', 'falsch', 'unbearbeitet'];

export const STANDARD = {
  /** [{ id?, label }] — die Zeilen, etwa Aufgaben. */
  zeilen: [],
  /** [{ id?, label }] — die Spalten, etwa Gruppen. */
  spalten: [],
  /** [{ zeile, spalte, wert, erwartet?, zustand? }] — wert und erwartet in Prozent; zustand 'richtig' | 'falsch' | 'unbearbeitet'. */
  werte: [],
  title: '',
  /** Ab welcher Abweichung in Punkten die Farbe voll ausschlägt. */
  spanne: 20,
  /** 'abweichung' färbt nach Erwartung, 'wert' nach roher Quote, 'zustand' nach richtig/falsch/nicht bearbeitet. */
  skala: 'abweichung',
  /**
   * Zeilen per Kästchen auswählbar — etwa Kinder, die in eine Fördergruppe
   * sollen (indibit, solution-rates-heatmap mit studentsSelected).
   */
  auswaehlbar: false,
  /** Ids der ausgewählten Zeilen. */
  auswahl: [],
  /**
   * Reihenfolge der Zeilen: null (wie geliefert), 'ergebnis' (beste zuerst:
   * meiste richtige bzw. höchster Mittelwert) oder 'label' (alphabetisch) —
   * wie die Sortierung der Antwortmatrix im Klassenbericht Mathematik.
   */
  sortierung: null,
  /**
   * Antwortmatrix: richtige Zellen nach dem Merkmal ihrer Spalte färben
   * (`spalten[].merkmal`, etwa Kompetenzstufe, Leitidee oder Anforderungsbereich).
   */
  nachMerkmal: false,
};

/** Merkmale der Spalten in fester Reihenfolge, je mit einer Stufenfarbe des Themas. */
export function merkmalFarben(spalten = []) {
  const namen = [...new Set((Array.isArray(spalten) ? spalten : [])
    .map((s) => s?.merkmal).filter((m) => m !== undefined && m !== null && m !== '').map(String))];
  return new Map(namen.map((name, i) => [name, `var(--tba3-_stufe-${(i % 5) + 1})`]));
}

/**
 * Der Zustand einer Zelle in der Antwortmatrix: angegeben, oder aus dem Wert
 * (ab 50 % richtig). Ohne Wert und ohne Angabe: kein Zustand.
 */
export function zustandVon(eintrag) {
  if (!eintrag) return null;
  if (ZUSTAENDE.includes(eintrag.zustand)) return eintrag.zustand;
  if (Number.isFinite(eintrag.wert)) return eintrag.wert >= 50 ? 'richtig' : 'falsch';
  return null;
}

/** Die Farbe einer Zelle der Antwortmatrix. */
export function zustandFarbe(zustand) {
  if (zustand === 'richtig') return 'color-mix(in srgb, var(--tba3-_farbe-ueber) 70%, var(--tba3-_farbe-flaeche))';
  if (zustand === 'falsch') return 'color-mix(in srgb, var(--tba3-_farbe-unter) 70%, var(--tba3-_farbe-flaeche))';
  return 'var(--tba3-_farbe-flaeche)';
}

export const MASSE = {
  zelle: 40,
  zeilenkopf: 132,
  spaltenkopf: 78,
  luecke: 2,
};

/**
 * Ein Wert zwischen -1 und 1: wie weit die Zelle von der Mitte abweicht.
 * Bei 'wert' ist die Mitte 50 %, bei 'abweichung' die Erwartung.
 */
export function ausschlag(zelle, skala, spanne) {
  if (!zelle || zelle.wert === null || zelle.wert === undefined) return null;
  if (skala === 'wert') return Math.max(-1, Math.min(1, (zelle.wert - 50) / 50));
  if (zelle.erwartet === null || zelle.erwartet === undefined) return null;
  return Math.max(-1, Math.min(1, (zelle.wert - zelle.erwartet) / Math.max(1, spanne)));
}

/** Die Farbe einer Zelle. Zwei Töne aus dem Thema, keine Ampel. */
export function farbe(wert) {
  if (wert === null) return 'var(--tba3-_farbe-flaeche)';
  const staerke = Math.min(1, Math.abs(wert));
  const ton = wert >= 0 ? 'var(--tba3-_farbe-ueber)' : 'var(--tba3-_farbe-unter)';
  return `color-mix(in srgb, ${ton} ${Math.round(staerke * 100)}%, var(--tba3-_farbe-flaeche))`;
}

export function raster(props = {}) {
  const { zeilen, spalten, werte, skala, spanne, auswahl, sortierung, nachMerkmal } = { ...STANDARD, ...props };
  const farbeJeMerkmal = merkmalFarben(spalten);
  const gewaehlt = new Set(Array.isArray(auswahl) ? auswahl : []);
  const zeilenListe = Array.isArray(zeilen) ? zeilen : [];
  const spaltenListe = Array.isArray(spalten) ? spalten : [];
  const nachOrt = new Map();
  for (const w of Array.isArray(werte) ? werte : []) {
    nachOrt.set(`${w.zeile}::${w.spalte}`, w);
  }

  const m = MASSE;
  const zellen = zeilenListe.map((zeile, zi) => {
    const zeilenId = zeile.id ?? zeile.label ?? String(zi);
    return {
      id: zeilenId,
      label: zeile.label ?? String(zeilenId),
      gewaehlt: gewaehlt.has(zeilenId),
      zellen: spaltenListe.map((spalte, si) => {
        const spaltenId = spalte.id ?? spalte.label ?? String(si);
        const eintrag = nachOrt.get(`${zeilenId}::${spaltenId}`) ?? null;
        const zustand = skala === 'zustand' ? zustandVon(eintrag) : null;
        const aus = skala === 'zustand' ? null : ausschlag(eintrag, skala, spanne);
        return {
          zeile: zeilenId,
          spalte: spaltenId,
          spaltenLabel: spalte.label ?? String(spaltenId),
          wert: eintrag?.wert ?? null,
          erwartet: eintrag?.erwartet ?? null,
          zustand,
          ausschlag: aus,
          merkmal: spalte.merkmal ?? null,
          farbe: skala === 'zustand'
            ? (nachMerkmal && zustand === 'richtig' && farbeJeMerkmal.has(String(spalte.merkmal))
              ? farbeJeMerkmal.get(String(spalte.merkmal))
              : zustandFarbe(zustand))
            : farbe(aus),
          leer: skala === 'zustand' ? zustand === null : eintrag === null,
          x: m.zeilenkopf + si * m.zelle,
          y: m.spaltenkopf + zi * m.zelle,
        };
      }),
    };
  });

  // Sortieren, dann die Lage neu vergeben — die Zeile zieht ihre Zellen mit.
  const ergebnis = (zeile) => {
    if (skala === 'zustand') return zeile.zellen.filter((z) => z.zustand === 'richtig').length;
    const w = zeile.zellen.map((z) => z.wert).filter(Number.isFinite);
    return w.length ? w.reduce((a, b) => a + b, 0) / w.length : -Infinity;
  };
  if (sortierung === 'ergebnis') zellen.sort((a, b) => ergebnis(b) - ergebnis(a));
  if (sortierung === 'label') zellen.sort((a, b) => String(a.label).localeCompare(String(b.label), 'de'));
  zellen.forEach((zeile, zi) => zeile.zellen.forEach((z) => { z.y = m.spaltenkopf + zi * m.zelle; }));

  return {
    breite: m.zeilenkopf + spaltenListe.length * m.zelle,
    hoehe: m.spaltenkopf + zeilenListe.length * m.zelle,
    zellgroesse: m.zelle,
    luecke: m.luecke,
    zeilenkopf: m.zeilenkopf,
    spaltenkopf: m.spaltenkopf,
    spalten: spaltenListe.map((spalte, si) => ({
      id: spalte.id ?? spalte.label ?? String(si),
      label: spalte.label ?? '',
      x: m.zeilenkopf + si * m.zelle + m.zelle / 2,
    })),
    zeilen: zellen,
    skala,
    merkmale: nachMerkmal && skala === 'zustand'
      ? [...farbeJeMerkmal].map(([label, f]) => ({ label, farbe: f }))
      : [],
  };
}

export default raster;
