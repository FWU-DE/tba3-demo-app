// Der Anspruch des Pakets: jede Visualisierung gibt es als Web Component,
// Vue- und React-Komponente, alle drei zeigen dasselbe und reagieren gleich.
//
// Gegenüber dem ersten Entwurf prüfen diese Tests nicht mehr Zeichenketten,
// sondern **gerendertes DOM und Verhalten** — Klicks, Tastatur, Sortierung,
// Ereignisse. Genau das war der Grund für den Umbau.

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import { createApp, h } from 'vue';

import { BAUPLAENE, ELEMENTE, PRAEFIX, registrieren } from '../webcomponents/index.js';
import { KOMPONENTEN as VUE, bausteine } from '../vue/index.js';
import { KOMPONENTEN as REACT } from '../react/index.js';
import { THEMA } from '../kern/thema.js';
import { naechsteSortierung, zeilen as tabellenZeilen } from '../kern/aufgaben-tabelle.js';
import { geometrie as leisteGeometrie } from '../kern/kompetenzstufen-leiste.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const STUFEN = [
  { nameShort: 'I', pct: 8 }, { nameShort: 'II', pct: 22 }, { nameShort: 'III', pct: 34 },
  { nameShort: 'IV', pct: 24 }, { nameShort: 'V', pct: 12 },
];

