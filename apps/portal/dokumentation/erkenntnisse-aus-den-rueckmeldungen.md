# Erkenntnisse aus den Rückmeldungen

Die elf Rückmeldungen des Konsortiums enthalten neben den Bausteinen auch
Begründungen, Regeln und Texte. Darin steht, was die Einrichtungen in drei
Jahren mit Lehrkräften, Schulleitungen und Schulaufsicht gelernt haben. Diese
Seite sammelt, was sich nachnutzen lässt, jeweils mit Quelle.

Stand der Erhebung: **1. Dezember 2026**. Die Bausteine selbst stehen unter
[Bausteine der Rückmeldungen](/dokumentation/bausteine-der-rueckmeldungen).

**Zur Nachnutzung:** Die Quelltexte von kompetenztest.de, zepf und indibit
(tba3-elements, Spezifikation) stehen unter MIT; Texte daraus lassen sich mit
Urheberhinweis übernehmen. Die Dokumentation der indibit-Demo und das
ISQ-Portal tragen keine Lizenz und sind nicht öffentlich im Quelltext; von dort
stehen hier nur beschriebene Befunde. Einzelheiten am Ende der Seite.

## Was sich seit Oktober geändert hat

- **zepf** hat am 30. Oktober **TBA3 1.0** veröffentlicht. Die drei Rückmeldungen
  lesen ihre Daten jetzt über die gemeinsame Schnittstelle, sagen durchgehend
  „Lerngruppe“ statt „Klasse“ und haben eine gemeinsame Startseite. Neu sind
  unter anderem gruppierbare Aufgabenringe in Mathematik, ein Kennzahl-Menü für
  die Abweichung je Lerngruppe und die Regel, Lösungsquoten verschiedener
  Testhefte nicht zu vermischen. Zu jedem Modul steht jetzt im Abschnitt
  „Design/Idee“, was die beteiligten Lehrkräfte und Schulleitungen wollten.
- **kompetenztest.de** hat den Quelltext nicht geändert, aber die vier READMEs
  um ausführliche inhaltliche Begründungen ergänzt.
