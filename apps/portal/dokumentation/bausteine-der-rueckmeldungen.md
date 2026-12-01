# Bausteine der Rückmeldungen

Elf Rückmeldungen von vier Einrichtungen, gebaut mit fünf Technologien, zeigen
oft dieselben Darstellungen unter anderen Namen. Dieses Dokument hält fest, was
sich davon nachnutzen lässt: welche Darstellung welche fachliche Frage
beantwortet und woher sie ihre Daten nimmt. Der Code selbst ist dafür
nebensächlich.

Die Grundlage ist der Sachbericht der Abschlusssitzung der Steuergruppe vom 15. September 2026,
in dem die vier entwickelnden Einrichtungen ihre Ergebnisse zusammengetragen
haben. Gebaut sind die Rückmeldungen in Vue 3 mit Quasar, Vue 3
mit Pinia, React 19 mit Material-UI, Angular 21 mit ECharts und Vanilla
JavaScript mit Tabulator und D3. Deshalb nennt dieses Dokument keine
Technologie: Gemeinsam ist den fünf Umsetzungen die Aussage der Darstellungen.

> **Jede Zuordnung nennt ihren Beleg.** „Genannt von" heißt: die Einrichtung hat
> den Baustein selbst beschrieben. „Gefunden bei" heißt: er wurde in der
> laufenden Demo oder im offenen Quelltext gefunden. Die Sachberichte sind
> Zusammenfassungen und nennen nicht alles, was gebaut wurde. Was keinen der
> beiden Belege hat, fehlt hier.

Die Erhebung am Artefakt lief am 15.09.2026: alle zehn Demos im Browser
geöffnet, dazu die vier offenen Repositorien flach geklont und ihre
Komponentenverzeichnisse gelesen. Das Repositorium von indibit war noch nicht
veröffentlicht; dort ist die Quelle die laufende Anwendung, deren
Angular-Komponenten im DOM stehen.

Dieses Dokument wird aus `apps/shared/konsortium.js` erzeugt
(`npm run konsortium:doc`). Dieselben Daten tragen die
[Rückmeldungsübersicht](/beispiele) und den Reiter „Rückmeldeelemente" der
[Demoanwendung](/demo/?tab=elemente). Als Daten liegen sie unter
[/gemeinsam/konsortium.json](/gemeinsam/konsortium.json).

## Die 11 Rückmeldungen

