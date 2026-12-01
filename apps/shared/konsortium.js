// Die Rückmeldungen des TBA-III-Konsortiums und die Bausteine, aus denen sie
// bestehen.
//
// ► Quelle ist der Sachbericht der Abschlusssitzung der Steuergruppe vom
//   15.09.2026, in dem die vier entwickelnden Einrichtungen zum ersten Mal
//   Repositorien, Demoadressen und den Aufbau ihrer Rückmeldungen
//   zusammengetragen haben. Was hier steht, steht dort — nichts ist ergänzt,
//   ausgedacht oder aus dem Augenschein einer Demo abgelesen.
//
// Zwei Listen, ein Zusammenhang:
//
//   RUECKMELDUNGEN  Was es gibt: elf Anwendungen in vier Einrichtungen, je mit
//                   Demo-, Quelltext- und Dokumentationsverweis.
//   BAUSTEINE       Woraus sie bestehen: der Katalog, technologieagnostisch.
//
// Die Rückmeldungen sind in fünf verschiedenen Technologien gebaut — Vue 3 mit
// Quasar, Vue 3 mit Pinia, React 19 mit Material-UI, Angular 21 mit ECharts und
// Vanilla JavaScript mit Tabulator und D3. Nachnutzbar ist deshalb nicht der
// Code, sondern der Zuschnitt: welche Darstellung welche fachliche Frage
// beantwortet und woher sie ihre Daten nimmt. Genau das hält der Katalog fest.
//
// **Jede Zuordnung nennt ihren Beleg.** `beleg: 'sachbericht'` heißt: die
// Einrichtung hat den Baustein selbst beschrieben. `beleg: 'artefakt'` heißt:
// er wurde in der laufenden Demo oder im offenen Quelltext gefunden — die
// Sachberichte sind Zusammenfassungen und nennen längst nicht alles, was
// gebaut wurde. Was weder das eine noch das andere hat, steht hier nicht.
//
// Die Erhebung am Artefakt lief am 15.09.2026: alle zehn Demos im Browser
// geöffnet, dazu die vier offenen Repositorien flach geklont und ihre
// Komponentenverzeichnisse gelesen (`report-messwiederholung`,
// `lernstand-barometer`, `kompetenzstand-mathematik`, `zepf-RPTU/TBA3`). Das
// Repositorium von indibit war noch nicht veröffentlicht; dort ist die Quelle
// die laufende Anwendung, deren Angular-Komponenten im DOM stehen.
//
// Die zweite Erhebung lief am 14.10.2026, diesmal über alle Reiter statt nur die
// Startseiten. Dabei kam eine elfte Rückmeldung dazu: der Klassenbericht von
// kompetenztest.de, am 08.10.2026 veröffentlicht und deshalb nicht im
// Sachbericht. indibit hat seine Bibliothek inzwischen als `tba3-elements`
// veröffentlicht. Zuordnungen aus dieser Runde tragen den Vermerk
// „Erhebung 14.10.2026“ und ihren Beleg im Kommentar.
//
// Alle sichtbaren Texte stehen als `{ de, en }` und werden von der jeweiligen
// Seite über `text()` aus /gemeinsam/sprache.js aufgelöst. Diese Datei
// importiert davon bewusst nichts: so bleibt sie reine Daten und Logik, läuft
// unverändert im Node-Test und lässt sich sowohl über /gemeinsam/konsortium.js
// im Browser als auch als Modul in der Demoanwendung einbinden.
//
// Die Ausschnitte der Originale je Baustein stehen in ./originale.js, erzeugt
// von `npm run originale:aufnehmen`.

import { ORIGINALE } from './originale.js';

export { ORIGINALE, ORIGINALE_STAND } from './originale.js';

export const QUELLE = {
  titel: { de: 'TBA III: Steuergruppensitzung', en: 'TBA III: steering group meeting' },
  datum: '2026-09-15',
  beleg: {
    de: 'Sachberichte der vier entwickelnden Einrichtungen zur Abschlusssitzung des Konsortiums',
    en: 'Progress reports of the four developing institutions for the consortium’s closing meeting',
  },
};

// ── Vokabular ──────────────────────────────────────────────────────────────

export const EINRICHTUNGEN = {
  kt: { de: 'kompetenztest.de (FSU Jena)', en: 'kompetenztest.de (FSU Jena)' },
  indibit: { de: 'indibit', en: 'indibit' },
  isq: { de: 'ISQ Berlin', en: 'ISQ Berlin' },
  zepf: { de: 'zepf (RPTU)', en: 'zepf (RPTU)' },
};

export const FAECHER = {
  DE: { de: 'Deutsch', en: 'German' },
  MA: { de: 'Mathematik', en: 'Mathematics' },
  EN: { de: 'Englisch', en: 'English' },
  FR: { de: 'Französisch', en: 'French' },
};

export const STUFEN = {
  V3: { de: 'Klasse 3', en: 'Grade 3' },
  V8: { de: 'Klasse 8', en: 'Grade 8' },
};

// Eltern kommen nicht vor: keine der elf Rückmeldungen richtet sich an sie.
// Die Fachkonferenz dagegen schon — das Lernstand-Barometer nennt sie neben
// Fach- und Klassenlehrkräften ausdrücklich als eigene Adressatin.
export const ZIELGRUPPEN = {
  lehrkraft: { de: 'Lehrkraft', en: 'Teacher' },
  fachkonferenz: { de: 'Fachkonferenz', en: 'Subject department' },
  schulleitung: { de: 'Schulleitung', en: 'School leadership' },
  schulaufsicht: { de: 'Schulaufsicht', en: 'School supervision' },
  lernende: { de: 'Schüler:in', en: 'Student' },
};

/**
 * Reihenfolge der Filter auf der Seite.
 *
 * `param` ist der Name in der Adresszeile (`?fach=DE`), `feld` der Name in den
 * Daten. Sie gehen auseinander, weil ein Eintrag mehrere Fächer haben kann und
 * das Feld deshalb `faecher` heißt — in der Adresse stünde „faecher=DE" aber
 * nur im Weg.
 *
 * `offen: true` heißt: eine leere Liste bedeutet „gilt für alles", nicht „gilt
 * für nichts". Die Schulrückmeldung von indibit ist fachunabhängig — „das Fach
 * ist Filter, keine inhaltliche Festlegung" —, und sie darf nicht verschwinden,
 * sobald jemand nach Deutsch filtert.
 */
export const FILTER = [
  { param: 'einrichtung', feld: 'einrichtung', text: { de: 'Einrichtung', en: 'Institution' }, werte: EINRICHTUNGEN },
  { param: 'fach', feld: 'faecher', offen: true, text: { de: 'Fach', en: 'Subject' }, werte: FAECHER },
  { param: 'stufe', feld: 'stufen', offen: true, text: { de: 'Klassenstufe', en: 'Grade' }, werte: STUFEN },
  { param: 'zielgruppe', feld: 'zielgruppen', text: { de: 'Zielgruppe', en: 'Audience' }, werte: ZIELGRUPPEN },
];

// ── Die elf Rückmeldungen ──────────────────────────────────────────────────