const DATEN = {
  'kompetenzstufen-leiste': {
    title: '3a Deutsch',
    rows: [
      { label: 'Klasse 3a', total: 25, levels: STUFEN },
      { label: 'Fairer Vergleich', total: 480, fair: true, levels: STUFEN },
    ],
  },
  'aufgaben-tabelle': {
    title: 'Aufgaben',
    items: [
      { label: 'LE-026', exercise: 'Geheimsache', level: 'II', actual: 41, expected: 63 },
      { label: 'LE-027', exercise: 'Ausflug', level: 'IV', actual: 88, expected: 72 },
      { label: 'LE-028', exercise: 'Brief', level: 'III', actual: 60, expected: 58 },
    ],
  },
  'mittelwert-vergleich': {
    title: 'Mittelwerte',
    rows: [
      { label: 'Klasse 3a', mean: 62, ciLow: 55, ciHigh: 69, n: 25 },
      { label: 'Fairer Vergleich', mean: 58, fair: true, n: 480 },
    ],
  },
  'erwartet-tatsaechlich': {
    title: 'Erwartung',
    items: [
      { label: 'LE-026', level: 'II', actual: 41, expected: 63 },
      { label: 'LE-027', level: 'IV', actual: 88, expected: 72 },
    ],
  },
  perzentilbaender: {
    title: 'Teilbereiche',
    items: [
      { label: 'Lesen', bandLeft: 35, bandRight: 70, studentScore: 52 },
      { label: 'Zuhören', bandLeft: 40, bandRight: 75, studentScore: null },
    ],
  },
  'schueler-tabelle': {
    title: 'Lösungen je Schüler:in',
    rows: [
      { id: 's1', name: 'Anna B.', domains: {
        total: { pctCorrect: 72, pctOmitted: 4, pctIncorrect: 24 },
        reading: { pctCorrect: 80, pctOmitted: 0, pctIncorrect: 20 },
        listening: { pctCorrect: 64, pctOmitted: 8, pctIncorrect: 28 },
      } },
      { id: 's2', name: 'Ben C.', domains: {
        total: { pctCorrect: 48, pctOmitted: 12, pctIncorrect: 40 },
        reading: { pctCorrect: 55, pctOmitted: 10, pctIncorrect: 35 },
        listening: { pctCorrect: 41, pctOmitted: 14, pctIncorrect: 45 },
      } },
      // Abwesend: keine Werte, muss trotzdem eine Zeile ergeben
      { id: 's3', name: 'Cem D.', absent: true, absentMessage: 'entschuldigt', domains: {} },
    ],
  },
  uebersichtskarten: {
    title: 'Teilbereiche im Überblick',
    karten: [
      { id: 'lesen', label: 'Lesen', wert: 68, einheit: '%',
        anteile: [
          { label: 'gelöst', wert: 68 },
          { label: 'falsch', wert: 24 },
          { label: 'ausgelassen', wert: 8 },
        ],
        details: [{ label: 'Aufgaben', wert: 12 }, { label: 'Erwartet', wert: '62 %' }] },
      { id: 'zuhoeren', label: 'Zuhören', wert: 54, einheit: '%',
        anteile: [
          { label: 'gelöst', wert: 54 },
          { label: 'falsch', wert: 38 },
          { label: 'ausgelassen', wert: 8 },
        ] },
    ],
  },
  streudiagramm: {
    title: 'Schüler:innen nach Stufe und Lösungsquote',
    mittelwert: 62,
    punkte: [
      { id: 's1', name: 'Anna B.', x: 4, y: 78, details: [{ label: 'Lesen', wert: '80 %' }] },
      { id: 's2', name: 'Ben C.', x: 2, y: 41 },
      // Gleicher Rasterplatz wie s2 — muss versetzt werden, nicht verdeckt
      { id: 's3', name: 'Cem D.', x: 2, y: 41 },
    ],
  },
  'bista-verteilung': {
    title: 'BISTA-Punkte der Lerngruppe',
    mittelwert: 468,
    schueler: [
      { id: 's1', name: 'Anna B.', punkte: 512 },
      { id: 's2', name: 'Ben C.', punkte: 421 },
      { id: 's3', name: 'Cem D.', punkte: 470 },
    ],
  },
  'lernstands-verlauf': {
    title: 'Lernstand über drei Erhebungen',
    punkte: [
      { label: 'Herbst', mean: 54, ciLow: 47, ciHigh: 61, n: 25 },
      { label: 'Winter', mean: 61, ciLow: 55, ciHigh: 67, n: 25 },
      { label: 'Frühjahr', mean: 66, ciLow: 60, ciHigh: 72, n: 24 },
    ],
    vergleich: [{ mean: 52 }, { mean: 56 }, { mean: 59 }],
  },
  'aufgaben-heatmap': {
    title: 'Aufgaben nach Lerngruppe',
    zeilen: [{ id: 'le-026', label: 'LE-026' }, { id: 'le-027', label: 'LE-027' }],
    spalten: [{ id: '3a', label: '3a' }, { id: '3b', label: '3b' }],
    werte: [
      { zeile: 'le-026', spalte: '3a', wert: 41, erwartet: 63 },
      { zeile: 'le-026', spalte: '3b', wert: 66, erwartet: 63 },
      { zeile: 'le-027', spalte: '3a', wert: 88, erwartet: 72 },
      // 'le-027'/'3b' fehlt mit Absicht: eine leere Zelle ist kein Nullwert
    ],
  },
  'kennzahl-kachel': {
    label: 'Mittlere Lösungsquote',
    wert: 62,
    vergleich: 58,
    verlauf: [54, 57, 59, 62],
    hinweis: '25 Schüler:innen',
  },
  'kontextmerkmal-ring': {
    label: 'Sprache zuhause',
    segmente: [
      { label: 'Deutsch', wert: 17, farbe: '#2563eb' },
      { label: 'andere', wert: 8, farbe: '#eab308' },
    ],
  },
  'standard-erreichung': {
    label: 'Mindeststandard erreicht',
    zeilen: [
      { label: 'Deutsch', wert: 83, gesamt: 120 },
      { label: 'Französisch', wert: 76, gesamt: 94 },
    ],
  },
  zeugnissaetze: {
    titel: 'Vorschläge für das Zeugnis',
    werte: { name: 'Anna', stufe: 'III', domaene: 'Leseverstehen' },
    saetze: [
      { id: 's1', stufe: 'III', vorlage: '{name} erreicht im {domaene} die Kompetenzstufe {stufe}.',
        grundlage: 'Kompetenzstufe {stufe} im {domaene}' },
      { id: 's2', vorlage: '{name} arbeitet zunehmend selbstständig.' },
    ],
  },
  'lernverlauf-figuren': {
    zeitpunkte: [{ id: 'h', label: 'Herbst' }, { id: 'f', label: 'Frühjahr' }],
    zonen: [
      { label: 'Silbe', von: 0, bis: 50 },
      { label: 'Fink', von: 50, bis: 75 },
      { label: 'Adler', von: 75, bis: 100 },
    ],
    personen: [
      { id: 'p1', name: 'Anna B.', werte: [{ zeitpunkt: 'h', wert: 48 }, { zeitpunkt: 'f', wert: 66 }] },
      { id: 'p2', name: 'Ben C.', werte: [{ zeitpunkt: 'h', wert: 72 }, { zeitpunkt: 'f', wert: 81 }] },
    ],
  },
  selbsteinschaetzung: {
    zeilen: [
      { label: 'Lesen', selbst: 80, gemessen: 62 },
      { label: 'Zuhören', selbst: 55, gemessen: 58 },
    ],
  },
  glossar: {
    eintraege: [
      { id: 'ks', begriff: 'Kompetenzstufe', erklaerung: 'Fünf Stufen von I bis V.' },
      { id: 'fv', begriff: 'Fairer Vergleich', erklaerung: 'Schulen ähnlicher Zusammensetzung.', auch: ['Standorttyp'] },
    ],
  },
  'merkmal-gradient': {
    titel: 'Lösungsquote nach Merkmal',
    merkmal: 'Geschlecht',
    auspraegungen: [{ id: 'f', label: 'weiblich' }, { id: 'm', label: 'männlich' }, { id: 'd', label: 'divers' }],
    reihen: [
      { id: 'klasse', label: '8a', werte: { f: 61, m: 54, d: 50 }, n: { f: 12, m: 11, d: 1 } },
      { id: 'schule', label: 'Schule', werte: { f: 58, m: 56 } },
      { id: 'land', label: 'Land', werte: { f: 57, m: 55, d: 52 } },
    ],
  },
  'abweichung-je-gruppe': {
    titel: 'Anteil ab Regelstandard',
    bezug: { label: 'Schule', wert: 58 },
    gruppen: [
      { id: '3a', label: '3a', wert: 64, n: 25 },
      { id: '3b', label: '3b', wert: 55, n: 24 },
      { id: '3c', label: '3c', wert: 47, n: 26 },
    ],
  },
  'gruppen-pyramide': {
    titel: 'Kompetenzstufen im Vergleich',
    links: { label: '3a', stufen: [{ stufe: 'I', anteil: 8 }, { stufe: 'II', anteil: 22 }, { stufe: 'III', anteil: 34 }, { stufe: 'IV', anteil: 24 }, { stufe: 'V', anteil: 12 }] },
    rechts: { label: '3b', stufen: [{ stufe: 'I', anteil: 16 }, { stufe: 'II', anteil: 28 }, { stufe: 'III', anteil: 30 }, { stufe: 'IV', anteil: 18 }, { stufe: 'V', anteil: 8 }] },
  },
  netzdiagramm: {
    titel: 'Profil über die Leitideen',
    achsen: [
      { id: 'zo', label: 'Zahl' }, { id: 'gm', label: 'Messen' }, { id: 'rf', label: 'Raum und Form' },
      { id: 'ms', label: 'Funktionen' }, { id: 'dh', label: 'Daten' },
    ],
    reihen: [
      { id: 'person', label: 'S-07', werte: { zo: 70, gm: 45, rf: 80, ms: 55, dh: 62 } },
      { id: 'klasse', label: '8a', werte: { zo: 58, gm: 52, rf: 61, ms: 49, dh: 57 } },
    ],
  },
  lernpfade: {
    titel: 'Lernpfade der 3b',
    ansicht: 'schueler',
    pfade: [
      { id: 'lesen-2', titel: 'Genau lesen', fuer: 'Stufe II, Leseverstehen', schritte: [
        { id: 'a', titel: 'Geheimsache, Teil 1', art: 'Aufgabe', erledigt: true },
        { id: 'b', titel: 'Fragen zum Text', art: 'Übung', link: 'https://example.org/uebung' },
      ] },
    ],
  },
  materialanbindung: {
    titel: 'Fördermaterial',
    befund: '6 Kinder auf Stufe I im Leseverstehen',
    anfrage: { fach: 'Deutsch', stufe: 'I', bereich: 'Lesen' },
    materialien: [
      { id: 'm1', titel: 'Lesespur', fach: 'Deutsch', stufen: ['I', 'II'], bereiche: ['Lesen'], link: 'https://example.org/lesespur' },
      { id: 'm2', titel: 'Bruchrechnen', fach: 'Mathematik', stufen: ['I'] },
    ],
  },
  auszeichnungen: {
    titel: 'Besonders gelungen',
    kennzahlen: { regel: 71, schule: 58 },
    regeln: [{ id: 'r', kennzahl: 'regel', bezug: 'schule', vergleich: '>=', wert: 10, text: '{abstand} Punkte über der Schule' }],
  },
  einzelbericht: {
    name: 'Anna',
    bereiche: [{ id: 'le', label: 'Lesen', stufe: 'III', gekonnt: ['Informationen finden'], naechsterSchritt: 'Schlüsse ziehen' }],
  },
  'gefuehrter-ablauf': {
    titel: 'Bericht in Schritten',
    schritte: [{ id: 'a', titel: 'Überblick', text: 'Wo steht die Klasse?' }, { id: 'b', titel: 'Aufgaben' }],
  },
  gebietskarte: {
    titel: 'Schulen im Bezirk',
    kennzahl: 'Mindeststandard erreicht',
    schulen: [
      { id: 's1', name: 'Grundschule Nord', lat: 52.55, lon: 13.40, wert: 85 },
      { id: 's2', name: 'Grundschule Süd', lat: 52.45, lon: 13.38, wert: 69 },
    ],
  },
  fragebogenskalen: {
    titel: 'Begleitfragebogen',
    skalen: [{ id: 'sw', label: 'Selbstwirksamkeit' }],
    gruppen: [{ id: '3a', label: '3a', werte: { sw: { min: 1.5, q1: 2.5, median: 3, q3: 3.4, max: 4 } } }],
  },
  aufgabenbrowser: {
    titel: 'Aufgaben',
    aufgaben: [
      { id: 'LE-026', titel: 'Geheimsache', stufe: 'II', bereich: 'Lesen', loesungshaeufigkeit: 41 },
      { id: 'LE-027', titel: 'Ausflug', stufe: 'IV', bereich: 'Lesen', loesungshaeufigkeit: 88 },
    ],
  },
  aufgabenvorschau: {
    offen: true,
    eingebettet: true,
    aufgabe: { id: 'LE-026', titel: 'Geheimsache', text: 'Lies den Text.', stufe: 'II', loesungshaeufigkeit: 41, erwartet: 63 },
  },
  hinweise: {
    titel: 'Hinweise zur Klasse',
    kennzahlen: { unterMindest: 41, schuleUnterMindest: 17, abRegel: 41 },
    regeln: [
      { id: 'mindest', kennzahl: 'unterMindest', bezug: 'schuleUnterMindest', vergleich: '>=', wert: 5, prioritaet: 'hoch',
        text: '{unterMindest} % unter dem Mindeststandard, {abstand} Punkte mehr als die Schule.', impuls: 'Welche Kinder brauchen zuerst Förderung?' },
      { id: 'regel', kennzahl: 'abRegel', vergleich: '<', wert: 50, prioritaet: 'mittel', text: 'Weniger als die Hälfte erreicht den Regelstandard ({abRegel} %).' },
    ],
  },
  'teilgruppen-tabelle': {
    titel: 'Schulen im Bezirk',
    kennzahlen: [{ id: 'ms', label: 'Mindeststandard erreicht' }, { id: 'unter', label: 'unter Mindeststandard', richtung: 'niedriger-besser' }],
    oben: [{ id: 'bezirk', label: 'Bezirk', werte: { ms: 78, unter: 22 } }],
    gruppen: [
      { id: 's1', label: 'Grundschule Nord', n: 74, werte: { ms: 85, unter: 15 } },
      { id: 's2', label: 'Grundschule Süd', n: 61, werte: { ms: 69, unter: 31 } },
    ],
  },
  aufgabenring: {
    titel: 'Aufgaben je Leitidee',
    ringe: [
      { id: 'zo', label: 'Zahl', aufgaben: [{ id: '1.1', label: '1.1', wert: 82, erwartet: 75 }, { id: '1.2', label: '1.2', wert: 31, erwartet: 60 }, { id: '1.3', label: '1.3', wert: 70, erwartet: 66 }] },
      { id: 'rf', label: 'Raum und Form', aufgaben: [{ id: '2.1', label: '2.1', wert: 55, erwartet: 58 }, { id: '2.2', label: '2.2', wert: 64 }] },
    ],
  },
  homogenitaet: {
    titel: 'Wie unterschiedlich sind die Ergebnisse?',
    gruppen: [
      { id: '8a', label: '8a', streuung: 17.4, n: 27 },
      { id: '8b', label: '8b', streuung: 11.2, n: 26 },
      { id: 'schule', label: 'Schule', streuung: 14.9 },
      { id: 'land', label: 'Land', streuung: 28.3 },
    ],
  },
};

