// „Als Tabelle anzeigen“ — dieselben Daten als Tabelle, für jedes Diagramm.
//
// Die zepf-Rückmeldungen bieten das an jedem Diagramm an (chartDataTable.js),
// und ihre Umsetzungsstandards begründen es: Wer ein Diagramm nicht sehen oder
// nicht lesen kann, braucht die Zahlen. Je Baustein steht hier eine Funktion,
// die aus seinen Eigenschaften Kopf und Zeilen macht — aus denselben Werten,
// die das Diagramm zeichnet, nicht aus einer zweiten Quelle.
//
// Bausteine, die selbst eine Tabelle sind (Aufgaben-Tabelle, Schülertabelle,
// Heatmap, Teilgruppen-Tabelle) oder Text (Glossar, Zeugnissätze, Hinweise),
// brauchen keine.

const liste = (w) => (Array.isArray(w) ? w.filter((e) => e && typeof e === 'object') : []);
const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);
const pct = (w, nachkomma = 0) => {
  const z = zahl(w);
  if (z === null) return '–';
  const f = 10 ** nachkomma;
  return `${String(Math.round(z * f) / f).replace('.', ',')} %`;
};
const text = (w) => (w === null || w === undefined ? '' : String(w));
const delta = (a, b) => {
  const x = zahl(a);
  const y = zahl(b);
  if (x === null || y === null) return '–';
  const d = Math.round((x - y) * 10) / 10;
  return `${d > 0 ? '+' : ''}${String(d).replace('.', ',')}`;
};

