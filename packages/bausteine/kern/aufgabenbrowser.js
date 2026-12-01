// Aufgabenbrowser — Berechnung.
//
// Aus den Sachberichten: Aufgaben suchen, ansehen, sammeln und zuweisen, die
// Aufgabe selbst statt nur ihrer Kennung. Erst damit lässt sich prüfen, ob
// eine auffällige Lösungshäufigkeit am Können oder an der Aufgabe lag.
//
// Aufgabeninhalte sind nicht Teil der TBA3-Schnittstelle; sie liefert Kennung
// und Statistik. Der Baustein bekommt den Katalog von außen, sucht darin und
// meldet, was gesammelt wurde; speichern muss die Anwendung.

export const NAME = 'aufgabenbrowser';

export const STANDARD = {
  titel: '',
  /** [{ id, titel, text?, fach?, stufe?, bereich?, loesungshaeufigkeit? }] */
  aufgaben: [],
  /** Kennungen der gesammelten Aufgaben. */
  sammlung: [],
};

const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);

export function aufgabenbrowser(props = {}) {
  const { titel, aufgaben, sammlung } = { ...STANDARD, ...props };
  const gesammelt = new Set((Array.isArray(sammlung) ? sammlung : []).map(String));
  const liste = (Array.isArray(aufgaben) ? aufgaben : [])
    .filter((a) => a && typeof a === 'object' && (a.titel ?? a.id) !== undefined)
    .map((a, i) => ({
      id: String(a.id ?? i),
      titel: String(a.titel ?? a.id),
      text: a.text ? String(a.text) : '',
      fach: a.fach ? String(a.fach) : '',
      stufe: a.stufe ? String(a.stufe) : '',
      bereich: a.bereich ? String(a.bereich) : '',
      loesungshaeufigkeit: zahl(a.loesungshaeufigkeit),
      gesammelt: gesammelt.has(String(a.id ?? i)),
    }));
  return {
    titel,
    aufgaben: liste,
    stufen: [...new Set(liste.map((a) => a.stufe).filter(Boolean))],
    gesammelt: liste.filter((a) => a.gesammelt).length,
    leer: liste.length === 0,
  };
}

/** Passt eine Aufgabe zu Suchwort und Stufe? Gesucht wird in Kennung, Titel, Text und Bereich. */
export function passt(aufgabe, suche = '', stufe = '') {
  if (stufe && aufgabe?.stufe !== stufe) return false;
  const s = String(suche ?? '').trim().toLowerCase();
  if (!s) return true;
  return [aufgabe?.id, aufgabe?.titel, aufgabe?.text, aufgabe?.bereich].some((w) => String(w ?? '').toLowerCase().includes(s));
}

/** Die Sammlung, nachdem eine Aufgabe hinein- oder herausgenommen wurde. */
export function sammeln(sammlung, id) {
  const liste = (Array.isArray(sammlung) ? sammlung : []).map(String);
  const k = String(id);
  return liste.includes(k) ? liste.filter((x) => x !== k) : [...liste, k];
}

export default aufgabenbrowser;