const pascal = (name) => name.replace(/(^|-)([a-zäöü])/g, (_, __, c) => c.toUpperCase());

/** Ein Element anlegen, in den Baum hängen und Eigenschaften setzen. */
function element(name, props) {
  registrieren();
  const el = document.createElement(PRAEFIX + name);
  document.body.append(el);
  if (props) el.props = props;
  return el;
}

/** Klick auslösen. SVG-Elemente haben in jsdom kein .click(); im Browser
 *  schon — deshalb hier immer das echte Ereignis. */
const klicken = (el) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));

/** Auf das zusammengefasste Neuzeichnen warten (queueMicrotask). */
const gezeichnet = () => new Promise((r) => queueMicrotask(r));

/** Vergleichbares Abbild: Struktur und sichtbarer Text, ohne Schreibweisen.
 *
 *  Verglichen wird, was der Baustein selbst baut — also alles im Shadow DOM
 *  außer dem Stilblock. Eine feste Liste von Wurzelelementen wäre hier falsch:
 *  die Kachel ist ein <button>, die Heatmap gibt Tabelle und Skala nebeneinander
 *  aus, und beides ist Absicht. */
function abbild(wurzel) {
  const knoten = [...wurzel.children].filter((k) => k.tagName !== 'STYLE');
  const markup = knoten.length
    ? knoten.map((k) => k.outerHTML).join('')
    : wurzel.innerHTML;
  return markup.replace(/\s+/g, ' ').trim();
}

