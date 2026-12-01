# TBA3-Demoanwendung: Rezepte

Die [Rezepte zur Schnittstelle](rezepte.md) beantworten, welche Anfrage zu welcher
Frage passt. Dieses Dokument beschreibt, was eine Oberfläche mit den Antworten
macht. Die Beispiele stammen aus der Demoanwendung dieses Repositories. Sie
beschreiben Muster und keine Komponenten; jedes davon lässt sich in einer anderen
Anwendung nachbauen.

Dieses Dokument gehört zu dieser Seite und wird hier gepflegt, nicht in
`indibit-eu/tba3`.

## Individualergebnisse zeigen, ohne Namen zu zeigen: der Observer-Modus

### Die Lage

Auswertungen auf Individualebene werden selten allein gelesen. Sie laufen in der
Klassenkonferenz über den Beamer, werden in einer Videokonferenz per
Bildschirmfreigabe gezeigt oder hängen als Screenshot an einem Fehlerbericht. Dabei
schaut oft jemand mit, der die Zahlen sehen darf, die Namen dahinter aber nicht.

In solchen Lagen ganz auf die Individualebene zu verzichten, hilft nicht: Wer über
Förderbedarf spricht, braucht die einzelne Zeile, und die Verteilung über die
Gruppe sagt darüber nichts. Gebraucht wird derselbe Inhalt ohne den Namen.

### Der Schalter

Dafür hat die Demoanwendung im Kopf einen Schalter mit einem Auge, beschriftet mit
„Namen“ bzw. „Observer“ (`apps/demo/src/components/layout/Header.jsx`). Ein Klick
schaltet die ganze Anwendung um und nicht nur eine Ansicht, weil der Beamer auch
die nächste Ansicht zeigt.

Der Zustand liegt neben den Filtern im `FilterContext`
(`apps/demo/src/context/FilterContext.jsx`), weil jede Ansicht, die Namen zeigt,
ohnehin an diesem Kontext hängt:

```jsx
const { observerMode } = useFilters();

<span className={observerMode ? 'blur select-none' : ''}>
  {student.firstName} {student.lastName}
</span>
```

Es sind zwei Klassen: `blur` zeichnet weich, und `select-none` verhindert, dass man
den unleserlichen Namen mit der Maus markiert und in die Zwischenablage kopiert.

![Schülerliste im Observer-Modus: an der Stelle der Namen stehen graue Schlieren, daneben stehen Lerngruppe, Fach, Klassenstufe und Kompetenzstufe unverändert lesbar da.](/dokumentation/bilder/observer-liste-de.png "Die Schülerliste bei eingeschaltetem Observer-Modus. Weichgezeichnet ist nur die erste Spalte. Lerngruppe, Fach, Klassenstufe und Kompetenzstufe bleiben lesbar, weil die Ansicht sonst für das Gespräch nicht mehr taugt.")

### Was verdeckt wird

| Ort | im Normalfall | im Observer-Modus |
|---|---|---|
| Schülerliste | Vor- und Nachname | weichgezeichnet |
| Mitgliederliste einer eigenen Gruppe | Vor- und Nachname | weichgezeichnet |
| Auswahlliste im Gruppeneditor | Vor- und Nachname | weichgezeichnet |
| Datenblatt (Modal und Vollansicht) | Name als Überschrift | weichgezeichnet |
| Schüler-Karte, Punktbeschriftung | Initialen (`AM`) | `••` |
| Schüler-Karte, Tooltip | Name | weichgezeichnet |

Bei der Punktbeschriftung reicht Weichzeichnen nicht: Zwei Initialen bleiben auch
weichgezeichnet zwei Zeichen an einer bekannten Stelle, und in einer Klasse von
zwölf verraten sie damit die Person. Deshalb werden sie ersetzt
(`StudentMapCard.jsx`). Wo nur wenige Zeichen zu verdecken sind, müssen sie
entfernt werden.

### Was mit Absicht stehen bleibt

Klasse, Fach, Klassenstufe, Kompetenzstufe und die Kovariaten bleiben lesbar.
Verdeckt wird die Person, nicht das Ergebnis.

