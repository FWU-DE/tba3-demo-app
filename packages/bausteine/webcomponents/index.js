// Native Web Components für alle Bausteine.
//
// Jeder Baustein ist hier die **eine echte Implementierung**: echtes DOM,
// echte Ereignis-Empfänger, Shadow DOM. Die Vue- und React-Fassungen sind
// Hüllen um genau diese Elemente — damit gibt es die Visualisierung einmal,
// nicht dreimal, und sie kann in keiner Fassung anders aussehen oder anders
// reagieren.
//
// Keine Abhängigkeit, kein Build:
//
//   <script type="module">
//     import { registrieren } from '/bausteine/webcomponents/index.js';
//     registrieren();
//   </script>
//   <tba3-aufgaben-tabelle id="t"></tba3-aufgaben-tabelle>
//   <script type="module">
//     document.getElementById('t').items = [...];
//   </script>

import { BAUPLAN as LEISTE, KompetenzstufenLeisteElement } from './kompetenzstufen-leiste.js';
import { BAUPLAN as TABELLE, AufgabenTabelleElement } from './aufgaben-tabelle.js';
import { BAUPLAN as VERGLEICH, MittelwertVergleichElement } from './mittelwert-vergleich.js';
import { BAUPLAN as ERWARTUNG, ErwartetTatsaechlichElement } from './erwartet-tatsaechlich.js';
import { BAUPLAN as BAENDER, PerzentilbaenderElement } from './perzentilbaender.js';
import { BAUPLAN as SCHUELER, SchuelerTabelleElement } from './schueler-tabelle.js';
import { BAUPLAN as KARTEN, UebersichtskartenElement } from './uebersichtskarten.js';
import { BAUPLAN as STREU, StreudiagrammElement } from './streudiagramm.js';
import { BAUPLAN as BISTA, BistaVerteilungElement } from './bista-verteilung.js';
import { BAUPLAN as VERLAUF, LernstandsVerlaufElement } from './lernstands-verlauf.js';
import { BAUPLAN as HEATMAP, AufgabenHeatmapElement } from './aufgaben-heatmap.js';
import { BAUPLAN as KACHEL, KennzahlKachelElement } from './kennzahl-kachel.js';
import { BAUPLAN as RING, KontextmerkmalRingElement } from './kontextmerkmal-ring.js';
import { BAUPLAN as ERREICHUNG, StandardErreichungElement } from './standard-erreichung.js';
import { BAUPLAN as SAETZE, ZeugnissaetzeElement } from './zeugnissaetze.js';
import { BAUPLAN as FIGUREN, LernverlaufFigurenElement } from './lernverlauf-figuren.js';
import { BAUPLAN as SELBST, SelbsteinschaetzungElement } from './selbsteinschaetzung.js';
import { BAUPLAN as GLOSSAR, GlossarElement } from './glossar.js';
import { BAUPLAN as GRADIENT, MerkmalGradientElement } from './merkmal-gradient.js';
import { BAUPLAN as ABWEICHUNG, AbweichungJeGruppeElement } from './abweichung-je-gruppe.js';
import { BAUPLAN as PYRAMIDE, GruppenPyramideElement } from './gruppen-pyramide.js';
import { BAUPLAN as NETZ, NetzdiagrammElement } from './netzdiagramm.js';
import { BAUPLAN as HOMOGEN, HomogenitaetElement } from './homogenitaet.js';
import { BAUPLAN as RINGE, AufgabenringElement } from './aufgabenring.js';
import { BAUPLAN as HINWEISE, HinweiseElement } from './hinweise.js';
import { BAUPLAN as TEILGRUPPEN, TeilgruppenTabelleElement } from './teilgruppen-tabelle.js';
import { BAUPLAN as LERNPFADE, LernpfadeElement } from './lernpfade.js';
import { BAUPLAN as MATERIAL, MaterialanbindungElement } from './materialanbindung.js';
import { BAUPLAN as AUSZEICHNUNGEN, AuszeichnungenElement } from './auszeichnungen.js';
import { BAUPLAN as EINZELBERICHT, EinzelberichtElement } from './einzelbericht.js';
import { BAUPLAN as ABLAUF, GefuehrterAblaufElement } from './gefuehrter-ablauf.js';
import { BAUPLAN as KARTE, GebietskarteElement } from './gebietskarte.js';
import { BAUPLAN as FRAGEBOGEN, FragebogenskalenElement } from './fragebogenskalen.js';
import { BAUPLAN as BROWSER, AufgabenbrowserElement } from './aufgabenbrowser.js';
import { BAUPLAN as VORSCHAU, AufgabenvorschauElement } from './aufgabenvorschau.js';
import { elementKlasse, spracheVon } from './baustein-element.js';

export const PRAEFIX = 'tba3-';

/**
 * Alle Baupläne — das Verzeichnis, aus dem sich jede Fassung bedient.
 *
 * Reihenfolge: erst die fünf aus der ersten Runde, dann die vier aus dem
 * Katalog umgezogenen, dann die drei, die es nur hier gibt — zuletzt die drei
 * aus den Rückmeldungen des Konsortiums herausgezogenen.
 */
