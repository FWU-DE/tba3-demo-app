// Lernpfade aus Aufgabenempfehlungen — Berechnung.
//
// Aus dem Rückmeldeportal des ISQ („Fördern & Lernpfade“, Beta): Die
// Lehrkraft stellt aus empfohlenen Aufgaben Lernpfade zusammen, die
// Schüler:innen abarbeiten und abhaken. Das schließt die Lücke zwischen
// Befund und Unterricht — was eine Rückmeldung empfiehlt, landet als Aufgabe
// bei den Kindern.
//
// Aufgabenkatalog und Empfehlungen sind nicht Teil der TBA3-Schnittstelle
// (der Materialentwurf berührt es). Der Baustein bekommt die Pfade deshalb
// von außen und rechnet nur den Fortschritt; was erledigt ist, meldet er per
// Ereignis, speichern muss die Anwendung.

export const NAME = 'lernpfade';

export const STANDARD = {
  titel: '',
  /**
   * [{ id, titel, fuer?, schritte: [{ id, titel, art?, link?, erledigt? }] }]
   * — `fuer` sagt, für wen der Pfad gedacht ist (etwa „Stufe II, Leseverstehen“),
   * `art` was ein Schritt ist (Aufgabe, Video, Übung …), `link` nur http(s).
   */
  pfade: [],
  /** 'lehrkraft' zeigt den Fortschritt, 'schueler' lässt Schritte abhaken. */
  ansicht: 'lehrkraft',
};

const ERLAUBTE_LINKS = /^https?:\/\//i;

/** Ein Link nur, wenn er http(s) ist — alles andere fällt weg. */
export function sichererLink(link) {
  return typeof link === 'string' && ERLAUBTE_LINKS.test(link.trim()) ? link.trim() : null;
}

export function lernpfade(props = {}) {
  const { titel, pfade, ansicht } = { ...STANDARD, ...props };
  const liste = (Array.isArray(pfade) ? pfade : [])
    .filter((p) => p && typeof p === 'object')
    .map((p, i) => {
      const schritte = (Array.isArray(p.schritte) ? p.schritte : [])
        .filter((s) => s && typeof s === 'object' && (s.titel ?? s.id) !== undefined)
        .map((s, j) => ({
          id: String(s.id ?? j),
          titel: String(s.titel ?? s.id),
          art: s.art ? String(s.art) : '',
          link: sichererLink(s.link),
          erledigt: s.erledigt === true,
        }));
      const erledigt = schritte.filter((s) => s.erledigt).length;
      return {
        id: String(p.id ?? i),
        titel: String(p.titel ?? p.id ?? `Pfad ${i + 1}`),
        fuer: p.fuer ? String(p.fuer) : '',
        schritte,
        erledigt,
        gesamt: schritte.length,
        anteil: schritte.length ? Math.round((erledigt / schritte.length) * 100) : 0,
        fertig: schritte.length > 0 && erledigt === schritte.length,
      };
    })
    .filter((p) => p.gesamt > 0);

  return {
    titel,
    ansicht: ansicht === 'schueler' ? 'schueler' : 'lehrkraft',
    pfade: liste,
    leer: liste.length === 0,
  };
}

/** Die Pfade, nachdem ein Schritt umgeschaltet wurde — ohne die Eingabe zu ändern. */
export function umschalten(pfade, pfadId, schrittId) {
  return (Array.isArray(pfade) ? pfade : []).map((p, i) => {
    if (!p || String(p.id ?? i) !== String(pfadId)) return p;
    return {
      ...p,
      schritte: (Array.isArray(p.schritte) ? p.schritte : []).map((s, j) => (
        s && String(s.id ?? j) === String(schrittId) ? { ...s, erledigt: s.erledigt !== true } : s
      )),
    };
  });
}

export default lernpfade;
