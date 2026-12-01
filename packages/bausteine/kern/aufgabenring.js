// Aufgabenring je Leitidee — Berechnung.
//
// Aus der Mathematik-Rückmeldung des zepf (TBA3 1.0, `itemRing`, MIT): ein
// Ring je Leitidee (oder allgemeiner Kompetenz, Anforderungsbereich), jedes
// Segment eine Teilaufgabe. Die Farbe zeigt den Abstand der Lösungsquote zur
// Erwartung (dort der Pilotierungswert), die Mitte die Lösungsquote des Rings.
// Darunter die auffälligen Teilaufgaben: im Original die, die mehr als 20
// Punkte unter dem Mittel ihres Rings liegen — höchstens fünf.
//
// So sieht man in einem Blick, in welchem Bereich eine Gruppe hängt, und
// welche einzelnen Aufgaben darin den Ausschlag geben.

export const NAME = 'aufgabenring';

export const STANDARD = {
  titel: '',
  /** [{ id?, label, aufgaben: [{ id?, label, wert, erwartet? }] }] — wert und erwartet in Prozent. */
  ringe: [],
  /** Ab wie vielen Punkten unter dem Mittel des Rings eine Teilaufgabe auffällt. */
  schwelle: 20,
  /** Höchstens so viele auffällige Teilaufgaben je Ring. */
  hoechstens: 5,
  /** Ab welcher Abweichung von der Erwartung die Farbe voll ausschlägt. */
  spanne: 20,
};

export const MASSE = { zelle: 180, radius: 58, dicke: 18, oben: 10, beschriftung: 34, spalten: 4 };

const mittel = (zahlen) => (zahlen.length ? zahlen.reduce((a, b) => a + b, 0) / zahlen.length : null);

/** Ein Kreisbogen als Pfad, von Winkel a bis b (Bogenmaß, 0 = oben, im Uhrzeigersinn). */
export function bogen(cx, cy, aussen, innen, a, b) {
  const punkt = (r, w) => [cx + r * Math.sin(w), cy - r * Math.cos(w)];
  const gross = b - a > Math.PI ? 1 : 0;
  const [x1, y1] = punkt(aussen, a);
  const [x2, y2] = punkt(aussen, b);
  const [x3, y3] = punkt(innen, b);
  const [x4, y4] = punkt(innen, a);
  const z = (n) => n.toFixed(2);
  return `M ${z(x1)} ${z(y1)} A ${aussen} ${aussen} 0 ${gross} 1 ${z(x2)} ${z(y2)} `
    + `L ${z(x3)} ${z(y3)} A ${innen} ${innen} 0 ${gross} 0 ${z(x4)} ${z(y4)} Z`;
}

/** -1 bis 1: Abstand zur Erwartung, null ohne Erwartung. */
export function ausschlag(aufgabe, spanne = STANDARD.spanne) {
  if (!Number.isFinite(aufgabe?.wert) || !Number.isFinite(aufgabe?.erwartet)) return null;
  return Math.max(-1, Math.min(1, (aufgabe.wert - aufgabe.erwartet) / Math.max(1, spanne)));
}

export function ringe(props = {}) {
  const { titel, ringe: liste, schwelle, hoechstens, spanne } = { ...STANDARD, ...props };
  const m = MASSE;
  const gueltig = (Array.isArray(liste) ? liste : [])
    .filter((r) => r && Array.isArray(r.aufgaben))
    .map((r) => ({ ...r, aufgaben: r.aufgaben.filter((a) => a && Number.isFinite(a.wert)) }))
    .filter((r) => r.aufgaben.length > 0);

  const spalten = Math.max(1, Math.min(m.spalten, gueltig.length));
  const aussen = m.radius;
  const innen = m.radius - m.dicke;
  // Ein Hauch Lücke zwischen den Segmenten, damit einzelne Aufgaben zählbar bleiben.
  const luecke = 0.02;

  const gezeichnet = gueltig.map((ring, i) => {
    const cx = (i % spalten) * m.zelle + m.zelle / 2;
    const cy = Math.floor(i / spalten) * (m.zelle + m.beschriftung) + m.oben + aussen;
    const n = ring.aufgaben.length;
    const schritt = (2 * Math.PI) / n;
    const ringMittel = mittel(ring.aufgaben.map((a) => a.wert));
    const segmente = ring.aufgaben.map((a, j) => ({
      id: a.id ?? a.label ?? String(j),
      label: a.label ?? String(j + 1),
      wert: a.wert,
      erwartet: Number.isFinite(a.erwartet) ? a.erwartet : null,
      ausschlag: ausschlag(a, spanne),
      pfad: bogen(cx, cy, aussen, innen, j * schritt + (n > 1 ? luecke : 0), (j + 1) * schritt - (n > 1 ? luecke : 0)),
      auffaellig: ringMittel !== null && a.wert < ringMittel - schwelle,
    }));
    return {
      id: ring.id ?? ring.label ?? String(i),
      label: ring.label ?? '',
      cx, cy,
      mittel: ringMittel === null ? null : Math.round(ringMittel),
      segmente,
      auffaellig: segmente.filter((s) => s.auffaellig)
        .sort((a, b) => a.wert - b.wert).slice(0, Math.max(0, hoechstens)),
    };
  });

  const zeilen = Math.ceil(gezeichnet.length / spalten);
  return {
    titel,
    ringe: gezeichnet,
    leer: gezeichnet.length === 0,
    breite: spalten * m.zelle,
    hoehe: zeilen * (m.zelle + m.beschriftung),
    masse: m,
  };
}

export default ringe;
