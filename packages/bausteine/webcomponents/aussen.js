// Der Hinweis „Daten von außen“ für Bausteine, deren Daten nicht aus der
// TBA3-Schnittstelle kommen (Ortsangaben, Fragebögen, Aufgabeninhalte) oder
// aus einem Entwurf (/materials). Er steht sichtbar am Baustein, damit niemand
// eine Anzeige für eine Auswertung der Schnittstelle hält, die keine ist.

import { h } from './svg.js';

export const AUSSEN_STIL = `
.aussen { margin: var(--tba3-_abstand) 0 0; font-size: 0.8em; color: var(--tba3-_farbe-text-gedaempft); border-left: 3px solid var(--tba3-_farbe-linie); padding-left: 6px; }
`;

/** Ein sichtbarer Hinweis mit dem Text `schluessel` aus kern/texte.js. */
export function aussen(t, schluessel) {
  return h('p', { class: 'aussen', role: 'note', text: t(schluessel) });
}
