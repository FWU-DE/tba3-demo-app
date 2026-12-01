// Aufgabenvorschau — Berechnung.
//
// Aus den kompetenztest.de-Rückmeldungen: die Aufgabe selbst in einem
// Überlagerungsfenster, aus der Tabelle heraus geöffnet. Ohne sie ist eine
// auffällige Lösungshäufigkeit eine Zahl, über die sich nicht entscheiden
// lässt, ob sie am Können lag oder an der Aufgabe.
//
// Aufgabeninhalte sind nicht Teil der TBA3-Schnittstelle. Der Baustein
// bekommt die Aufgabe von außen; ein Bild nur über http(s).

import { sichererLink } from './lernpfade.js';

export const NAME = 'aufgabenvorschau';

export const STANDARD = {
  /** { id, titel, text?, bild?, bildText?, stufe?, loesungshaeufigkeit?, erwartet? } */
  aufgabe: null,
  offen: false,
  /** true zeigt die Aufgabe an Ort und Stelle statt als Überlagerung, etwa in einer Übersicht. */
  eingebettet: false,
};

const zahl = (w) => (typeof w === 'number' && Number.isFinite(w) ? w : null);

export function aufgabenvorschau(props = {}) {
  const { aufgabe, offen, eingebettet } = { ...STANDARD, ...props };
  if (!aufgabe || typeof aufgabe !== 'object' || (aufgabe.titel ?? aufgabe.id) === undefined) {
    return { offen: false, eingebettet: eingebettet === true, aufgabe: null };
  }
  return {
    offen: offen === true,
    eingebettet: eingebettet === true,
    aufgabe: {
      id: String(aufgabe.id ?? ''),
      titel: String(aufgabe.titel ?? aufgabe.id),
      text: aufgabe.text ? String(aufgabe.text) : '',
      bild: sichererLink(aufgabe.bild),
      bildText: aufgabe.bildText ? String(aufgabe.bildText) : '',
      stufe: aufgabe.stufe ? String(aufgabe.stufe) : '',
      loesungshaeufigkeit: zahl(aufgabe.loesungshaeufigkeit),
      erwartet: zahl(aufgabe.erwartet),
    },
  };
}

export default aufgabenvorschau;