export const TABELLEN = {
  'kompetenzstufen-leiste': (z, t) => {
    const reihen = liste(z.rows);
    const stufen = [...new Set(reihen.flatMap((r) => liste(r.levels).map((l) => text(l.nameShort))))];
    return {
      kopf: [t('tabelle.gruppe'), 'n', ...stufen],
      zeilen: reihen.map((r) => [text(r.label), text(r.total),
        ...stufen.map((s) => pct(liste(r.levels).find((l) => text(l.nameShort) === s)?.pct))]),
    };
  },
  'mittelwert-vergleich': (z, t) => ({
    kopf: [t('tabelle.gruppe'), 'n', t('tabelle.mittel'), t('tabelle.von'), t('tabelle.bis')],
    zeilen: liste(z.rows).map((r) => [text(r.label), text(r.n), pct(r.mean), pct(r.ciLow), pct(r.ciHigh)]),
  }),
  'erwartet-tatsaechlich': (z, t) => ({
    kopf: [t('tabelle.aufgabe'), t('tabelle.stufe'), t('tabelle.ergebnis'), t('tabelle.erwartet'), t('tabelle.abstand')],
    zeilen: liste(z.items).map((a) => [text(a.label), text(a.level), pct(a.actual), pct(a.expected), delta(a.actual, a.expected)]),
  }),
  perzentilbaender: (z, t) => ({
    kopf: [t('tabelle.bereich'), t('tabelle.von'), t('tabelle.bis'), text(z.markerLabel) || t('tabelle.wert')],
    zeilen: liste(z.items).map((b) => [text(b.label), pct(b.bandLeft), pct(b.bandRight), pct(b.studentScore)]),
  }),
  uebersichtskarten: (z, t) => ({
    kopf: [t('tabelle.karte'), t('tabelle.wert'), t('tabelle.anteile')],
    zeilen: liste(z.karten).map((k) => [text(k.label), `${text(k.wert)}${text(k.einheit)}`,
      liste(k.anteile).map((a) => `${text(a.label)}: ${text(a.wert)}`).join(' · ')]),
  }),
  streudiagramm: (z, t) => ({
    kopf: [t('tabelle.name'), text(z.xTitel) || 'x', text(z.yTitel) || 'y'],
    zeilen: liste(z.punkte).map((p) => [text(p.name), z.xSkala === 'prozent' ? pct(p.x) : text(p.x), pct(p.y)]),
  }),
  'bista-verteilung': (z, t) => {
    const zonen = liste(z.zonen);
    return {
      kopf: [t('tabelle.name'), t('tabelle.punkte'), t('tabelle.zone')],
      zeilen: liste(z.schueler).map((s) => {
        const p = zahl(s.punkte);
        const zone = p === null ? null : zonen.find((zo) => p >= zo.von && p < zo.bis) ?? zonen.at(-1);
        return [text(s.name), text(s.punkte), text(zone?.label)];
      }),
    };
  },
  'lernstands-verlauf': (z, t) => {
    const vergleich = Array.isArray(z.vergleich) ? z.vergleich : [];
    return {
      kopf: [t('tabelle.erhebung'), 'n', t('tabelle.mittel'), t('tabelle.von'), t('tabelle.bis'), text(z.vergleichLabel) || t('tabelle.vergleich')],
      zeilen: liste(z.punkte).map((p, i) => [text(p.label), text(p.n), pct(p.mean), pct(p.ciLow), pct(p.ciHigh), pct(vergleich[i]?.mean)]),
    };
  },
  'kennzahl-kachel': (z, t) => ({
    kopf: [t('tabelle.kennzahl'), t('tabelle.wert'), text(z.vergleichLabel) || t('tabelle.vergleich'), t('tabelle.abstand')],
    zeilen: [[text(z.label), `${text(zahl(z.wert))}${text(z.einheit)}`, `${text(zahl(z.vergleich))}${text(z.einheit)}`, delta(z.wert, z.vergleich)]],
  }),
  'kontextmerkmal-ring': (z, t) => {
    const segmente = liste(z.segmente);
    const summe = segmente.reduce((a, s) => a + (zahl(s.wert) ?? 0), 0);
    return {
      kopf: [text(z.label) || t('tabelle.auspraegung'), t('tabelle.anzahl'), t('tabelle.anteil')],
      zeilen: segmente.map((s) => [text(s.label), text(s.wert), summe > 0 ? pct(((zahl(s.wert) ?? 0) / summe) * 100) : '–']),
    };
  },
  'standard-erreichung': (z, t) => ({
    kopf: [t('tabelle.bereich'), text(z.label) || t('tabelle.wert'), 'n'],
    zeilen: liste(z.zeilen).map((r) => [text(r.label), pct(r.wert), text(r.gesamt)]),
  }),
  'lernverlauf-figuren': (z, t) => {
    const zeitpunkte = liste(z.zeitpunkte).map((p, i) => ({ id: String(p.id ?? i), label: text(p.label) }));
    return {
      kopf: [t('tabelle.name'), ...zeitpunkte.map((p) => p.label)],
      zeilen: liste(z.personen).map((p) => [text(p.name),
        ...zeitpunkte.map((zp) => text(liste(p.werte).find((w) => String(w.zeitpunkt) === zp.id)?.wert))]),
    };
  },
  selbsteinschaetzung: (z, t) => {
    const stufen = Array.isArray(z.stufen) && z.stufen.length >= 2 ? z.stufen : null;
    const wert = (w) => (stufen ? text(stufen[Math.max(1, Math.min(stufen.length, Math.round(zahl(w) ?? 1))) - 1]) : pct(w));
    return {
      kopf: [t('tabelle.bereich'), text(z.selbstLabel), text(z.gemessenLabel), t('tabelle.abstand')],
      zeilen: liste(z.zeilen).map((r) => [text(r.label), wert(r.selbst), wert(r.gemessen), delta(r.selbst, r.gemessen)]),
    };
  },
  'merkmal-gradient': (z, t) => {
    const auspraegungen = liste(z.auspraegungen);
    return {
      kopf: [t('tabelle.gruppe'), ...auspraegungen.map((a) => text(a.label))],
      zeilen: liste(z.reihen).map((r) => [text(r.label), ...auspraegungen.map((a) => pct(r.werte?.[a.id]))]),
    };
  },
  'abweichung-je-gruppe': (z, t) => {
    const kennzahlen = liste(z.kennzahlen).filter((k) => k.id !== undefined);
    const aktiv = kennzahlen.find((k) => k.id === z.kennzahl) ?? kennzahlen[0];
    const bezug = aktiv?.bezug ?? z.bezug;
    const gruppen = aktiv?.gruppen ?? z.gruppen;
    return {
      kopf: [t('tabelle.gruppe'), 'n', t('tabelle.wert'), t('tabelle.abstand-zu', { bezug: text(bezug?.label) })],
      zeilen: [
        [text(bezug?.label), '', pct(bezug?.wert), ''],
        ...liste(gruppen).map((g) => [text(g.label), text(g.n), pct(g.wert), delta(g.wert, bezug?.wert)]),
      ],
    };
  },
  'gruppen-pyramide': (z, t) => {
    const anteil = (seite, s) => pct(liste(seite?.stufen).find((x) => x.stufe === s)?.anteil);
    return {
      kopf: [t('tabelle.stufe'), text(z.links?.label), text(z.rechts?.label)],
      zeilen: (Array.isArray(z.stufen) ? z.stufen : []).map((s) => [text(s), anteil(z.links, s), anteil(z.rechts, s)]),
    };
  },
  fragebogenskalen: (z, t) => {
    const gruppen = liste(z.gruppen);
    const zeilen = [];
    for (const s of liste(z.skalen)) {
      for (const g of gruppen) {
        const k = g.werte?.[s.id];
        if (!k || zahl(k.median) === null) continue;
        const komma = (w) => (zahl(w) === null ? '–' : String(w).replace('.', ','));
        zeilen.push([text(s.label), text(g.label), komma(k.median), komma(k.q1), komma(k.q3)]);
      }
    }
    return { kopf: [t('tabelle.bereich'), t('tabelle.gruppe'), t('tabelle.median'), 'Q1', 'Q3'], zeilen };
  },
  netzdiagramm: (z, t) => {
    const reihen = liste(z.reihen);
    return {
      kopf: [t('tabelle.bereich'), ...reihen.map((r) => text(r.label))],
      zeilen: liste(z.achsen).map((a) => [text(a.label), ...reihen.map((r) => pct(r.werte?.[a.id]))]),
    };
  },
  homogenitaet: (z, t) => ({
    kopf: [t('tabelle.gruppe'), 'n', t('tabelle.streuung')],
    zeilen: liste(z.gruppen).map((g) => [text(g.label), text(g.n), zahl(g.streuung) === null ? '–' : String(Math.round(g.streuung * 10) / 10).replace('.', ',')]),
  }),
  aufgabenring: (z, t) => ({
    kopf: [t('tabelle.bereich'), t('tabelle.aufgabe'), t('tabelle.ergebnis'), t('tabelle.erwartet'), t('tabelle.abstand')],
    zeilen: liste(z.ringe).flatMap((r) => liste(r.aufgaben).map((a) => [text(r.label), text(a.label), pct(a.wert), pct(a.erwartet), delta(a.wert, a.erwartet)])),
  }),
};

/** Kopf und Zeilen für einen Baustein, oder null, wenn er keine Tabelle anbietet. */
export function tabelleFuer(name, zustand, t) {
  const bauen = TABELLEN[name];
  if (!bauen) return null;
  try {
    const { kopf, zeilen } = bauen(zustand ?? {}, t);
    return { kopf: Array.isArray(kopf) ? kopf.map(text) : [], zeilen: Array.isArray(zeilen) ? zeilen.map((z) => z.map(text)) : [] };
  } catch {
    // Kaputte Daten sollen das Diagramm nicht mitreißen: dann eben keine Tabelle.
    return { kopf: [], zeilen: [] };
  }
}