export const BAUPLAENE = [
  LEISTE, TABELLE, VERGLEICH, ERWARTUNG, BAENDER,
  SCHUELER, KARTEN, STREU, BISTA,
  VERLAUF, HEATMAP, KACHEL,
  RING, ERREICHUNG, SAETZE,
  FIGUREN, SELBST, GLOSSAR,
  GRADIENT, ABWEICHUNG, PYRAMIDE, NETZ,
  HOMOGEN, RINGE, HINWEISE, TEILGRUPPEN, LERNPFADE,
  MATERIAL, AUSZEICHNUNGEN, EINZELBERICHT, ABLAUF, KARTE, FRAGEBOGEN, BROWSER, VORSCHAU,
];

/** Elementklassen, nach Elementnamen. */
export const ELEMENTE = {
  [`${PRAEFIX}${LEISTE.name}`]: KompetenzstufenLeisteElement,
  [`${PRAEFIX}${TABELLE.name}`]: AufgabenTabelleElement,
  [`${PRAEFIX}${VERGLEICH.name}`]: MittelwertVergleichElement,
  [`${PRAEFIX}${ERWARTUNG.name}`]: ErwartetTatsaechlichElement,
  [`${PRAEFIX}${BAENDER.name}`]: PerzentilbaenderElement,
  [`${PRAEFIX}${SCHUELER.name}`]: SchuelerTabelleElement,
  [`${PRAEFIX}${KARTEN.name}`]: UebersichtskartenElement,
  [`${PRAEFIX}${STREU.name}`]: StreudiagrammElement,
  [`${PRAEFIX}${BISTA.name}`]: BistaVerteilungElement,
  [`${PRAEFIX}${VERLAUF.name}`]: LernstandsVerlaufElement,
  [`${PRAEFIX}${HEATMAP.name}`]: AufgabenHeatmapElement,
  [`${PRAEFIX}${KACHEL.name}`]: KennzahlKachelElement,
  [`${PRAEFIX}${RING.name}`]: KontextmerkmalRingElement,
  [`${PRAEFIX}${ERREICHUNG.name}`]: StandardErreichungElement,
  [`${PRAEFIX}${SAETZE.name}`]: ZeugnissaetzeElement,
  [`${PRAEFIX}${FIGUREN.name}`]: LernverlaufFigurenElement,
  [`${PRAEFIX}${SELBST.name}`]: SelbsteinschaetzungElement,
  [`${PRAEFIX}${GLOSSAR.name}`]: GlossarElement,
  [`${PRAEFIX}${GRADIENT.name}`]: MerkmalGradientElement,
  [`${PRAEFIX}${ABWEICHUNG.name}`]: AbweichungJeGruppeElement,
  [`${PRAEFIX}${PYRAMIDE.name}`]: GruppenPyramideElement,
  [`${PRAEFIX}${NETZ.name}`]: NetzdiagrammElement,
  [`${PRAEFIX}${HOMOGEN.name}`]: HomogenitaetElement,
  [`${PRAEFIX}${RINGE.name}`]: AufgabenringElement,
  [`${PRAEFIX}${HINWEISE.name}`]: HinweiseElement,
  [`${PRAEFIX}${TEILGRUPPEN.name}`]: TeilgruppenTabelleElement,
  [`${PRAEFIX}${LERNPFADE.name}`]: LernpfadeElement,
  [`${PRAEFIX}${MATERIAL.name}`]: MaterialanbindungElement,
  [`${PRAEFIX}${AUSZEICHNUNGEN.name}`]: AuszeichnungenElement,
  [`${PRAEFIX}${EINZELBERICHT.name}`]: EinzelberichtElement,
  [`${PRAEFIX}${ABLAUF.name}`]: GefuehrterAblaufElement,
  [`${PRAEFIX}${KARTE.name}`]: GebietskarteElement,
  [`${PRAEFIX}${FRAGEBOGEN.name}`]: FragebogenskalenElement,
  [`${PRAEFIX}${BROWSER.name}`]: AufgabenbrowserElement,
  [`${PRAEFIX}${VORSCHAU.name}`]: AufgabenvorschauElement,
};

/**
 * Alle Elemente registrieren. Mehrfaches Aufrufen ist harmlos: bereits
 * vergebene Namen werden übersprungen, sonst wirft der zweite Aufruf.
 *
 * @returns {string[]} die in diesem Aufruf vergebenen Namen
 */
export function registrieren(praefix = PRAEFIX) {
  if (typeof customElements === 'undefined') return [];
  const vergeben = [];
  for (const bauplan of BAUPLAENE) {
    const name = praefix + bauplan.name;
    if (customElements.get(name)) continue;
    customElements.define(
      name,
      praefix === PRAEFIX ? ELEMENTE[name] : elementKlasse(bauplan),
    );
    vergeben.push(name);
  }
  return vergeben;
}

export { elementKlasse, spracheVon };
export default registrieren;