- **indibit**: Bibliothek und Demos unverändert. In der Spezifikation sind zwei
  Vorschläge offen: ein allgemeiner Filter-Parameter (PR #55, bricht `domain`)
  und Angaben zu falsch beantworteten und übersprungenen Aufgaben
  (`descriptiveStatistics.other`, PR #57).
- **ISQ**: Das Portal wurde am 19. November neu ausgeliefert; Zugang gibt es auf
  Anfrage. Der Quelltext ist weiterhin nicht öffentlich erreichbar.

## Was Lehrkräfte von einer Rückmeldung brauchen

- **Rechtzeitig, zugeschnitten, handlungsleitend.** So fassen beide
  Mathematik-Berichte von kompetenztest.de ihre Ausgangslage zusammen.
- **Erst veröffentlichen, wenn faire Vergleichswerte vorliegen.** Der
  Klassenbericht Mathematik begründet das so: Wer eine Rückmeldung ohne sie
  öffnet, kommt nicht wieder.
- **Darstellen statt erklären.** In den Entwicklungsgruppen des zepf wünschten
  sich Lehrkräfte Visualisierungen mit wenig Text. Der Vergleich mit Schule und
  Land war umstritten und ist deshalb an jedem Diagramm abschaltbar.
- **Deutungshilfen zum Zuschalten**, nicht als Pflichttext (Lernstand-Barometer).
- **Der VERA-Kreislauf als Gliederung.** Das Lernstand-Barometer ordnet sein Menü
  nach dem Kreislauf der Vergleichsarbeiten: Vorbereitung, Durchführung,
  Korrektur, Analyse, Maßnahmen und deren Planung (`InfoPage.vue`).

## Regeln für Berichte an Schüler:innen

Aus dem Schülerbericht Kompetenzstand Mathematik (kompetenztest.de):

- VERA ist keine Individualdiagnose. Die Sprache bleibt vorsichtig.
- Ein Teilbereich wird nur zurückgemeldet, wenn er **mindestens fünf Aufgaben**
  hat.
- Keine Zahlen und **kein Landes- oder fairer Vergleich**. Der Bericht soll
  schnell bei den Schüler:innen sein und nicht auf Vergleichswerte warten.
- Jede Schüler:in bekommt **mindestens eine Stärke**. Drei oder mehr schwache
  Bereiche stehen zusammen auf einer Seite, damit das Negative nicht überwiegt.
- Für Schüler:innen sind die Leitideen nach Ergebnis sortiert, für Lehrkräfte
  in fester Reihenfolge.

## Vergleiche ehrlich machen

- **Testhefte nicht vermischen.** Lösungsquoten aus verschiedenen Testheften
  lassen sich weder vergleichen noch zusammenfassen; Kompetenzstufen schon, weil
  sie auf derselben Skala verankert sind (zepf, `slBooklets.js`; indibit,
  tba3-elements).
- **Nach günstig und ungünstig färben, nicht nach Richtung.** Steigt der Anteil
  unter dem Mindeststandard, ist das schlecht, obwohl der Balken nach oben geht
  (zepf 1.0, Abweichung je Lerngruppe).
- **±5 Prozentpunkte** als Schwelle für „auffällig“ verwenden indibit und zepf
  übereinstimmend, ebenso unser Baustein.
- **Stärken und Schwächen gegen den korrigierten Landesmittelwert**, weil die
  Schwierigkeit der Aufgaben rohe Lösungsquoten verzerrt; bewusst auf drei
  begrenzt (Klassenbericht Mathematik).
- **Homogenität als ein Wert.** Der Klassenbericht zeigt die Streuung der Klasse
  als eine Marke zwischen „eher homogen“ und „eher heterogen“, berechnet aus der
  Standardabweichung, die die Schnittstelle in `aggregations` liefert.
- **Spannweiten statt Klassenvergleich für die Schulaufsicht.** Die
  indibit-Demo zeigt der Schulaufsicht die Spanne zwischen den Klassen und lässt
  die einzelnen Klassen eingeklappt.

## Verläufe lesen

- **Eine Veränderung ist kein Beweis.** Die Messwiederholung (kompetenztest.de)
  erklärt, wie man Verläufe liest: steigend, stabil oder fallend, kurzfristige
  Schwankung oder stabiles Muster. Dass sich nach einer Fördermaßnahme etwas
  ändert, zeigt noch nicht, dass die Maßnahme es bewirkt hat.
- **Jahrgänge sind kein Längsschnitt.** Die Schulleitungsrückmeldung des zepf
  vergleicht aufeinanderfolgende Jahrgänge. Das ist etwas anderes als die
  wiederholte Messung derselben Gruppe.

## Hinweise, die ihre Regel zeigen

Vier Einrichtungen erzeugen Hinweise automatisch. Gemeinsam ist ihnen: Die
Regel ist sichtbar, und der Hinweis nennt seine Zahlen.

- **Messwiederholung** (kompetenztest.de): „Besonderheiten hervorheben“ markiert
  Stillstand gegenüber dem letzten Messzeitpunkt, mehr als 10 % und mehr als
  zwei Fehler in einem Teil und Teiltests, die mehr als acht Punkte
  auseinanderliegen. Die Regeln stehen in der Oberfläche.
- **Schülerbericht Mathematik** (kompetenztest.de): sechs Sonderfälle, etwa
  wenige bearbeitete, aber meist richtige Aufgaben, mit Rat für die Lehrkraft.
  Sie beziehen Bearbeitungsdauer und unbearbeitete Aufgaben ein.
- **Schulleitung** (zepf): Textbausteine mit Platzhaltern für allgemeine
  Aussagen, Lob und Alarm (`info-boxes.json`).
- **Schulleitung und Schulaufsicht** (indibit): ein Regelkatalog wird auf
  Kennzahlen angewandt und ergibt Karten mit Priorität, den Zahlen im Satz und
  Impulsen für das Gespräch. Die Deutung liegt bewusst außerhalb der
  Schnittstelle, als Einstellung, die jedes Land selbst festlegt.
- **Rückmeldeportal** (ISQ): Der Bericht für die Schulaufsicht arbeitet mit
  festen Schwellen statt mit Vergleichsgruppen, etwa für den Anteil der Stufen I
  und II oder IV und V; Hinweise für einzelne Merkmale vergleichen mit einem
  Referenzband.

In einem der Originale sind die Beschriftungen zweier Stufen einer Regel
vertauscht, im Quelltext wie in der Dokumentation. Auch eine offengelegte Regel
sollte deshalb getestet werden.

## Selbsteinschätzung

Das Lernstand-Barometer (kompetenztest.de) lässt Schüler:innen direkt nach dem
Test einschätzen, wie es ihnen gelungen ist. Lehrkräfte hatten sich das
gewünscht.

- Freiwillig, je Domäne, auf einer fünfstufigen Skala. Die Wörter der Skala sind
  ausdrücklich ein Platzhalter, der zu Fach und Bildungsgang passen muss.
- „Gut“ wird mit Kompetenzstufe III gleichgesetzt. Das ist eine Annahme, die
  erprobt werden soll.
- Eine Stufe Abstand gilt als „entspricht etwa“.
- Das Ergebnis ist eine Gesprächsgrundlage. Der Ausdruck hat Zeilen für
  vereinbarte Lernziele.

## Fördergruppen und Material

- **indibit** teilt die Klasse nach Lösungsquote in vier Gruppen (bis 25 %,
  bis 50 %, bis 75 %, darüber), benannt als Intensivförderung, Förderung,
  Sicherung und Forderung. Lehrkräfte verschieben Kinder per Klickmenü. Die
  Zuordnung gilt nur für die Sitzung, aus Datenschutzgründen. Fehlt Material,
  sagt die Gruppe das.
- **kompetenztest.de** bildet in der Messwiederholung drei Trainingsgruppen
  nach Punktschwellen und hängt an jede ihr Material.
- **ISQ** baut aus empfohlenen Aufgaben Lernpfade, die Schüler:innen
  abarbeiten, und erprobt individuell erzeugte Aufgaben (beide als Beta
  gekennzeichnet).

## Erklären und Barrierefreiheit

- **Glossar im Text.** Bei zepf sind Fachbegriffe im Fließtext anklickbar und
  öffnen ihre Erklärung. Jeder Begriff hat Synonyme.
- **Das Glossar als Daten.** Die 57 Begriffe der zepf-Rückmeldungen stehen als
  Daten für den Baustein `<tba3-glossar>` unter `/gemeinsam/glossar-zepf.js`
  (MIT, © zepf), und der Skill erklärt Fachbegriffe damit.
- **Die Tour aus dem Glossar.** Die Schritte der geführten Tour entstehen aus
  den Glossareinträgen; ein neuer Schritt braucht keine Programmänderung (zepf,
  `docs/tutorial-tour-system.md`).
- **Umsetzungsstandards** (zepf, `docs/standards-reference.md`):
  - Farbpaare, die auch bei Farbfehlsichtigkeit unterscheidbar sind
    (Okabe-Ito).
  - Stufenfarben kommen aus den Daten.
  - Jedes Diagramm ist ein Tab-Stopp mit Pfeiltasten, jede Marke hat eine
    Beschriftung für Vorleseprogramme, zu jedem Diagramm gibt es eine Tabelle.
  - Differenzen in Prozentpunkten, fehlende Werte als „–“.
- **Codes als Vorgabe.** Im Lernstand-Barometer stehen Codes statt Namen; Namen
  lassen sich nur im eigenen Browser zuordnen.
- **Fokusführung und Vorlesen** in beiden Mathematik-Berichten
  (kompetenztest.de).

## Was für die ganze Anwendung gilt

Neun Ideen aus den Rückmeldungen betreffen die ganze Anwendung und keine
einzelne Anzeige. Sie haben deshalb kein Element; wer eine Rückmeldung aus den
Bausteinen zusammensetzt, muss sie selbst einbauen.

- **Rollensichten** (kompetenztest.de, ISQ): Schulaufsicht, Schulleitung,
  Lehrkraft und Schüler:in sehen dieselbe Datenlage in eigener Tiefe. Alle vier
  Sichten entstehen aus derselben Bibliothek.
- **Filterleiste** (indibit, ISQ): Ebene, Fach, Jahrgang und Datentyp gehören
  in die Adresszeile. Sonst lässt sich eine Ansicht nicht verschicken, und der
  Zurück-Knopf führt nicht zur vorigen Ansicht.
- **Arbeitsstand** (ISQ, zepf): Filter, Notizen und Kommentare speichern. Eine
  Rückmeldung wird selten in einer Sitzung gelesen.
- **Bericht ausgeben** und **Export mit Auswahl** (kompetenztest.de, ISQ,
  zepf): In Konferenzen wird mit Ausdrucken gearbeitet. Vor dem Export
  auswählen, was hineinkommt; ein Bericht, der alles enthält, wird nicht
  gelesen.
- **Namen gegen Codes** (kompetenztest.de): ein Griff, der Namen durch Codes
  ersetzt, für Beamer und Bildschirmfreigabe.
- **Erklärtexte** (alle): Tooltips, Glossar und Touren getrennt von den Daten
  halten, damit sich Text ändern lässt, ohne die Auswertung anzufassen.
- **Zweisprachigkeit** (ISQ): Die Sprachwahl gehört der Leserin und gilt in
  allen Ansichten; Daten bleiben unübersetzt.
- **Barrierefreiheit** (alle, siehe oben): als prüfbare Anforderungen festlegen.

## Gegenprüfung je Rückmeldung

Stand 1. Dezember 2026: Jeder Baustein, den der Katalog einer Rückmeldung
zuordnet, hat ein Element, außer den Ideen für die ganze Anwendung oben.

| Rückmeldung | Bausteine | davon ohne Element |
|---|---|---|
| kompetenztest.de, Messwiederholung Deutsch 3 | 11 | Rollensichten, Namen gegen Codes |
| kompetenztest.de, Lernstand-Barometer Deutsch 8 | 14 | Rollensichten, Bericht ausgeben, Namen gegen Codes, Erklärtexte |
| kompetenztest.de, Kompetenzstand Mathematik: Schülerbericht | 6 | Barrierefreiheit |
| kompetenztest.de, Kompetenzstand Mathematik: Klassenbericht | 8 | Erklärtexte |
| indibit, Klassenrückmeldung | 11 | – |
| indibit, Schulrückmeldung | 12 | Filterleiste |
| indibit, Schulaufsichtsrückmeldung | 9 | Filterleiste |
| ISQ, Rückmeldeportal | 21 | Rollensichten, Filterleiste, Arbeitsstand, Bericht ausgeben, Erklärtexte, Zweisprachigkeit, Barrierefreiheit |
| zepf, Mathematik 3 | 10 | Erklärtexte, Export mit Auswahl, Arbeitsstand |
| zepf, Englisch 8 | 11 | Erklärtexte, Export mit Auswahl, Arbeitsstand |
| zepf, Schulleitung | 12 | Erklärtexte, Export mit Auswahl, Arbeitsstand |

## Was daraus für die Bausteine folgt

Der Abgleich hat auch gezeigt, wo unsere Bausteine hinter den Originalen
zurückblieben. Mit dieser Erhebung nachgezogen:

| Baustein | Neu |
|---|---|
| Selbsteinschätzung | Stufenskala (`stufen`) statt Prozent, Toleranz in Stufen (`toleranz`, Vorgabe 1) |
| Aufgaben-Heatmap | Antwortmatrix mit drei Zuständen je Zelle: richtig, falsch, nicht bearbeitet (`skala: 'zustand'`) |
| Aufgaben-Heatmap | Zeilen per Kästchen auswählen, etwa Kinder für eine Fördergruppe (`auswaehlbar`, Ereignis `auswahl-geaendert`) |
| Abweichung je Lerngruppe | Färbung nach günstig und ungünstig (`richtung: 'niedriger-besser'`), in Worten vorgelesen; Kennzahl-Menü (`kennzahlen`) |
| Lernverlauf als Figuren | Zonen je Messzeitpunkt (`zonen` am Zeitpunkt), wie die Zonen je Klassenstufe der Messwiederholung |
| Aufgaben-Heatmap | Sortierung nach Ergebnis oder Name (`sortierung`), richtige Zellen nach Aufgabenmerkmal gefärbt (`nachMerkmal`) |
| Punktwolke | Zwei Lösungsquoten gegeneinander, etwa Lesen gegen Hören, mit Schwellen auf beiden Achsen (`xSkala: 'prozent'`) |
| Aufgabenring je Leitidee | neu: ein Ring je Leitidee, ein Segment je Teilaufgabe, auffällige Teilaufgaben darunter |
| Hinweise nach offengelegten Regeln | neu: Regeln über Kennzahlen ergeben Karten mit Priorität, den Zahlen im Satz, einem Impuls und der sichtbaren Regel; nur feste Vergleiche, nie Code |
| Tabelle der Teilgruppen | neu: Schulen oder Klassen sortierbar, übergeordnete Ebenen fest oben, Kennzahl-Menü, Abstand nach günstig und ungünstig |
| Punktwolke | Auswahl per Rahmen (`auswahlRahmen`, Ereignis `auswahl-geaendert`) |
| Lernpfade | neu: Pfade aus empfohlenen Aufgaben mit Fortschritt; Schüler:innen haken Schritte ab (Ansicht `schueler`) |
| Alle Diagramme | „Als Tabelle anzeigen“: ein Umschalter an jedem Diagramm zeigt dieselben Zahlen als Tabelle, wie bei zepf durchgängig |
| Homogenität der Lerngruppe | neu: eine Marke je Gruppe aus der Standardabweichung, wie im Klassenbericht Mathematik |

Noch offen:

| Baustein | Was das Original zusätzlich kann |
|---|---|
| Selbsteinschätzung | Vereinbarte Lernziele im Ausdruck |
| Lernverlauf als Figuren | Klick zur Einzelansicht |
| Kompetenzstufen-Leiste | Umschalter auf Differenz in Prozentpunkten, Vergleich abschaltbar |

Jeder Baustein, den dieser Abgleich neu aufgenommen hat, hat jetzt ein Element. Die
**Lernpfade** (ISQ) bekommen ihre Daten von außen, weil Aufgabenkatalog und
Empfehlungen nicht Teil der Schnittstelle sind; der Baustein rechnet nur den
Fortschritt und meldet, was abgehakt wurde.

Auch die acht älteren Einträge der Schicht Element ohne Element haben seither
eines: Materialanbindung, Auszeichnungen, Einzelbericht, Geführter Ablauf,
Gebietskarte, Fragebogenskalen, Aufgabenbrowser und Aufgabenvorschau. Wo die
Daten nicht aus der Schnittstelle kommen (Ortsangaben, Fragebögen,
Aufgabeninhalte) oder aus einem Entwurf (`/materials`), sagt das Element es
sichtbar. Ohne Element bleiben nur die Rahmenbausteine, weil sie Eigenschaften
der ganzen Anwendung sind.

## Quellen und Lizenzen

| Einrichtung | Quelle | Lizenz |
|---|---|---|
| kompetenztest.de | READMEs und Quelltext der vier Repositorien unter github.com/kompetenztestde | MIT; Illustrationen der Mathematik-Berichte CC BY-SA 4.0 (outermedia GmbH) |
| zepf | github.com/zepf-RPTU/TBA3, Version 1.0, und die Dokumentation unter zepf-rptu.github.io/TBA3/docs/ | MIT, © zepf, RPTU |
| indibit | tba3-elements und Spezifikation (github.com/indibit-eu) | MIT, © indibit GmbH |
| indibit | Dokumentation der Demo (apps.indibit.eu/tba3/docs/) | keine Angabe: hier nur beschrieben |
| ISQ | Rückmeldeportal (tba3.isqberlin.de) | keine Angabe, Quelltext nicht öffentlich: hier nur beschrieben |