export const RUECKMELDUNGEN = [
  {
    id: 'kt-d3-messwiederholung',
    bild: { datei: '/beispiele/bilder/kt-d3-messwiederholung.jpg', alt: 'Vögel auf dem Lernverlauf, drei Messzeitpunkte nebeneinander' },
    einrichtung: 'kt',
    titel: {
      de: 'Messwiederholung Deutsch, Klasse 3',
      en: 'Repeated measurement, German, grade 3',
    },
    beschreibung: {
      de: 'Ansichten für Lehrkräfte und für Schüler:innen: die Lernentwicklung einzelner Schüler:innen als Figuren auf der Skala, die Entwicklung der Klasse über mehrere Messzeitpunkte und von dort Verweise auf Fördermaterial.',
      en: 'Views for teachers and for students: the learning progress of individual students as figures on a scale, the progress of the class across several measurement points, and from there links to support material.',
    },
    faecher: ['DE'],
    stufen: ['V3'],
    zielgruppen: ['lehrkraft', 'lernende'],
    demo: 'https://kompetenztestde.github.io/report-messwiederholung/',
    code: 'https://github.com/kompetenztestde/report-messwiederholung',
    doku: null,
    hinweis: {
      de: 'Entstanden in Zusammenarbeit mit TBA II.',
      en: 'Built in cooperation with TBA II.',
    },
    technik: {
      de: 'Frontend Vue 3 mit der Komponentenbibliothek Quasar, Backend Django. Entwicklung: netzkolchose.de UG (Jena).',
      en: 'Vue 3 front end with the Quasar component library, Django back end. Development: netzkolchose.de UG (Jena).',
    },
    bausteine: [
      'positionsskala-mit-zonen',
      'verlauf-ueber-messzeitpunkte',
      'einzelbericht',
      'materialanbindung',
      'foerdergruppen', // drei Trainingsgruppen mit Material je Gruppe (ReadingTandem.vue), Erhebung 1.12.2026
      'automatische-hinweise', // „Besonderheiten hervorheben“ mit offengelegten Regeln (BirdsResultsView.vue)
      'rollensichten',
          'lernverlauf-figuren', // BirdsResultsView.vue, Feather.vue, BirdColorPicker.vue
      'zeugnissaetze', // ReportCardHelper.vue, Reiter „Zeugnissätze“
      'pseudonymisierung', // Umschalter „Namen / Codes“ in der Demo
      'personen-tabelle', // ResultsTable.vue, Reiter „Tabelle“
    ],
  },
  {
    id: 'kt-d8-lernstand-barometer',
    bild: { datei: '/beispiele/bilder/kt-d8-lernstand-barometer.jpg', alt: 'Startseite des Lernstand-Barometers' },
    einrichtung: 'kt',
    titel: {
      de: 'Lernstand-Barometer Deutsch, Klasse 8',
      en: 'Learning status barometer, German, grade 8',
    },
    beschreibung: {
      de: 'Eine Rückmeldung für vier Adressatinnen: Fachlehrkraft, Klassenlehrkraft, Fachkonferenz und Schüler:in. Die Ansichten sind als Komponenten organisiert und lassen sich unabhängig voneinander einsetzen; ein optionales Backend erzeugt daraus PDF-Dokumente.',
      en: 'One report for four audiences: subject teacher, class teacher, subject department and student. The views are organised as components and can be used independently of one another; an optional back end generates PDF documents from them.',
    },
    faecher: ['DE'],
    stufen: ['V8'],
    zielgruppen: ['lehrkraft', 'fachkonferenz', 'lernende'],
    demo: 'https://lernstand-barometer.ktest.de/login',
    code: 'https://github.com/kompetenztestde/lernstand-barometer',
    doku: null,
    hinweis: null,
    technik: {
      de: 'Vue 3 mit Composition API und TypeScript, gebaut mit Vite; optionales Backend mit Express.js und Puppeteer für die PDF-Ausgabe. Entwicklung: Uni Jena, UX/UI: Potter Web Development (Erfurt).',
      en: 'Vue 3 with the Composition API and TypeScript, built with Vite; optional back end with Express.js and Puppeteer for PDF output. Development: Uni Jena, UX/UI: Potter Web Development (Erfurt).',
    },
    bausteine: [
      'rollensichten',
      'einzelbericht',
      'bericht-ausgeben',
      'selbsteinschaetzung', // SelfEvaluationPage.vue und vier Druckansichten dazu
      'aufgabenbrowser', // TaskBrowserPage.vue
      'uebersichtskarten', // ResultDonutsSection.vue, FeedbackCircleD3.vue
      'personen-tabelle', // TableauCard.vue, TableauGroupRow.vue
      'pseudonymisierung', // Codes als Vorgabe, Namen nur im Browser (stores/studentNames.ts), Erhebung 1.12.2026
          'kompetenzstufen-verteilung', // CompetenceLevelBand.vue, StudentsInCompetenceBoxes.vue (Erhebung 14.10.2026)
          'loesungshaeufigkeit-je-aufgabe', // TaskBarChart.vue, TaskList.vue (Erhebung 14.10.2026)
          'vergleichsebenen', // SubDomainChart.vue: Klasse gegen fairen Vergleich (Erhebung 14.10.2026)
          'auszeichnungen', // conferenceTaskList/utils.ts: „Exzellent“ … „Nicht gut“, Regel im README (Erhebung 14.10.2026)
          'erklaertexte', // InterpretationPanel.vue, TeacherWelcomeModal.vue (Erhebung 14.10.2026)
          'aufgabenvorschau', // TaskDetailPanel.vue: Lösung, Item- und Stimulusbild (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'kt-m8-kompetenzstand',
    bild: { datei: '/beispiele/bilder/kt-m8-kompetenzstand.jpg', alt: 'Einstieg in den siebenstufigen Schüler:innenbericht' },
    einrichtung: 'kt',
    titel: {
      de: 'Kompetenzstand Mathematik: Schülerbericht, Klasse 8',
      en: 'Competence status, mathematics: student report, grade 8',
    },
    beschreibung: {
      de: 'Der Schüler:innenbericht ist ein geführter Ablauf in sieben Schritten, keine Übersichtsseite. Die Ergebnisse erscheinen in einer festgelegten Reihenfolge. Die Ansichten bauen auf einer gemeinsamen Grundstruktur aus wiederverwendbaren Basiskomponenten auf.',
      en: 'The student report is a guided sequence of seven steps, not an overview page. The results appear in a fixed order. The views build on a shared foundation of reusable base components.',
    },
    faecher: ['MA'],
    stufen: ['V8'],
    zielgruppen: ['lernende'],
    demo: 'https://kompetenztestde.github.io/kompetenzstand-mathematik-schuelerinnenbericht',
    code: 'https://github.com/kompetenztestde/kompetenzstand-mathematik-schuelerinnenbericht',
    doku: null,
    hinweis: null,
    technik: {
      de: 'Vue 3 mit Composition API und TypeScript, gebaut mit Vite; gemeinsame Grundstruktur aus Pinia-Stores, Composables und Routing. Entwicklung: OUTERMEDIA GmbH (Berlin).',
      en: 'Vue 3 with the Composition API and TypeScript, built with Vite; shared foundation of Pinia stores, composables and routing. Development: OUTERMEDIA GmbH (Berlin).',
    },
    bausteine: [
      'gefuehrter-ablauf',
      'einzelbericht',
      'kompetenzstufen-verteilung', // StackedBarChart.vue, SingleBarChart.vue
      'automatische-hinweise', // SpecialView, useSpecialCasesNew.ts: sechs Sonderfälle mit Rat, Erhebung 1.12.2026
      'barrierefreiheit', // Fokusfallen, ARIA-Tests, Vorlesen im SideModal
          'staerken-und-entwicklungsbedarfe', // GuidingIdeaView, BadResultsView (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'kt-m8-klassenbericht',
    bild: { vonHand: true, datei: '/beispiele/bilder/kt-m8-klassenbericht.jpg', alt: 'Zusammenfassung des Klassenberichts: Gesamtergebnis gegen korrigierten Landesmittelwert, Homogenität der Klasse, Abschneiden in den fünf Leitideen' },
    einrichtung: 'kt',
    titel: {
      de: 'Kompetenzstand Mathematik: Klassenbericht, Klasse 8',
      en: 'Competence status, mathematics: class report, grade 8',
    },
    beschreibung: {
      de: 'Das Gegenstück zum Schülerbericht für die Lehrkraft, ebenfalls als geführter Ablauf in sieben Schritten: Gesamtergebnis der Klasse gegen den korrigierten Landesmittelwert, Homogenität der Klasse, Leitideen und Teilbereiche im Vergleich, eine Matrix aller Aufgaben und Schüler:innen, die am besten und am schwächsten gelösten Aufgaben und Anregungen zur Weiterarbeit mit Checkliste.',
      en: 'The teacher’s counterpart to the student report, also a guided sequence of seven steps: the class result against the corrected state average, the class’s homogeneity, key ideas and sub-areas compared, a matrix of all items and students, the best and least well solved items, and suggestions for further work with a checklist.',
    },
    faecher: ['MA'],
    stufen: ['V8'],
    zielgruppen: ['lehrkraft'],
    demo: 'https://kompetenztestde.github.io/kompetenzstand-mathematik-klassenbericht/',
    code: 'https://github.com/kompetenztestde/kompetenzstand-mathematik-klassenbericht',
    doku: null,
    hinweis: {
      de: 'Nach dem Sachbericht veröffentlicht (08.10.2026) und mit der Erhebung vom 14.10.2026 aufgenommen. In der Demo „Demo-Zugang: Ja“ wählen und anmelden.',
      en: 'Published after the progress report (8 Oct 2026) and added with the survey of 14 Oct 2026. In the demo, choose “Demo-Zugang: Ja” and sign in.',
    },
    technik: {
      de: 'Vue 3 mit TypeScript und Vite, Pinia und TanStack Query, Diagramme mit ECharts; API-Clients werden aus der TBA3-Spezifikation erzeugt. Kein eigenes Backend.',
      en: 'Vue 3 with TypeScript and Vite, Pinia and TanStack Query, charts with ECharts; API clients are generated from the TBA3 specification. No back end of its own.',
    },
    bausteine: [
          'loesungshaeufigkeit-je-aufgabe', // Top- und Flop-Aufgaben, „Ergebnisse im Detail“ (Erhebung 14.10.2026)
          'homogenitaet', // „Homogenität der Klasse“: eine Marke, Standardabweichung / 25 (useAggregations.ts, ConclusionView.vue); Erhebung 1.12.2026, vorher als Streubereich je Merkmal geführt
          'profil-heatmap', // „Ergebnisse im Detail“: Schüler:innen × Aufgaben, richtig/falsch/nicht bearbeitet → aufgaben-heatmap mit skala 'zustand' (Erhebung 1.12.2026)
          'kennzahl-mit-vergleich', // Gesamtergebnis der Klasse gegen korrigierten Landesmittelwert (Erhebung 14.10.2026)
          'vergleichsebenen', // Klasse, korrigierter Landesmittelwert, Schule (Erhebung 14.10.2026)
          'staerken-und-entwicklungsbedarfe', // Leitideen, „Top Aufgaben“ / „Flop Aufgaben“ (Erhebung 14.10.2026)
          'gefuehrter-ablauf', // sieben Schritte, src/router/index.ts (Erhebung 14.10.2026)
          'erklaertexte', // „Über diese Rückmeldung“, „So funktioniert's“, Checkliste zur Weiterarbeit (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'indibit-klassenrueckmeldung',
    bild: { datei: '/beispiele/bilder/indibit-klassenrueckmeldung.jpg', alt: 'Übersicht der Klassenrückmeldung mit Reitern' },
    einrichtung: 'indibit',
    titel: {
      de: 'Klassenrückmeldung',
      en: 'Class report',
    },
    beschreibung: {
      de: 'Für Klassen- und Fachlehrkräfte. Aus dem Wunsch der Entwicklungsgruppe nach einem Leistungsprofil über alle Schüler:innen einer Klasse ist das Werkzeug „Weiterarbeit" geworden: vier Förderniveaus in zwei Sichten, Heatmap-Profilvergleich, manuelle Nachjustierung und Verlinkung auf Fördermaterial.',
      en: 'For class and subject teachers. The development group’s wish for a performance profile across a whole class became the “continued work” tool: four support levels in two views, a heat-map profile comparison, manual adjustment and links to support material.',
    },
    faecher: ['DE'],
    stufen: ['V8'],
    zielgruppen: ['lehrkraft'],
    demo: 'https://apps.indibit.eu/tba3/class-teacher',
    code: 'https://github.com/indibit-eu/tba3-elements',
    doku: 'https://apps.indibit.eu/tba3/docs/',
    hinweis: {
      de: 'Die Komponentenbibliothek ist als tba3-elements veröffentlicht (Lizenz: MIT, eigene Demo unter indibit-eu.github.io/tba3-elements/demo/). Die Demo hier ist nicht aus ihr gebaut; ihr Quelltext ist nicht veröffentlicht.',
      en: 'The component library is published as tba3-elements (licence: MIT, own demo at indibit-eu.github.io/tba3-elements/demo/). The demo here is not built from it; its source is not published.',
    },
    technik: {
      de: 'Angular 21 in modulfreier Bauweise mit signalbasierter Reaktivität, TypeScript im strikten Modus, Bootstrap 5, ECharts 6. Die Bibliothek tba3-elements bringt 15 Angular-Komponenten; sechs Elemente lassen sich laut Doku als Custom Elements einbetten (ohne Shadow DOM, mit globalem Bootstrap).',
      en: 'Angular 21, module-free with signal-based reactivity, TypeScript in strict mode, Bootstrap 5, ECharts 6. The tba3-elements library has 15 Angular components; according to the docs six elements can be embedded as custom elements (no Shadow DOM, global Bootstrap required).',
    },
    bausteine: [
      'kompetenzstufen-verteilung',
      'loesungshaeufigkeit-je-aufgabe',
      'profil-heatmap',
      'foerdergruppen',
      'materialanbindung',
      'einzelbericht',
          'personen-tabelle', // Reiter „Schülerübersicht“
      'vergleichsebenen', // Reiter „Vergleich“
          'staerken-und-entwicklungsbedarfe', // app-competence-summary: „Das kann die Klasse gut“ / „Steigerungspotential“ (Erhebung 14.10.2026)
          'uebersichtskarten', // app-group-summary, app-participants-card (Erhebung 14.10.2026)
          'kontextmerkmal-ring', // app-donut-chart (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'indibit-schulrueckmeldung',
    bild: { datei: '/beispiele/bilder/indibit-schulrueckmeldung.jpg', alt: 'Kontextmerkmale als Ringe, Standard-Erreichung je Domäne' },
    einrichtung: 'indibit',
    titel: {
      de: 'Schulrückmeldung',
      en: 'School report',
    },
    beschreibung: {
      de: 'Für die Schulleitung, fachunabhängig ab Schulebene. Das Fach ist ein Filter, keine inhaltliche Festlegung. Je Ebene liegen dieselben drei Ressourcen vor: Kompetenzstufen, Aufgaben und Aggregationen.',
      en: 'For school leadership, subject-independent from school level upwards. The subject is a filter, not a content specification. The same three resources are available at every level: competence levels, items and aggregations.',
    },
    faecher: [],
    stufen: [],
    zielgruppen: ['schulleitung'],
    demo: 'https://apps.indibit.eu/tba3/school-manager',
    code: 'https://github.com/indibit-eu/tba3-elements',
    doku: 'https://apps.indibit.eu/tba3/docs/',
    hinweis: null,
    technik: {
      de: 'Dieselbe Komponentenbibliothek wie die Klassenrückmeldung; die Rollen-Sicht ist eine Komposition daraus. Datenvertrag ist die OpenAPI-3.1-Spezifikation, der API-Client wird vollautomatisch daraus erzeugt.',
      en: 'The same component library as the class report; the role view is a composition of it. The data contract is the OpenAPI 3.1 specification, from which the API client is generated automatically.',
    },
    bausteine: [
      'kompetenzstufen-verteilung',
      'loesungshaeufigkeit-je-aufgabe',
      'vergleichsebenen',
      'filterleiste',
          'kontextmerkmal-ring', // vier Ringe auf der Übersicht: Status, Teilnahme, Geschlecht, Sprache
      'standard-erreichung', // „Mindeststandard erreicht“ mit Balken je Fach
      'uebersichtskarten', // app-school-summary, app-participants-card
          'kennzahl-mit-vergleich', // app-comparison-stat-card, Reiter „Schulentwicklung“ (Erhebung 14.10.2026)
          'profil-heatmap', // „Schul-Profil Teilkompetenzen“: Teilkompetenz × Klasse (Erhebung 14.10.2026)
          'sozialer-gradient', // app-covariate-gradient-chart, Element covariate-gradient (Erhebung 14.10.2026)
          'staerken-und-entwicklungsbedarfe', // app-competence-summary (Erhebung 14.10.2026)
          'automatische-hinweise', // „Empfohlene Handlungsfelder“ (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'indibit-schulaufsicht',
    bild: { datei: '/beispiele/bilder/indibit-schulaufsicht.jpg', alt: 'Übersicht einer Bezirksregierung über ihre Schulämter' },
    einrichtung: 'indibit',
    titel: {
      de: 'Schulaufsichtsrückmeldung',
      en: 'School supervision report',
    },
    beschreibung: {
      de: 'Fachunabhängig und über Schulen und Schulämter aggregiert. Alle Ebenen oberhalb der Schule laufen über einen einzigen Endpunkt, gesteuert über Typ und Filter. Damit lassen sich beliebige Zwischenebenen abbilden, und ein Land ohne Bezirksebene braucht keine eigene Variante der Spezifikation.',
      en: 'Subject-independent and aggregated across schools and school authorities. All levels above the school run through a single endpoint, controlled by type and filter. Any intermediate levels can be represented this way, and a state without a district level needs no separate variant of the specification.',
    },
    faecher: [],
    stufen: [],
    zielgruppen: ['schulaufsicht'],
    demo: 'https://apps.indibit.eu/tba3/school-supervision',
    code: 'https://github.com/indibit-eu/tba3-elements',
    doku: 'https://apps.indibit.eu/tba3/docs/',
    hinweis: {
      de: 'Das Land Hessen setzt für seine Rückmeldungen an die Schulaufsicht auf diesem Entwicklungsstand auf.',
      en: 'The state of Hesse is building its own school supervision reports on this development status.',
    },
    technik: {
      de: 'Handlungsfelder liegen als landesspezifische Konfigurationsschicht außerhalb der Spezifikation. Automatisierte Prüfungen auf API-Konformität, Austauschbarkeit der Komponenten und Barrierefreiheit (WCAG 2.1 AA, 95/100).',
      en: 'Fields of action sit outside the specification as a state-specific configuration layer. Automated checks for API conformance, component interchangeability and accessibility (WCAG 2.1 AA, 95/100).',
    },
    bausteine: [
      'vergleichsebenen',
      'kompetenzstufen-verteilung',
      'loesungshaeufigkeit-je-aufgabe',
      'filterleiste',
          'kennzahl-mit-vergleich', // app-comparison-stat-card
      'uebersichtskarten', // app-overview-dashboard
          'sozialer-gradient', // app-covariate-gradient-chart (Erhebung 14.10.2026)
          'automatische-hinweise', // „Empfohlene Handlungsfelder“ (Erhebung 14.10.2026)
      'teilgruppen-tabelle', // Reiter „Schulübersicht“; in tba3-elements subgroups-table (Erhebung 1.12.2026)
    ],
  },
  {
    id: 'isq-portal',
    bild: { datei: '/beispiele/bilder/isq-portal.jpg', alt: 'Anmeldung des rollenbasierten Rückmeldeportals' },
    einrichtung: 'isq',
    titel: {
      de: 'Rollenbasiertes Rückmeldeportal VERA 3 / VERA 8',
      en: 'Role-based feedback portal, VERA 3 / VERA 8',
    },
    beschreibung: {
      de: 'Vier Sichten mit kaskadierenden Rechten in einer Anwendung: Schulaufsicht (Bezirk), Schulleitung (Schule), Lehrkraft (Klasse und Schüler:in), Schüler:in (eigene Ergebnisse). Dazu Funktionen über die klassische Ergebnisrückmeldung hinaus: automatisch erzeugte Hinweise, speicherbare Arbeitsstände mit Notizen und Kommentaren, Auszeichnungen, ein Fördersystem und eine interaktive Bezirkskarte.',
      en: 'Four views with cascading permissions in one application: school supervision (district), school leadership (school), teacher (class and student), student (own results). In addition, functions beyond classic result reporting: automatically generated insights, saved working states with notes and comments, awards, a support system and an interactive district map.',
    },
    faecher: ['DE', 'MA', 'EN', 'FR'],
    stufen: ['V3', 'V8'],
    zielgruppen: ['lehrkraft', 'schulleitung', 'schulaufsicht', 'lernende'],
    demo: 'https://tba3.isqberlin.de/',
    code: 'https://git.imp.fu-berlin.de/isq/feedbacksysteme/tbaiii',
    doku: null,
    hinweis: {
      de: 'Demo erreichbar bis 31.10.2027; Umzug des Repositoriums geplant, die bisherige Adresse verlangt eine Anmeldung (Stand 14.10.2026). Gestaltungsentscheidungen, Architektur- und API-Dokumentation liegen im Repositorium. Fördersystem, Aufgabenempfehlungen und KI-Aufgaben sind als Beta gekennzeichnet.',
      en: 'Demo available until 31 Oct 2027; the repository is scheduled to move, and the current address requires a login (as of 14 Oct 2026). Design decisions, architecture and API documentation live in the repository. The support system, item recommendations and AI items are marked beta.',
    },
    technik: {
      de: 'Frontend React 19 mit TypeScript, Vite, Material-UI, ECharts und Leaflet; Backend Node.js/Express mit REST-API und JWT-Prüfung. Datenhaltung: MongoDB für Testergebnisse, MySQL für den Aufgabenbrowser, Supabase/PostgreSQL für Auth, Profile und Arbeitsstände. Technische Umsetzung im Wesentlichen durch eine Entwicklerperson.',
      en: 'React 19 front end with TypeScript, Vite, Material-UI, ECharts and Leaflet; Node.js/Express back end with a REST API and JWT checks. Storage: MongoDB for test results, MySQL for the item browser, Supabase/PostgreSQL for auth, profiles and working states. Technical implementation essentially by one developer.',
    },
    bausteine: [
      'kompetenzstufen-verteilung',
      'loesungshaeufigkeit-je-aufgabe',
      'streubereich-je-merkmal',
      'verlauf-ueber-messzeitpunkte',
      'gebietskarte',
      'vergleichsebenen',
      'staerken-und-entwicklungsbedarfe',
      'foerdergruppen',
      'materialanbindung',
      'lernpfade',
      'aufgabenbrowser',
      'einzelbericht',
      'automatische-hinweise',
      'auszeichnungen',
      'rollensichten',
      'filterleiste',
      'arbeitsstand',
      'bericht-ausgeben',
      'erklaertexte',
      'zweisprachigkeit',
      'barrierefreiheit',
    ],
  },
  {
    id: 'zepf-ma3',
    bild: { datei: '/beispiele/bilder/zepf-ma3.jpg', alt: 'Einstieg in die Mathematik-Rückmeldung' },
    einrichtung: 'zepf',
    titel: {
      de: 'Mathematik, Klasse 3',
      en: 'Mathematics, grade 3',
    },
    beschreibung: {
      de: 'Eine mehrseitige Anwendung, in der jede Ansicht eine eigene Fragestellung und Perspektive hat. Module (Interface, Schaubilder, Tabellen) werden je nach Ziel zusammengestellt, über Aggregationsebenen von der Aufgabe bis zum Land.',
      en: 'A multi-page application in which each view has its own question and perspective. Modules (interface, diagrams, tables) are assembled according to the goal, across aggregation levels from the single item up to the state.',
    },
    faecher: ['MA'],
    stufen: ['V3'],
    zielgruppen: ['lehrkraft'],
    demo: 'https://zepf-rptu.github.io/TBA3/ma',
    code: 'https://github.com/zepf-RPTU/TBA3',
    doku: 'https://zepf-rptu.github.io/TBA3/docs/',
    hinweis: null,
    technik: {
      de: 'Vanilla JavaScript, CSS und HTML mit Tabulator und D3; ausschließlich clientseitiges Frontend. Gemeinsame Grundstruktur aus Basisklassen, Stilen und Hintergrundlogiken, dazu fach- und zielgruppenspezifische Module. Optimiert für Desktop und hochauflösende Tablets.',
      en: 'Vanilla JavaScript, CSS and HTML with Tabulator and D3; front end only. A shared foundation of base classes, styles and background logic, plus subject- and audience-specific modules. Optimised for desktop and high-resolution tablets.',
    },
    bausteine: [
      'kompetenzstufen-verteilung',
      'loesungshaeufigkeit-je-aufgabe',
      'vergleichsebenen',
      'personen-tabelle',
      'erklaertexte',
      'aufgabenring', // itemRing: Ringe je Leitidee, gruppierbar, Fokus auf auffällige Teilaufgaben (TBA3 1.0; Erhebung 1.12.2026)
          'glossar-mit-suche', // MaGlossarySearchModule, maGlossary.js
      'aufgabenvorschau', // showItemPreview (Platzhalter ohne Aufgabeninhalt, TBA3 1.0)
      'export-mit-auswahl', // Merkliste: exportCart.js, exportSelectionUI.js (TBA3 1.0)
          'arbeitsstand', // notesController.js: Notizen je Ansicht, im Browser gespeichert (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'zepf-en8',
    bild: { datei: '/beispiele/bilder/zepf-en8.jpg', alt: 'Einstieg in die Englisch-Rückmeldung' },
    einrichtung: 'zepf',
    titel: {
      de: 'Englisch, Klasse 8',
      en: 'English, grade 8',
    },
    beschreibung: {
      de: 'Derselbe Grundaufbau wie die Mathematik-Rückmeldung, auf das Fach zugeschnitten. Verarbeitet werden Kompetenzstufen und Lösungshäufigkeiten auf Landes-, Schul-, Klassen- und Schülerebene sowie auf Fach-, Domänen-, Teildomänen- und Aufgabenebene.',
      en: 'The same basic structure as the mathematics report, cut for the subject. It processes competence levels and solution frequencies at state, school, class and student level as well as at subject, domain, sub-domain and item level.',
    },
    faecher: ['EN'],
    stufen: ['V8'],
    zielgruppen: ['lehrkraft'],
    demo: 'https://zepf-rptu.github.io/TBA3/en',
    code: 'https://github.com/zepf-RPTU/TBA3',
    doku: 'https://zepf-rptu.github.io/TBA3/docs/',
    hinweis: null,
    technik: {
      de: 'Wie die Mathematik-Rückmeldung: Vanilla JavaScript mit Tabulator und D3, gemeinsame technische Grundstruktur, fachspezifische Module. Textelemente wie Tooltips liegen in separaten, datenunabhängigen JSON-Dateien.',
      en: 'As the mathematics report: vanilla JavaScript with Tabulator and D3, a shared technical foundation, subject-specific modules. Text elements such as tooltips live in separate, data-independent JSON files.',
    },
    bausteine: [
      'kompetenzstufen-verteilung',
      'loesungshaeufigkeit-je-aufgabe',
      'vergleichsebenen',
      'personen-tabelle',
      'erklaertexte',
          'glossar-mit-suche', // enGlossary.js
      'aufgabenvorschau', // showItemPreview (Platzhalter ohne Aufgabeninhalt, TBA3 1.0)
      'export-mit-auswahl', // Merkliste: exportCart.js, exportSelectionUI.js (TBA3 1.0)
          'punktwolke', // scatterplotConfig (Erhebung 14.10.2026)
          'netzdiagramm', // styleSpiderChart.js (Erhebung 14.10.2026)
          'arbeitsstand', // notesController.js (Erhebung 14.10.2026)
    ],
  },
  {
    id: 'zepf-sl',
    bild: { datei: '/beispiele/bilder/zepf-sl.jpg', alt: 'Schul- und Klassenleistung auf einen Blick' },
    einrichtung: 'zepf',
    titel: {
      de: 'Schulleitung',
      en: 'School leadership',
    },
    beschreibung: {
      de: 'Die Sicht der Schulleitung auf dieselbe Datenlage: Aggregationen über Klassen und Jahrgänge hinweg, in denselben Modulen wie die fachlichen Rückmeldungen, in anderer Zusammenstellung und Hierarchie.',
      en: 'The school leadership’s view of the same data: aggregations across classes and year groups, in the same modules as the subject reports, in a different composition and hierarchy.',
    },
    faecher: [],
    stufen: [],
    zielgruppen: ['schulleitung'],
    demo: 'https://zepf-rptu.github.io/TBA3/sl',
    code: 'https://github.com/zepf-RPTU/TBA3',
    doku: 'https://zepf-rptu.github.io/TBA3/docs/',
    hinweis: null,
    technik: {
      de: 'Dieselbe Grundstruktur, zielgruppenspezifische Module. Streamlining der drei zepf-Rückmeldungen hinsichtlich Grundaufbau, technischer Umsetzung und übergreifender Funktionen war ein eigenes Arbeitspaket.',
      en: 'The same foundation, audience-specific modules. Streamlining the three zepf reports in terms of basic structure, technical implementation and cross-cutting functions was a work package of its own.',
    },
    bausteine: [
      'kompetenzstufen-verteilung',
      'vergleichsebenen',
      'erklaertexte',
      'verlauf-ueber-messzeitpunkte', // slLongitudinalViewModule: aufeinanderfolgende Jahrgänge, keine Messwiederholung
      'materialanbindung', // slMaterialViewModule
      'glossar-mit-suche', // slGlossary.js
      'export-mit-auswahl', // Merkliste: exportCart.js, exportSelectionUI.js (TBA3 1.0)
          'abweichung-je-lerngruppe', // groupDeviationConfig, mit Kennzahl-Menü (TBA3 1.0; Erhebung 1.12.2026)
          'gruppen-gegenueberstellung', // groupComparisonConfig (Erhebung 14.10.2026)
          'automatische-hinweise', // infoBoxModule: Lob- und Hinweistexte aus den Daten (Erhebung 14.10.2026)
          'fragebogenskalen', // selfEfficacyConfig, teachingQualityConfig (Erhebung 14.10.2026)
          'arbeitsstand', // notesController.js (Erhebung 14.10.2026)
    ],
  },
];

// ── Der Katalog ────────────────────────────────────────────────────────────

/**
 * Drei Schichten — der Aufbau, den indibit für die eigene Bibliothek
 * beschrieben hat (16 Anzeigekomponenten, 13 Rückmeldeelemente, 3 Rollen-Sichten)
 * und der auf die anderen drei Einrichtungen genauso passt. Er trennt sauber,
 * was sonst durcheinandergerät: eine Darstellung ohne Zuständigkeit für ihre
 * Daten, eine fachliche Aussage, und der Rahmen, der eine Anwendung erst
 * benutzbar macht.
 */
export const SCHICHTEN = {
  anzeige: {
    kurz: { de: 'Anzeigebausteine', en: 'Display blocks' },
    beschreibung: {
      de: 'Nur Darstellung, keine eigene Datenbeschaffung. Ein Anzeigebaustein zeichnet die übergebenen Daten, weiß nicht, woher die Zahlen kommen, und ist deshalb austauschbar.',
      en: 'Display only, no data fetching of their own. A display block draws the data it is given, does not know where the numbers come from and is therefore interchangeable.',
    },
  },
  element: {
    kurz: { de: 'Rückmeldeelemente', en: 'Report elements' },
    beschreibung: {
      de: 'Fachlich sinnvolle Gruppierungen, also das eigentliche Rückmeldeformat. Ein Element beantwortet eine Frage aus dem Kollegium und ist einzeln nachnutzbar.',
      en: 'Groupings that make sense for the subject, i.e. the actual report format. An element answers a question from the teaching staff and can be reused on its own.',
    },
  },
  rahmen: {
    kurz: { de: 'Rahmen', en: 'Frame' },
    beschreibung: {
      de: 'Was jede Rückmeldung braucht, unabhängig von Fach und Jahrgang: wer was sehen darf, wie ausgewählt wird, wie etwas festgehalten und wieder aufgerufen wird, und wie die Anwendung verständlich und bedienbar bleibt.',
      en: 'What every report needs regardless of subject and year: who may see what, how selections are made, how something is kept and recalled, and how the application stays understandable and usable.',
    },
  },
};

/**
 * Der Katalog.
 *
 * @property {string} id
 * @property {'anzeige'|'element'|'rahmen'} schicht
 * @property {{de: string, en: string}} name
 * @property {{de: string, en: string}} zweck   Welche Frage beantwortet er?
 * @property {{de: string, en: string}} daten   Woher kommen die Zahlen — als Ressource, nicht als Endpunkt.
 * @property {string|null} element   Name in @tba3/bausteine, ohne Präfix, oder null
 * @property {string|null} quelle    Welche Ressource die Demoanwendung dafür abruft:
 *                                   'competence-levels' | 'items' | 'items-schueler' |
 *                                   'aggregationen' | 'gruppen-der-schule' | 'materials' | null.
 *                                   Nur gesetzt, wo es auch einen Baustein gibt — sonst
 *                                   bliebe die Kachel leer.
 * @property {'sachbericht'|'artefakt'} beleg  Woher die Zuordnung stammt: aus dem
 *                                   Sachbericht der Einrichtung, oder aus der laufenden
 *                                   Demo bzw. ihrem offenen Quelltext.
 * @property {{de: string, en: string}} [offen]  Nur bei Anzeigebausteinen ohne Element und
 *                                   ohne Reiter: warum es beides nicht gibt. Ohne diese
 *                                   Begründung fiele der Eintrag durch den Test — eine
 *                                   Lücke darf hier stehen, aber nicht schweigen.
 * @property {string|null} reiter    Reiter der Demoanwendung, der dieselbe Frage sonst
 *                                   beantwortet. Für Bausteine ohne eigene Zeichnung ist das
 *                                   die ehrliche Antwort: „dafür gibt es hier schon eine
 *                                   Stelle", statt einer leeren Fläche.
 */
export const BAUSTEINE = [
  // ── Schicht 1: Anzeigebausteine ──────────────────────────────────────────
  {
    id: 'kompetenzstufen-verteilung',
    schicht: 'anzeige',
    name: { de: 'Verteilung über die Kompetenzstufen', en: 'Distribution across competence levels' },
    zweck: {
      de: 'Wie verteilt sich eine Gruppe über die Kompetenzstufen? Gestapelt dargestellt, mit dem Mindeststandard als Marke und einer Farbskala, die die Reihenfolge der Stufen erkennen lässt.',
      en: 'How is a group distributed across the competence levels? Shown stacked, with the minimum standard marked and a colour scale that keeps the order of the levels recognisable.',
    },
    daten: { de: 'Kompetenzstufen je Ebene', en: 'Competence levels per level' },
    element: 'kompetenzstufen-leiste',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'loesungshaeufigkeit-je-aufgabe',
    schicht: 'anzeige',
    name: { de: 'Lösungshäufigkeit je Aufgabe', en: 'Solution frequency per item' },
    zweck: {
      de: 'Welche Aufgaben sind auffällig? Die Lösungshäufigkeit der Gruppe gegen den Referenzbereich, sortierbar. Entscheidend ist die Abweichung, nicht der absolute Wert.',
      en: 'Which items stand out? The group’s solution frequency against the reference range, sortable. What matters is the deviation, not the absolute value.',
    },
    daten: { de: 'Aufgaben je Ebene', en: 'Items per level' },
    element: 'aufgaben-tabelle',
    quelle: 'items',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'erwartung-gegen-ergebnis',
    schicht: 'anzeige',
    name: { de: 'Erwartung gegen Ergebnis', en: 'Expectation against result' },
    zweck: {
      de: 'Dieselbe Frage als Diagramm: tatsächliche gegen erwartete Lösungsquote je Aufgabe. Aufgaben weit unter der Diagonalen sind der Gruppe schwerer gefallen als anderswo.',
      en: 'The same question as a chart: actual against expected solution rate per item. Items well below the diagonal were harder for the group than elsewhere.',
    },
    daten: { de: 'Aufgaben je Ebene, mit Referenzwert', en: 'Items per level, with a reference value' },
    element: 'erwartet-tatsaechlich',
    quelle: 'items',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'mittelwert-mit-unsicherheit',
    schicht: 'anzeige',
    name: { de: 'Mittelwert mit Unsicherheit', en: 'Mean with uncertainty' },
    zweck: {
      de: 'Ein Wert je Bezugsgruppe auf einer gemeinsamen Skala, mit Unsicherheitsbereich. Kleine Kohorten sollen keine überdeutlichen Aussagen ergeben; der Bereich zeigt, wie verlässlich der Punkt ist.',
      en: 'One value per reference group on a shared scale, with an uncertainty range. Small cohorts should not produce overconfident statements; the range shows how reliable the point is.',
    },
    daten: { de: 'Aggregationen je Ebene', en: 'Aggregations per level' },
    element: 'mittelwert-vergleich',
    quelle: 'items',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'streubereich-je-merkmal',
    schicht: 'anzeige',
    name: { de: 'Streubereich je Merkmal', en: 'Spread per characteristic' },
    zweck: {
      de: 'Wo liegt der mittlere Bereich je Teilbereich, und wo darin steht eine einzelne Schüler:in? Zeigt die Streuung, nicht nur den Mittelwert.',
      en: 'Where does the middle range lie per sub-domain, and where within it does a single student stand? Shows the spread, not only the mean.',
    },
    daten: { de: 'Aggregationen je Teilbereich', en: 'Aggregations per sub-domain' },
    element: 'perzentilbaender',
    quelle: 'items-schueler',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'homogenitaet',
    schicht: 'anzeige',
    name: { de: 'Homogenität der Lerngruppe', en: 'Homogeneity of the learning group' },
    zweck: {
      de: 'Wie unterschiedlich sind die Ergebnisse in der Klasse? Eine Marke auf einer Strecke von „eher homogen“ bis „eher heterogen“, berechnet aus der Standardabweichung. Die Marke ist keine Bewertung; sie zeigt, wie stark der Unterricht differenzieren muss.',
      en: 'How varied are the results in the class? One marker on a line from “rather homogeneous” to “rather heterogeneous”, calculated from the standard deviation. The marker is not a judgement; it indicates how much teaching has to differentiate.',
    },
    daten: { de: 'Standardabweichung je Gruppe (Aggregationen)', en: 'Standard deviation per group (aggregations)' },
    element: 'homogenitaet',
    quelle: 'items-schueler',
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'verlauf-ueber-messzeitpunkte',
    schicht: 'anzeige',
    name: { de: 'Verlauf über Messzeitpunkte', en: 'Progress across measurement points' },
    zweck: {
      de: 'Mehrere Erhebungen als Linie, mit Band und Vergleichslinie. Als einziger Baustein zeigt er eine Entwicklung und nicht nur einen Zustand.',
      en: 'Several measurements as a line, with a band and a comparison line. It is the only block that shows a development and not only a state.',
    },
    daten: { de: 'Mehrere Erhebungen derselben Gruppe', en: 'Several measurements of the same group' },
    element: 'lernstands-verlauf',
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'profil-heatmap',
    schicht: 'anzeige',
    name: { de: 'Profil-Heatmap', en: 'Profile heat map' },
    zweck: {
      de: 'Aufgaben oder Merkmale gegen Personen oder Lerngruppen, gefärbt nach Abweichung, oder als Antwortmatrix mit den Zuständen richtig, falsch und nicht bearbeitet. Aussagekräftig ist das Muster: Eine durchgehend kühle Zeile betrifft alle, eine kühle Spalte eine einzelne Person.',
      en: 'Items or characteristics against people or learning groups, coloured by deviation, or as an answer matrix with the states correct, wrong and not attempted. The pattern carries the information: a row that is cool throughout concerns everyone, a cool column concerns one person.',
    },
    daten: { de: 'Aufgaben je Schüler:in', en: 'Items per student' },
    element: 'aufgaben-heatmap',
    quelle: 'items-schueler',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'aufgabenring',
    schicht: 'anzeige',
    name: { de: 'Aufgabenring je Leitidee', en: 'Item ring per key idea' },
    zweck: {
      de: 'Ein Ring je Leitidee (oder allgemeiner Kompetenz, Anforderungsbereich), jedes Segment eine Teilaufgabe, die Füllung die Lösungsquote der Gruppe gegen den Pilotierungswert. Zeigt auf einen Blick, in welchem Bereich die Gruppe Schwierigkeiten hat und welche einzelnen Aufgaben darin auffallen.',
      en: 'One ring per key idea (or general competence, requirement area), each segment one sub-item, the fill the group’s solution rate against the pilot value. Shows at a glance in which area the group struggles and which single items stand out in it.',
    },
    daten: { de: 'Aufgaben je Ebene, mit Leitidee und Pilotierungswert', en: 'Items per level, with key idea and pilot value' },
    element: 'aufgabenring',
    quelle: 'items',
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'personen-tabelle',
    schicht: 'anzeige',
    name: { de: 'Tabelle je Person', en: 'Table per person' },
    zweck: {
      de: 'Lösungsanteile je Schüler:in und Teilbereich, sortierbar und auswählbar. Die Tabelle verdichtet nichts und lässt nichts weg.',
      en: 'Solution shares per student and sub-domain, sortable and selectable. The table neither aggregates nor omits anything.',
    },
    daten: { de: 'Aufgaben je Schüler:in', en: 'Items per student' },
    element: 'schueler-tabelle',
    quelle: 'items-schueler',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'punktwolke',
    schicht: 'anzeige',
    name: { de: 'Punktwolke', en: 'Scatter plot' },
    zweck: {
      de: 'Schüler:innen als Punkte in zwei Dimensionen. Zeigt Gruppen und Ausreißer, die in Tabellen und Balkendiagrammen nicht auffallen.',
      en: 'Students as points in two dimensions. Shows clusters and outliers that are hard to see in a table or bar chart.',
    },
    daten: { de: 'Aufgaben je Schüler:in', en: 'Items per student' },
    element: 'streudiagramm',
    quelle: 'items-schueler',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'positionsskala-mit-zonen',
    schicht: 'anzeige',
    name: { de: 'Positionsskala mit Zonen', en: 'Position scale with zones' },
    zweck: {
      de: 'Jede Schüler:in als eigene Marke auf einer durchgehenden Punkteskala, die Kompetenzstufen als Zonen darunter. Zeigt, wie nah jemand an der nächsten Stufe steht; die Stufe allein zeigt das nicht.',
      en: 'Every student as their own marker on a continuous point scale, the competence levels as zones beneath. Shows how close someone is to the next level, which the level alone does not show.',
    },
    daten: { de: 'Punktwerte je Schüler:in', en: 'Point values per student' },
    element: 'bista-verteilung',
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'kennzahl-mit-vergleich',
    schicht: 'anzeige',
    name: { de: 'Kennzahl mit Vergleich', en: 'Key figure with comparison' },
    zweck: {
      de: 'Eine Zahl mit Bezugswert und kleinem Verlauf, meist der Einstieg in eine Übersicht. Ohne Bezugswert führt eine solche Zahl leicht in die Irre.',
      en: 'A number with a reference value and a small trend, usually the entry point of an overview. Without the reference value such a number is easily misleading.',
    },
    daten: { de: 'Kompetenzstufen oder Aggregationen je Ebene', en: 'Competence levels or aggregations per level' },
    element: 'kennzahl-kachel',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'uebersichtskarten',
    schicht: 'anzeige',
    name: { de: 'Übersichtskarten', en: 'Overview cards' },
    zweck: {
      de: 'Je Bereich eine Karte mit Ring, Kennzahl und aufklappbarem Detail. Wer die Zusammenfassung prüfen will, klappt die Einzelheiten auf.',
      en: 'One card per area, with a ring, a key figure and an expandable detail. Readers who want to check the summary can expand the details.',
    },
    daten: { de: 'Kompetenzstufen je Domäne', en: 'Competence levels per domain' },
    element: 'uebersichtskarten',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'gebietskarte',
    schicht: 'anzeige',
    name: { de: 'Gebietskarte', en: 'Area map' },
    zweck: {
      de: 'Schulen und Gebiete auf einer Karte, gekoppelt mit Tabelle und Suche. Für die Schulaufsicht ist die Lage im Bezirk selbst ein Merkmal, das eine Liste nicht zeigt.',
      en: 'Schools and areas on a map, coupled with a table and a search. For school supervision, the location within the district is itself a characteristic, which a list does not show.',
    },
    daten: { de: 'Schulen einer Ebene mit Ortsangabe', en: 'Schools of a level with location data' },
    element: 'gebietskarte',
    quelle: null,
    reiter: 'students',
    beleg: 'sachbericht',
  },

  {
    id: 'sozialer-gradient',
    schicht: 'anzeige',
    name: { de: 'Lösungsquote nach Merkmal', en: 'Solution rate by characteristic' },
    zweck: {
      de: 'Wie hängt das Ergebnis mit einem Hintergrundmerkmal zusammen? Die Lösungsquote je Ausprägung (Sozialindex, Geschlecht, Herkunftssprache) neben den Vergleichsgruppen, mit Spannweite. Zeigt Ungleichheit als Verlauf statt als Einzelwert.',
      en: 'How does the result relate to a background characteristic? The solution rate per value (social index, gender, home language) next to the comparison groups, with its range. Shows inequality as a gradient instead of a single figure.',
    },
    daten: { de: 'Aggregationen nach Kovariaten', en: 'Aggregations by covariates' },
    element: 'merkmal-gradient',
    quelle: 'aggregationen',
    reiter: 'aggregations',
    beleg: 'artefakt',
  },
  {
    id: 'abweichung-je-lerngruppe',
    schicht: 'anzeige',
    name: { de: 'Abweichung je Lerngruppe', en: 'Deviation per learning group' },
    zweck: {
      de: 'Wie weit liegt jede Klasse über oder unter dem Wert der Schule? Ein Balken je Klasse um eine Nulllinie. Die Schulleitung sieht so schnell, mit welchen Klassen ein Gespräch sinnvoll ist. Gefärbt wird nach günstig und ungünstig, nicht nach Richtung: beim Anteil unter dem Mindeststandard ist ein Balken nach oben ungünstig.',
      en: 'How far is each class above or below the school value? One bar per class around a zero line. School leadership can quickly see which classes a conversation would be worthwhile with. Coloured by favourable and unfavourable, not by direction: for the share below the minimum standard a bar going up is unfavourable.',
    },
    daten: { de: 'Kompetenzstufen oder Lösungsquoten je Lerngruppe und Schule', en: 'Competence levels or solution rates per learning group and school' },
    element: 'abweichung-je-gruppe',
    quelle: 'gruppen-der-schule',
    reiter: 'delta',
    beleg: 'artefakt',
  },
  {
    id: 'teilgruppen-tabelle',
    schicht: 'anzeige',
    name: { de: 'Tabelle der Teilgruppen', en: 'Table of subgroups' },
    zweck: {
      de: 'Die Schulen eines Bezirks oder die Klassen einer Schule als sortierbare Tabelle, die übergeordnete Ebene als feste Zeile oben, mit umschaltbarer Kennzahl (Mindeststandard erreicht, oberer Bereich, Verteilung) und Abstand zum Vergleich. Die Schulaufsicht nutzt sie als Arbeitsliste.',
      en: 'The schools of a district or the classes of a school as a sortable table, the parent level as a fixed row on top, with a switchable metric (minimum standard reached, upper range, distribution) and distance to the comparison. School supervision uses it as a working list.',
    },
    daten: { de: 'Kompetenzstufen oder Aggregationen je Schule bzw. Lerngruppe', en: 'Competence levels or aggregations per school or learning group' },
    element: 'teilgruppen-tabelle',
    quelle: 'gruppen-der-schule',
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'gruppen-gegenueberstellung',
    schicht: 'anzeige',
    name: { de: 'Zwei Gruppen gespiegelt', en: 'Two groups mirrored' },
    zweck: {
      de: 'Zwei Gruppen links und rechts einer Mittelachse, nach Kompetenzstufen oder Punkten, ähnlich einer Bevölkerungspyramide. Zeigt Unterschiede in der Form der Verteilung, nicht nur im Mittelwert.',
      en: 'Two groups to the left and right of a central axis, by competence level or score, similar to a population pyramid. Shows differences in the shape of the distribution, not only in the mean.',
    },
    daten: { de: 'Kompetenzstufen zweier Lerngruppen', en: 'Competence levels of two learning groups' },
    element: 'gruppen-pyramide',
    quelle: 'gruppen-der-schule',
    reiter: 'competence',
    beleg: 'artefakt',
  },
  {
    id: 'netzdiagramm',
    schicht: 'anzeige',
    name: { de: 'Netzdiagramm der Teilkompetenzen', en: 'Radar chart of sub-competences' },
    zweck: {
      de: 'Mehrere Teilkompetenzen auf je einer Achse, eine Person gegen Klasse und Vergleichsgruppen. Ablesen lässt sich, ob das Profil gleichmäßig ist oder an einer Stelle einknickt.',
      en: 'Several sub-competences, one per axis, a person against the class and comparison groups. It shows whether the profile is even or dips in one place.',
    },
    daten: { de: 'Ergebnisse je Teilkompetenz und Person', en: 'Results per sub-competence and person' },
    element: 'netzdiagramm',
    quelle: 'items-schueler',
    reiter: 'students',
    beleg: 'artefakt',
  },

  // ── Schicht 2: Rückmeldeelemente ─────────────────────────────────────────
  {
    id: 'vergleichsebenen',
    schicht: 'element',
    name: { de: 'Vergleichsebenen', en: 'Comparison levels' },
    zweck: {
      de: 'Dieselbe Größe auf mehreren Bezugsebenen nebeneinander: Klasse, Schule, fairer Vergleich mit strukturell ähnlichen Schulen, Bezirk, Land. Ohne Bezugsebene lässt sich ein Ergebnis nicht einordnen.',
      en: 'The same figure side by side at several reference levels: class, school, fair comparison with structurally similar schools, district, state. Without a reference level a result cannot be interpreted.',
    },
    daten: { de: 'Dieselbe Ressource auf mehreren Ebenen', en: 'The same resource at several levels' },
    element: 'kompetenzstufen-leiste',
    quelle: 'competence-levels',
    reiter: 'delta',
    beleg: 'sachbericht',
  },
  {
    id: 'staerken-und-entwicklungsbedarfe',
    schicht: 'element',
    name: { de: 'Stärken und Entwicklungsbedarfe', en: 'Strengths and development needs' },
    zweck: {
      de: 'Merkmale nach dem Abstand zur Erwartung geordnet: oben stehen die Stärken, unten die Entwicklungsbedarfe. Beides ergibt sich aus derselben Rechnung; Personen werden nicht in eine Rangfolge gebracht.',
      en: 'Characteristics ordered by their distance from the expectation: strengths at the top, development needs at the bottom. Both come from the same calculation; people are not ranked.',
    },
    daten: { de: 'Aufgaben oder Merkmale gegen Referenzwert', en: 'Items or characteristics against a reference value' },
    element: 'aufgaben-tabelle',
    quelle: 'items',
    reiter: 'items',
    beleg: 'sachbericht',
  },
  {
    id: 'foerdergruppen',
    schicht: 'element',
    name: { de: 'Fördergruppen', en: 'Support groups' },
    zweck: {
      de: 'Lernende nach Förderniveau gebündelt, von Hand nachjustierbar. Hier gibt die Rückmeldung etwas nach außen weiter: eine Gruppe mit klarem Bedarf, keinen einzelnen Ergebniswert.',
      en: 'Learners bundled by support level, adjustable by hand. This is where the report passes something on: a group with a clear need, not a single result value.',
    },
    daten: { de: 'Ergebnisse je Schüler:in plus eine Regel', en: 'Results per student plus a rule' },
    element: 'schueler-tabelle',
    quelle: 'items-schueler',
    reiter: 'students',
    beleg: 'sachbericht',
  },
  {
    id: 'materialanbindung',
    schicht: 'element',
    name: { de: 'Materialanbindung', en: 'Material link-up' },
    zweck: {
      de: 'Von einem Befund zu passendem Fördermaterial, ohne die Anwendung zu verlassen. Mit diesem Schritt geht eine Rückmeldung über die Beschreibung hinaus.',
      en: 'From a finding to fitting support material without leaving the application. With this step a report goes beyond description.',
    },
    daten: { de: 'Merkmal oder Fördergruppe als Suchanfrage', en: 'A characteristic or support group as a query' },
    element: 'materialanbindung',
    quelle: 'materials',
    reiter: 'materials',
    beleg: 'sachbericht',
  },
  {
    id: 'lernpfade',
    schicht: 'element',
    name: { de: 'Lernpfade aus Aufgabenempfehlungen', en: 'Learning paths from item recommendations' },
    zweck: {
      de: 'Die Lehrkraft stellt aus empfohlenen Aufgaben Lernpfade zusammen, die Schüler:innen abarbeiten und abhaken. So kommt, was eine Rückmeldung empfiehlt, als Aufgabe bei den Kindern an.',
      en: 'The teacher assembles learning paths from recommended items, which students work through and tick off. This way, what a report recommends reaches the children as tasks.',
    },
    daten: { de: 'Aufgabenkatalog und Empfehlungen; nicht Teil der Schnittstelle (der Materialentwurf berührt es)', en: 'Item catalogue and recommendations; not part of the API (the material draft touches on it)' },
    element: 'lernpfade',
    quelle: null,
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'aufgabenbrowser',
    schicht: 'element',
    name: { de: 'Aufgabenbrowser', en: 'Item browser' },
    zweck: {
      de: 'Aufgaben suchen, ansehen, sammeln und zuweisen, mit der Aufgabe selbst und nicht nur ihrer Kennung. Damit lässt sich prüfen, ob eine auffällige Lösungshäufigkeit am Können oder an der Aufgabe lag.',
      en: 'Search, view, collect and assign items, showing the item itself and not only its identifier. This makes it possible to check whether a striking solution frequency was due to ability or to the item.',
    },
    daten: { de: 'Aufgabenkatalog mit Inhalt', en: 'An item catalogue with content' },
    element: 'aufgabenbrowser',
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'einzelbericht',
    schicht: 'element',
    name: { de: 'Einzelbericht', en: 'Individual report' },
    zweck: {
      de: 'Die Rückmeldung an eine einzelne Person: Was konnte ich schon, wo liegt der nächste Schritt? Ohne Rangliste und ohne Note. Die Daten sind dieselben wie in der Gruppensicht, die Verantwortung ist eine andere.',
      en: 'One person’s own report: what could I already do, where is the next step? No ranking and no mark. The data are the same as in the group view; the responsibility is different.',
    },
    daten: { de: 'Ergebnisse einer Schüler:in', en: 'One student’s results' },
    element: 'einzelbericht',
    quelle: 'items-schueler',
    reiter: 'students',
    beleg: 'sachbericht',
  },
  {
    id: 'gefuehrter-ablauf',
    schicht: 'element',
    name: { de: 'Geführter Ablauf', en: 'Guided sequence' },
    zweck: {
      de: 'Der Bericht als nummerierte Schrittfolge statt als Dashboard. Wer nicht täglich mit Testdaten arbeitet, bekommt eine Reihenfolge vorgegeben; beim Kompetenzstand Mathematik sind es sieben Schritte.',
      en: 'The report as a numbered sequence rather than a dashboard. Readers who do not work with test data every day are given an order; in the mathematics report it has seven steps.',
    },
    daten: { de: 'Dieselben Daten in fester Reihenfolge', en: 'The same data in a fixed order' },
    element: 'gefuehrter-ablauf',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'automatische-hinweise',
    schicht: 'element',
    name: { de: 'Automatische Hinweise', en: 'Automatic insights' },
    zweck: {
      de: 'Sätze, die aus Verteilung, Vergleich und Entwicklung erzeugt werden, abhängig von den gesetzten Filtern. Sie nehmen der Leserin das Ablesen ab, damit aber auch die Möglichkeit, die Daten anders zu lesen. Jeder Satz sollte deshalb nennen, wie er berechnet wurde.',
      en: 'Sentences generated from distribution, comparison and development, depending on the filters set. They save the reader the work of reading the data, but also take away the chance to read it differently. Each sentence should therefore state how it was calculated.',
    },
    daten: { de: 'Die gesetzten Filter und ihre Ergebnisse', en: 'The filters set and their results' },
    element: 'hinweise',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'auszeichnungen',
    schicht: 'element',
    name: { de: 'Auszeichnungen', en: 'Awards' },
    zweck: {
      de: 'Regelbasierte Hervorhebungen wie „deutlich über dem Bezirksdurchschnitt" oder „übertrifft strukturell vergleichbare Schulen". Nachvollziehbar sind sie nur, wenn die Regel offenliegt; sonst wirken sie wie eine Rangliste.',
      en: 'Rule-based highlights such as “clearly above the district average” or “outperforms structurally comparable schools”. They are only comprehensible when the rule is disclosed; otherwise they act as a ranking.',
    },
    daten: { de: 'Vergleichswerte plus eine offengelegte Regel', en: 'Comparison values plus a disclosed rule' },
    element: 'auszeichnungen',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'sachbericht',
  },

  {
    id: 'fragebogenskalen',
    schicht: 'element',
    name: { de: 'Fragebogenskalen neben dem Testergebnis', en: 'Questionnaire scales next to the test result' },
    zweck: {
      de: 'Selbstwirksamkeit und Unterrichtsqualität aus dem Begleitfragebogen, je Klasse als Boxplot oder gestapelter Balken und im Verlauf. Stellt neben das Testergebnis, wie die Klasse ihren Unterricht und sich selbst sieht.',
      en: 'Self-efficacy and teaching quality from the accompanying questionnaire, per class as a box plot or stacked bar and over time. Puts how the class sees its teaching and itself next to the test result.',
    },
    daten: { de: 'Fragebogendaten, nicht Teil der Schnittstelle', en: 'Questionnaire data, not part of the API' },
    element: 'fragebogenskalen',
    quelle: null,
    reiter: null,
    beleg: 'artefakt',
  },

  // ── Schicht 3: Rahmen ────────────────────────────────────────────────────
  {
    id: 'rollensichten',
    schicht: 'rahmen',
    name: { de: 'Rollensichten', en: 'Role views' },
    zweck: {
      de: 'Kaskadierende Sichten auf dieselbe Datenlage: Schulaufsicht sieht den Bezirk, Schulleitung die Schule, Lehrkraft die Klasse und einzelne Schüler:innen, Schüler:in die eigenen Ergebnisse. Alle vier Sichten sind aus derselben Bibliothek zusammengesetzt.',
      en: 'Cascading views of the same data: supervision sees the district, leadership the school, the teacher the class and individual students, the student their own results. All four views are composed from the same library.',
    },
    daten: { de: 'Ebene und Rechte der angemeldeten Person', en: 'The level and permissions of the signed-in person' },
    element: null,
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'filterleiste',
    schicht: 'rahmen',
    name: { de: 'Filterleiste', en: 'Filter bar' },
    zweck: {
      de: 'Auswahl nach Ebene, Fach, Jahrgang und Datentyp. Die Auswahl sollte in der Adresszeile stehen, damit sich eine Ansicht als Link weitergeben lässt und der Zurück-Knopf wie erwartet funktioniert.',
      en: 'Selection by level, subject, year and data type. The selection should be kept in the address bar so that a view can be shared as a link and the back button works as expected.',
    },
    daten: { de: 'Das Vokabular der Schnittstelle', en: 'The vocabulary of the API' },
    element: null,
    quelle: null,
    reiter: 'competence',
    beleg: 'sachbericht',
  },
  {
    id: 'arbeitsstand',
    schicht: 'rahmen',
    name: { de: 'Arbeitsstand', en: 'Working state' },
    zweck: {
      de: 'Gesetzte Filter, Notizen und Kommentare speichern und wieder aufrufen. Eine Rückmeldung wird selten in einer Sitzung durchgearbeitet; ohne gespeicherten Arbeitsstand beginnt jede Konferenz von vorn.',
      en: 'Saving and recalling the filters set, notes and comments. A report is rarely worked through in one sitting; without a saved working state every meeting starts from scratch.',
    },
    daten: { de: 'Profil der angemeldeten Person', en: 'The signed-in person’s profile' },
    element: null,
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'bericht-ausgeben',
    schicht: 'rahmen',
    name: { de: 'Bericht ausgeben', en: 'Export the report' },
    zweck: {
      de: 'Eine Fassung, die das Gerät verlässt, an die gesetzten Filter gebunden und, wo sinnvoll, vor dem Export bearbeitbar. In Konferenzen wird meist mit Papier gearbeitet, nicht mit einem Dashboard.',
      en: 'A version that leaves the device, bound to the filters set and, where sensible, editable before export. Meetings usually work with paper, not with a dashboard.',
    },
    daten: { de: 'Der aktuelle Stand der Ansicht', en: 'The current state of the view' },
    element: null,
    quelle: null,
    reiter: 'materials',
    beleg: 'sachbericht',
  },
  {
    id: 'erklaertexte',
    schicht: 'rahmen',
    name: { de: 'Erklärtexte', en: 'Explanatory texts' },
    zweck: {
      de: 'Tooltips, Glossar, Einführungstouren je Rolle. Unabhängig von den Daten gehalten (bei zepf in eigenen JSON-Dateien), damit sich der Text ändern lässt, ohne die Auswertung anzufassen.',
      en: 'Tooltips, a glossary, onboarding tours per role. Kept independent of the data (at zepf in separate JSON files) so the text can change without touching the analysis.',
    },
    daten: { de: 'Keine; bewusst von den Daten getrennt', en: 'None; deliberately kept separate from the data' },
    element: null,
    quelle: null,
    reiter: 'help',
    beleg: 'sachbericht',
  },
  {
    id: 'zweisprachigkeit',
    schicht: 'rahmen',
    name: { de: 'Zweisprachigkeit', en: 'Bilingualism' },
    zweck: {
      de: 'Deutsch und Englisch in derselben Anwendung. Die Leserin wählt die Sprache, und die Wahl gilt in allen Ansichten; Beispieldaten bleiben unübersetzt, weil sie im Betrieb aus der Schnittstelle kommen.',
      en: 'German and English in the same application. The reader chooses the language, and the choice applies to all views; sample data stays untranslated because in operation it comes from the API.',
    },
    daten: { de: 'Keine; nur Beschriftungen, keine Ergebnisse', en: 'None; labels only, no results' },
    element: null,
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  {
    id: 'barrierefreiheit',
    schicht: 'rahmen',
    name: { de: 'Barrierefreiheit', en: 'Accessibility' },
    zweck: {
      de: 'Kontrast, Tastaturbedienung, Bedeutung nicht allein über Farbe. Der Stand unterscheidet sich: indibit prüft WCAG 2.1 AA als festen Prozessschritt (95/100), das ISQ nennt Barrierefreiheit als angestrebt und nicht verbindlich geprüft.',
      en: 'Contrast, keyboard operation, meaning not carried by colour alone. The status differs: indibit checks WCAG 2.1 AA as a fixed process step (95/100), while ISQ states accessibility as a goal that is not formally verified.',
    },
    daten: { de: 'Keine; eine Eigenschaft jeder Darstellung', en: 'None; a property of every display' },
    element: null,
    quelle: null,
    reiter: null,
    beleg: 'sachbericht',
  },
  // ── Am Artefakt gefunden ─────────────────────────────────────────────────
  // Was folgt, steht in keinem Sachbericht. Es stammt aus den laufenden Demos
  // und den offenen Repositorien — teils direkt aus Dateinamen, die keine
  // Auslegung brauchen (`BirdsResultsView.vue`, `ReportCardHelper.vue`,
  // `ItemPreviewOverlay`, `MaGlossarySearchModule`).
  {
    id: 'kontextmerkmal-ring',
    schicht: 'anzeige',
    name: { de: 'Kontextmerkmal als Ring', en: 'Context characteristic as a ring' },
    zweck: {
      de: 'Ein kategoriales Merkmal der Gruppe (sozioökonomischer Status, Teilnahmequote, Geschlecht, Sprache zuhause) als Ring mit Legende; in der Mitte steht die Gesamtzahl oder die mittlere Kategorie. Ohne die Zusammensetzung der Gruppe lassen sich Ergebnisse nicht einordnen; in der Schulrückmeldung stehen deshalb vier solche Ringe nebeneinander.',
      en: 'One categorical characteristic of the group (socio-economic status, participation rate, gender, language at home) as a ring with a legend; the centre shows the total or the median category. Results cannot be interpreted without the composition of the group, so the school report shows four such rings side by side.',
    },
    daten: { de: 'Kovariaten je Schüler:in', en: 'Covariates per student' },
    element: 'kontextmerkmal-ring',
    quelle: 'items-schueler',
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'lernverlauf-figuren',
    schicht: 'anzeige',
    name: { de: 'Lernverlauf als Figuren', en: 'Learning progress as figures' },
    zweck: {
      de: 'Jede Schüler:in als eigene Figur auf einer Fläche aus Messzeitpunkt und Fähigkeit, die Kompetenzstufen als benannte Zonen statt als Zahlen. In der Messwiederholung sind es Vögel: die Flughöhe ist der Punktwert, die Art die Trainingsgruppe (Silbenmöwe, Wortfink, Textadler, nach Punktschwellen der letzten Messung), ein Schwarm je Messzeitpunkt. Eine Drittklässlerin kann diese Darstellung über sich selbst lesen.',
      en: 'Every student as their own figure on a plane of measurement point and ability, the competence levels as named zones rather than numbers. In the repeated measurement they are birds: flight height is the score, the species is the training group (Silbenmöwe, Wortfink, Textadler, by score thresholds at the last measurement), one flock per measurement point. A third-grader can read this display about herself.',
    },
    daten: { de: 'Mehrere Erhebungen je Schüler:in', en: 'Several measurements per student' },
    element: 'lernverlauf-figuren',
    quelle: null,
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'standard-erreichung',
    schicht: 'element',
    name: { de: 'Standard-Erreichung', en: 'Standard attainment' },
    zweck: {
      de: 'Ein Prozentwert als Schlagzeile (wie viele erreichen den Mindeststandard), darunter je Fach oder Domäne ein Balken. Die Zahl, nach der zuerst gefragt wird, steht so zusammen mit ihrer Aufschlüsselung.',
      en: 'One percentage as a headline (how many reach the minimum standard), with a bar per subject or domain beneath it. The figure people ask for first is shown together with its breakdown.',
    },
    daten: { de: 'Kompetenzstufen je Domäne', en: 'Competence levels per domain' },
    element: 'standard-erreichung',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'zeugnissaetze',
    schicht: 'element',
    name: { de: 'Zeugnissätze', en: 'Report card sentences' },
    zweck: {
      de: 'Aus den Ergebnissen formulierte Sätze zum Übernehmen und Abwandeln. Diesen Schritt geht eine Lehrkraft nach der Rückmeldung ohnehin. Es ist der einzige Baustein hier, dessen Ausgabe Text ist und kein Diagramm.',
      en: 'Sentences formulated from the results, to adopt and adapt. Teachers take this step after the report anyway. It is the only block here whose output is text rather than a chart.',
    },
    daten: { de: 'Kompetenzstufen je Schüler:in oder Gruppe', en: 'Competence levels per student or group' },
    element: 'zeugnissaetze',
    quelle: 'competence-levels',
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'selbsteinschaetzung',
    schicht: 'element',
    name: { de: 'Selbsteinschätzung gegen Ergebnis', en: 'Self-assessment against result' },
    zweck: {
      de: 'Was die Schüler:in sich zutraut, neben dem, was der Test misst. Die Lücke zwischen beidem ist pädagogisch oft aufschlussreicher als das Ergebnis allein; eine Rückmeldung, die nur Testergebnisse enthält, zeigt sie nicht. Im Original wird auf fünf Stufen eingeschätzt und mit der Kompetenzstufe verglichen; eine Stufe Abstand gilt als stimmig.',
      en: 'What the student thinks she can do, next to what the test measures. The gap between the two is often more informative for teaching than the result alone; a report that contains only test results does not show it. In the original the self-assessment uses five steps and is compared with the competence level; one step apart counts as matching.',
    },
    daten: { de: 'Erhobene Selbsteinschätzung, nicht Teil der Schnittstelle', en: 'Collected self-assessment, not part of the API' },
    element: 'selbsteinschaetzung',
    quelle: null,
    reiter: null,
    beleg: 'artefakt',
  },
  {
    id: 'aufgabenvorschau',
    schicht: 'element',
    name: { de: 'Aufgabenvorschau', en: 'Item preview' },
    zweck: {
      de: 'Die Aufgabe selbst in einem Überlagerungsfenster, aus der Tabelle heraus geöffnet. Ohne sie lässt sich bei einer auffälligen Lösungshäufigkeit nicht entscheiden, ob sie am Können oder an der Aufgabe lag.',
      en: 'The item itself in an overlay, opened from the table. Without it, one cannot tell whether a striking solution frequency was due to ability or to the item.',
    },
    daten: { de: 'Aufgabeninhalt, nicht nur Kennung und Statistik', en: 'Item content, not only identifier and statistics' },
    element: 'aufgabenvorschau',
    quelle: null,
    reiter: 'items',
    beleg: 'artefakt',
  },
  {
    id: 'pseudonymisierung',
    schicht: 'rahmen',
    name: { de: 'Namen gegen Codes', en: 'Names versus codes' },
    zweck: {
      de: 'Ein Umschalter, der Namen durch Codes ersetzt und die Ergebnisse stehen lässt. Wer eine Rückmeldung auf dem Beamer oder in einer Bildschirmfreigabe bespricht, braucht das als einen Handgriff, ohne Vorbereitung.',
      en: 'A switch that replaces names with codes and leaves the results standing. Anyone discussing a report on a projector or in a screen share needs this as a single action, without preparation.',
    },
    daten: { de: 'Keine; eine Entscheidung der Darstellung', en: 'None; a display decision' },
    element: null,
    quelle: null,
    reiter: 'students',
    beleg: 'artefakt',
  },
  {
    id: 'glossar-mit-suche',
    schicht: 'rahmen',
    name: { de: 'Glossar mit Suche', en: 'Glossary with search' },
    zweck: {
      de: 'Die Fachbegriffe an einer Stelle, durchsuchbar, aus jeder Ansicht erreichbar. „Kompetenzstufe", „fairer Vergleich", „Lösungshäufigkeit" sind für die Lesenden nicht selbsterklärend; ein Tooltip erklärt einen Begriff nur an der Stelle, an der er steht.',
      en: 'The technical terms in one place, searchable, reachable from every view. “Competence level”, “fair comparison”, “solution frequency” are not self-explanatory to readers; a tooltip explains a term only where it appears.',
    },
    daten: { de: 'Keine; unabhängig von den Daten', en: 'None; independent of the data' },
    element: 'glossar',
    quelle: null,
    reiter: 'help',
    beleg: 'artefakt',
  },
  {
    id: 'export-mit-auswahl',
    schicht: 'rahmen',
    name: { de: 'Export mit Auswahl', en: 'Export with a selection' },
    zweck: {
      de: 'Vor dem Export auswählen, was hineinkommt. Ein Bericht, der alles enthält, wird kaum gelesen; erst die Auswahl macht aus der Ausgabe eine brauchbare Vorlage für die Konferenz.',
      en: 'Choosing what goes in before exporting. A report containing everything is rarely read; the selection turns the output into a usable template for the meeting.',
    },
    daten: { de: 'Der aktuelle Stand der Ansicht plus eine Auswahl', en: 'The current state of the view plus a selection' },
    element: null,
    quelle: null,
    reiter: 'materials',
    beleg: 'artefakt',
  },
];

// ── Logik ──────────────────────────────────────────────────────────────────

/** Trifft ein Eintrag die Auswahl in einem Feld? */
const trifft = (eintrag, { feld, offen }, wert) => {
  const vorhanden = eintrag[feld];
  if (Array.isArray(vorhanden)) {
    // Eine leere Liste heißt bei einem offenen Feld „gilt für alles".
    if (vorhanden.length === 0) return Boolean(offen);
    return vorhanden.includes(wert);
  }
  return vorhanden === wert;
};

/**
 * Filtert die Rückmeldungen. Felder ohne Wert („Alle") schränken nicht ein,
 * unbekannte Felder werden ignoriert — so kostet ein neuer Filter nur einen
 * Eintrag in FILTER. Gefiltert wird über Kürzel (DE, V3, lehrkraft), nicht über
 * Beschriftungen: die Auswahl übersteht damit einen Sprachwechsel.
 */
export function filtern(liste, auswahl = {}) {
  const aktiv = FILTER.filter((f) => auswahl[f.param]);
  return liste.filter((r) => aktiv.every((f) => trifft(r, f, auswahl[f.param])));
}

/**
 * Die auswählbaren Werte eines Feldes — in der Reihenfolge des Vokabulars, und
 * nur die, die zu mindestens einer Rückmeldung führen. Ein Filter zeigt damit
 * nie eine Auswahl, die ins Leere läuft.
 * `text` bleibt das `{ de, en }`-Paar; die Sprache wählt die Seite.
 */
export function optionen(liste, param) {
  const filter = FILTER.find((f) => f.param === param);
  if (!filter) return [];
  return Object.entries(filter.werte)
    .filter(([wert]) => liste.some((r) => trifft(r, filter, wert)))
    .map(([wert, text]) => ({ wert, text }));
}

/** Die Bausteine einer Rückmeldung, in der Reihenfolge des Katalogs. */
export function bausteineVon(rueckmeldung) {
  return BAUSTEINE.filter((b) => rueckmeldung.bausteine.includes(b.id));
}

/** Die Rückmeldungen, die einen Baustein nennen. */
export function rueckmeldungenZu(bausteinId) {
  return RUECKMELDUNGEN.filter((r) => r.bausteine.includes(bausteinId));
}

/**
 * Die Ausschnitte der Originale eines Bausteins, je mit ihrer Rückmeldung.
 * Der erste ist das Original, aus dem der Baustein stammt.
 */
export function originaleZu(bausteinId) {
  return (ORIGINALE[bausteinId] ?? []).map((o) => ({
    ...o,
    rueckmeldung: RUECKMELDUNGEN.find((r) => r.id === o.rueckmeldung) ?? null,
  }));
}

/** Der Katalog, nach Schichten gruppiert — in der Reihenfolge von SCHICHTEN. */
export function nachSchichten(katalog = BAUSTEINE) {
  return Object.entries(SCHICHTEN).map(([id, schicht]) => ({
    id,
    ...schicht,
    bausteine: katalog.filter((b) => b.schicht === id),
  }));
}