Daraus folgt auch, wogegen der Modus nicht schützt. Wer die Klasse kennt, kann aus
Klasse, Geschlecht und Sprache zu Hause oft auf die Person schließen; in einer
Gruppe von zwölf reicht manchmal eine Kovariate. Der Observer-Modus schützt vor
Personen, die die Gruppe *nicht* kennen: im vollen Raum vor dem Beamer, bei der
Bildschirmfreigabe, auf dem Screenshot. Vor der Kollegin, die die Klasse
unterrichtet, schützt keine Unkenntlichmachung, die die Ergebnisse stehen lässt.

### Was der Modus nicht leistet

- **Der Name steht weiter im DOM.** `blur` ist ein Darstellungsfilter, keine
  Schwärzung. In der Entwicklerkonsole, im Quelltext der Seite und für
  Vorlesesoftware ist der Name unverändert vorhanden. Der Modus macht den Namen
  unsichtbar, entfernt ihn aber nicht.
- **Der Export trägt den Klarnamen.** Das PDF einer Einzelrückmeldung schreibt
  Name und Dateinamen unverändert (`apps/demo/src/utils/studentPdfExport.js`), auch
  bei eingeschaltetem Observer-Modus. Das ist vertretbar, weil eine Rückmeldung an
  die Person selbst geht und ein PDF ohne Namen dort nutzlos wäre. Ausdrücklich
  entschieden wurde es bisher aber nicht. Wer das Muster übernimmt, sollte diese
  Entscheidung bewusst treffen.
- **Der Schalter überlebt kein Neuladen.** Er liegt in `useState` und nicht in der
  Adresszeile: Nach `F5` stehen die Namen wieder da, und ein geteilter Deeplink
  überträgt den Modus nicht. Für einen Schalter, der im Gespräch umgelegt wird,
  reicht das. Als Voreinstellung einer Rolle „Beobachter“ wäre es zu wenig.

### Wo die Grenze wirklich liegt

Beim liefernden System. Die Schnittstelle verlangt keinen Klarnamen: `name` an der
Wertegruppe heißt in der Spezifikation „Bezeichnung der Wertegruppe“, und das
Beispiel dort ist bereits `Schüler 1`. Ob eine Antwort mit `type=students` einen
Namen, ein Kürzel oder ein Pseudonym enthält, entscheidet die Stelle, die sie
ausliefert, und nicht die Oberfläche, die sie anzeigt. Zu den Wertegruppen und zu
`type` siehe die [Endpunkt-Referenz](endpunkt-referenz.md).

Die Demoanwendung selbst hat keine echten Namen. Sie erzeugt sie deterministisch
im Browser (`apps/demo/src/utils/studentData.js`), damit eine Oberfläche mit Namen
zu sehen ist. Der Observer-Modus schützt hier also nichts. Er zeigt ein Muster für
eine echte Anwendung.

Für ein echtes Vorhaben ergibt sich daraus diese Reihenfolge:

1. Liefere keine Namen, wo keine gebraucht werden. Die Pseudonymisierung gehört
   ins Backend, nicht in ein CSS-Filter.
2. Zeige die Namen nur dort, wo die Rolle sie braucht (die Klassenleitung braucht
   sie, die Schulaufsicht nicht).
3. Für Situationen, in denen jemand mitschaut, gibt es zusätzlich einen Schalter
   wie diesen.

Der Observer-Modus ist Schritt 3. Er ersetzt die Schritte 1 und 2 nicht.

### Nachbauen

Unabhängig vom Framework braucht es:

1. **Einen Merker an einer Stelle, die jede Ansicht schon kennt**, also Kontext,
   Store oder was die Anwendung dafür hat. Ein eigener Schalter je Ansicht wäre
   falsch, denn wer ihn umlegt, will ihn überall umgelegt haben.
2. **Eine Regel, was er trifft.** Kurz: den Namen und sonst nichts. Alles andere
   ist Ergebnis und bleibt lesbar.
3. **Eine Sonderbehandlung für Kurzformen.** Initialen, Kürzel und Avatare mit
   Buchstaben werden ersetzt statt weichgezeichnet, weil dort wenige Zeichen an
   einer festen Stelle stehen.