beforeEach(() => {
  document.body.replaceChildren();
});

describe('Verzeichnis', () => {
  it('führt jeden Baustein mit Namen, Titel, Endpunkt, Standard und Bauplan', () => {
    expect(BAUPLAENE.length).toBeGreaterThanOrEqual(5);
    for (const b of BAUPLAENE) {
      expect(b.name).toMatch(/^[a-zäöüß]+(-[a-zäöüß]+)*$/);
      expect(b.titel).toBeTruthy();
      expect(b.endpunkt).toBeTruthy();
      expect(b.standard).toBeTypeOf('object');
      expect(b.aufbauen).toBeTypeOf('function');
      expect(Array.isArray(b.ereignisse)).toBe(true);
    }
  });

  it('hat für jeden Baustein alle drei Fassungen', () => {
    for (const b of BAUPLAENE) {
      const name = pascal(b.name);
      expect(VUE[name], `Vue: ${b.name}`).toBeTypeOf('object');
      expect(REACT[name], `React: ${b.name}`).toBeTypeOf('function');
      expect(ELEMENTE[PRAEFIX + b.name], `Web Component: ${b.name}`).toBeTypeOf('function');
    }
  });

  it('hat für jeden Baustein Beispieldaten im Test', () => {
    for (const b of BAUPLAENE) expect(DATEN[b.name], b.name).toBeDefined();
  });
});

describe('Kern — reine Berechnung', () => {
  it('liefert Geometrie, keine Zeichenkette', () => {
    const g = leisteGeometrie(DATEN['kompetenzstufen-leiste']);
    expect(g.breite).toBeGreaterThan(0);
    expect(g.zeilen).toHaveLength(2);
    expect(g.zeilen[0].segmente).toHaveLength(5);
    // Segmente liegen lückenlos nebeneinander
    const s = g.zeilen[0].segmente;
    for (let i = 1; i < s.length; i++) {
      expect(s[i].x).toBeCloseTo(s[i - 1].x + s[i - 1].breite, 5);
    }
  });

  it('sortiert stabil und schiebt leere Werte ans Ende', () => {
    const daten = {
      items: [
        { label: 'A', actual: 50, expected: 50 },
        { label: 'B', actual: 90 },
        { label: 'C', actual: 50, expected: 30 },
      ],
      sortierung: 'delta', richtung: 'ab',
    };
    const z = tabellenZeilen(daten);
    expect(z.map((r) => r.label)).toEqual(['C', 'A', 'B']);
    expect(z.at(-1).delta).toBeNull();
  });

  it('schaltet die Sortierrichtung sinnvoll um', () => {
    // Zahlen zuerst absteigend — „die auffälligsten zuerst" ist beim Klick
    // auf eine Kennzahl fast immer gemeint.
    expect(naechsteSortierung('position', 'auf', 'actual')).toEqual({ sortierung: 'actual', richtung: 'ab' });
    expect(naechsteSortierung('position', 'auf', 'exercise')).toEqual({ sortierung: 'exercise', richtung: 'auf' });
    expect(naechsteSortierung('actual', 'ab', 'actual')).toEqual({ sortierung: 'actual', richtung: 'auf' });
  });

  it('kommt ohne Daten aus, statt zu werfen', () => {
    for (const b of BAUPLAENE) {
      const el = element(b.name);
      expect(el.shadowRoot.textContent).toBeTruthy();
      el.remove();
    }
  });
});

