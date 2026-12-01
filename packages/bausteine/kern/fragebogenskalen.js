// Fragebogenskalen neben dem Testergebnis — Berechnung.
//
// Aus den zepf-Rückmeldungen (dort mit fiktiven Werten): Selbstwirksamkeit
// und Unterrichtsqualität aus dem Begleitfragebogen, je Gruppe als Boxplot.
// Stellt neben das Testergebnis, wie die Klasse ihren Unterricht und sich
// selbst sieht.
//
// Fragebogendaten sind nicht Teil der TBA3-Schnittstelle. Der Baustein bekommt
// die Kennwerte (Minimum, Quartile, Median, Maximum) je Skala und Gruppe von
// außen und rechnet sie nur auf die Antwortskala um.

export const NAME = 'fragebogenskalen';

export const STANDARD = {
  titel: '',
  /** Die Antwortskala: { min, max, unten, oben } — etwa 1 bis 4, „trifft nicht zu“ bis „trifft zu“. */
  antworten: { min: 1, max: 4, unten: '', oben: '' },
  /** [{ id, label }] */
  skalen: [],
  /** [{ id, label, werte: { [skala]: { min, q1, median, q3, max } } }] */
  gruppen: [],
};

const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);

/** Fünf Kennwerte prüfen und ordnen; null, wenn der Median fehlt. */
export function kennwerte(roh) {
  if (!roh || typeof roh !== 'object') return null;
  const median = zahl(roh.median);
  if (median === null) return null;
  const [min, q1, q3, max] = ['min', 'q1', 'q3', 'max'].map((k) => zahl(roh[k]) ?? median);
  const sortiert = [min, q1, median, q3, max].sort((a, b) => a - b);
  return { min: sortiert[0], q1: sortiert[1], median: sortiert[2], q3: sortiert[3], max: sortiert[4] };
}

export function fragebogenskalen(props = {}) {
  const { titel, antworten, skalen, gruppen } = { ...STANDARD, ...props };
  const a = antworten && typeof antworten === 'object' ? antworten : {};
  let unten = zahl(a.min) ?? 1;
  let oben = zahl(a.max) ?? 4;
  if (oben <= unten) [unten, oben] = [1, 4];
  const lage = (w) => Math.min(1, Math.max(0, (w - unten) / (oben - unten)));
  const gs = (Array.isArray(gruppen) ? gruppen : []).filter((g) => g && typeof g === 'object');
  const zeilen = (Array.isArray(skalen) ? skalen : [])
    .filter((s) => s && typeof s === 'object' && (s.label ?? s.id) !== undefined)
    .map((s, i) => {
      const id = String(s.id ?? i);
      const boxen = gs.map((g, j) => {
        const k = kennwerte(g.werte?.[id]);
        if (!k) return null;
        return {
          gruppe: String(g.label ?? g.id ?? j), ...k,
          lage: { min: lage(k.min), q1: lage(k.q1), median: lage(k.median), q3: lage(k.q3), max: lage(k.max) },
        };
      }).filter(Boolean);
      return { id, label: String(s.label ?? s.id), boxen };
    })
    .filter((z) => z.boxen.length > 0);
  return {
    titel,
    antworten: { min: unten, max: oben, unten: a.unten ? String(a.unten) : '', oben: a.oben ? String(a.oben) : '' },
    zeilen,
    leer: zeilen.length === 0,
  };
}

export default fragebogenskalen;