4. **Einen Test, der beides prüft:** dass der Name verdeckt ist *und* dass das
   Ergebnis daneben noch lesbar ist. In diesem Repository prüft das
   `e2e/demo-schueler.spec.js` gegen den ausgelieferten Stand.

## Eine Rückmeldung, die das Haus verlässt: der PDF-Export

### Die Lage

Eine Auswertung, die nur im Browser steht, hilft in der Elternsprechstunde nicht
und im Ordner der Klassenleitung auch nicht. Gebraucht wird eine Datei, die man
ausdrucken, weitergeben und ablegen kann und die ohne die Anwendung lesbar ist.

Die Demoanwendung erzeugt zwei PDFs. Sie sehen gleich aus, weil sie dieselben
Zeichenhelfer benutzen, beantworten aber verschiedene Fragen:

| | individuelle Rückmeldung | Materialzuordnung |
|---|---|---|
| Auslöser | Knopf im Datenblatt einer Person | Knopf in der Materialansicht |
| Modul | `studentPdfExport.js` | `pdfExport.js` |
| Umfang | eine Seite je Person | eine Seite je Gruppe, plus Trennseiten |
| Inhalt | erreichte Stufe, Ergebnisse nach Teilbereich, empfohlene Materialien | zugewiesene Materialien nach Kompetenzstufe |
| Dateiname | `Rueckmeldung_{Nachname}_{Vorname}.pdf` | `tba3_{Gruppe}_{Datum}.pdf` |

![Eine Seite im Format A4: oben ein blaues Band mit dem Namen der Schülerin, darunter ein farbiges Feld mit der erreichten Kompetenzstufe, eine Liste der Teilbereiche mit je eigener Stufe und drei Materialkarten mit QR-Code.](/dokumentation/bilder/pdf-rueckmeldung-de.png "Die individuelle Rückmeldung. Der Name steht im Kopf; der Observer-Modus greift hier mit Absicht nicht. Die Fußzeile weist die Adressen als Demo-URLs aus.")

![Eine Seite im Format A4 mit dem Titel „Nach Kompetenzstufe“, darunter ein farbiger Balken für die Kompetenzstufe und drei Materialkarten mit QR-Code.](/dokumentation/bilder/pdf-materialzuordnung-de.png "Die Materialzuordnung, hier der Abschnitt zu einer Kompetenzstufe. Beide Ausgaben nutzen denselben Kopf, Fuß, dieselbe Materialkarte und denselben QR-Code. Deshalb sehen sie gleich aus, obwohl sie aus verschiedenen Modulen kommen.")

Dieselben Inhalte gibt es auch als Common Cartridge (`.imscc`,
`commonCartridgeExport.js`), für das Lernmanagementsystem statt für den Drucker.
Das PDF ist die Ausgabe für Menschen, die Cartridge die für Maschinen. Meist wird
beides gebraucht.

### Alles im Browser, nichts auf einem Server

Beide Ausgaben entstehen im Browser. Dafür gehen keine Daten der Rückmeldung an
einen Dienst; es gibt keinen Export-Endpunkt und keine Zwischenablage auf fremder
Infrastruktur. Das Gerät verlässt nur die Datei im Download-Ordner.

Deshalb kommt diese Bauweise für Individualdaten überhaupt in Frage. Ein
serverseitiger PDF-Dienst müsste Namen und Ergebnisse entgegennehmen, und dann
wären Auftragsverarbeitung, Aufbewahrung und Löschfristen zu klären. Wer den
Export später auf einen Server verlegt, verschiebt also mehr als Rechenlast.

### Geladen wird erst beim Klick

jsPDF ist groß. Deshalb gehört es nicht zum Bündel, das beim Start geladen wird,
sondern wird erst geladen, wenn jemand exportiert:

```jsx
const handleDownloadPDF = async () => {
  setPdfLoading(true);
  try {
    const { exportStudentPDF } = await import('../../utils/studentPdfExport');
    await exportStudentPDF(student);
  } finally {
    setPdfLoading(false);
  }
};
```

Zur Größenordnung: Das Hauptbündel der Demoanwendung hat rund 870 KB, der
nachgeladene Teil mit jsPDF und dem QR-Erzeuger rund 410 KB, der für die Common
Cartridge rund 100 KB. Statisch eingebunden wüchse der erste Seitenaufruf also um
gut die Hälfte, für eine Funktion, die die meisten Besuche nie nutzen.