describe('Web Component — echtes DOM statt Zeichenkette', () => {
  it('baut echte Knoten, an denen Ereignisse hängen können', async () => {
    const el = element('kompetenzstufen-leiste', DATEN['kompetenzstufen-leiste']);
    await gezeichnet();
    const segmente = el.shadowRoot.querySelectorAll('.balken-segment');
    expect(segmente.length).toBe(10); // 2 Zeilen × 5 Stufen
    expect(segmente[0].namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(segmente[0].getAttribute('tabindex')).toBe('0');
  });

  it('meldet einen Klick auf ein Segment nach außen', async () => {
    const el = element('kompetenzstufen-leiste', DATEN['kompetenzstufen-leiste']);
    await gezeichnet();
    const gehoert = vi.fn();
    el.addEventListener('stufe-gewaehlt', (e) => gehoert(e.detail));
    klicken(el.shadowRoot.querySelectorAll('.balken-segment')[2]);
    expect(gehoert).toHaveBeenCalledOnce();
    expect(gehoert.mock.calls[0][0]).toMatchObject({ zeile: 0, index: 2, nameShort: 'III' });
  });

  it('lässt sich mit der Tastatur bedienen', async () => {
    const el = element('kompetenzstufen-leiste', DATEN['kompetenzstufen-leiste']);
    await gezeichnet();
    const gehoert = vi.fn();
    el.addEventListener('stufe-gewaehlt', gehoert);
    el.shadowRoot.querySelector('.balken-segment')
      .dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(gehoert).toHaveBeenCalledOnce();
  });

  it('sortiert die Tabelle beim Klick auf eine Spalte', async () => {
    const el = element('aufgaben-tabelle', DATEN['aufgaben-tabelle']);
    await gezeichnet();
    const kennungen = () =>
      [...el.shadowRoot.querySelectorAll('tbody .kennung')].map((td) => td.textContent);

    expect(kennungen()).toEqual(['LE-026', 'LE-027', 'LE-028']);

    const gehoert = vi.fn();
    el.addEventListener('sortiert', (e) => gehoert(e.detail));
    // Spalte „Lösungsquote" — Index 3
    el.shadowRoot.querySelectorAll('thead .sortknopf')[3].click();
    await gezeichnet();

    expect(gehoert).toHaveBeenCalledWith({ sortierung: 'actual', richtung: 'ab' });
    expect(kennungen()).toEqual(['LE-027', 'LE-028', 'LE-026']);

    el.shadowRoot.querySelectorAll('thead .sortknopf')[3].click();
    await gezeichnet();
    expect(kennungen()).toEqual(['LE-026', 'LE-028', 'LE-027']);
  });

  it('gibt der Tabelle echte Tabellensemantik', async () => {
    const el = element('aufgaben-tabelle', { ...DATEN['aufgaben-tabelle'], sortierung: 'actual' });
    await gezeichnet();
    expect(el.shadowRoot.querySelector('table')).toBeTruthy();
    expect(el.shadowRoot.querySelectorAll('th[scope="col"]').length).toBeGreaterThan(0);
    expect(el.shadowRoot.querySelector('th[aria-sort]')).toBeTruthy();
  });

  it('fasst mehrere Zuweisungen zu einem Zeichnen zusammen', async () => {
    const el = element('kompetenzstufen-leiste');
    await gezeichnet();
    const vorher = el.shadowRoot.querySelector('figure');
    el.rows = DATEN['kompetenzstufen-leiste'].rows;
    el.title = 'Neu';
    el.domain = 'Lesen';
    // Noch nicht neu gezeichnet — erst im Microtask
    expect(el.shadowRoot.querySelector('figure')).toBe(vorher);
    await gezeichnet();
    expect(el.shadowRoot.querySelector('figcaption').textContent).toContain('Neu');
  });

  it('nimmt Daten als JSON im Attribut, für Seiten ohne eigenes Skript', () => {
    registrieren();
    const el = document.createElement('tba3-perzentilbaender');
    el.setAttribute('items', JSON.stringify([{ label: 'Lesen', bandLeft: 10, bandRight: 90 }]));
    document.body.append(el);
    expect(el.shadowRoot.textContent).toContain('Lesen');
  });

  it('überlebt ungültiges JSON im Attribut', () => {
    registrieren();
    const el = document.createElement('tba3-perzentilbaender');
    el.setAttribute('items', '{kaputt');
    expect(() => document.body.append(el)).not.toThrow();
    expect(el.shadowRoot.querySelector('svg, .leer')).toBeTruthy();
  });

  it('setzt Text als Text, nicht als Markup', async () => {
    const el = element('kompetenzstufen-leiste', {
      rows: [{ label: '<script>böse()</script>', total: 1, levels: [] }],
    });
    await gezeichnet();
    expect(el.shadowRoot.querySelector('script')).toBeNull();
    expect(el.shadowRoot.textContent).toContain('<script>');
  });

  it('lässt sich mehrfach registrieren, ohne zu werfen', () => {
    registrieren();
    expect(() => registrieren()).not.toThrow();
    expect(registrieren()).toEqual([]);
  });
});

describe('Thema — neutral, überschreibbar, mit Dark Mode', () => {
  it('bringt für jede Variable eine helle und eine dunkle Vorgabe mit', () => {
    for (const [name, wert] of Object.entries(THEMA)) {
      expect(name, name).not.toMatch(/^-|^_/);
      expect(wert.hell, `${name}.hell`).toBeTruthy();
      expect(wert.dunkel, `${name}.dunkel`).toBeTruthy();
    }
  });

  // Der Fehler, den diese Prüfung fängt, hat einmal das ganze Theming
  // ausgehebelt: standen die Vorgaben als ":host { --tba3-farbe-text: … }"
  // im Shadow DOM, setzte das Element die Eigenschaft auf sich selbst und
  // schlug damit jeden Wert, den die Seite vererbt. Im dunklen Thema blieb
  // der Text schwarz auf schwarz — und zwar nur dort, deshalb fällt so etwas
  // erst spät auf.
  it('setzt keinen öffentlichen Namen auf :host, sondern liest ihn nur', async () => {
    const el = element('kompetenzstufen-leiste', DATEN['kompetenzstufen-leiste']);
    await gezeichnet();
    const stil = el.shadowRoot.querySelector('style').textContent;
    const zuweisungen = [...stil.matchAll(/(--tba3-[a-z0-9-]+)\s*:/g)].map((m) => m[1]);
    const oeffentlich = zuweisungen.filter((n) => !n.startsWith('--tba3-_'));
    expect(oeffentlich, 'öffentliche Namen dürfen nur gelesen, nie gesetzt werden').toEqual([]);
  });

  it('zeichnet ausschließlich über die private Leitung', async () => {
    for (const b of BAUPLAENE) {
      const el = element(b.name, DATEN[b.name]);
      await gezeichnet();
      const markup = el.shadowRoot.innerHTML;
      // Jede Verwendung außerhalb des Stilblocks muss --tba3-_ nennen
      const ohneStil = markup.replace(/<style>[\s\S]*?<\/style>/, '');
      const roh = [...ohneStil.matchAll(/var\((--tba3-(?!_)[a-z0-9-]+)/g)].map((m) => m[1]);
      expect(roh, `${b.name} zeichnet mit einem öffentlichen Namen`).toEqual([]);
      el.remove();
    }
  });

  // Eine Klammer zu viel macht aus `var(--x))` einen ungültigen Wert — und ein
  // ungültiger Wert ist in SVG nicht leer, sondern schwarz. Genau so stand
  // `<tba3-perzentilbaender>` eine Weile als schwarzer Block auf `/bausteine`:
  // kein Fehler in der Konsole, kein fehlschlagender Test, nur ein Baustein,
  // der aussah wie ein Loch. Geprüft wird beides — die Attribute im
  // gezeichneten DOM und die Deklarationen im Stilblock.
  it('lässt keine unausgeglichene Klammer in einem Wert stehen', async () => {
    const unausgeglichen = (wert) => {
      let tiefe = 0;
      for (const zeichen of wert) {
        if (zeichen === '(') tiefe += 1;
        else if (zeichen === ')') tiefe -= 1;
        if (tiefe < 0) return true;
      }
      return tiefe !== 0;
    };

    const befunde = [];
    for (const b of BAUPLAENE) {
      const el = element(b.name, DATEN[b.name]);
      await gezeichnet();
      const stil = el.shadowRoot.querySelector('style').textContent;
      const markup = el.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, '');

      for (const treffer of markup.matchAll(/="([^"]*var\([^"]*)"/g)) {
        if (unausgeglichen(treffer[1])) befunde.push(`${b.name}: ${treffer[1]}`);
      }
      for (const treffer of stil.matchAll(/:\s*([^;{}]*var\([^;{}]*)/g)) {
        if (unausgeglichen(treffer[1])) befunde.push(`${b.name}: ${treffer[1].trim()}`);
      }
      el.remove();
    }

    expect(befunde).toEqual([]);
  });

  it('bringt für jede Vorgabe beide Modi mit', async () => {
    const el = element('kompetenzstufen-leiste', DATEN['kompetenzstufen-leiste']);
    await gezeichnet();
    const stil = el.shadowRoot.querySelector('style').textContent;
    // Welcher Modus gilt, entscheidet das `color-scheme` der Seite — nicht
    // das Betriebssystem; `thema.test.mjs` nebenan erklärt, warum.
    expect(stil).toContain('light-dark(');
    // und einen Weg, den Modus am Element zu erzwingen
    expect(stil).toContain('data-thema="dunkel"');
  });

  it('enthält keine Markenfarbe einer bestimmten Seite', () => {
    // Die Bausteine sollen überall einsetzbar sein — VIDIS-Blau gehört in die
    // umgebende Seite, nicht in die Bibliothek.
    const werte = Object.values(THEMA)
      .flatMap((w) => [w.hell, w.dunkel])
      .join(' ')
      .toLowerCase();
    expect(werte).not.toContain('#0000c4');
  });

  it('lässt die Seite jede Variable überschreiben', async () => {
    const el = element('kompetenzstufen-leiste', DATEN['kompetenzstufen-leiste']);
    await gezeichnet();
    const stil = el.shadowRoot.querySelector('style').textContent;
    for (const name of Object.keys(THEMA)) {
      expect(stil, name).toContain(`var(--tba3-${name},`);
    }
  });
});

describe('Die drei Fassungen zeigen dasselbe', () => {
  for (const bauplan of BAUPLAENE) {
    it(`${bauplan.name}: Web Component, Vue und React rendern gleich`, async () => {
      const daten = DATEN[bauplan.name];
      const name = pascal(bauplan.name);

      // Web Component
      const direkt = element(bauplan.name, daten);
      await gezeichnet();
      const erwartet = abbild(direkt.shadowRoot);
      expect(erwartet.length).toBeGreaterThan(50);

      // Vue
      const vueHost = document.createElement('div');
      document.body.append(vueHost);
      const app = createApp({ render: () => h(VUE[name], daten) });
      app.use(bausteine);
      app.mount(vueHost);
      await gezeichnet();
      const vueEl = vueHost.querySelector(PRAEFIX + bauplan.name);
      expect(abbild(vueEl.shadowRoot), 'Vue weicht ab').toBe(erwartet);

      // React
      const reactHost = document.createElement('div');
      document.body.append(reactHost);
      const root = createRoot(reactHost);
      await act(async () => {
        root.render(createElement(REACT[name], daten));
      });
      await gezeichnet();
      const reactEl = reactHost.querySelector(PRAEFIX + bauplan.name);
      expect(abbild(reactEl.shadowRoot), 'React weicht ab').toBe(erwartet);

      app.unmount();
      await act(async () => root.unmount());
    });
  }
});

describe('Die Hüllen reichen Ereignisse durch', () => {
  it('Vue: @stufe-gewaehlt kommt an', async () => {
    const gehoert = vi.fn();
    const host = document.createElement('div');
    document.body.append(host);
    const app = createApp({
      render: () =>
        h(VUE.KompetenzstufenLeiste, {
          ...DATEN['kompetenzstufen-leiste'],
          onStufeGewaehlt: gehoert,
        }),
    });
    app.use(bausteine);
    app.mount(host);
    await gezeichnet();

    klicken(host.querySelector('tba3-kompetenzstufen-leiste')
      .shadowRoot.querySelector('.balken-segment'));

    expect(gehoert).toHaveBeenCalledOnce();
    expect(gehoert.mock.calls[0][0]).toMatchObject({ nameShort: 'I' });
    app.unmount();
  });

  it('React: onAufgabeGewaehlt kommt an', async () => {
    const gehoert = vi.fn();
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    await act(async () => {
      root.render(
        createElement(REACT.AufgabenTabelle, {
          ...DATEN['aufgaben-tabelle'],
          onAufgabeGewaehlt: gehoert,
        }),
      );
    });
    await gezeichnet();

    host.querySelector('tba3-aufgaben-tabelle')
      .shadowRoot.querySelector('tbody tr').click();

    expect(gehoert).toHaveBeenCalledOnce();
    expect(gehoert.mock.calls[0][0]).toMatchObject({ label: 'LE-026' });
    await act(async () => root.unmount());
  });

  it('Vue: geänderte Daten erreichen das Element als Eigenschaft, nicht als Attribut', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const zustand = { rows: DATEN['kompetenzstufen-leiste'].rows };
    const app = createApp({
      data: () => zustand,
      render() {
        return h(VUE.KompetenzstufenLeiste, { rows: this.rows });
      },
    });
    app.use(bausteine);
    app.mount(host);
    await gezeichnet();

    const el = host.querySelector('tba3-kompetenzstufen-leiste');
    // Als Attribut wäre daraus "[object Object]" geworden
    expect(el.getAttribute('rows')).toBeNull();
    expect(Array.isArray(el.rows)).toBe(true);
    expect(el.shadowRoot.querySelectorAll('.balken-segment').length).toBe(10);
    app.unmount();
  });
});

// ── Zweisprachig ───────────────────────────────────────────────────────────
//
// Ein Baustein zeigt Text, den niemand von außen setzt — Spaltenköpfe,
// Legenden, Leerhinweise, Vorgaben wie „einzelne Schüler:in". Der folgt dem
// `lang` des Dokuments, und ein Wechsel zeichnet neu. Was ein Aufrufer setzt,
// bleibt stehen.

describe('Zweisprachig — eingebaute Texte folgen lang', () => {
  const html = document.documentElement;
  const warten = () => new Promise((r) => setTimeout(r, 0));

  beforeEach(() => {
    html.lang = 'de';
  });

  /** Was ein Mensch oder ein Vorleseprogramm vom Baustein mitbekommt. */
  function lesbar(el) {
    const teile = [...el.shadowRoot.children].filter((k) => k.tagName !== 'STYLE').map((k) => k.textContent);
    for (const k of el.shadowRoot.querySelectorAll('*')) {
      for (const attr of ['aria-label', 'title', 'placeholder']) {
        if (k.getAttribute(attr)) teile.push(k.getAttribute(attr));
      }
    }
    return teile.join(' | ');
  }

  it('zeigt unter <html lang="en"> englische Vorgaben und nach dem Umschalten deutsche', async () => {
    html.lang = 'en';
    const el = element('perzentilbaender', { items: DATEN.perzentilbaender.items });
    await warten();
    expect(lesbar(el)).toContain('individual student');
    expect(lesbar(el)).toContain('below average');
    expect(lesbar(el)).toContain('Solution rate (%)');
    expect(lesbar(el)).not.toContain('Lösungsquote');
    expect(el.sprache).toBe('en');
    expect(el.markerLabel).toBe('individual student');

    html.lang = 'de';
    await warten();
    expect(lesbar(el)).toContain('einzelne Schüler:in');
    expect(lesbar(el)).toContain('unterdurchschnittlich');
    expect(lesbar(el)).not.toContain('individual student');
    expect(el.sprache).toBe('de');
  });

  it('übersetzt Spaltenköpfe und Leerhinweise', async () => {
    html.lang = 'en-GB';
    const tabelle = element('aufgaben-tabelle', DATEN['aufgaben-tabelle']);
    const leer = element('netzdiagramm', { achsen: [] });
    await warten();
    const koepfe = [...tabelle.shadowRoot.querySelectorAll('thead .sortknopf')].map((k) => k.firstChild.textContent);
    expect(koepfe).toEqual(['Item', 'Exercise', 'Level', 'Solution rate', 'Expected', 'Deviation']);
    expect(leer.shadowRoot.textContent).toContain('A radar chart needs at least three sub-competences.');

    html.lang = 'de';
    await warten();
    expect(tabelle.shadowRoot.querySelector('thead .sortknopf').firstChild.textContent).toBe('Aufgabe');
    expect(leer.shadowRoot.textContent).toContain('Ein Netz braucht mindestens drei Teilkompetenzen.');
  });

  it('überschreibt keine gesetzte Eigenschaft', async () => {
    html.lang = 'en';
    const el = element('perzentilbaender', {
      items: DATEN.perzentilbaender.items,
      markerLabel: 'Anna B.',
      bandLabel: 'Mittelfeld',
    });
    await warten();
    expect(lesbar(el)).toContain('Anna B.');
    expect(lesbar(el)).toContain('Mittelfeld');
    expect(lesbar(el)).not.toContain('individual student');
    // Was nicht gesetzt wurde, folgt weiter der Sprache.
    expect(lesbar(el)).toContain('Solution rate (%)');

    html.lang = 'de';
    await warten();
    expect(lesbar(el)).toContain('Anna B.');
    expect(lesbar(el)).toContain('Lösungsquote (%)');
  });

  it('nimmt lang vom nächsten Vorfahren, nicht nur vom Dokument', async () => {
    registrieren();
    const huelle = document.createElement('section');
    huelle.lang = 'en';
    const el = document.createElement('tba3-standard-erreichung');
    huelle.append(el);
    document.body.append(huelle);
    await warten();
    expect(el.shadowRoot.textContent).toContain('Minimum standard reached');

    huelle.lang = 'de';
    await warten();
    expect(el.shadowRoot.textContent).toContain('Mindeststandard erreicht');
  });

  it('übersetzt auch durch die Hüllen, die jede Eigenschaft durchreichen', async () => {
    html.lang = 'en';
    const host = document.createElement('div');
    document.body.append(host);
    const app = createApp({ render: () => h(VUE.StandardErreichung, { zeilen: DATEN['standard-erreichung'].zeilen }) });
    app.use(bausteine);
    app.mount(host);
    await warten();
    const el = host.querySelector('tba3-standard-erreichung');
    expect(el.shadowRoot.textContent).toContain('Minimum standard reached');
    app.unmount();
  });

  it('lässt unter Englisch keinen eingebauten deutschen Text stehen', async () => {
    const { TEXTE, VORGABEN } = await import('../kern/texte.js');
    // Deutsche Bruchstücke aus allen Texten und Vorgaben, die es auf Englisch nicht gibt.
    const stuecke = (wert) => (typeof wert === 'string' ? wert.split(/\{\w+\}/) : JSON.stringify(wert)
      .match(/"label":"([^"]+)"|"[^"]+"/g)?.map((x) => x.replace(/^"label":/, '').replaceAll('"', '')) ?? []);
    const deutsch = new Set();
    for (const eintrag of [...Object.values(TEXTE), ...Object.values(VORGABEN).flatMap(Object.values)]) {
      const en = JSON.stringify(eintrag.en);
      for (const s of stuecke(eintrag.de)) {
        const sauber = s.replace(/^[\s·:,()▸▾]+|[\s·:,()▸▾]+$/g, '');
        if (sauber.length >= 4 && !en.includes(sauber)) deutsch.add(sauber);
      }
    }
    expect(deutsch.size).toBeGreaterThan(40);

    html.lang = 'en';
    for (const bauplan of BAUPLAENE) {
      const daten = DATEN[bauplan.name];
      const el = element(bauplan.name, daten);
      await warten();
      const text = lesbar(el);
      // Was in den Beispieldaten steht, darf deutsch sein — das sind Daten.
      const ausDaten = JSON.stringify(daten);
      const uebrig = [...deutsch].filter((s) => text.includes(s) && !ausDaten.includes(s));
      expect(uebrig, bauplan.name).toEqual([]);
    }
  });

  it('führt jeden Text in beiden Sprachen, mit denselben Platzhaltern', async () => {
    const { TEXTE, VORGABEN, TITEL_EN } = await import('../kern/texte.js');
    const platzhalter = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const [schluessel, eintrag] of Object.entries(TEXTE)) {
      expect(eintrag.de, schluessel).toBeTypeOf('string');
      expect(eintrag.en, schluessel).toBeTypeOf('string');
      expect(platzhalter(eintrag.en), schluessel).toEqual(platzhalter(eintrag.de));
    }
    for (const bauplan of BAUPLAENE) {
      expect(bauplan.titelEn, bauplan.name).toBe(TITEL_EN[bauplan.name]);
      expect(bauplan.titelEn, bauplan.name).toBeTruthy();
      // Die deutsche Fassung einer Vorgabe ist genau die aus STANDARD — sonst
      // erkennte das Element die Vorgabe nicht mehr als solche.
      for (const [schluessel, fassungen] of Object.entries(VORGABEN[bauplan.name] ?? {})) {
        expect(fassungen.de, `${bauplan.name}.${schluessel}`).toEqual(bauplan.standard[schluessel]);
        expect(fassungen.en, `${bauplan.name}.${schluessel}`).toBeDefined();
      }
    }
    for (const name of Object.keys(VORGABEN)) {
      expect(BAUPLAENE.map((b) => b.name), name).toContain(name);
    }
  });
});
