# @tba3/bausteine

Die TBA3-Visualisierungen als **native Web Component, Vue- und React-Komponente**.
Alle drei Fassungen beruhen auf einer Implementierung. Das Paket hat keine
Abhängigkeiten und bringt kein eigenes Design mit.

**Demonstrator:** [`/bausteine`](https://tba3.vercel.app/bausteine) zeigt alle
Bausteine in allen drei Fassungen nebeneinander, mit Theme-Umschalter.

**Herkunft:** Zwölf Bausteine stammen aus der eigenen Schau, zehn aus den
Rückmeldungen des Konsortiums, wo sie in fremden Anwendungen gefunden wurden.

---

## Unterschied zwischen Katalog und Bausteinen

Zwei Bereiche zeigen Visualisierungen:

| | `/katalog` | `/bausteine` |
|---|---|---|
| Was | die **Schau** | die **Bibliothek** |
| Daten | echte Antworten der Schnittstelle | Beispieldaten |
| Zweck | anschauen, verstehen, Quelltext lesen | einbauen, mitnehmen |
| Form | Vue-Ansichten mit Filtern und Doku | Paket in drei Fassungen |

Der Katalog ist älter. Seine Ansichten ziehen nach und nach auf die Bausteine
um. Eine umgezogene Ansicht nutzt denselben Quelltext, den auch ein fremdes
Projekt bekommt. Die Übersicht steht in
[`apps/portal/bausteine/zuordnung.js`](../../apps/portal/bausteine/zuordnung.js),
wird auf `/bausteine` als Tabelle gezeigt und von
`zuordnung.test.mjs` gegen den tatsächlichen Stand geprüft, damit die Tabelle
nicht veraltet.

---

## Aufbau: eine Implementierung für drei Fassungen

Drei von Hand geschriebene Fassungen müssten getrennt gepflegt werden und würden
auseinanderlaufen. Deshalb ist das Paket so aufgebaut:

```
kern/            reine Berechnung: Daten rein, Geometrie raus.
                 Zahlen und Objekte, keine Zeichenketten.
                 Keine Abhängigkeit, kein DOM, auf dem Server lauffähig.
webcomponents/   die eine echte Implementierung: echtes DOM, echte
                 Ereignis-Empfänger, Shadow DOM.
vue/             Hülle um das Custom Element
react/           Hülle um das Custom Element
```

**Der erste Entwurf gab fertiges SVG als Zeichenkette aus.** Das ließ sich in
drei Frameworks einsetzen, aber nicht bedienen: An eine per `innerHTML`
eingesetzte Zeichenkette lassen sich keine Ereignisse hängen, und Tabellen und
Karten lassen sich so nicht bauen. Nach dem Umbau erzeugt jeder Baustein echte
Knoten, sodass Tooltips, Sortierung, Klick und Tastaturbedienung funktionieren.

Die Hüllen übernehmen zwei Aufgaben, die Vue und React sonst falsch lösen:

1. **Objekte und Arrays als Eigenschaft setzen, nicht als Attribut.** Sonst
   käme ein Array als `"[object Object]"` an.
2. **`CustomEvent` für das Framework übersetzen:** `@stufe-gewaehlt` in
   Vue, `onStufeGewaehlt` in React.

`__tests__/bausteine.test.jsx` rendert jeden Baustein in allen drei Fassungen
und vergleicht das erzeugte DOM Knoten für Knoten. Weicht eine Fassung ab,
schlägt der Test fehl.

---

## Bausteine

| Element | Zweck | Endpunkt | Ereignisse |
|---|---|---|---|
| `<tba3-kompetenzstufen-leiste>` | Gestapelte Balken je Bezugsgruppe, optional mit fairem Vergleich | `/groups/{id}/competence-levels` | `stufe-gewaehlt`, `stufe-betreten`, `stufe-verlassen` |
| `<tba3-aufgaben-tabelle>` | Sortierbare Tabelle der Aufgaben mit Abweichung zur Erwartung | `/groups/{id}/items` | `sortiert`, `aufgabe-gewaehlt` |
| `<tba3-mittelwert-vergleich>` | Diamant-Marker auf gemeinsamer Skala, mit Konfidenzintervall | `/groups`, `/schools`, `/states` | `zeile-gewaehlt` |
| `<tba3-erwartet-tatsaechlich>` | Tatsächliche gegen erwartete Lösungsquote je Aufgabe | `/groups/{id}/items` | `aufgabe-gewaehlt` |
| `<tba3-perzentilbaender>` | Mittlerer Bereich je Teilbereich, dazu der Wert einer Schüler:in | `/groups/{id}/aggregations` | `bereich-gewaehlt` |
| `<tba3-schueler-tabelle>` | Lösungsanteile je Schüler:in und Teilbereich, sortierbar, mit Auswahl | `/groups/{id}/items?type=students` | `sortiert`, `schueler-gewaehlt`, `auswahl-geaendert` |
| `<tba3-uebersichtskarten>` | Karten mit Ring, Kennzahl und aufklappbaren Details | `/groups/{id}/aggregations` | `karte-gewaehlt`, `karte-geoeffnet` |
| `<tba3-streudiagramm>` | Schüler:innen als Punktwolke, Tooltip außerhalb des SVG | `/groups/{id}/items?type=students` | `punkt-gewaehlt`, `punkt-betreten`, `punkt-verlassen` |
| `<tba3-bista-verteilung>` | Avatare auf der Punkteskala, Zonen von außen gesetzt | `/groups/{id}/aggregations` | `schueler-gewaehlt`, `zone-gewaehlt` |
| `<tba3-lernstands-verlauf>` | Mehrere Erhebungen als Linie, mit Band und Vergleichslinie | `/groups/{id}/aggregations` | `zeitpunkt-gewaehlt` |
| `<tba3-aufgaben-heatmap>` | Aufgaben gegen Lerngruppen, gefärbt nach Abweichung oder Wert | `/groups/{id}/items` | `zelle-gewaehlt` |
| `<tba3-kennzahl-kachel>` | Eine Zahl mit Vergleich und kleinem Verlauf | `/groups/{id}/aggregations` | `kachel-gewaehlt` |
| `<tba3-kontextmerkmal-ring>` | Ein kategoriales Merkmal der Gruppe als Ring, mit Legende und Mitte | `/groups/{id}/items?type=students` | `segment-gewaehlt` |
| `<tba3-standard-erreichung>` | Eine große Zahl mit ihrer Aufschlüsselung je Fach oder Domäne | `/groups/{id}/competence-levels` | `zeile-gewaehlt` |
| `<tba3-zeugnissaetze>` | Aus Vorlagen gefüllte Sätze zum Übernehmen; Ausgabe ist Text | `/groups/{id}/competence-levels` | `satz-kopiert` |
| `<tba3-lernverlauf-figuren>` | Personen als Marken über mehrere Messzeitpunkte, Stufen als benannte Zonen | mehrere Erhebungen je Schüler:in | `person-gewaehlt` |
| `<tba3-selbsteinschaetzung>` | Selbsteinschätzung neben dem gemessenen Ergebnis, die Lücke als Strecke | erhobene Selbsteinschätzung | `zeile-gewaehlt` |
| `<tba3-glossar>` | Begriffe mit Suche (der einzige Baustein mit Eingabefeld) | keine, datenunabhängig | `suche-geaendert`, `begriff-gewaehlt` |
| `<tba3-merkmal-gradient>` | Lösungsquote je Ausprägung eines Merkmals, mehrere Ebenen nebeneinander | `/…/aggregations?aggregation=gender` | `auspraegung-gewaehlt` |
| `<tba3-abweichung-je-gruppe>` | Ein Balken je Lerngruppe um den Wert der Schule | `/groups/{id}/competence-levels` | `gruppe-gewaehlt` |
| `<tba3-gruppen-pyramide>` | Zwei Lerngruppen gespiegelt, je Kompetenzstufe | `/groups/{id}/competence-levels` | `stufe-gewaehlt` |
| `<tba3-netzdiagramm>` | Profil einer Person über Teilbereiche oder Leitideen | `/groups/{id}/items?type=students` | `reihe-gewaehlt` |
| `<tba3-lernpfade>` | Lernpfade aus empfohlenen Aufgaben mit Fortschritt; in der Schülersicht Schritte abhaken | Aufgabenkatalog und Empfehlungen, nicht Teil der Schnittstelle | `schritt-erledigt`, `pfad-gewaehlt` |
| `<tba3-materialanbindung>` | Vom Befund zu passendem Fördermaterial, geordnet nach Fach, Stufe und Bereich; mit Hinweis auf den Entwurf | `/materials` (Entwurf) | `material-gewaehlt` |
| `<tba3-auszeichnungen>` | Abzeichen nur nach offengelegter Regel, mit Regel und Zahl der geprüften Regeln | Kennzahlen aus `/aggregations` oder `/competence-levels` | `auszeichnung-gewaehlt` |
| `<tba3-einzelbericht>` | Rückmeldung einer Person: Stufe je Bereich, was schon gelingt, nächster Schritt; ohne Rangliste und Note | `/groups/{id}/items` je Schüler:in | `bereich-gewaehlt` |
| `<tba3-gefuehrter-ablauf>` | Der Bericht als nummerierte Schritte mit Zurück und Weiter; Inhalt je Schritt als Slot | keine eigenen Daten | `schritt-gewechselt` |
| `<tba3-gebietskarte>` | Schulen als Punkte nach ihrer Lage, gefärbt nach Wert, mit Liste und Suche; ohne Kartenkacheln | Werte je Schule aus der Schnittstelle, Ortsangaben von außen | `schule-gewaehlt` |
| `<tba3-fragebogenskalen>` | Boxplots je Skala und Gruppe auf der Antwortskala | Fragebogendaten von außen, nicht Teil der Schnittstelle | `skala-gewaehlt` |
| `<tba3-aufgabenbrowser>` | Aufgaben suchen, nach Stufe filtern, ansehen und sammeln | Aufgabenkatalog von außen, Lösungshäufigkeit aus `/items` | `aufgabe-gewaehlt`, `sammlung-geaendert` |
| `<tba3-aufgabenvorschau>` | Die Aufgabe selbst im Überlagerungsfenster (oder eingebettet), mit Lösungshäufigkeit und Erwartung | Aufgabeninhalt von außen, Zahlen aus `/items` | `geschlossen` |
| `<tba3-hinweise>` | Hinweise aus Regeln über Kennzahlen, mit Priorität, Zahlen im Satz, Impuls und sichtbarer Regel | Kennzahlen aus `/competence-levels` oder `/aggregations` | `hinweis-gewaehlt` |
| `<tba3-teilgruppen-tabelle>` | Schulen oder Klassen als sortierbare Tabelle, übergeordnete Ebenen fest oben, Kennzahl-Menü, Abstand zum Vergleich | `/schools/{id}/competence-levels?type=group` | `gruppe-gewaehlt`, `sortiert`, `kennzahl-gewaehlt` |
| `<tba3-aufgabenring>` | Ein Ring je Leitidee, ein Segment je Teilaufgabe, gefärbt nach Abstand zur Erwartung; auffällige Teilaufgaben darunter | `/groups/{id}/items` | `aufgabe-gewaehlt`, `ring-gewaehlt` |
| `<tba3-homogenitaet>` | Eine Marke je Gruppe zwischen „eher homogen“ und „eher heterogen“, aus der Standardabweichung | `/groups/{id}/aggregations` | `gruppe-gewaehlt` |

Die letzten drei stammen aus den Rückmeldungen des Konsortiums, nicht aus der
Schau: Die Erhebung am Artefakt am 15.09.2026 hat sie in fremden Anwendungen
gefunden, wo kein Sachbericht sie genannt hatte. Der Ring und die
Standard-Erreichung stehen in der Schulrückmeldung von indibit, die Zeugnissätze
als eigener Reiter in der Messwiederholung des kompetenztest.de. Alle drei haben
inzwischen eine Katalog-Ansicht, siehe
[`/dokumentation/bausteine-der-rueckmeldungen`](https://tba3.vercel.app/dokumentation/bausteine-der-rueckmeldungen).

Ohne Katalog-Ansicht sind der Verlauf, die Heatmap und die Kachel: Der Verlauf
braucht mehrere Erhebungen, die Heatmap die Sicht über Lerngruppen hinweg, und
die Kachel ist zu klein für eine eigene Seite. Die Bibliothek ist also keine
Teilmenge der Schau. `NUR_BAUSTEIN` in
[`zuordnung.js`](../../apps/portal/bausteine/zuordnung.js) hält diese Bausteine
mit Grund fest, und ein Test prüft, dass dort keiner fehlt.

---

### Als Tabelle anzeigen

Jedes Diagramm hat oben rechts einen Umschalter „Als Tabelle anzeigen“: dieselben
Zahlen als Tabelle, aus denselben Eigenschaften (`webcomponents/tabellen.js`).
Bausteine, die selbst Tabelle oder Text sind, haben keinen. Das Vorbild ist zepf:
Wer ein Diagramm nicht sehen oder nicht lesen kann, braucht die Werte.

## Native Web Component

Ohne Build, ohne Framework, ohne Paketmanager:

```html
<script type="module">
  import { registrieren } from 'https://tba3.vercel.app/bausteine/webcomponents/index.js';
  registrieren();
</script>

<tba3-kompetenzstufen-leiste id="leiste" title="3a Deutsch"></tba3-kompetenzstufen-leiste>

<script type="module">
  const el = document.getElementById('leiste');
  el.rows = [
    { label: 'Klasse 3a', total: 25, levels: [
      { nameShort: 'I', pct: 8 }, { nameShort: 'II', pct: 22 },
      { nameShort: 'III', pct: 34 }, { nameShort: 'IV', pct: 24 },
      { nameShort: 'V', pct: 12 },
    ]},
  ];
  el.addEventListener('stufe-gewaehlt', (e) => console.log(e.detail));
</script>
```

Daten kommen über **Eigenschaften** (`el.rows = …`). Einfache Angaben gehen auch
als Attribut; Attribute mit JSON-Inhalt nehmen ebenfalls Daten entgegen, für
Seiten, die kein eigenes Skript ausführen sollen:

```html
<tba3-perzentilbaender
  items='[{"label":"Lesen","bandLeft":35,"bandRight":70,"studentScore":52}]'>
</tba3-perzentilbaender>
```

Mehrere Zuweisungen hintereinander lösen nur **ein** Neuzeichnen aus, weil das
Element sie in einem Microtask sammelt.

## Vue

```js
import { KompetenzstufenLeiste } from '@tba3/bausteine/vue';
```

```vue
<KompetenzstufenLeiste :rows="zeilen" title="3a Deutsch" @stufe-gewaehlt="zeigen" />
```

Alle auf einmal registriert das Plugin. Es meldet außerdem die Custom Elements bei
Vue an, sonst warnt Vue bei jedem Rendern:

```js
import { bausteine } from '@tba3/bausteine/vue';
app.use(bausteine);
```

## React

```jsx
import { AufgabenTabelle } from '@tba3/bausteine/react';

<AufgabenTabelle items={items} onAufgabeGewaehlt={(detail) => zeigen(detail)} />
```

## Nur die Berechnung

Für PDF-Erzeugung, Serverrendern oder eine eigene Darstellung:

```js
import { leisteGeometrie, tabellenZeilen } from '@tba3/bausteine';

const { breite, hoehe, zeilen } = leisteGeometrie({ rows });
```

---

## Theming

Die Bausteine bringen kein eigenes Design mit. Sie lesen CSS-Variablen und haben
für jede einen **neutralen** Rückfallwert. In einer Seite mit eigenen Tokens
übernimmt ein Baustein deren Aussehen; ohne sie sieht er neutral aus.

So lässt sich derselbe Baustein im FWU-Portal, bei einem Land mit eigenem Design
und in einer fremden Anwendung einsetzen, **ohne ihn zu forken**. Darauf beruht
die Nachnutzung.

```css
tba3-kompetenzstufen-leiste,
tba3-aufgaben-tabelle {
  --tba3-farbe-marke: #0000c4;
  --tba3-farbe-text: #0a0a0a;
  --tba3-stufe-3: #eab308;
  --tba3-schrift: Inter, sans-serif;
}
```

Die Namen sind eigenständig (`--tba3-*`) und nicht an die Tokens einer
bestimmten Seite gebunden, damit ein Baustein in jeder Seite funktioniert.

### Dark Mode

Jede Variable hat **zwei** Vorgaben, hell und dunkel. Welche gilt, legt die
Seite mit der CSS-Eigenschaft `color-scheme` fest. Sie wird vererbt und
erreicht so den Baustein, ohne dass er sie selbst abfragen muss:

```css
:root { color-scheme: light }       /* Bausteine hell */
:root { color-scheme: dark }        /* Bausteine dunkel, angehobene Töne,
                                       damit die Stufen nicht absaufen */
:root { color-scheme: light dark }  /* Bausteine folgen dem System */
```

Setzt eine Seite nichts, gilt sie als hell, und die Bausteine sind hell. Ein
Baustein kann ein dunkel gestelltes Betriebssystem nicht berücksichtigen,
solange die Seite selbst hell bleibt. Daran ist die frühere Vorgabe „folge
`prefers-color-scheme`" gescheitert: Bei dunkel gestelltem System standen im
Katalog schwarze Balken in weißen Karten und im Demonstrator weiße Schrift auf
weißem Grund.

Erzwingen lässt sich der Modus am einzelnen Baustein über `data-thema`, und zwar
**am Element selbst**, nicht weiter oben im Baum. Die Regel dahinter ist
`:host([data-thema="dunkel"])`, und `:host()` prüft nur das Wirtselement. Für
eine ganze Seite ist `color-scheme` der kürzere Weg.

```html
<tba3-aufgaben-tabelle data-thema="dunkel"></tba3-aufgaben-tabelle>
```

Eine Seite, die eine Variable selbst setzt, gewinnt in beiden Modi.

Zwei E2E-Tests in `e2e/katalog-bausteine.spec.js` öffnen Katalog und
Demonstrator mit dunkel gestelltem System und prüfen, dass der Text dunkel
bleibt.

### Warum die Vorgaben nicht am `:host` stehen

Ein `:host { --tba3-farbe-text: #1a1a1a }` setzt die Eigenschaft **auf dem
Element selbst** und überschreibt damit jeden Wert, den die Seite vererbt. Das
Theme der Seite käme nie an. Daran ist der erste Anlauf gescheitert: Im dunklen
Thema blieb der Text schwarz auf schwarz.

Deshalb führt der Weg über einen privaten Namen:

```css
:host { --tba3-_farbe-text: var(--tba3-farbe-text, light-dark(#1a1a1a, #f1f3f5)); }
```

`color-scheme` steht aus demselben Grund **nicht** auf `:host`: Es würde sonst
überschreiben, was die Seite vererbt.

Gezeichnet wird mit `--tba3-_farbe-text`, von außen gesetzt wird
`--tba3-farbe-text`. Zwei Tests prüfen das: Kein öffentlicher Name darf im
Shadow DOM zugewiesen werden, und kein Baustein darf mit einem öffentlichen
Namen zeichnen.

| Gruppe | Variablen |
|---|---|
| Schrift | `--tba3-schrift`, `--tba3-schrift-mono`, `--tba3-schrift-groesse` |
| Flächen | `--tba3-farbe-grund`, `--tba3-farbe-flaeche` |
| Linien | `--tba3-farbe-linie`, `--tba3-farbe-raster` |
| Text | `--tba3-farbe-text`, `--tba3-farbe-text-gedaempft`, `--tba3-farbe-text-invers` |
| Interaktion | `--tba3-farbe-marke`, `--tba3-farbe-fokus`, `--tba3-farbe-hervorhebung` |
| Kompetenzstufen | `--tba3-stufe-1` … `--tba3-stufe-5` |
| Schrift **auf** einer Stufe | `--tba3-stufe-1-text` … `--tba3-stufe-5-text` |
| Bewertung | `--tba3-farbe-ueber`, `--tba3-farbe-im-rahmen`, `--tba3-farbe-unter` |
| Maße | `--tba3-radius`, `--tba3-abstand` |

Die vollständige Liste mit Vorgaben steht in
[`kern/thema.js`](kern/thema.js). Ein Test prüft, dass dort **keine Markenfarbe
einer bestimmten Seite** steht.

Die Kompetenzstufen haben einen Rot-Grün-Verlauf als Vorgabe statt einer
beliebigen Palette, weil die Stufen eine Ordnung haben (unter / im / über
Standard), die ohne Verlauf verloren ginge.

### Stufenfarben und Beschriftung gemeinsam ändern

Auf jeder Stufenfarbe steht Text: das Kürzel im Balken, das Abzeichen in der
Tabelle, die Initialen im Avatar. Eine einzige Inversfarbe reicht dafür nicht:
Weiß auf dem Gelb der Stufe 3 hat ein Kontrastverhältnis von **2,0**, lesbar
ist ab **4,5**. Deshalb trägt jede Stufe ihre Beschriftungsfarbe selbst:

```css
tba3-kompetenzstufen-leiste {
  --tba3-stufe-3: #854d0e;        /* dunkler als die Vorgabe … */
  --tba3-stufe-3-text: #ffffff;   /* … also helle Schrift darauf */
}
```

Das Paket enthält eine Funktion, die den Kontrast nachrechnet:

```js
import { pruefeThema } from '@tba3/bausteine';

const befunde = pruefeThema({ 'stufe-3': '#854d0e' }, { modus: 'hell' });
// [{ was: 'Beschriftung auf Kompetenzstufe 3', verhaeltnis: 2.54, … }]
```

`pruefeThema()` geht jedes Paar durch, an dem ein Baustein Text auf eine
Fläche legt, und gibt zurück, was unter 4,5 bleibt. Zwei Tests nutzen die
Funktion: `__tests__/thema.test.mjs` für die Vorgaben der Bibliothek und
`apps/portal/bausteine/themen.test.mjs` für die vier Beispiel-Themen des
Demonstrators. Ohne die Beschriftungsfarben fällt „hoher Kontrast" durch.

Kommt die Farbe als **Daten** herein (`levels: [{ nameShort, pct, color }]`),
rechnet der Baustein selbst: `lesbareSchrift()` wählt hell oder dunkel nach dem
Kontrast, weil dort ein konkreter Farbwert steht und keine Variable.

Der [Demonstrator](https://tba3.vercel.app/bausteine) hat einen
Theme-Umschalter mit den Themen FWU, neutral, hoher Kontrast und dunkel, alle
mit demselben Quelltext.

---

## Sprache: Deutsch und Englisch

Die Texte, die ein Baustein selbst mitbringt (Spaltenköpfe, Legenden,
Leerhinweise, Beschriftungen für Vorleseprogramme), gibt es auf Deutsch und
Englisch. Welche Sprache gilt, legt die Seite über `lang` fest: das Attribut des nächsten Vorfahren,
auch über eine Shadow-Grenze hinweg, sonst `<html lang>`. `en`, `en-GB` …
ergeben Englisch, alles andere Deutsch.

```html
<html lang="en">            <!-- alle Bausteine englisch -->
<section lang="de">         <!-- dieser Abschnitt deutsch -->
```

Ändert sich `lang`, zeichnen sich die betroffenen Bausteine neu, ohne dass die
Seite etwas tun muss. Die Bibliothek fragt keine Sprachwahl der Seite ab,
sondern beobachtet `lang`.

Vorgaben von Eigenschaften, die als Text sichtbar werden (`markerLabel`,
`leerHinweis`, die Zonen der BISTA-Verteilung …), folgen derselben Regel.
**Was ein Aufrufer setzt, hat immer Vorrang.** Nur ein Wert, der einer Vorgabe
in einer der beiden Sprachen gleicht, gilt als Vorgabe. Deshalb funktioniert die
Übersetzung auch mit der Vue- und React-Hülle, die beim Durchreichen jede
Eigenschaft setzen.

Alle Texte stehen in `kern/texte.js`: `TEXTE` (eingebaute Texte, mit
Platzhaltern wie `{n}`), `VORGABEN` (übersetzte Vorgaben je Baustein, `de`
gleich dem `STANDARD` des Kerns) und `TITEL_EN` für die Namen. `BAUPLAN.titel`
bleibt die deutsche Zeichenkette, `BAUPLAN.titelEn` kommt dazu. Daten
übersetzt die Bibliothek nicht: Titel, Namen und Beschriftungen, die von außen
kommen, zeigt sie, wie sie kommen.

## Einen Baustein hinzufügen

1. `kern/<name>.js`: `STANDARD` exportieren und eine Funktion, die aus den
   Eigenschaften Geometrie bzw. aufbereitete Zeilen macht (Zahlen und Objekte,
   kein Markup).
2. `webcomponents/<name>.js`: `BAUPLAN` mit `name`, `titel`, `endpunkt`,
   `standard`, `ereignisse`, `stil` und `aufbauen(wurzel, zustand, el, t)`.
   `elementKlasse(BAUPLAN)` macht daraus das Custom Element. Sichtbarer Text
   kommt über `t('schluessel')` aus `kern/texte.js`, in beiden Sprachen, und
   `TITEL_EN` bekommt den englischen Namen.
3. In `webcomponents/index.js` unter `BAUPLAENE` und `ELEMENTE` eintragen, die
   öffentlichen Namen in `kern/index.js` weiterreichen und den Komponentennamen
   in `vue/index.js` und `react/index.js` mit ausschreiben.
4. Beispieldaten in `__tests__/bausteine.test.jsx` unter `DATEN` ergänzen und in
   `apps/portal/bausteine/demodaten.js` für **jeden** Datensatz.
5. In `apps/portal/bausteine/zuordnung.js` eintragen: entweder bei der
   Katalog-Ansicht, die ihn zeigt, oder unter `NUR_BAUSTEIN` mit Grund.

Die Schritte 3 bis 5 werden geprüft: `bausteine.test.jsx`,
`demodaten.test.mjs` und `zuordnung.test.mjs` schlagen fehl, solange einer
fehlt.

Vue- und React-Fassung entstehen daraus automatisch, weil die Adapter nur
`BAUPLAENE` lesen. Die Tests prüfen, dass alle drei übereinstimmen.

---

## Stand

Es gibt achtzehn Bausteine, alle in drei Fassungen. **Alle zwölf
Katalog-Ansichten laufen über das Paket**, die Schau nutzt also denselben
Quelltext, den auch ein fremdes Projekt bekommt. Drei Bausteine haben keine
Ansicht (Verlauf, Heatmap, Kachel).

Die drei jüngsten stammen aus der Erhebung am Artefakt: Dafür wurden zehn fremde
Rückmeldungen im Browser geöffnet und vier offene Repositorien gelesen. Diese
Quelle ist für neue Bausteine besonders ergiebig, denn vier Einrichtungen haben
drei Jahre lang ausprobiert, was eine Rückmeldung braucht, und die Ergebnisse
sind öffentlich.

Zwei Funktionen wurden beim Umzug absichtlich nicht übernommen und stehen als
Hinweis in der Zuordnungstabelle: das K-Means-Clustering des alten
Streudiagramms (Gruppenbildung ist Auswertung und gehört nicht in einen
Baustein) und die zufällige vertikale Streuung der BISTA-Verteilung. Gleiche
Werte stapeln sich jetzt, was die Verteilung genauer wiedergibt.