Das `finally` ist nötig: Ohne es bliebe der Knopf nach einem Fehler im
Ladezustand.

Ein nachgeladener Teil kann im Build fehlen oder unter einem falschen Pfad liegen,
und beides fällt in der Entwicklung nicht auf. Die E2E-Tests warten deshalb auf das
Download-Ereignis (`e2e/demo-schueler.spec.js`, `e2e/demo-materialien.spec.js`).
Kommt eine Datei an, ist damit auch belegt, dass der Teil ausgeliefert wird.

### Die Sprache wird beim Klick geholt, nicht beim Laden des Moduls

Die beschrifteten Konstanten stehen auf Modulebene, werden aber zu Beginn jedes
Exports neu geholt:

```js
let { COMPETENCE_LEVELS, GRADES, SUBJECTS } = konstantenJetzt();

export const exportStudentPDF = async (student) => {
  ({ COMPETENCE_LEVELS, GRADES, SUBJECTS } = konstantenJetzt());
  // …
};
```

Das sieht nach doppelter Arbeit aus, ist aber nötig: Das Modul wird beim ersten
Export geladen, und die Sprache kann danach noch umgeschaltet werden. Ohne die
zweite Zeile stünde im PDF die Sprache, die beim ersten Klick galt, und der Fehler
wäre schwer auf den Ladezeitpunkt des Moduls zurückzuführen. Alles, was außerhalb
einer Komponente übersetzt wird, ruft `uebersetze()` deshalb beim Aufruf statt beim
Import.

### Was die Standardschrift kann — und was nicht

jsPDF bringt die 14 Standardschriften von PDF mit; benutzt wird Helvetica. Sie
deckt Westeuropa ab: Umlaute, Akzente und ß werden richtig dargestellt. Emoji
werden als unlesbare Zeichen ausgegeben, und die Materialarten der Demoanwendung
tragen in der Oberfläche Emoji.

Deshalb geht jede Zeichenkette durch `safe()`, bevor sie ins PDF kommt:

```js
export const safe = (str) =>
  String(str ?? '').replace(
    /[\u{1F000}-\u{1FFFF}]|[\u{2600}-\u{27BF}]|[\u{FE00}-\u{FE0F}]|\u{FEFF}/gu,
    ''
  ).trim();
```

Für diesen Zweck reicht diese einfache Lösung, weil Emoji hier nur Schmuck sind.
Bei Namen, die nicht in WinAnsi passen (kyrillisch, griechisch, türkisches ı,
polnisches ł), hilft Entfernen nicht mehr, weil dann Teile des Namens fehlen. Dann
braucht es eine eingebettete Schrift (`pdf.addFileToVFS` und `pdf.addFont`), und
das Bündel wächst um die Schriftdatei. Für ein Vorhaben mit echten Schülerdaten
sollte das die Voreinstellung sein.

### QR-Codes vorab, weil das Zeichnen synchron ist

Jede Materialkarte trägt einen QR-Code. Die Erzeugung ist asynchron, das Setzen
ins PDF nicht: `pdf.addImage` nimmt kein Promise entgegen. Deshalb werden die Codes
erzeugt, bevor die Zeichenschleife beginnt:

```js
const qrCodes = await Promise.all(
  materialien.map((m) => generateQR(m.url || getMaterialUrl(m)).catch(() => null))
);
```

Die Codes werden gleichzeitig statt nacheinander erzeugt, und das `catch` liefert
`null`. Schlägt ein QR-Code fehl, bleibt die Karte ohne Bild, aber der Export
läuft weiter. Wenn jemand einen Vorgang angestoßen hat und auf das Ergebnis
wartet, ist eine Teilausgabe fast immer besser als eine Fehlermeldung.

Die Codes führen in der Demoanwendung ausdrücklich nirgendwohin:
`https://tba3.bildung.example/materialien/{id}` ist eine Platzhalteradresse, und
die Fußzeile jeder Seite sagt das („Demo-URLs – keine echten Links“). Ausdrucke
werden oft noch Jahre später gelesen. Ein toter Link, der nicht als solcher
gekennzeichnet ist, führt dann Leser:innen in die Irre, die nicht mehr wissen, wo
das Blatt herkommt.