| Einrichtung | Rückmeldung | Zielgruppen | Fach | Klasse | Adressen |
|---|---|---|---|---|---|
| kompetenztest.de (FSU Jena) | Messwiederholung Deutsch, Klasse 3 | Lehrkraft, Schüler:in | Deutsch | Klasse 3 | [Demo](https://kompetenztestde.github.io/report-messwiederholung/) · [Code](https://github.com/kompetenztestde/report-messwiederholung) |
| kompetenztest.de (FSU Jena) | Lernstand-Barometer Deutsch, Klasse 8 | Lehrkraft, Fachkonferenz, Schüler:in | Deutsch | Klasse 8 | [Demo](https://lernstand-barometer.ktest.de/login) · [Code](https://github.com/kompetenztestde/lernstand-barometer) |
| kompetenztest.de (FSU Jena) | Kompetenzstand Mathematik: Schülerbericht, Klasse 8 | Schüler:in | Mathematik | Klasse 8 | [Demo](https://kompetenztestde.github.io/kompetenzstand-mathematik-schuelerinnenbericht) · [Code](https://github.com/kompetenztestde/kompetenzstand-mathematik-schuelerinnenbericht) |
| kompetenztest.de (FSU Jena) | Kompetenzstand Mathematik: Klassenbericht, Klasse 8 | Lehrkraft | Mathematik | Klasse 8 | [Demo](https://kompetenztestde.github.io/kompetenzstand-mathematik-klassenbericht/) · [Code](https://github.com/kompetenztestde/kompetenzstand-mathematik-klassenbericht) |
| indibit | Klassenrückmeldung | Lehrkraft | Deutsch | Klasse 8 | [Demo](https://apps.indibit.eu/tba3/class-teacher) · [Code](https://github.com/indibit-eu/tba3-elements) · [Doku](https://apps.indibit.eu/tba3/docs/) |
| indibit | Schulrückmeldung | Schulleitung | fachunabhängig | alle | [Demo](https://apps.indibit.eu/tba3/school-manager) · [Code](https://github.com/indibit-eu/tba3-elements) · [Doku](https://apps.indibit.eu/tba3/docs/) |
| indibit | Schulaufsichtsrückmeldung | Schulaufsicht | fachunabhängig | alle | [Demo](https://apps.indibit.eu/tba3/school-supervision) · [Code](https://github.com/indibit-eu/tba3-elements) · [Doku](https://apps.indibit.eu/tba3/docs/) |
| ISQ Berlin | Rollenbasiertes Rückmeldeportal VERA 3 / VERA 8 | Lehrkraft, Schulleitung, Schulaufsicht, Schüler:in | Deutsch, Mathematik, Englisch, Französisch | Klasse 3, Klasse 8 | [Demo](https://tba3.isqberlin.de/) · [Code](https://git.imp.fu-berlin.de/isq/feedbacksysteme/tbaiii) |
| zepf (RPTU) | Mathematik, Klasse 3 | Lehrkraft | Mathematik | Klasse 3 | [Demo](https://zepf-rptu.github.io/TBA3/ma) · [Code](https://github.com/zepf-RPTU/TBA3) · [Doku](https://zepf-rptu.github.io/TBA3/docs/) |
| zepf (RPTU) | Englisch, Klasse 8 | Lehrkraft | Englisch | Klasse 8 | [Demo](https://zepf-rptu.github.io/TBA3/en) · [Code](https://github.com/zepf-RPTU/TBA3) · [Doku](https://zepf-rptu.github.io/TBA3/docs/) |
| zepf (RPTU) | Schulleitung | Schulleitung | fachunabhängig | alle | [Demo](https://zepf-rptu.github.io/TBA3/sl) · [Code](https://github.com/zepf-RPTU/TBA3) · [Doku](https://zepf-rptu.github.io/TBA3/docs/) |

Was an diesen Verweisen vorläufig ist:

- **Messwiederholung Deutsch, Klasse 3** (kompetenztest.de (FSU Jena)): Entstanden in Zusammenarbeit mit TBA II.
- **Kompetenzstand Mathematik: Klassenbericht, Klasse 8** (kompetenztest.de (FSU Jena)): Nach dem Sachbericht veröffentlicht (08.10.2026) und mit der Erhebung vom 14.10.2026 aufgenommen. In der Demo „Demo-Zugang: Ja“ wählen und anmelden.
- **Klassenrückmeldung** (indibit): Die Komponentenbibliothek ist als tba3-elements veröffentlicht (Lizenz: MIT, eigene Demo unter indibit-eu.github.io/tba3-elements/demo/). Die Demo hier ist nicht aus ihr gebaut; ihr Quelltext ist nicht veröffentlicht.
- **Schulaufsichtsrückmeldung** (indibit): Das Land Hessen setzt für seine Rückmeldungen an die Schulaufsicht auf diesem Entwicklungsstand auf.
- **Rollenbasiertes Rückmeldeportal VERA 3 / VERA 8** (ISQ Berlin): Demo erreichbar bis 31.10.2027; Umzug des Repositoriums geplant, die bisherige Adresse verlangt eine Anmeldung (Stand 14.10.2026). Gestaltungsentscheidungen, Architektur- und API-Dokumentation liegen im Repositorium. Fördersystem, Aufgabenempfehlungen und KI-Aufgaben sind als Beta gekennzeichnet.

## Anzeigebausteine

Nur Darstellung, keine eigene Datenbeschaffung. Ein Anzeigebaustein zeichnet die übergebenen Daten, weiß nicht, woher die Zahlen kommen, und ist deshalb austauschbar.

### Verteilung über die Kompetenzstufen

Wie verteilt sich eine Gruppe über die Kompetenzstufen? Gestapelt dargestellt, mit dem Mindeststandard als Marke und einer Farbskala, die die Reihenfolge der Stufen erkennen lässt.

*Daten:* Kompetenzstufen je Ebene · *Bibliothek:* `<tba3-kompetenzstufen-leiste>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin, zepf (RPTU)

![Säulendiagramm je Domäne: Anzahl der Schüler:innen auf den Kompetenzstufen Ia bis V, Mindeststandard unter Stufe II markiert, daneben Kennzahlen zu Optimal- und Mindeststandard.](/beispiele/bilder/originale/kompetenzstufen-verteilung.jpg "Original: indibit, Klassenrückmeldung")

![Nachbau als <tba3-kompetenzstufen-leiste>](/dokumentation/bilder/baustein-kompetenzstufen-leiste-de.png "Nachbau: <tba3-kompetenzstufen-leiste>, mit Beispieldaten")

### Lösungshäufigkeit je Aufgabe

Welche Aufgaben sind auffällig? Die Lösungshäufigkeit der Gruppe gegen den Referenzbereich, sortierbar. Entscheidend ist die Abweichung, nicht der absolute Wert.

*Daten:* Aufgaben je Ebene · *Bibliothek:* `<tba3-aufgaben-tabelle>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin, zepf (RPTU)

![Waagerechte Balken je Aufgabe mit der Lösungsquote der Klasse, grün über und rot unter dem Landesmittelwert, der als senkrechter Strich mit Beschriftung „Ø L“ markiert ist.](/beispiele/bilder/originale/loesungshaeufigkeit-je-aufgabe.jpg "Original: indibit, Klassenrückmeldung")

![Nachbau als <tba3-aufgaben-tabelle>](/dokumentation/bilder/baustein-aufgaben-tabelle-de.png "Nachbau: <tba3-aufgaben-tabelle>, mit Beispieldaten")

### Erwartung gegen Ergebnis

Dieselbe Frage als Diagramm: tatsächliche gegen erwartete Lösungsquote je Aufgabe. Aufgaben weit unter der Diagonalen sind der Gruppe schwerer gefallen als anderswo.

*Daten:* Aufgaben je Ebene, mit Referenzwert · *Bibliothek:* `<tba3-erwartet-tatsaechlich>` · *Genannt von:* keinem Sachbericht; der Baustein kommt aus der Bibliothek

![Aufgabenliste des Fachberichts: je Aufgabe Klassenmittelwert neben dem fairen Vergleichswert als zwei Balken](/beispiele/bilder/originale/erwartung-gegen-ergebnis.jpg "Original: kompetenztest.de (FSU Jena), Lernstand-Barometer Deutsch, Klasse 8")

![Nachbau als <tba3-erwartet-tatsaechlich>](/dokumentation/bilder/baustein-erwartet-tatsaechlich-de.png "Nachbau: <tba3-erwartet-tatsaechlich>, mit Beispieldaten")

### Mittelwert mit Unsicherheit

Ein Wert je Bezugsgruppe auf einer gemeinsamen Skala, mit Unsicherheitsbereich. Kleine Kohorten sollen keine überdeutlichen Aussagen ergeben; der Bereich zeigt, wie verlässlich der Punkt ist.

*Daten:* Aggregationen je Ebene · *Bibliothek:* `<tba3-mittelwert-vergleich>` · *Genannt von:* keinem Sachbericht; der Baustein kommt aus der Bibliothek

![Nachbau als <tba3-mittelwert-vergleich>](/dokumentation/bilder/baustein-mittelwert-vergleich-de.png "Nachbau: <tba3-mittelwert-vergleich>, mit Beispieldaten")

### Streubereich je Merkmal

Wo liegt der mittlere Bereich je Teilbereich, und wo darin steht eine einzelne Schüler:in? Zeigt die Streuung, nicht nur den Mittelwert.

*Daten:* Aggregationen je Teilbereich · *Bibliothek:* `<tba3-perzentilbaender>` · *Genannt von:* ISQ Berlin

![„Homogenität der Klasse“: eine Markierung „Klasse“ auf einer Skala von eher homogener bis eher heterogener Klasse](/beispiele/bilder/originale/streubereich-je-merkmal.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

![Nachbau als <tba3-perzentilbaender>](/dokumentation/bilder/baustein-perzentilbaender-de.png "Nachbau: <tba3-perzentilbaender>, mit Beispieldaten")

### Homogenität der Lerngruppe

Wie unterschiedlich sind die Ergebnisse in der Klasse? Eine Marke auf einer Strecke von „eher homogen“ bis „eher heterogen“, berechnet aus der Standardabweichung. Die Marke ist keine Bewertung; sie zeigt, wie stark der Unterricht differenzieren muss.

*Daten:* Standardabweichung je Gruppe (Aggregationen) · *Bibliothek:* `<tba3-homogenitaet>` · *Gefunden bei:* kompetenztest.de (FSU Jena)

### Verlauf über Messzeitpunkte

Mehrere Erhebungen als Linie, mit Band und Vergleichslinie. Als einziger Baustein zeigt er eine Entwicklung und nicht nur einen Zustand.

*Daten:* Mehrere Erhebungen derselben Gruppe · *Bibliothek:* `<tba3-lernstands-verlauf>` · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin, zepf (RPTU)

![Lernverlauf eines einzelnen Kindes über drei Messzeitpunkte als Linie durch die Vogelschar, die übrigen Schüler:innen blass im Hintergrund](/beispiele/bilder/originale/verlauf-ueber-messzeitpunkte.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

![Nachbau als <tba3-lernstands-verlauf>](/dokumentation/bilder/baustein-lernstands-verlauf-de.png "Nachbau: <tba3-lernstands-verlauf>, mit Beispieldaten")

### Profil-Heatmap

Aufgaben oder Merkmale gegen Personen oder Lerngruppen, gefärbt nach Abweichung, oder als Antwortmatrix mit den Zuständen richtig, falsch und nicht bearbeitet. Aussagekräftig ist das Muster: Eine durchgehend kühle Zeile betrifft alle, eine kühle Spalte eine einzelne Person.

*Daten:* Aufgaben je Schüler:in · *Bibliothek:* `<tba3-aufgaben-heatmap>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit

![„Ergebnisse im Detail“: Matrix Schüler:innen × Aufgaben, gelöste Aufgaben grün, nach Lösungshäufigkeit gruppiert, mit Halbjahresnote und Merkmalsspalten](/beispiele/bilder/originale/profil-heatmap.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

![Nachbau als <tba3-aufgaben-heatmap>](/dokumentation/bilder/baustein-aufgaben-heatmap-de.png "Nachbau: <tba3-aufgaben-heatmap>, mit Beispieldaten")

### Aufgabenring je Leitidee

Ein Ring je Leitidee (oder allgemeiner Kompetenz, Anforderungsbereich), jedes Segment eine Teilaufgabe, die Füllung die Lösungsquote der Gruppe gegen den Pilotierungswert. Zeigt auf einen Blick, in welchem Bereich die Gruppe Schwierigkeiten hat und welche einzelnen Aufgaben darin auffallen.

*Daten:* Aufgaben je Ebene, mit Leitidee und Pilotierungswert · *Bibliothek:* `<tba3-aufgabenring>` · *Gefunden bei:* zepf (RPTU)

![Ein Ring je Leitidee, jedes Segment eine Teilaufgabe, die Füllung die Lösungsquote der Lerngruppe; in der Mitte die Lösungsquote des Rings](/beispiele/bilder/originale/aufgabenring.jpg "Original: zepf (RPTU), Mathematik, Klasse 3")

### Tabelle je Person

Lösungsanteile je Schüler:in und Teilbereich, sortierbar und auswählbar. Die Tabelle verdichtet nichts und lässt nichts weg.

*Daten:* Aufgaben je Schüler:in · *Bibliothek:* `<tba3-schueler-tabelle>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, zepf (RPTU)

![Klassentabelle der Mathematik-Rückmeldung mit einer Zeile je Schüler:in: Richtig-Anzahl, Verteilungsbalken und Kompetenzstufe](/beispiele/bilder/originale/personen-tabelle.jpg "Original: zepf (RPTU), Mathematik, Klasse 3")

![Nachbau als <tba3-schueler-tabelle>](/dokumentation/bilder/baustein-schueler-tabelle-de.png "Nachbau: <tba3-schueler-tabelle>, mit Beispieldaten")

### Punktwolke

Schüler:innen als Punkte in zwei Dimensionen. Zeigt Gruppen und Ausreißer, die in Tabellen und Balkendiagrammen nicht auffallen.

*Daten:* Aufgaben je Schüler:in · *Bibliothek:* `<tba3-streudiagramm>` · *Genannt von:* zepf (RPTU)

![Punktwolke: Lösungsquote Hörverstehen gegen Leseverstehen je Schüler:in, mit GER-Schwellen und Markern für Klasse, Schule und Land](/beispiele/bilder/originale/punktwolke.jpg "Original: zepf (RPTU), Englisch, Klasse 8")

![Nachbau als <tba3-streudiagramm>](/dokumentation/bilder/baustein-streudiagramm-de.png "Nachbau: <tba3-streudiagramm>, mit Beispieldaten")

### Positionsskala mit Zonen

Jede Schüler:in als eigene Marke auf einer durchgehenden Punkteskala, die Kompetenzstufen als Zonen darunter. Zeigt, wie nah jemand an der nächsten Stufe steht; die Stufe allein zeigt das nicht.

*Daten:* Punktwerte je Schüler:in · *Bibliothek:* `<tba3-bista-verteilung>` · *Genannt von:* kompetenztest.de (FSU Jena)

![Messwiederholung Lesen: Vögel als Schüler:innen auf der Lesegeschwindigkeits-Skala zum Messzeitpunkt März 2026, rechts die Zonen Silben/Möwe, Wort/Fink, Text/Adler](/beispiele/bilder/originale/positionsskala-mit-zonen.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

![Nachbau als <tba3-bista-verteilung>](/dokumentation/bilder/baustein-bista-verteilung-de.png "Nachbau: <tba3-bista-verteilung>, mit Beispieldaten")

### Kennzahl mit Vergleich

Eine Zahl mit Bezugswert und kleinem Verlauf, meist der Einstieg in eine Übersicht. Ohne Bezugswert führt eine solche Zahl leicht in die Irre.

*Daten:* Kompetenzstufen oder Aggregationen je Ebene · *Bibliothek:* `<tba3-kennzahl-kachel>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit

![Gesamtergebnis der Klasse 50 % als Balken über dem korrigierten Landesmittelwert 42 %](/beispiele/bilder/originale/kennzahl-mit-vergleich.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

![Nachbau als <tba3-kennzahl-kachel>](/dokumentation/bilder/baustein-kennzahl-kachel-de.png "Nachbau: <tba3-kennzahl-kachel>, mit Beispieldaten")

### Übersichtskarten

Je Bereich eine Karte mit Ring, Kennzahl und aufklappbarem Detail. Wer die Zusammenfassung prüfen will, klappt die Einzelheiten auf.

*Daten:* Kompetenzstufen je Domäne · *Bibliothek:* `<tba3-uebersichtskarten>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit

![Übersicht der Schule: Zahl der Teilnehmenden, Ring zum sozioökonomischen Status, Anteil mit erreichtem Mindeststandard je Fach sowie Ringe zu Teilnahmequote, Geschlecht und Sprache zuhause.](/beispiele/bilder/originale/uebersichtskarten.jpg "Original: indibit, Schulrückmeldung")

![Nachbau als <tba3-uebersichtskarten>](/dokumentation/bilder/baustein-uebersichtskarten-de.png "Nachbau: <tba3-uebersichtskarten>, mit Beispieldaten")

### Gebietskarte

Schulen und Gebiete auf einer Karte, gekoppelt mit Tabelle und Suche. Für die Schulaufsicht ist die Lage im Bezirk selbst ein Merkmal, das eine Liste nicht zeigt.

*Daten:* Schulen einer Ebene mit Ortsangabe · *Bibliothek:* `<tba3-gebietskarte>` · *Genannt von:* ISQ Berlin

### Lösungsquote nach Merkmal

Wie hängt das Ergebnis mit einem Hintergrundmerkmal zusammen? Die Lösungsquote je Ausprägung (Sozialindex, Geschlecht, Herkunftssprache) neben den Vergleichsgruppen, mit Spannweite. Zeigt Ungleichheit als Verlauf statt als Einzelwert.

*Daten:* Aggregationen nach Kovariaten · *Bibliothek:* `<tba3-merkmal-gradient>` · *Gefunden bei:* indibit

![Gruppiertes Säulendiagramm: Lösungsquote nach Sozialstatus A bis E für die eigene Schule, die Vergleichsschule und den Landesmittelwert, mit Spannweite und erläuterndem Satz.](/beispiele/bilder/originale/sozialer-gradient.jpg "Original: indibit, Schulrückmeldung")

![Nachbau als <tba3-merkmal-gradient>](/dokumentation/bilder/baustein-merkmal-gradient-de.png "Nachbau: <tba3-merkmal-gradient>, mit Beispieldaten")

### Abweichung je Lerngruppe

Wie weit liegt jede Klasse über oder unter dem Wert der Schule? Ein Balken je Klasse um eine Nulllinie. Die Schulleitung sieht so schnell, mit welchen Klassen ein Gespräch sinnvoll ist. Gefärbt wird nach günstig und ungünstig, nicht nach Richtung: beim Anteil unter dem Mindeststandard ist ein Balken nach oben ungünstig.

*Daten:* Kompetenzstufen oder Lösungsquoten je Lerngruppe und Schule · *Bibliothek:* `<tba3-abweichung-je-gruppe>` · *Gefunden bei:* zepf (RPTU)

![Abweichung der Klassen vom Schulwert in Prozentpunkten, ein Balken je Klasse um eine Nulllinie, für Deutsch Rechtschreibung](/beispiele/bilder/originale/abweichung-je-lerngruppe.jpg "Original: zepf (RPTU), Schulleitung")

![Nachbau als <tba3-abweichung-je-gruppe>](/dokumentation/bilder/baustein-abweichung-je-gruppe-de.png "Nachbau: <tba3-abweichung-je-gruppe>, mit Beispieldaten")

### Tabelle der Teilgruppen

Die Schulen eines Bezirks oder die Klassen einer Schule als sortierbare Tabelle, die übergeordnete Ebene als feste Zeile oben, mit umschaltbarer Kennzahl (Mindeststandard erreicht, oberer Bereich, Verteilung) und Abstand zum Vergleich. Die Schulaufsicht nutzt sie als Arbeitsliste.

*Daten:* Kompetenzstufen oder Aggregationen je Schule bzw. Lerngruppe · *Bibliothek:* `<tba3-teilgruppen-tabelle>` · *Gefunden bei:* indibit

### Zwei Gruppen gespiegelt

Zwei Gruppen links und rechts einer Mittelachse, nach Kompetenzstufen oder Punkten, ähnlich einer Bevölkerungspyramide. Zeigt Unterschiede in der Form der Verteilung, nicht nur im Mittelwert.

*Daten:* Kompetenzstufen zweier Lerngruppen · *Bibliothek:* `<tba3-gruppen-pyramide>` · *Gefunden bei:* zepf (RPTU)

![Gespiegelte Kompetenzstufenverteilung: Mädchen links, Jungen rechts der Mittelachse, wie eine Bevölkerungspyramide](/beispiele/bilder/originale/gruppen-gegenueberstellung.jpg "Original: zepf (RPTU), Schulleitung")

![Nachbau als <tba3-gruppen-pyramide>](/dokumentation/bilder/baustein-gruppen-pyramide-de.png "Nachbau: <tba3-gruppen-pyramide>, mit Beispieldaten")

### Netzdiagramm der Teilkompetenzen

Mehrere Teilkompetenzen auf je einer Achse, eine Person gegen Klasse und Vergleichsgruppen. Ablesen lässt sich, ob das Profil gleichmäßig ist oder an einer Stelle einknickt.

*Daten:* Ergebnisse je Teilkompetenz und Person · *Bibliothek:* `<tba3-netzdiagramm>` · *Gefunden bei:* zepf (RPTU)

![Netzdiagramm mit sechs Achsen (Hören und Lesen je global, detailliert, selektiv): eine Schülerin gegen Klasse, Schule und Land](/beispiele/bilder/originale/netzdiagramm.jpg "Original: zepf (RPTU), Englisch, Klasse 8")

![Nachbau als <tba3-netzdiagramm>](/dokumentation/bilder/baustein-netzdiagramm-de.png "Nachbau: <tba3-netzdiagramm>, mit Beispieldaten")

### Kontextmerkmal als Ring

Ein kategoriales Merkmal der Gruppe (sozioökonomischer Status, Teilnahmequote, Geschlecht, Sprache zuhause) als Ring mit Legende; in der Mitte steht die Gesamtzahl oder die mittlere Kategorie. Ohne die Zusammensetzung der Gruppe lassen sich Ergebnisse nicht einordnen; in der Schulrückmeldung stehen deshalb vier solche Ringe nebeneinander.

*Daten:* Kovariaten je Schüler:in · *Bibliothek:* `<tba3-kontextmerkmal-ring>` · *Gefunden bei:* indibit

![Drei Ringdiagramme nebeneinander: Teilnahmequote 80 %, Geschlecht und Sprache zuhause mit Gesamtzahl 214 in der Mitte und Legende darunter.](/beispiele/bilder/originale/kontextmerkmal-ring.jpg "Original: indibit, Schulrückmeldung")

![Nachbau als <tba3-kontextmerkmal-ring>](/dokumentation/bilder/baustein-kontextmerkmal-ring-de.png "Nachbau: <tba3-kontextmerkmal-ring>, mit Beispieldaten")

### Lernverlauf als Figuren

Jede Schüler:in als eigene Figur auf einer Fläche aus Messzeitpunkt und Fähigkeit, die Kompetenzstufen als benannte Zonen statt als Zahlen. In der Messwiederholung sind es Vögel: die Flughöhe ist der Punktwert, die Art die Trainingsgruppe (Silbenmöwe, Wortfink, Textadler, nach Punktschwellen der letzten Messung), ein Schwarm je Messzeitpunkt. Eine Drittklässlerin kann diese Darstellung über sich selbst lesen.

*Daten:* Mehrere Erhebungen je Schüler:in · *Bibliothek:* `<tba3-lernverlauf-figuren>` · *Gefunden bei:* kompetenztest.de (FSU Jena)

![Lehrkraftansicht der Messwiederholung: alle Schüler:innen als Vögel über drei Messzeitpunkte (März 2025, September 2025, März 2026), Kompetenzstufen als Zonen Silben/Möwe, Wort/Fink, Text/Adler](/beispiele/bilder/originale/lernverlauf-figuren.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

![Nachbau als <tba3-lernverlauf-figuren>](/dokumentation/bilder/baustein-lernverlauf-figuren-de.png "Nachbau: <tba3-lernverlauf-figuren>, mit Beispieldaten")

## Rückmeldeelemente

Fachlich sinnvolle Gruppierungen, also das eigentliche Rückmeldeformat. Ein Element beantwortet eine Frage aus dem Kollegium und ist einzeln nachnutzbar.

### Vergleichsebenen

Dieselbe Größe auf mehreren Bezugsebenen nebeneinander: Klasse, Schule, fairer Vergleich mit strukturell ähnlichen Schulen, Bezirk, Land. Ohne Bezugsebene lässt sich ein Ergebnis nicht einordnen.

*Daten:* Dieselbe Ressource auf mehreren Ebenen · *Bibliothek:* `<tba3-kompetenzstufen-leiste>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin, zepf (RPTU)

![„Ergebnisse der Klasse in Teilbereichen“: Säulen Klassendurchschnitt gegen korrigierten Landesmittelwert für Gesamt, Leitideen, prozessbezogene Kompetenzen, Anforderungsbereiche und Kompetenzstufen, Schalter für Schuldurchschnitt](/beispiele/bilder/originale/vergleichsebenen.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

![Nachbau als <tba3-kompetenzstufen-leiste>](/dokumentation/bilder/baustein-kompetenzstufen-leiste-de.png "Nachbau: <tba3-kompetenzstufen-leiste>, mit Beispieldaten")

### Stärken und Entwicklungsbedarfe

Merkmale nach dem Abstand zur Erwartung geordnet: oben stehen die Stärken, unten die Entwicklungsbedarfe. Beides ergibt sich aus derselben Rechnung; Personen werden nicht in eine Rangfolge gebracht.

*Daten:* Aufgaben oder Merkmale gegen Referenzwert · *Bibliothek:* `<tba3-aufgaben-tabelle>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin

![„Top Aufgaben“: drei Aufgaben, die die Klasse im Vergleich zum Landesmittelwert besonders gut gelöst hat, als Podest mit Klassen- und Landeswert](/beispiele/bilder/originale/staerken-und-entwicklungsbedarfe.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

![Nachbau als <tba3-aufgaben-tabelle>](/dokumentation/bilder/baustein-aufgaben-tabelle-de.png "Nachbau: <tba3-aufgaben-tabelle>, mit Beispieldaten")

### Fördergruppen

Lernende nach Förderniveau gebündelt, von Hand nachjustierbar. Hier gibt die Rückmeldung etwas nach außen weiter: eine Gruppe mit klarem Bedarf, keinen einzelnen Ergebniswert.

*Daten:* Ergebnisse je Schüler:in plus eine Regel · *Bibliothek:* `<tba3-schueler-tabelle>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin

![Vier Förderbuckets zu einer Teilkompetenz: Intensivförderung, Förderung, Sicherung und Forderung, je mit Spanne der Lösungsquote und den zugeordneten Schüler:innen.](/beispiele/bilder/originale/foerdergruppen.jpg "Original: indibit, Klassenrückmeldung")

![Nachbau als <tba3-schueler-tabelle>](/dokumentation/bilder/baustein-schueler-tabelle-de.png "Nachbau: <tba3-schueler-tabelle>, mit Beispieldaten")

### Materialanbindung

Von einem Befund zu passendem Fördermaterial, ohne die Anwendung zu verlassen. Mit diesem Schritt geht eine Rückmeldung über die Beschreibung hinaus.

*Daten:* Merkmal oder Fördergruppe als Suchanfrage · *Bibliothek:* `<tba3-materialanbindung>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin, zepf (RPTU)

![Messzeitpunkt März 2026 mit geöffnetem Fördermaterial „Flugtraining“ für die Gruppe Text/Adler: Lesetandem, Lesepass, Textabschnitte sortieren, Lesepilot, Lesetheater und weitere](/beispiele/bilder/originale/materialanbindung.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

### Lernpfade aus Aufgabenempfehlungen

Die Lehrkraft stellt aus empfohlenen Aufgaben Lernpfade zusammen, die Schüler:innen abarbeiten und abhaken. So kommt, was eine Rückmeldung empfiehlt, als Aufgabe bei den Kindern an.

*Daten:* Aufgabenkatalog und Empfehlungen; nicht Teil der Schnittstelle (der Materialentwurf berührt es) · *Bibliothek:* `<tba3-lernpfade>` · *Gefunden bei:* ISQ Berlin

### Aufgabenbrowser

Aufgaben suchen, ansehen, sammeln und zuweisen, mit der Aufgabe selbst und nicht nur ihrer Kennung. Damit lässt sich prüfen, ob eine auffällige Lösungshäufigkeit am Können oder an der Aufgabe lag.

*Daten:* Aufgabenkatalog mit Inhalt · *Bibliothek:* `<tba3-aufgabenbrowser>` · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin

![Seite „Fördermaterialien“: Hinweis auf den Aufgabenbrowser mit Vorschaubild und Knopf „Zum Aufgabenbrowser“](/beispiele/bilder/originale/aufgabenbrowser.jpg "Original: kompetenztest.de (FSU Jena), Lernstand-Barometer Deutsch, Klasse 8")

### Einzelbericht

Die Rückmeldung an eine einzelne Person: Was konnte ich schon, wo liegt der nächste Schritt? Ohne Rangliste und ohne Note. Die Daten sind dieselben wie in der Gruppensicht, die Verantwortung ist eine andere.

*Daten:* Ergebnisse einer Schüler:in · *Bibliothek:* `<tba3-einzelbericht>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin

![Schülerbericht, Schritt „Das ist uns aufgefallen“: Balken richtig gelöst 60 % gegen falsch gelöst 40 % und eine persönliche Einordnung](/beispiele/bilder/originale/einzelbericht.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Schülerbericht, Klasse 8")

### Geführter Ablauf

Der Bericht als nummerierte Schrittfolge statt als Dashboard. Wer nicht täglich mit Testdaten arbeitet, bekommt eine Reihenfolge vorgegeben; beim Kompetenzstand Mathematik sind es sieben Schritte.

*Daten:* Dieselben Daten in fester Reihenfolge · *Bibliothek:* `<tba3-gefuehrter-ablauf>` · *Genannt von:* kompetenztest.de (FSU Jena)

![Fußleiste des Klassenberichts mit Zurück- und Weiter-Knopf und sieben Punkten für die Schritte, der zweite aktiv](/beispiele/bilder/originale/gefuehrter-ablauf.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

### Automatische Hinweise

Sätze, die aus Verteilung, Vergleich und Entwicklung erzeugt werden, abhängig von den gesetzten Filtern. Sie nehmen der Leserin das Ablesen ab, damit aber auch die Möglichkeit, die Daten anders zu lesen. Jeder Satz sollte deshalb nennen, wie er berechnet wurde.

*Daten:* Die gesetzten Filter und ihre Ergebnisse · *Bibliothek:* `<tba3-hinweise>` · *Genannt von:* kompetenztest.de (FSU Jena), indibit, ISQ Berlin, zepf (RPTU)

![Empfohlene Handlungsfelder: automatisch priorisierte Hinweiskarten mit Dringlichkeit, Begründung aus den Daten und Handlungsimpulsen.](/beispiele/bilder/originale/automatische-hinweise.jpg "Original: indibit, Schulrückmeldung")

### Auszeichnungen

Regelbasierte Hervorhebungen wie „deutlich über dem Bezirksdurchschnitt" oder „übertrifft strukturell vergleichbare Schulen". Nachvollziehbar sind sie nur, wenn die Regel offenliegt; sonst wirken sie wie eine Rangliste.

*Daten:* Vergleichswerte plus eine offengelegte Regel · *Bibliothek:* `<tba3-auszeichnungen>` · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin

![Fachkonferenz-Ansicht: je Aufgabe und Klasse ein farbiges Feld „Exzellent“, „Gut“, „Okay“, „Nicht gut“ relativ zum fairen Vergleichswert](/beispiele/bilder/originale/auszeichnungen.jpg "Original: kompetenztest.de (FSU Jena), Lernstand-Barometer Deutsch, Klasse 8")

### Fragebogenskalen neben dem Testergebnis

Selbstwirksamkeit und Unterrichtsqualität aus dem Begleitfragebogen, je Klasse als Boxplot oder gestapelter Balken und im Verlauf. Stellt neben das Testergebnis, wie die Klasse ihren Unterricht und sich selbst sieht.

*Daten:* Fragebogendaten, nicht Teil der Schnittstelle · *Bibliothek:* `<tba3-fragebogenskalen>` · *Gefunden bei:* zepf (RPTU)

![Gestapelte Balken der Selbstwirksamkeit je Klasse und Schule in vier Bewertungsstufen](/beispiele/bilder/originale/fragebogenskalen.jpg "Original: zepf (RPTU), Schulleitung")

### Standard-Erreichung

Ein Prozentwert als Schlagzeile (wie viele erreichen den Mindeststandard), darunter je Fach oder Domäne ein Balken. Die Zahl, nach der zuerst gefragt wird, steht so zusammen mit ihrer Aufschlüsselung.

*Daten:* Kompetenzstufen je Domäne · *Bibliothek:* `<tba3-standard-erreichung>` · *Gefunden bei:* indibit

![80 % Mindeststandard erreicht als große Zahl, darunter je ein Balken für Deutsch (83 %) und Französisch (76 %).](/beispiele/bilder/originale/standard-erreichung.jpg "Original: indibit, Schulrückmeldung")

![Nachbau als <tba3-standard-erreichung>](/dokumentation/bilder/baustein-standard-erreichung-de.png "Nachbau: <tba3-standard-erreichung>, mit Beispieldaten")

### Zeugnissätze

Aus den Ergebnissen formulierte Sätze zum Übernehmen und Abwandeln. Diesen Schritt geht eine Lehrkraft nach der Rückmeldung ohnehin. Es ist der einzige Baustein hier, dessen Ausgabe Text ist und kein Diagramm.

*Daten:* Kompetenzstufen je Schüler:in oder Gruppe · *Bibliothek:* `<tba3-zeugnissaetze>` · *Gefunden bei:* kompetenztest.de (FSU Jena)

![Reiter „Zeugnissätze“: Tabelle mit Schüler:in, Gesamtwert und formuliertem Zeugnissatz mit Kopierknopf](/beispiele/bilder/originale/zeugnissaetze.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

![Nachbau als <tba3-zeugnissaetze>](/dokumentation/bilder/baustein-zeugnissaetze-de.png "Nachbau: <tba3-zeugnissaetze>, mit Beispieldaten")

### Selbsteinschätzung gegen Ergebnis

Was die Schüler:in sich zutraut, neben dem, was der Test misst. Die Lücke zwischen beidem ist pädagogisch oft aufschlussreicher als das Ergebnis allein; eine Rückmeldung, die nur Testergebnisse enthält, zeigt sie nicht. Im Original wird auf fünf Stufen eingeschätzt und mit der Kompetenzstufe verglichen; eine Stufe Abstand gilt als stimmig.

*Daten:* Erhobene Selbsteinschätzung, nicht Teil der Schnittstelle · *Bibliothek:* `<tba3-selbsteinschaetzung>` · *Gefunden bei:* kompetenztest.de (FSU Jena)

![Gesprächsprotokoll der Selbsteinschätzung für Leseverstehen und Orthografie: Selbsteinschätzung und Ergebnis als Stufenleisten mit Schlüsselsymbolen, daneben „Noch zu üben“ und „Bereits geschafft“](/beispiele/bilder/originale/selbsteinschaetzung.jpg "Original: kompetenztest.de (FSU Jena), Lernstand-Barometer Deutsch, Klasse 8")

![Nachbau als <tba3-selbsteinschaetzung>](/dokumentation/bilder/baustein-selbsteinschaetzung-de.png "Nachbau: <tba3-selbsteinschaetzung>, mit Beispieldaten")

### Aufgabenvorschau

Die Aufgabe selbst in einem Überlagerungsfenster, aus der Tabelle heraus geöffnet. Ohne sie lässt sich bei einer auffälligen Lösungshäufigkeit nicht entscheiden, ob sie am Können oder an der Aufgabe lag.

*Daten:* Aufgabeninhalt, nicht nur Kennung und Statistik · *Bibliothek:* `<tba3-aufgabenvorschau>` · *Gefunden bei:* kompetenztest.de (FSU Jena), zepf (RPTU)

![Aufgeklappte Aufgabe 1.1 „Sportunterricht“: Klassenmittelwert und fairer Vergleichswert, richtige Lösung, Teilaufgabenmerkmale und Vorschaubilder von Stimulus und Aufgabe](/beispiele/bilder/originale/aufgabenvorschau.jpg "Original: kompetenztest.de (FSU Jena), Lernstand-Barometer Deutsch, Klasse 8")

## Rahmen

Was jede Rückmeldung braucht, unabhängig von Fach und Jahrgang: wer was sehen darf, wie ausgewählt wird, wie etwas festgehalten und wieder aufgerufen wird, und wie die Anwendung verständlich und bedienbar bleibt.

### Rollensichten

Kaskadierende Sichten auf dieselbe Datenlage: Schulaufsicht sieht den Bezirk, Schulleitung die Schule, Lehrkraft die Klasse und einzelne Schüler:innen, Schüler:in die eigenen Ergebnisse. Alle vier Sichten sind aus derselben Bibliothek zusammengesetzt.

*Daten:* Ebene und Rechte der angemeldeten Person · *Bibliothek:* noch keiner · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin

![Schüler:innensicht derselben Daten: „Abdul Rahman – hier ist dein Testergebnis“ mit eigenem Vogel und Flugbahn über zwei Messzeitpunkte](/beispiele/bilder/originale/rollensichten.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

### Filterleiste

Auswahl nach Ebene, Fach, Jahrgang und Datentyp. Die Auswahl sollte in der Adresszeile stehen, damit sich eine Ansicht als Link weitergeben lässt und der Zurück-Knopf wie erwartet funktioniert.

*Daten:* Das Vokabular der Schnittstelle · *Bibliothek:* noch keiner · *Genannt von:* indibit, ISQ Berlin

![Filterleiste: Auswahlliste Schulamt, darunter Knöpfe für Jahrgang (V3, V8) und Fach (Deutsch, Mathematik).](/beispiele/bilder/originale/filterleiste.jpg "Original: indibit, Schulaufsichtsrückmeldung")

### Arbeitsstand

Gesetzte Filter, Notizen und Kommentare speichern und wieder aufrufen. Eine Rückmeldung wird selten in einer Sitzung durchgearbeitet; ohne gespeicherten Arbeitsstand beginnt jede Konferenz von vorn.

*Daten:* Profil der angemeldeten Person · *Bibliothek:* noch keiner · *Genannt von:* ISQ Berlin, zepf (RPTU)

![Notizen-Schublade mit Seitenreitern, Formatierungsleiste und Knopf zum Verknüpfen mit einem Modul](/beispiele/bilder/originale/arbeitsstand.jpg "Original: zepf (RPTU), Mathematik, Klasse 3")

### Bericht ausgeben

Eine Fassung, die das Gerät verlässt, an die gesetzten Filter gebunden und, wo sinnvoll, vor dem Export bearbeitbar. In Konferenzen wird meist mit Papier gearbeitet, nicht mit einem Dashboard.

*Daten:* Der aktuelle Stand der Ansicht · *Bibliothek:* noch keiner · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin

![Seite „Berichte downloaden“: Fachbericht, Klassenbericht, Fachkonferenz und Selbsteinschätzung als PDF je Klasse, tabellarische Auswertung als HTML, ODS und CSV](/beispiele/bilder/originale/bericht-ausgeben.jpg "Original: kompetenztest.de (FSU Jena), Lernstand-Barometer Deutsch, Klasse 8")

### Erklärtexte

Tooltips, Glossar, Einführungstouren je Rolle. Unabhängig von den Daten gehalten (bei zepf in eigenen JSON-Dateien), damit sich der Text ändern lässt, ohne die Auswertung anzufassen.

*Daten:* Keine; bewusst von den Daten getrennt · *Bibliothek:* noch keiner · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin, zepf (RPTU)

![Seitenpanel „Ergebnisse im Detail – Hilfe & Bedienung“ mit Vorlese-Knopf und nummerierten Erklärungen zu Ansichten, Optionen, Merkmalen und Sortierung](/beispiele/bilder/originale/erklaertexte.jpg "Original: kompetenztest.de (FSU Jena), Kompetenzstand Mathematik: Klassenbericht, Klasse 8")

### Zweisprachigkeit

Deutsch und Englisch in derselben Anwendung. Die Leserin wählt die Sprache, und die Wahl gilt in allen Ansichten; Beispieldaten bleiben unübersetzt, weil sie im Betrieb aus der Schnittstelle kommen.

*Daten:* Keine; nur Beschriftungen, keine Ergebnisse · *Bibliothek:* noch keiner · *Genannt von:* ISQ Berlin

### Barrierefreiheit

Kontrast, Tastaturbedienung, Bedeutung nicht allein über Farbe. Der Stand unterscheidet sich: indibit prüft WCAG 2.1 AA als festen Prozessschritt (95/100), das ISQ nennt Barrierefreiheit als angestrebt und nicht verbindlich geprüft.

*Daten:* Keine; eine Eigenschaft jeder Darstellung · *Bibliothek:* noch keiner · *Genannt von:* kompetenztest.de (FSU Jena), ISQ Berlin

### Namen gegen Codes

Ein Umschalter, der Namen durch Codes ersetzt und die Ergebnisse stehen lässt. Wer eine Rückmeldung auf dem Beamer oder in einer Bildschirmfreigabe bespricht, braucht das als einen Handgriff, ohne Vorbereitung.

*Daten:* Keine; eine Entscheidung der Darstellung · *Bibliothek:* noch keiner · *Gefunden bei:* kompetenztest.de (FSU Jena)

![Umschalter „Namen / Codes“ auf „Codes“, die Vögel tragen statt Namen dreibuchstabige Codes](/beispiele/bilder/originale/pseudonymisierung.jpg "Original: kompetenztest.de (FSU Jena), Messwiederholung Deutsch, Klasse 3")

### Glossar mit Suche

Die Fachbegriffe an einer Stelle, durchsuchbar, aus jeder Ansicht erreichbar. „Kompetenzstufe", „fairer Vergleich", „Lösungshäufigkeit" sind für die Lesenden nicht selbsterklärend; ein Tooltip erklärt einen Begriff nur an der Stelle, an der er steht.

*Daten:* Keine; unabhängig von den Daten · *Bibliothek:* `<tba3-glossar>` · *Gefunden bei:* zepf (RPTU)

![Glossar mit Suchfeld und aufklappbaren Begriffen, der erste Eintrag „Kompetenzstufe (primar)“ geöffnet](/beispiele/bilder/originale/glossar-mit-suche.jpg "Original: zepf (RPTU), Mathematik, Klasse 3")

![Nachbau als <tba3-glossar>](/dokumentation/bilder/baustein-glossar-de.png "Nachbau: <tba3-glossar>, mit Beispieldaten")

### Export mit Auswahl

Vor dem Export auswählen, was hineinkommt. Ein Bericht, der alles enthält, wird kaum gelesen; erst die Auswahl macht aus der Ausgabe eine brauchbare Vorlage für die Konferenz.

*Daten:* Der aktuelle Stand der Ansicht plus eine Auswahl · *Bibliothek:* noch keiner · *Gefunden bei:* zepf (RPTU)

![Berichtsansicht mit zwei vorgemerkten Modulen auf einer Seitenvorschau und dem Knopf „Als PDF exportieren“](/beispiele/bilder/originale/export-mit-auswahl.jpg "Original: zepf (RPTU), Mathematik, Klasse 3")

## Bilanz

Der Katalog führt **47 Bausteine** in drei Schichten:
29 aus den Sachberichten, 18 aus den laufenden
Demos und ihrem Quelltext.

**Was erst die Erhebung am Artefakt gezeigt hat:**
Homogenität der Lerngruppe, Aufgabenring je Leitidee, Lösungsquote nach Merkmal, Abweichung je Lerngruppe, Tabelle der Teilgruppen, Zwei Gruppen gespiegelt, Netzdiagramm der Teilkompetenzen, Lernpfade aus Aufgabenempfehlungen, Fragebogenskalen neben dem Testergebnis, Kontextmerkmal als Ring, Lernverlauf als Figuren, Standard-Erreichung, Zeugnissätze, Selbsteinschätzung gegen Ergebnis, Aufgabenvorschau, Namen gegen Codes, Glossar mit Suche, Export mit Auswahl. Keiner davon steht in einem
Sachbericht. Wer nur die Berichte liest, übersieht also einen Teil dessen, was
gebaut wurde.

**Was mindestens drei der vier Einrichtungen unabhängig voneinander gebaut haben:**
Verteilung über die Kompetenzstufen, Lösungshäufigkeit je Aufgabe, Verlauf über Messzeitpunkte, Tabelle je Person, Vergleichsebenen, Stärken und Entwicklungsbedarfe, Fördergruppen, Materialanbindung, Einzelbericht, Automatische Hinweise, Erklärtexte. Diese Bausteine sind ein guter
Ausgangspunkt für eine neue Rückmeldung.

**Was noch kein Baustein in `@tba3/bausteine` ist** (9 Einträge):
Rollensichten, Filterleiste, Arbeitsstand, Bericht ausgeben, Erklärtexte, Zweisprachigkeit, Barrierefreiheit, Namen gegen Codes, Export mit Auswahl. Das sind Eigenschaften der
ganzen Anwendung, keine einzelne Anzeige; sie gehören deshalb nicht in eine
Bibliothek von Darstellungen. Die Erkenntnisse aus den Rückmeldungen
beschreiben sie im Abschnitt „Was für die ganze Anwendung gilt“.

**Was die Bibliothek führt, ohne dass ein Sachbericht es nennt**
(2 Einträge): Erwartung gegen Ergebnis, Mittelwert mit Unsicherheit.
Die Berichte beschreiben, was die Gruppen gefordert haben, und nicht jede
Anzeige. Für diese Einträge fehlt deshalb ein Beleg aus den Berichten.
