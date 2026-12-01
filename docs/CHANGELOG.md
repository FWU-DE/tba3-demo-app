# Changelog

Format nach [Keep a Changelog](https://keepachangelog.com/en/1.0.0/). Ein Eintrag,
eine Zeile: was sich geändert hat, nicht warum. Die Begründung steht im Pull
Request.

## [Unreleased]

### Fixed
- `<tba3-uebersichtskarten>` schrieb ohne Titel „null“ über die Karten.

### Added
- Demoanwendung, Reiter „Rückmeldeelemente“: Homogenität, Aufgabenring, Teilgruppen-Tabelle, Hinweise, Auszeichnungen, Einzelbericht (mit Code statt Namen), Materialanbindung (Befund → `/materials`) und Geführter Ablauf zeichnen jetzt mit Daten der Schnittstelle.
- Acht Bausteine für Katalogeinträge, die bisher kein Element hatten: `<tba3-materialanbindung>`, `<tba3-auszeichnungen>`, `<tba3-einzelbericht>`, `<tba3-gefuehrter-ablauf>`, `<tba3-gebietskarte>`, `<tba3-fragebogenskalen>`, `<tba3-aufgabenbrowser>`, `<tba3-aufgabenvorschau>`; wo die Daten nicht aus der Schnittstelle kommen, sagt das Element es sichtbar.
- Baustein `<tba3-lernpfade>`: Lernpfade aus Aufgabenempfehlungen mit Fortschritt und Abhaken (ISQ); damit hat jeder Baustein, den die Erhebung vom 1.12.2026 neu aufgenommen hat, ein Element.
- Skill „tba3-rueckmeldung“ für Sprachmodelle unter `/skill/tba3-rueckmeldung/` (Ablauf, Regeln, Datenschutz; Bausteine und Katalog erzeugt, `npm run skill:update`) und `/llms.txt`.
- `/llms-full.txt`: Skill und alle Dokumente als ein Markdown.
- Custom Elements Manifest der Bausteine (`packages/bausteine/custom-elements.json`, `/bausteine/custom-elements.json`; `npm run bausteine:manifest`).
- Dokument „Erkenntnisse aus den Rückmeldungen“ (DE/EN) aus der Erhebung vom 1.12.2026; der Skill übernimmt die Regeln daraus.
- Baustein `<tba3-homogenitaet>`: Homogenität der Lerngruppe aus der Standardabweichung (Klassenbericht Mathematik).
- `<tba3-selbsteinschaetzung>`: Stufenskala mit Toleranz (`stufen`, `toleranz`); `<tba3-aufgaben-heatmap>`: Antwortmatrix (`skala: 'zustand'`); `<tba3-abweichung-je-gruppe>`: Färbung nach günstig/ungünstig (`richtung`) und Kennzahl-Menü (`kennzahlen`); `<tba3-aufgaben-heatmap>`: Zeilen auswählen (`auswaehlbar`); `<tba3-lernverlauf-figuren>`: Zonen je Messzeitpunkt.
- Katalog: Aufgabenring je Leitidee (zepf), Tabelle der Teilgruppen (indibit), Lernpfade (ISQ) — 47 Bausteine.
- Baustein `<tba3-aufgabenring>`: Aufgabenring je Leitidee (zepf, Mathematik).
- Baustein `<tba3-hinweise>`: Hinweise nach offengelegten Regeln über Kennzahlen (alle vier Einrichtungen).
- Baustein `<tba3-teilgruppen-tabelle>`: Schulen oder Klassen mit Kennzahl-Menü und Abstand zum Vergleich (indibit).
- `<tba3-streudiagramm>`: Auswahl per Rahmen (`auswahlRahmen`).
- „Als Tabelle anzeigen“ an jedem Diagramm-Baustein: ein Umschalter zeigt dieselben Zahlen als Tabelle (`webcomponents/tabellen.js`).
- Glossar der zepf-Rückmeldungen (57 Begriffe, MIT) als Daten unter `/gemeinsam/glossar-zepf.js` und als Skill-Referenz (`npm run glossar:zepf`).
- `<tba3-aufgaben-heatmap>`: Sortierung (`sortierung`) und Färbung nach Aufgabenmerkmal (`nachMerkmal`); `<tba3-streudiagramm>`: zwei Lösungsquoten gegeneinander mit Schwellen (`xSkala: 'prozent'`, `schwellenX`, `schwellenY`).

### Changed
- Katalog nach der Erhebung vom 1.12.2026: zepf auf TBA3 1.0, neue Zuordnungen bei kompetenztest.de, Technikangabe indibit; Klassenbericht Mathematik mit Homogenität statt Streubereich je Merkmal.
- Erhebung der Demos neu (`docs/erhebung/rueckmeldungen.json`), Übersichtsbilder der zepf-Rückmeldungen nach TBA3 1.0.
- Originale der zepf-Rückmeldungen nach TBA3 1.0 neu aufgenommen (15 Rezepte umgestellt, neu: Aufgabenring); `tools/originale-aufnehmen.mjs` braucht kein ImageMagick mehr (verkleinert sonst im Browser) und kann überlagernde Kopfzeilen ausblenden (`verstecke`).

### Fixed
- `.gitattributes` erzwingt LF in Repository und Checkout; 14 mit CRLF eingecheckte Dateien auf LF umgestellt.
- Lernverlauf als Figuren: die Vogelart ist die Trainingsgruppe, nicht die Kompetenzstufe; Kontextmerkmal-Ring nicht mehr der zepf-Schulleitungsrückmeldung zugeordnet.

## [1.1.0] — 2026-11-05

### Added
- Docker-Images je Version: ein Tag `vX.Y.Z` taggt `X.Y.Z`, `X.Y` und `X`; Nachbau eines Tags über „Run workflow“.

### Changed
- Machbarkeitsstudie nach Feedback überarbeitet: Assistenten-Seite neu (Begriffe, Ablauf, Fragestellungen), Links zum Reiter „Lernmaterialien“, klarere Überschriften und Wege zu AIS.
- Messwiederholung Deutsch, Klasse 3: Demo auf GitHub Pages bei kompetenztestde; Originale, Kartenbild und Alt-Texte aus der neuen Demo, Hinweis zum Hosting entfernt.
- Kompetenzstand Mathematik, Schülerbericht: neue Demo- und Repository-Adresse (`kompetenzstand-mathematik-schuelerinnenbericht`).

### Security
- Docker-Images auf `node:24-alpine` statt `node:20-alpine`.

## [1.0.0] — 2026-10-14

### Added
- Hilfe-Reiter: MCP-Adresse nur, wenn dort ein Server antwortet; sonst Hinweis und Platzhalter. `tba3_list_materials` in der Werkzeugtabelle.
- Für Agents und Suchindizes: Demo und Katalog ohne JavaScript lesbar, Markdown-Verweise im Kopf jeder Dokumentseite, `/gemeinsam/konsortium.json`, `sitemap.xml`, `robots.txt`.
- Alles zweisprachig: englische Fassungen aller Dokumente und der OpenAPI-Spezifikationen, Bausteine folgen der Seitensprache, Demonstrator und Katalog vollständig übersetzt.
- Teilkonzept „Ein Assistent, der die Auswertung lesen kann“ (MCP), zweisprachig, mit Mockups aus echten Werkzeugaufrufen.
- Mock: `comparison=faircomparison` auf `/items`; der Mittelwert-Vergleich im Katalog nutzt ihn statt Schulwert × 0,96.
- Ausschnitte der Originale neben jedem Baustein: Demonstrator, Reiter „Rückmeldeelemente“, Dokument „Bausteine der Rückmeldungen“ (mit Nachbau).
- Karten im Reiter „Rückmeldeelemente“ verlinken auf den Baustein im Demonstrator.
- Bausteine Lösungsquote nach Merkmal, Abweichung je Lerngruppe, Zwei Gruppen gespiegelt, Netzdiagramm; in Katalog, Demonstrator und Demoanwendung.
- Teaser der Machbarkeitsstudie mit Grafik auf der Startseite.
- Elfte Rückmeldung: Kompetenzstand Mathematik, Klassenbericht (kompetenztest.de, seit 08.10.2026).
- Baustein-Katalog neu erhoben (14.10.2026): 26 neue Zuordnungen, fünf neue Bausteine (43).
- Beispielwerte für alle Parameter von `/materials` in der API-Referenz.
- Machbarkeitsstudie unter `/dokumentation/machbarkeitsstudie`, zweisprachig, mit Grafik:
  Mediatheken, Materialsammlung an das LMS, Ergebnisdaten an Lernsysteme (AIS.schule).
- Dokumente mit englischer Fassung (`englisch`) und Unterseiten (`teil`) in `DOKUMENTE`.
- Zielgruppen-Marken („Ohne Technikkenntnisse“ / „Für Entwickler:innen“) auf Startseite,
  Bereichen und Dokumentation.
- Die elf Rückmeldungen des Konsortiums unter `/beispiele`, mit Bildern und Filtern.
- Technologieagnostischer Katalog `/dokumentation/bausteine-der-rueckmeldungen`.
- Reiter „Rückmeldeelemente“ in der Demoanwendung.
- `@tba3/bausteine`: Visualisierungen als Web Component, Vue und React; themebar, Dark Mode;
  Demonstrator unter `/bausteine`.
- Bausteine Kontextmerkmal-Ring, Standard-Erreichung, Zeugnissätze und sieben weitere.
- Rezepte der Demoanwendung: Observer-Modus, PDF-Export, MCP-Server.
- Abbildungen in Dokumentseiten, erzeugt mit `npm run docs:bilder`.
- E2E-Tests (Playwright) gegen den ausgelieferten Stand.
- Design-Tokens aus dem VIDIS Design System; Impressum und Datenschutz im Fuß.

### Changed
- Katalog: Fehlerbalken und fairer Vergleich der Kompetenzstufen als simuliert gekennzeichnet, mit Rechnung.
- Startseite nach Zielgruppen geteilt; Bausteine-Seite neu geschrieben.
- Katalog: sprechende Namen statt technischer.
- Y-Achsen-Beschriftungen linksbündig (Bausteine, Katalog, Demoanwendung).
- Common Cartridge als Version 1.1, in Moodle 4.5 importierbar.
- Machbarkeitsstudie: Teilkonzepte statt Teilfragen, ohne Meta-Sätze.
- indibit-Quelltext verweist auf `indibit-eu/tba3-elements`.
- Alle Katalog-Ansichten laufen über `@tba3/bausteine`.
- Kompetenzstufen mit eigener Beschriftungsfarbe (Kontrast ≥ 4,5).
- Portal, Rückmeldungen und Dokumentation nutzen die Design-Tokens (VIDIS-Blau).
- Legende der Kompetenzstufen bricht auf schmalen Schirmen um.

### Fixed
- Katalog, Kompetenzübersicht: Englisch zeigt die Verteilung nach dem Referenzrahmen statt „Keine Daten“.
- Mathematik 8 (Stufen 1a/1b/2 …) und Englisch/Französisch (GER-Stufen) in Demoanwendung und Katalog: Farben, Kennzahlen, „Keine Daten“.
- Referenz-Backend-Link zeigt auf `/tba3-api/docs` statt auf eine 404.
- Mock `/materials`: Kompetenz-URIs, `name:`-Präfix, Fach- und Domänenkürzel.
- Cartridge-Seiten folgen der gewählten Sprache.
- Katalog läuft auf Telefonen nicht mehr seitlich über.
- Erhebungsskript erkennt React, Vue und Angular wieder.
- Perzentilbänder nicht mehr schwarz; `/katalog#/percentile-band` keine weiße Seite mehr.
- `/bausteine` ohne Schrägstrich lädt.
- Heller Text auf heller Seite bei dunklem System.
- Sprachwahl überlebt das erste Rendern der Demoanwendung.

## [0.1.0] — 2026-05-05

### Added
- React-19-Anwendung für TBA3-Auswertungsdaten: Kompetenzstufen, Item-Statistik, drei Ebenen, Filter.
- Export als PDF, ZIP und QR-Code; MUNDO-Anbindung über LTI.
- MCP-Server; Docker-Abbild mit App und MCP-Server; CI für beide Abbilder.