### Der Seitenumbruch wird selbst gerechnet

jsPDF hat keinen Textfluss. Es gibt einen Zeiger `y`, den der Zeichencode
weiterschiebt. Ob der nächste Block noch auf die Seite passt, muss **vor** dem
Zeichnen geprüft werden:

```js
if (y + CARD_H > PAGE_H - 16) {
  drawFooter(pdf, datum);
  pdf.addPage();
  y = MARGIN;
}
drawMaterialCard(pdf, material, y, qrCodes[i]);
y += CARD_H + 4;
```

Die Fußzeile wird dabei auf der **alten** Seite gezeichnet, bevor die neue beginnt.
Wer alle Fußzeilen am Ende setzen will, muss alle Seiten noch einmal durchgehen und
vergisst dabei leicht die letzte. Die Blockhöhen stehen als Konstanten (`CARD_H`,
`LEVEL_BAR_H`, `HEADER_H`) und nicht als Zahlen im Zeichencode. Eine Kartenhöhe,
die an zwei Stellen gepflegt wird, führt sonst irgendwann zu einem Umbruch an der
falschen Stelle.

### Was der Export nicht tut

- **Der Observer-Modus greift nicht.** Die individuelle Rückmeldung trägt den
  Klarnamen im Kopf und im Dateinamen, auch wenn die Oberfläche gerade alle Namen
  weichzeichnet. Für eine Rückmeldung an die Person selbst ist das richtig, weil
  sich ein Blatt ohne Namen nicht zuordnen ließe. Es ist aber eine *stille*
  Ausnahme von einem eingeschalteten Schutz und sollte deshalb ausdrücklich
  entschieden werden; siehe
  [Observer-Modus](demo-rezepte.md#was-der-modus-nicht-leistet).
- **Geprüft wird die Datei, nicht ihr Inhalt.** Die E2E-Tests belegen, dass ein
  Klick eine PDF-Datei mit dem erwarteten Namen liefert. Ob die richtige
  Kompetenzstufe darin steht, prüft kein Test; dafür müsste man das PDF wieder
  auslesen. Den Inhalt sichert man besser eine Ebene tiefer ab, an den Funktionen,
  die die Werte aufbereiten.
- **Es gibt keine Vorschau.** Der Klick erzeugt die Datei und startet den Download.
  Den Inhalt sieht man erst im Betrachter.

### Nachbauen

1. **Erst beim Klick laden.** Eine PDF-Bibliothek gehört nicht in das Bündel, das
   bei jedem Besuch geladen wird.
2. **Beim Aufruf übersetzen, nicht beim Import.** Sonst bleibt die Ausgabe in der
   Sprache des ersten Klicks.
3. **Die Schrift vor dem Inhalt klären.** Welche Zeichen im Dokument vorkommen
   können, entscheidet, ob die Standardschrift reicht. Das sollte vor dem ersten
   Layout geklärt sein, nicht erst nach der ersten Meldung über fehlerhafte Namen.
4. **Alles Asynchrone vor die Zeichenschleife.** Bilder, QR-Codes und
   nachgeladene Daten werden vorher geholt; die Schleife selbst bleibt synchron
   und damit lesbar.
5. **Teilausgabe vor Fehlermeldung.** Schmückende Teile dürfen fehlen, tragende
   müssen vorhanden sein.

## Ein Assistent, der die Auswertung lesen kann: der MCP-Server

> **Pilot, kein Produkt.** Der hier beschriebene Server ist im Rahmen der
> Machbarkeitsstudie entstanden und beantwortet nur eine Frage: *Geht das, und
> was wäre dafür nötig?* Er ist keine Empfehlung für den Betrieb und kein
> Bestandteil der Schnittstelle. Ein Vorhaben sollte sich erst auf ihn stützen,
> wenn die Fragen im Abschnitt „Was ein echter Betrieb lösen müsste“ beantwortet
> sind.

Wie das für Lehrkräfte aussieht, zeigt das Teilkonzept
[Ein Assistent, der die Auswertung lesen kann](machbarkeitsstudie-assistent.md)
mit drei Gesprächen als Mockup.

### Die Idee

Eine Auswertungsschnittstelle beantwortet die Fragen, die beim Entwurf der
Oberfläche vorgesehen wurden. „Welche Aufgabenformate liegen in 8b unter dem
Landesschnitt, und gibt es dazu Material?“ gehört nicht dazu. Die Frage betrifft
drei Endpunkte und einen Katalog, und für jede solche Kombination eine eigene
Ansicht zu bauen, ist nicht machbar.

Mit dem Model Context Protocol beschreibt man dem Sprachmodell die verfügbaren
Abfragen, und das Modell setzt sie selbst zusammen. Die Fragen müssen also nicht
vorab bekannt sein. Der Pilot prüft, ob sich die TBA3-Endpunkte so beschreiben
lassen, dass dabei brauchbare Antworten entstehen.

### Was der Server anbietet

Sieben Werkzeuge (`mcp-server/server-impl.js`). Wie man den Server startet und
einbindet und welche Umgebungsvariablen es gibt, steht im README des Pakets. Hier
steht, was hinter den Werkzeugen liegt:

| Werkzeug | dahinter |
|---|---|
| `tba3_list_entities` | Schulen, Lerngruppen, Bundesländer — fest eingebaut, nicht aus der Schnittstelle |
| `tba3_list_subjects` | die vier Fächer |
| `tba3_list_grades` | Klasse 3 und Klasse 8 |
| `tba3_get_competence_levels` | `GET /{ebene}/{id}/competence-levels` |
| `tba3_get_aggregations` | `GET /{ebene}/{id}/aggregations` |
| `tba3_get_items` | `GET /{ebene}/{id}/items` |
| `tba3_list_materials` | ein fest eingebauter Materialkatalog, kein Endpunkt |

Vier Werkzeuge beantworten „Was gibt es?“, drei „Wie sieht es aus?“. Diese
Trennung ist entscheidend: Ein Modell, das eine Kennung wie `8b-mathe` raten muss,
rät oft plausibel und falsch. Die drei `get`-Werkzeuge reichen die Anfrage an die
Schnittstelle durch, jedes mit `entityType`, `entityId` und dem `type`-Parameter.

Die Hilfe-Ansicht der Demoanwendung führt dieselben sieben Werkzeuge in einer
eigenen Tabelle. Damit die beiden Listen nicht auseinanderlaufen, muss wer den
Server erweitert auch die Ansicht in `apps/demo/src/components/HelpView.jsx`
anpassen.

### Zwei Wege hinein

Derselbe Server (`createMcpServer()`) läuft über zwei Transporte:

- **stdio** (`index.js`) für eine Entwicklungsumgebung auf demselben Rechner. Der
  Client startet den Prozess selbst; es gibt keinen Port und keine Netzwerkgrenze.
- **Streamable HTTP** (`server-http.js`) für ein Deployment. `POST /mcp` arbeitet
  bewusst ohne Sitzung (`sessionIdGenerator: undefined`): Je Anfrage entsteht eine
  Server-Instanz, die danach wieder verschwindet. Dadurch lässt sich der Dienst
  beliebig vervielfachen, und er speichert nichts, auch nichts, woran er einen
  Aufrufer wiedererkennen könnte.

Der Kern weiß nichts vom Transport. Die Werkzeuge werden einmal beschrieben, und
die Betriebsart entscheidet, welcher Transport sie trägt.

### Wo er läuft — und wo nicht

Im **Docker-Abbild**: `docker-entrypoint.sh` startet ihn auf Port 3000, nginx
reicht `/mcp` dorthin durch, und `TBA3_API_BASE_URL` zeigt standardmäßig auf den
Mock im selben Container. Das Abbild wird zusätzlich einzeln gebaut
(`ghcr.io/FWU-DE/tba3-demo-app-mcp`), damit man den Server ohne die Seite
betreiben kann.

![Der Reiter „Hilfe“ der Demoanwendung: Überschrift „MCP-Server für TBA3-Ergebnisdaten“, darunter ein Kasten „Auf dem Server: MCP-Server in Docker betreiben“ mit dem Beispielaufruf für den Container.](/dokumentation/bilder/mcp-hilfe-de.png "Der Reiter „Hilfe“ der Demoanwendung erklärt die Anbindung. Darunter (hier abgeschnitten) steht die Client-Konfiguration.")

**Nicht** auf dem öffentlichen Deployment: `vercel.json` kennt keine Route `/mcp`,
und dort gibt es keine Funktion, die MCP spricht. Die Hilfe-Ansicht fragt deshalb
beim Öffnen unter `/mcp` derselben Seite nach. Antwortet dort niemand (404), sagt
sie das und zeigt in den Beispielen eine Platzhalteradresse; im Container steht
dort die echte. `VITE_MCP_HTTP_URL` legt die Adresse beim Bauen fest. Vorführen
lässt sich der Pilot deshalb nur aus dem Container.

### Was ein echter Betrieb lösen müsste

Technisch funktioniert der Pilot. Offen bleiben die schwierigeren Fragen, und sie
müssen vor einem Betrieb geklärt sein:

- **Es gibt keine Authentifizierung.** Wer `/mcp` erreicht, erreicht jede
  Lerngruppe, jede Schule und jedes Land. Geschützt ist der Pilot nur, solange
  sein Container nicht erreichbar ist.
- **Es gibt keinen Aufrufer.** Der Server ruft die Schnittstelle ohne Identität
  auf. Er kann also nicht auf „Ihre Klasse“ einschränken. Eine Rollen- und
  Rechteschicht ist nicht vorgesehen.
- **Individualdaten gehen an ein Sprachmodell.** Alle drei Datenwerkzeuge nehmen
  `type=students` entgegen. Was zurückkommt, geht an den Client und damit an das
  Modell dahinter, je nach Einsatz an einen fremden Dienst. Das muss vor der
  ersten Zeile Code entschieden werden, nicht nach dem Prototyp; siehe
  [Observer-Modus](demo-rezepte.md#wo-die-grenze-wirklich-liegt), wo dieselbe
  Grenze aus Sicht der Oberfläche beschrieben ist.
- **Der Server ist ungetestet.** `mcp-server/` ist bewusst kein Workspace (eigener
  Lockfile, eigener Docker-Kontext) und läuft deshalb nicht mit `npm test`. Für
  einen Pilot ist das vertretbar, für einen Dienst, der Ergebnisdaten herausgibt,
  nicht.
- **Das Verzeichnis ist eingebaut, nicht abgefragt.** Lerngruppen, Schulen,
  Fächer, Jahrgänge und der Materialkatalog stehen in `server-impl.js`. Für den
  Pilot ist das richtig und im README begründet: Ein Werkzeug, das erst eine
  Anfrage stellen muss, um zu sagen, welche Anfragen möglich sind, hilft nicht
  weiter. Offen bleibt, woher ein echter Server das Verzeichnis nähme. Die
  Schnittstelle hat keinen Endpunkt, der Lerngruppen aufzählt, und für einen
  Aufrufer ohne Identität wäre die Antwort darauf nicht eindeutig.

### Was sich daraus mitnehmen lässt

Unabhängig davon, ob am Ende ein MCP-Server steht:

1. **Nachschlagewerkzeuge zuerst.** Ein Modell, das Kennungen raten muss, rät. Die
   drei Listenwerkzeuge kosten wenig und verbessern die Trefferquote deutlich.
2. **Ein Werkzeug je Endpunkt**, nicht ein Werkzeug je Frage. Die Fragen lassen
   sich ohnehin nicht vorhersehen; deshalb wurde der Pilot gebaut.
3. **Den Kern vom Transport trennen.** Was die Werkzeuge tun, hängt nicht von
   stdio oder HTTP ab, und getrennt lässt sich beides betreiben.
4. **Die Datenschutzfrage zuerst klären.** Ein Prototyp, der bereits
   Individualdaten herausgibt, hat diese Entscheidung stillschweigend getroffen.

Starten, Umgebungsvariablen, Einbinden in Claude Code oder Cursor und das Abbild
aus der CI beschreibt das
[README des MCP-Pakets](https://github.com/FWU-DE/tba3-demo-app/blob/main/mcp-server/README.md).
