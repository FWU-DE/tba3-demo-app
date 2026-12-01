// Gebietskarte — Berechnung.
//
// Aus den Sachberichten: Schulen und Gebiete auf einer Karte, gekoppelt mit
// Tabelle und Suche. Für die Schulaufsicht ist die Lage im Bezirk selbst ein
// Merkmal; in einer Liste ist sie unsichtbar.
//
// Ortsangaben sind nicht Teil der TBA3-Schnittstelle. Der Baustein bekommt
// deshalb Breite und Länge von außen (etwa aus dem Schulverzeichnis des
// Landes) und zeichnet ohne Kartenkacheln: keine Anfrage an fremde Server,
// nur die Lage der Schulen zueinander.

export const NAME = 'gebietskarte';

export const STANDARD = {
  titel: '',
  /** [{ id, name, lat, lon, wert? }] — lat/lon in Grad, wert etwa ein Anteil in %. */
  schulen: [],
  /** Wie der Wert heißt, etwa „Mindeststandard erreicht“. */
  kennzahl: '',
  /** 'hoeher-besser' oder 'niedriger-besser' — wofür die dunkle Farbe steht. */
  richtung: 'hoeher-besser',
};

const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);

/** Grad in eine Fläche von 0 bis 1 umrechnen, mit gleichem Maßstab in beiden Richtungen. */
export function projizieren(orte) {
  if (!orte.length) return [];
  const mitteLat = orte.reduce((s, o) => s + o.lat, 0) / orte.length;
  const k = Math.cos((mitteLat * Math.PI) / 180);
  const xs = orte.map((o) => o.lon * k);
  const ys = orte.map((o) => -o.lat);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const spanne = Math.max(x1 - x0, y1 - y0) || 1;
  const randX = (1 - (x1 - x0) / spanne) / 2;
  const randY = (1 - (y1 - y0) / spanne) / 2;
  return orte.map((o, i) => ({ x: randX + (xs[i] - x0) / spanne, y: randY + (ys[i] - y0) / spanne }));
}

/** Drei Klassen nach Wert: 0 niedrig, 1 mittel, 2 hoch, null ohne Wert. */
export function klasse(wert, min, max) {
  const w = zahl(wert);
  if (w === null || min === null || max === null) return null;
  if (max === min) return 1;
  const anteil = (w - min) / (max - min);
  return anteil < 1 / 3 ? 0 : anteil < 2 / 3 ? 1 : 2;
}

export function gebietskarte(props = {}) {
  const { titel, schulen, kennzahl, richtung } = { ...STANDARD, ...props };
  const alle = (Array.isArray(schulen) ? schulen : []).filter((s) => s && typeof s === 'object');
  const mitOrt = alle
    .filter((s) => zahl(s.lat) !== null && zahl(s.lon) !== null && Math.abs(s.lat) <= 90 && Math.abs(s.lon) <= 180)
    .map((s, i) => ({ id: String(s.id ?? i), name: String(s.name ?? s.id ?? ''), lat: s.lat, lon: s.lon, wert: zahl(s.wert) }));
  const werte = mitOrt.map((s) => s.wert).filter((w) => w !== null);
  const min = werte.length ? Math.min(...werte) : null;
  const max = werte.length ? Math.max(...werte) : null;
  const lage = projizieren(mitOrt);
  const umgekehrt = richtung === 'niedriger-besser';
  return {
    titel,
    kennzahl: kennzahl ? String(kennzahl) : '',
    schulen: mitOrt.map((s, i) => {
      const k = klasse(s.wert, min, max);
      return { ...s, ...lage[i], klasse: k === null ? null : umgekehrt ? 2 - k : k };
    }),
    ohneOrt: alle.length - mitOrt.length,
    leer: mitOrt.length === 0,
  };
}

/** Passt eine Schule zur Suche? Groß- und Kleinschreibung zählen nicht. */
export function passt(schule, suche) {
  const s = String(suche ?? '').trim().toLowerCase();
  return !s || String(schule?.name ?? '').toLowerCase().includes(s);
}

export default gebietskarte;
