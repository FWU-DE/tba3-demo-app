// Tabelle der Teilgruppen — Berechnung.
//
// Aus tba3-elements von indibit (`subgroups-table`, MIT) und dem Reiter
// „Schulübersicht“ der Schulaufsichtsrückmeldung: die Schulen eines Bezirks
// oder die Klassen einer Schule als sortierbare Tabelle, die übergeordneten
// Ebenen als feste Zeilen oben, eine umschaltbare Kennzahl und der Abstand zum
// Vergleich. Die Arbeitsliste der Schulaufsicht.
//
// Gefärbt wird der Abstand, nicht der Wert: wie bei der Abweichung je
// Lerngruppe nach günstig und ungünstig, mit derselben Schwelle.

import { wertung } from './abweichung-je-gruppe.js';

export const NAME = 'teilgruppen-tabelle';

export const STANDARD = {
  titel: '',
  /** [{ id, label, richtung?, einheit? }] — die Kennzahlen zum Umschalten. */
  kennzahlen: [],
  /** Id der gezeigten Kennzahl; ohne Angabe die erste. */
  kennzahl: null,
  /** [{ id, label, werte: { kennzahl: zahl }, n? }] — die übergeordneten Ebenen, fest oben (Land, Bezirk …). */
  oben: [],
  /** [{ id, label, werte: { kennzahl: zahl }, n? }] — die Teilgruppen. */
  gruppen: [],
  /** Id der Zeile aus `oben`, gegen die der Abstand gerechnet wird; ohne Angabe die erste. */
  vergleich: null,
  /** 'wert' (Vorgabe) | 'abstand' | 'label' — sortiert werden nur die Teilgruppen. */
  sortierung: 'wert',
  /** 'ab' | 'auf' */
  richtung: 'ab',
  schwelle: 5,
};

const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);

export function tabelle(props = {}) {
  const p = { ...STANDARD, ...props };
  const kennzahlen = (Array.isArray(p.kennzahlen) ? p.kennzahlen : []).filter((k) => k && k.id !== undefined);
  const aktiv = kennzahlen.find((k) => k.id === p.kennzahl) ?? kennzahlen[0] ?? null;
  const oben = (Array.isArray(p.oben) ? p.oben : []).filter((z) => z && typeof z === 'object');
  const gruppen = (Array.isArray(p.gruppen) ? p.gruppen : []).filter((z) => z && typeof z === 'object');
  const wertVon = (zeile) => (aktiv ? zahl(zeile.werte?.[aktiv.id]) : null);
  const bezug = oben.find((z) => z.id === p.vergleich) ?? oben[0] ?? null;
  const basis = bezug ? wertVon(bezug) : null;
  const einheit = aktiv?.einheit ?? '%';
  const richtungKennzahl = aktiv?.richtung ?? 'hoeher-besser';

  const zeile = (z, fest) => {
    const wert = wertVon(z);
    const abstand = wert === null || basis === null || z === bezug ? null : Math.round((wert - basis) * 10) / 10;
    return {
      id: z.id ?? z.label,
      label: z.label ?? String(z.id ?? ''),
      n: zahl(z.n),
      fest,
      wert,
      wertText: wert === null ? '–' : `${Math.round(wert)}${einheit}`,
      abstand,
      abstandText: abstand === null ? '' : `${abstand > 0 ? '+' : ''}${String(abstand).replace('.', ',')}`,
      wertung: abstand === null ? null : wertung(abstand, p.schwelle, richtungKennzahl),
    };
  };

  const teil = gruppen.map((z) => zeile(z, false));
  const faktor = p.richtung === 'auf' ? 1 : -1;
  const ohneWertHinten = (a, b, wa, wb) => {
    if (wa === null && wb === null) return 0;
    if (wa === null) return 1;
    if (wb === null) return -1;
    return faktor * (wa - wb);
  };
  if (p.sortierung === 'label') teil.sort((a, b) => faktor * String(a.label).localeCompare(String(b.label), 'de'));
  else if (p.sortierung === 'abstand') teil.sort((a, b) => ohneWertHinten(a, b, a.abstand, b.abstand));
  else teil.sort((a, b) => ohneWertHinten(a, b, a.wert, b.wert));

  return {
    titel: p.titel,
    kennzahlen: kennzahlen.map((k) => ({ id: k.id, label: k.label ?? String(k.id), aktiv: k === aktiv })),
    kennzahl: aktiv ? { id: aktiv.id, label: aktiv.label ?? String(aktiv.id) } : null,
    bezug: bezug ? { id: bezug.id, label: bezug.label } : null,
    sortierung: p.sortierung,
    richtung: p.richtung,
    oben: oben.map((z) => zeile(z, true)),
    zeilen: teil,
    leer: !aktiv || (oben.length === 0 && teil.length === 0),
  };
}

export default tabelle;
