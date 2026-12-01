# TBA3-Bausteine: Eigenschaften und Beispiele

<!-- Erzeugt von tools/skill.mjs aus packages/bausteine — nicht von Hand ändern, `npm run skill:update`. -->

Laden: `import { registrieren } from 'https://tba3.softwarehub.schule/bausteine/webcomponents/index.js'; registrieren();`

Daten als Eigenschaft setzen (`el.rows = […]`), nicht als Attribut. Einfache Texte
(`title`, `domain` …) gehen auch als Attribut. Mehrere Zuweisungen zeichnen einmal.
Ereignisse kommen als `CustomEvent` mit den Angaben in `detail`.

## `<tba3-kompetenzstufen-leiste>` — Kompetenzstufen-Leiste

- Daten aus: `/groups/{id}/competence-levels`
- Ereignisse: `stufe-gewaehlt`, `stufe-betreten`, `stufe-verlassen`

Eigenschaften mit Vorgabe:

```json
{
  "rows": [],
  "title": "",
  "domain": ""
}
```

Beispiel (Listen gekürzt — `rows`: 3 von 4):

```json
{
  "title": "3a Deutsch",
  "domain": "Leseverstehen",
  "rows": [
    {"label":"3a Deutsch","total":25,"levels":[{"nameShort":"I","pct":8},{"nameShort":"II","pct":22},{"nameShort":"III","pct":34},{"nameShort":"IV","pct":24},{"nameShort":"V","pct":12}]},
    {"label":"Schule","total":78,"levels":[{"nameShort":"I","pct":10},{"nameShort":"II","pct":24},{"nameShort":"III","pct":33},{"nameShort":"IV","pct":22},{"nameShort":"V","pct":11}]},
    {"label":"Fairer Vergleich","total":480,"fair":true,"levels":[{"nameShort":"I","pct":11},{"nameShort":"II","pct":23},{"nameShort":"III","pct":34},{"nameShort":"IV","pct":22},{"nameShort":"V","pct":10}]}
  ]
}
```

## `<tba3-aufgaben-tabelle>` — Aufgaben-Tabelle

- Daten aus: `/groups/{id}/items`
- Ereignisse: `sortiert`, `aufgabe-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "items": [],
  "title": "",
  "sortierung": "position",
  "richtung": "auf"
}
```

Beispiel (Listen gekürzt — `items`: 3 von 6):

```json
{
  "title": "Aufgaben der Lerngruppe",
  "items": [
    {"label":"LE-026","exercise":"Geheimsache","level":"II","actual":41,"expected":63},
    {"label":"LE-027","exercise":"Der Ausflug","level":"IV","actual":88,"expected":72},
    {"label":"LE-028","exercise":"Brief an Mia","level":"III","actual":60,"expected":58}
  ]
}
```

## `<tba3-mittelwert-vergleich>` — Mittelwert-Vergleich

- Daten aus: `/groups, /schools, /states (items)`
- Ereignisse: `zeile-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "rows": [],
  "title": "",
  "domain": "",
  "xLabel": "Mittlere Lösungsquote"
}
```

Beispiel (Listen gekürzt — `rows`: 3 von 4):

```json
{
  "title": "Mittlere Lösungsquote im Vergleich",
  "domain": "Leseverstehen",
  "rows": [
    {"label":"3a Deutsch","mean":62,"ciLow":55,"ciHigh":69,"n":25},
    {"label":"Schule","mean":60,"ciLow":56,"ciHigh":64,"n":78},
    {"label":"Fairer Vergleich","mean":58,"ciLow":56,"ciHigh":60,"fair":true,"n":480}
  ]
}
```

## `<tba3-erwartet-tatsaechlich>` — Erwartete und tatsächliche Lösungsquote

- Daten aus: `/groups/{id}/items`
- Ereignisse: `aufgabe-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "items": [],
  "title": "",
  "domain": "",
  "schwelle": 7
}
```

Beispiel (Listen gekürzt — `items`: 3 von 5):

```json
{
  "title": "Erwartete und tatsächliche Lösungsquote",
  "domain": "3a Deutsch",
  "items": [
    {"label":"LE-026","level":"II","actual":41,"expected":63},
    {"label":"LE-027","level":"IV","actual":88,"expected":72},
    {"label":"LE-028","level":"III","actual":60,"expected":58}
  ]
}
```

## `<tba3-perzentilbaender>` — Perzentilbänder

- Daten aus: `/groups/{id}/aggregations`
- Ereignisse: `bereich-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "items": [],
  "title": "",
  "markerLabel": "einzelne Schüler:in",
  "bandLabel": "mittlerer Bereich",
  "xAxisLabel": "Lösungsquote (%)"
}
```

Beispiel (Listen gekürzt — `items`: 3 von 4):

```json
{
  "title": "Teilbereiche der Lerngruppe",
  "items": [
    {"label":"Lesen","bandLeft":35,"bandRight":70,"studentScore":52},
    {"label":"Zuhören","bandLeft":40,"bandRight":75,"studentScore":61},
    {"label":"Orthografie","bandLeft":30,"bandRight":65,"studentScore":null}
  ]
}
```

## `<tba3-schueler-tabelle>` — Schüler-Tabelle

- Daten aus: `/groups/{id}/items?type=students`
- Ereignisse: `sortiert`, `schueler-gewaehlt`, `auswahl-geaendert`

Eigenschaften mit Vorgabe:

```json
{
  "rows": [],
  "domains": [
    {"key":"total","label":"Insgesamt"},
    {"key":"reading","label":"Lesen"},
    {"key":"listening","label":"Zuhören"}
  ],
  "title": "",
  "sortierung": "total",
  "richtung": "ab",
  "auswahl": [],
  "auswaehlbar": true
}
```

Beispiel (Listen gekürzt — `rows`: 3 von 5):

```json
{
  "title": "Lösungen je Schüler:in",
  "domains": [
    {"key":"total","label":"Insgesamt"},
    {"key":"reading","label":"Lesen"},
    {"key":"listening","label":"Zuhören"}
  ],
  "rows": [
    {"id":"s1","name":"Anna B.","gender":"f","domains":{"total":{"pctCorrect":78,"pctOmitted":2,"pctIncorrect":20},"reading":{"pctCorrect":84,"pctOmitted":0,"pctIncorrect":16},"listening":{"pctCorrect":72,"pctOmitted":4,"pctIncorrect":24}}},
    {"id":"s2","name":"Ben C.","gender":"m","domains":{"total":{"pctCorrect":61,"pctOmitted":7,"pctIncorrect":32},"reading":{"pctCorrect":66,"pctOmitted":4,"pctIncorrect":30},"listening":{"pctCorrect":56,"pctOmitted":10,"pctIncorrect":34}}},
    {"id":"s3","name":"Cem D.","gender":"m","domains":{"total":{"pctCorrect":44,"pctOmitted":14,"pctIncorrect":42},"reading":{"pctCorrect":48,"pctOmitted":12,"pctIncorrect":40},"listening":{"pctCorrect":40,"pctOmitted":16,"pctIncorrect":44}}}
  ]
}
```

## `<tba3-uebersichtskarten>` — Übersichtskarten

- Daten aus: `/groups/{id}/aggregations`
- Ereignisse: `karte-gewaehlt`, `karte-geoeffnet`

Eigenschaften mit Vorgabe:

```json
{
  "karten": [],
  "title": "",
  "geoeffnet": [],
  "spalten": 3
}
```

Beispiel:

```json
{
  "title": "Kompetenzübersicht 3a Deutsch",
  "karten": [
    {"id":"verteilung","label":"Kompetenzstufen","wert":25,"einheit":"","anteile":[{"label":"I","wert":2,"farbe":"#ef4444"},{"label":"II","wert":5,"farbe":"#f97316"},{"label":"III","wert":9,"farbe":"#eab308"},{"label":"IV","wert":6,"farbe":"#22c55e"},{"label":"V","wert":3,"farbe":"#15803d"}],"details":[{"label":"I · Unter Mindeststandard","wert":2},{"label":"II · Mindeststandard","wert":5},{"label":"III · Regelstandard","wert":9},{"label":"IV · Regelstandard plus","wert":6},{"label":"V · Optimalstandard","wert":3}]},
    {"id":"ab-mindest","label":"Mindeststandard und darüber","wert":92,"einheit":"%","anteile":[{"label":"erreicht","wert":23,"farbe":"#16a34a"},{"label":"nicht erreicht","wert":2,"farbe":"#94a3b8"}],"details":[{"label":"Schüler:innen","wert":23}]},
    {"id":"unter-mindest","label":"Unter Mindeststandard","wert":8,"einheit":"%","anteile":[{"label":"betroffen","wert":2,"farbe":"#dc2626"},{"label":"übrige","wert":23,"farbe":"#94a3b8"}],"details":[{"label":"Schüler:innen","wert":2}]}
  ]
}
```

## `<tba3-streudiagramm>` — Streudiagramm der Schüler:innen

- Daten aus: `/groups/{id}/items?type=students`
- Ereignisse: `punkt-gewaehlt`, `punkt-betreten`, `punkt-verlassen`, `auswahl-geaendert`

Eigenschaften mit Vorgabe:

```json
{
  "punkte": [],
  "title": "",
  "xTitel": "Kompetenzstufe",
  "yTitel": "Lösungsquote (%)",
  "stufen": [
    "I",
    "II",
    "III",
    "IV",
    "V"
  ],
  "mittelwert": null,
  "xSkala": "stufen",
  "schwellenX": [],
  "schwellenY": [],
  "auswahlRahmen": false,
  "auswahl": []
}
```

Beispiel (Listen gekürzt — `punkte`: 3 von 6):

```json
{
  "title": "Schüler:innen nach Stufe und Lösungsquote",
  "mittelwert": 62,
  "punkte": [
    {"id":"s1","name":"Anna B.","x":4.2,"y":78,"details":[{"label":"Lesen","wert":84},{"label":"Zuhören","wert":72}]},
    {"id":"s2","name":"Ben C.","x":3.1,"y":61,"details":[{"label":"Lesen","wert":66},{"label":"Zuhören","wert":56}]},
    {"id":"s3","name":"Cem D.","x":2.4,"y":44,"details":[{"label":"Lesen","wert":48},{"label":"Zuhören","wert":40}]}
  ]
}
```

## `<tba3-bista-verteilung>` — BISTA-Verteilung

- Daten aus: `/groups/{id}/aggregations`
- Ereignisse: `schueler-gewaehlt`, `zone-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "schueler": [],
  "title": "",
  "punkteMax": 565,
  "punkteMin": 300,
  "zonen": [
    {"id":"ks1","label":"KS I","von":0,"bis":430},
    {"id":"ks2","label":"KS II","von":430,"bis":500},
    {"id":"ks3","label":"KS III","von":500,"bis":565}
  ],
  "mittelwert": null
}
```

Beispiel (Listen gekürzt — `schueler`: 3 von 7):

```json
{
  "title": "BISTA-Punkte der 3a Deutsch",
  "mittelwert": 468,
  "schueler": [
    {"id":"s1","name":"Anna B.","punkte":512},
    {"id":"s2","name":"Ben C.","punkte":470},
    {"id":"s3","name":"Cem D.","punkte":421}
  ]
}
```

## `<tba3-lernstands-verlauf>` — Lernstands-Verlauf

- Daten aus: `/groups/{id}/aggregations`
- Ereignisse: `zeitpunkt-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "punkte": [],
  "vergleich": [],
  "title": "",
  "vergleichLabel": "fairer Vergleich",
  "yTitel": "Lösungsquote (%)",
  "yMin": 0,
  "yMax": 100
}
```

Beispiel:

```json
{
  "title": "Lernstand über drei Erhebungen",
  "punkte": [
    {"label":"Herbst","mean":54,"ciLow":47,"ciHigh":61,"n":25},
    {"label":"Winter","mean":61,"ciLow":55,"ciHigh":67,"n":25},
    {"label":"Frühjahr","mean":66,"ciLow":60,"ciHigh":72,"n":24}
  ],
  "vergleich": [
    {"mean":52},
    {"mean":56},
    {"mean":59}
  ]
}
```

## `<tba3-aufgaben-heatmap>` — Aufgaben-Heatmap

- Daten aus: `/groups/{id}/items`
- Ereignisse: `zelle-gewaehlt`, `auswahl-geaendert`

Eigenschaften mit Vorgabe:

```json
{
  "zeilen": [],
  "spalten": [],
  "werte": [],
  "title": "",
  "spanne": 20,
  "skala": "abweichung",
  "auswaehlbar": false,
  "auswahl": [],
  "sortierung": null,
  "nachMerkmal": false
}
```

Beispiel (Listen gekürzt — `zeilen`: 3 von 4, `werte`: 3 von 11):

```json
{
  "title": "Aufgaben über die Lerngruppen",
  "zeilen": [
    {"id":"le-026","label":"LE-026"},
    {"id":"le-027","label":"LE-027"},
    {"id":"le-028","label":"LE-028"}
  ],
  "spalten": [
    {"id":"3a","label":"3a"},
    {"id":"3b","label":"3b"},
    {"id":"3c","label":"3c"}
  ],
  "werte": [
    {"zeile":"le-026","spalte":"3a","wert":41,"erwartet":63},
    {"zeile":"le-026","spalte":"3b","wert":66,"erwartet":63},
    {"zeile":"le-026","spalte":"3c","wert":59,"erwartet":63}
  ]
}
```

## `<tba3-kennzahl-kachel>` — Kennzahl-Kachel

- Daten aus: `/groups/{id}/aggregations`
- Ereignisse: `kachel-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "label": "",
  "wert": null,
  "einheit": "%",
  "vergleich": null,
  "vergleichLabel": "fairer Vergleich",
  "verlauf": [],
  "schwelle": 5,
  "hinweis": "",
  "min": 0,
  "max": 100
}
```

Beispiel (Listen gekürzt — `verlauf`: 3 von 4):

```json
{
  "label": "Mittlere Lösungsquote",
  "wert": 62,
  "einheit": "%",
  "vergleich": 58,
  "verlauf": [
    54,
    57,
    59
  ],
  "hinweis": "25 Schüler:innen · Leseverstehen"
}
```

## `<tba3-kontextmerkmal-ring>` — Kontextmerkmal als Ring

- Daten aus: `/groups/{id}/items?type=students`
- Ereignisse: `segment-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "label": "",
  "segmente": [],
  "mitte": "",
  "mitteLabel": "",
  "geordnet": false
}
```

Beispiel:

```json
{
  "label": "Sprache zuhause",
  "segmente": [
    {"label":"Deutsch","wert":17,"farbe":"#2563eb"},
    {"label":"andere","wert":8,"farbe":"#eab308"}
  ]
}
```

## `<tba3-standard-erreichung>` — Standard-Erreichung

- Daten aus: `/groups/{id}/competence-levels`
- Ereignisse: `zeile-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "label": "Mindeststandard erreicht",
  "zeilen": [],
  "einheit": "%",
  "schwelle": 10,
  "wert": null,
  "hinweis": ""
}
```

Beispiel:

```json
{
  "label": "Mindeststandard erreicht",
  "zeilen": [
    {"label":"Lesen","wert":84,"gesamt":25},
    {"label":"Zuhören","wert":76,"gesamt":25},
    {"label":"Orthografie","wert":62,"gesamt":25}
  ]
}
```

## `<tba3-zeugnissaetze>` — Zeugnissätze

- Daten aus: `/groups/{id}/competence-levels`
- Ereignisse: `satz-kopiert`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "saetze": [],
  "werte": {},
  "leerHinweis": "Zu dieser Auswahl gibt es keinen Satz."
}
```

Beispiel:

```json
{
  "titel": "Vorschläge für das Zeugnis",
  "werte": {"name":"Anna B.","stufe":"IV","domaene":"Leseverstehen","quote":"78"},
  "saetze": [
    {"id":"stufe","stufe":"IV","vorlage":"{name} erreicht im {domaene} die Kompetenzstufe {stufe} und liegt damit über dem Regelstandard.","grundlage":"Kompetenzstufe {stufe}, Lösungsquote {quote} %"},
    {"id":"arbeit","vorlage":"{name} erschließt sich auch längere Texte selbstständig.","grundlage":"Lösungsquote {quote} % im {domaene}"}
  ]
}
```

## `<tba3-lernverlauf-figuren>` — Lernverlauf als Figuren

- Daten aus: `mehrere Erhebungen je Schüler:in`
- Ereignisse: `person-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "zeitpunkte": [],
  "zonen": [],
  "personen": [],
  "title": "",
  "yTitel": "",
  "min": 0,
  "max": 100,
  "linien": true
}
```

Beispiel (Listen gekürzt — `zonen`: 3 von 4, `personen`: 3 von 4):

```json
{
  "title": "Lesegeschwindigkeit über drei Erhebungen",
  "yTitel": "Lesegeschwindigkeit",
  "zeitpunkte": [
    {"id":"m25","label":"2025 März"},
    {"id":"h25","label":"2025 Herbst"},
    {"id":"m26","label":"2026 März"}
  ],
  "zonen": [
    {"label":"Silbe","von":0,"bis":35},
    {"label":"Wort","von":35,"bis":60},
    {"label":"Fink","von":60,"bis":80}
  ],
  "personen": [
    {"id":"s1","name":"Anna B.","werte":[{"zeitpunkt":"m25","wert":41},{"zeitpunkt":"h25","wert":58},{"zeitpunkt":"m26","wert":74}]},
    {"id":"s2","name":"Ben C.","werte":[{"zeitpunkt":"m25","wert":66},{"zeitpunkt":"h25","wert":71},{"zeitpunkt":"m26","wert":84}]},
    {"id":"s3","name":"Cem D.","werte":[{"zeitpunkt":"m25","wert":28},{"zeitpunkt":"h25","wert":33},{"zeitpunkt":"m26","wert":46}]}
  ]
}
```

## `<tba3-selbsteinschaetzung>` — Selbsteinschätzung gegen Ergebnis

- Daten aus: `erhobene Selbsteinschätzung, nicht Teil der Schnittstelle`
- Ereignisse: `zeile-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "zeilen": [],
  "title": "",
  "selbstLabel": "Selbsteinschätzung",
  "gemessenLabel": "Gemessen",
  "schwelle": 15,
  "xTitel": "Anteil (%)",
  "stufen": null,
  "toleranz": 1
}
```

Beispiel (Listen gekürzt — `zeilen`: 3 von 4):

```json
{
  "title": "Selbsteinschätzung und Ergebnis",
  "zeilen": [
    {"label":"Lesen","selbst":82,"gemessen":61},
    {"label":"Zuhören","selbst":60,"gemessen":64},
    {"label":"Orthografie","selbst":45,"gemessen":72}
  ]
}
```

## `<tba3-glossar>` — Glossar mit Suche

- Daten aus: `keine — datenunabhängig gehalten`
- Ereignisse: `suche-geaendert`, `begriff-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "eintraege": [],
  "suche": "",
  "title": "",
  "platzhalter": "Begriff suchen …",
  "leerHinweis": "Kein Eintrag passt zu dieser Suche."
}
```

Beispiel (Listen gekürzt — `eintraege`: 3 von 5):

```json
{
  "title": "Begriffe dieser Rückmeldung",
  "eintraege": [
    {"id":"ks","begriff":"Kompetenzstufe","erklaerung":"Fünf Stufen von I bis V. Stufe I liegt unter dem Mindeststandard, ab II gilt er als erreicht."},
    {"id":"fv","begriff":"Fairer Vergleich","erklaerung":"Der Vergleich mit Schulen ähnlicher sozialer Zusammensetzung statt mit allen.","auch":["Standorttyp","STYPS"]},
    {"id":"lh","begriff":"Lösungshäufigkeit","erklaerung":"Der Anteil der Lernenden, die eine Aufgabe richtig gelöst haben."}
  ]
}
```

## `<tba3-merkmal-gradient>` — Lösungsquote nach Merkmal

- Daten aus: `/groups/{id}/aggregations?aggregation=gender`
- Ereignisse: `auspraegung-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "merkmal": "",
  "auspraegungen": [],
  "reihen": [],
  "min": 0,
  "max": 100,
  "einheit": "%"
}
```

Beispiel:

```json
{
  "titel": "Lösungsquote nach Geschlecht",
  "merkmal": "Geschlecht",
  "auspraegungen": [
    {"id":"f","label":"weiblich"},
    {"id":"m","label":"männlich"}
  ],
  "reihen": [
    {"id":"klasse","label":"3a","werte":{"f":64,"m":57},"n":{"f":13,"m":12}},
    {"id":"schule","label":"Schule","werte":{"f":60,"m":56}},
    {"id":"land","label":"Land","werte":{"f":58,"m":54}}
  ]
}
```

## `<tba3-abweichung-je-gruppe>` — Abweichung je Lerngruppe

- Daten aus: `/groups/{id}/competence-levels · /schools/{id}/competence-levels`
- Ereignisse: `gruppe-gewaehlt`, `kennzahl-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "bezug": {"label":"Schule","wert":null},
  "gruppen": [],
  "einheit": "%",
  "schwelle": 5,
  "richtung": "hoeher-besser",
  "kennzahlen": [],
  "kennzahl": null
}
```

Beispiel:

```json
{
  "titel": "Anteil ab Regelstandard",
  "bezug": {"label":"Schule","wert":58},
  "gruppen": [
    {"id":"3a","label":"3a Deutsch","wert":64,"n":25},
    {"id":"3b","label":"3b Deutsch","wert":55,"n":24},
    {"id":"3c","label":"3c Deutsch","wert":47,"n":26}
  ]
}
```

## `<tba3-gruppen-pyramide>` — Zwei Gruppen gespiegelt

- Daten aus: `/groups/{id}/competence-levels`
- Ereignisse: `stufe-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "links": {"label":"","stufen":[]},
  "rechts": {"label":"","stufen":[]},
  "stufen": [
    "I",
    "II",
    "III",
    "IV",
    "V"
  ]
}
```

Beispiel:

```json
{
  "titel": "Kompetenzstufen im Vergleich",
  "links": {"label":"3a Deutsch","stufen":[{"stufe":"I","anteil":8},{"stufe":"II","anteil":22},{"stufe":"III","anteil":34},{"stufe":"IV","anteil":24},{"stufe":"V","anteil":12}]},
  "rechts": {"label":"3b Deutsch","stufen":[{"stufe":"I","anteil":16},{"stufe":"II","anteil":28},{"stufe":"III","anteil":30},{"stufe":"IV","anteil":18},{"stufe":"V","anteil":8}]}
}
```

## `<tba3-netzdiagramm>` — Netzdiagramm der Teilkompetenzen

- Daten aus: `/groups/{id}/items?type=students`
- Ereignisse: `reihe-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "achsen": [],
  "reihen": [],
  "max": 100,
  "ringe": [
    25,
    50,
    75,
    100
  ],
  "einheit": "%"
}
```

Beispiel (Listen gekürzt — `achsen`: 3 von 4):

```json
{
  "titel": "Profil über die Kompetenzbereiche",
  "achsen": [
    {"id":"sz","label":"Sprechen, Zuhören"},
    {"id":"sc","label":"Schreiben"},
    {"id":"le","label":"Lesen"}
  ],
  "reihen": [
    {"id":"person","label":"Anna","werte":{"sz":72,"sc":58,"le":81,"sp":49}},
    {"id":"klasse","label":"3a","werte":{"sz":63,"sc":55,"le":66,"sp":52}},
    {"id":"land","label":"Land","werte":{"sz":60,"sc":57,"le":62,"sp":55}}
  ]
}
```

## `<tba3-homogenitaet>` — Homogenität der Lerngruppe

- Daten aus: `/groups/{id}/aggregations`
- Ereignisse: `gruppe-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "gruppen": [],
  "maximum": 25
}
```

Beispiel (Listen gekürzt — `gruppen`: 3 von 4):

```json
{
  "titel": "Wie unterschiedlich sind die Ergebnisse?",
  "gruppen": [
    {"id":"3a","label":"3a Deutsch","streuung":13.8,"n":25},
    {"id":"3b","label":"3b Deutsch","streuung":21.5,"n":24},
    {"id":"3c","label":"3c Deutsch","streuung":9.6,"n":26}
  ]
}
```

## `<tba3-aufgabenring>` — Aufgabenring je Leitidee

- Daten aus: `/groups/{id}/items`
- Ereignisse: `aufgabe-gewaehlt`, `ring-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "ringe": [],
  "schwelle": 20,
  "hoechstens": 5,
  "spanne": 20
}
```

Beispiel:

```json
{
  "titel": "Aufgaben je Leitidee",
  "ringe": [
    {"id":"le","label":"Lesen","aufgaben":[{"id":"1.1","label":"1.1","wert":84,"erwartet":63},{"id":"1.2","label":"1.2","wert":64,"erwartet":75},{"id":"1.5","label":"1.5","wert":32,"erwartet":51},{"id":"2.5","label":"2.5","wert":77,"erwartet":59},{"id":"3.3","label":"3.3","wert":68,"erwartet":39},{"id":"3.4","label":"3.4","wert":32,"erwartet":31}]},
    {"id":"ho","label":"Zuhören","aufgaben":[{"id":"1.1","label":"1.1","wert":68,"erwartet":84},{"id":"2.7","label":"2.7","wert":41,"erwartet":61},{"id":"3.1","label":"3.1","wert":64,"erwartet":59},{"id":"3.8","label":"3.8","wert":64,"erwartet":38}]}
  ]
}
```

## `<tba3-hinweise>` — Hinweise nach offengelegten Regeln

- Daten aus: `Kennzahlen aus /competence-levels oder /aggregations, Regeln von außen`
- Ereignisse: `hinweis-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "kennzahlen": {},
  "regeln": [],
  "alleZeigen": false
}
```

Beispiel:

```json
{
  "titel": "Hinweise zur 3b",
  "kennzahlen": {"unterMindest":41,"schuleUnterMindest":17,"abRegel":41,"zuhoerenUnter":50},
  "regeln": [
    {"id":"mindest","kennzahl":"unterMindest","bezug":"schuleUnterMindest","vergleich":">=","wert":5,"prioritaet":"hoch","text":"Lesen: {unterMindest} % unter dem Mindeststandard, {abstand} Punkte mehr als die Schule.","impuls":"Welche Kinder brauchen zuerst Leseförderung?"},
    {"id":"zuhoeren","kennzahl":"zuhoerenUnter","vergleich":">=","wert":30,"prioritaet":"hoch","text":"Zuhören: die Hälfte der Klasse ({zuhoerenUnter} %) unter dem Mindeststandard."},
    {"id":"regel","kennzahl":"abRegel","vergleich":"<","wert":50,"prioritaet":"mittel","text":"Weniger als die Hälfte erreicht im Lesen den Regelstandard ({abRegel} %)."}
  ]
}
```

## `<tba3-teilgruppen-tabelle>` — Tabelle der Teilgruppen

- Daten aus: `/schools/{id}/competence-levels?type=group · /states/{id}/competence-levels?type=school`
- Ereignisse: `gruppe-gewaehlt`, `sortiert`, `kennzahl-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "kennzahlen": [],
  "kennzahl": null,
  "oben": [],
  "gruppen": [],
  "vergleich": null,
  "sortierung": "wert",
  "richtung": "ab",
  "schwelle": 5
}
```

Beispiel:

```json
{
  "titel": "Klassen der Schule",
  "kennzahlen": [
    {"id":"ab3","label":"Anteil ab Regelstandard"},
    {"id":"unter","label":"Anteil unter Mindeststandard","richtung":"niedriger-besser"}
  ],
  "oben": [
    {"id":"schule","label":"Schule","n":71,"werte":{"ab3":68,"unter":17}}
  ],
  "gruppen": [
    {"id":"3a","label":"3a Deutsch","n":25,"werte":{"ab3":64,"unter":12}},
    {"id":"3b","label":"3b Deutsch","n":22,"werte":{"ab3":41,"unter":41}},
    {"id":"3c","label":"3c Deutsch","n":24,"werte":{"ab3":96,"unter":0}}
  ]
}
```

## `<tba3-lernpfade>` — Lernpfade aus Aufgabenempfehlungen

- Daten aus: `Aufgabenkatalog und Empfehlungen, nicht Teil der Schnittstelle`
- Ereignisse: `schritt-erledigt`, `pfad-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "pfade": [],
  "ansicht": "lehrkraft"
}
```

Beispiel:

```json
{
  "titel": "Lernpfade der 3b",
  "pfade": [
    {"id":"lesen-2","titel":"Genau lesen","fuer":"Stufe II, Leseverstehen","schritte":[{"id":"a","titel":"Geheimsache 1","art":"Aufgabe","erledigt":true},{"id":"b","titel":"Geheimsache 2","art":"Aufgabe","erledigt":true},{"id":"c","titel":"Fragen an den Text stellen","art":"Übung"}]},
    {"id":"hoeren-1","titel":"Gut zuhören","fuer":"Stufe I, Zuhören","schritte":[{"id":"a","titel":"Das kranke Kaninchen","art":"Hörtext"},{"id":"b","titel":"Nacherzählen","art":"Übung"}]}
  ]
}
```

## `<tba3-materialanbindung>` — Materialanbindung

- Daten aus: `/materials (Entwurf), Anfrage aus Fach, Stufe und Bereich`
- Ereignisse: `material-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "befund": "",
  "anfrage": {},
  "materialien": [],
  "hoechstens": 6
}
```

Beispiel (Listen gekürzt — `materialien`: 3 von 4):

```json
{
  "titel": "Fördermaterial zum Befund",
  "befund": "6 Kinder der 3b auf Stufe I im Leseverstehen",
  "anfrage": {"fach":"Deutsch","stufe":"I","bereich":"Lesen"},
  "materialien": [
    {"id":"m1","titel":"Lesespur: Der verlorene Schlüssel","art":"Arbeitsblatt","fach":"Deutsch","stufen":["I","II"],"bereiche":["Lesen"]},
    {"id":"m2","titel":"Hörspiel mit Fragen","art":"Audio","fach":"Deutsch","stufen":["I"],"bereiche":["Zuhören"]},
    {"id":"m3","titel":"Rechenstrategien sichern","art":"Übung","fach":"Mathematik","stufen":["I","II"],"bereiche":["Zahl"]}
  ]
}
```

## `<tba3-auszeichnungen>` — Auszeichnungen nach offengelegter Regel

- Daten aus: `Kennzahlen aus /aggregations oder /competence-levels, Regeln von außen`
- Ereignisse: `auszeichnung-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "kennzahlen": {},
  "regeln": []
}
```

Beispiel:

```json
{
  "titel": "Was besonders gelungen ist",
  "kennzahlen": {"regel":64,"schule":58,"optimal":18},
  "regeln": [
    {"id":"regel","kennzahl":"regel","bezug":"schule","vergleich":">=","wert":5,"text":"{abstand} Prozentpunkte mehr ab Regelstandard als die Schule"},
    {"id":"optimal","kennzahl":"optimal","vergleich":">=","wert":15,"text":"{optimal} % erreichen den Optimalstandard"}
  ]
}
```

## `<tba3-einzelbericht>` — Einzelbericht

- Daten aus: `/groups/{id}/items je Schüler:in, Stufen aus /competence-levels`
- Ereignisse: `bereich-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "name": "",
  "stufen": [
    "I",
    "II",
    "III",
    "IV",
    "V"
  ],
  "bereiche": []
}
```

Beispiel:

```json
{
  "name": "Anna",
  "bereiche": [
    {"id":"le","label":"Lesen","stufe":"III","gekonnt":["Informationen im Text finden"],"naechsterSchritt":"Aus mehreren Stellen einen Schluss ziehen"},
    {"id":"zh","label":"Zuhören","stufe":"II","gekonnt":["Einzelheiten aus einem Hörtext wiedergeben"],"naechsterSchritt":"Den Kern einer Geschichte nacherzählen"}
  ]
}
```

## `<tba3-gefuehrter-ablauf>` — Geführter Ablauf

- Daten aus: `keine eigenen Daten, ordnet andere Bausteine in Schritte`
- Ereignisse: `schritt-gewechselt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "schritte": [],
  "aktiv": 0
}
```

Beispiel (Listen gekürzt — `schritte`: 3 von 4):

```json
{
  "titel": "Der Bericht in Schritten",
  "schritte": [
    {"id":"ueberblick","titel":"Überblick","text":"Wo steht die Lerngruppe insgesamt?"},
    {"id":"stufen","titel":"Kompetenzstufen","text":"Wie verteilen sich die Kinder auf die Stufen?"},
    {"id":"aufgaben","titel":"Auffällige Aufgaben","text":"Welche Aufgaben fielen leichter oder schwerer als erwartet?"}
  ]
}
```

## `<tba3-gebietskarte>` — Gebietskarte

- Daten aus: `Werte je Schule aus /schools/{id}/…, Ortsangaben von außen (nicht in der Schnittstelle)`
- Ereignisse: `schule-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "schulen": [],
  "kennzahl": "",
  "richtung": "hoeher-besser"
}
```

Beispiel (Listen gekürzt — `schulen`: 3 von 5):

```json
{
  "titel": "Schulen im Bezirk",
  "kennzahl": "Mindeststandard erreicht (%)",
  "schulen": [
    {"id":"gs1","name":"Grundschule am Park","lat":52.552,"lon":13.401,"wert":85},
    {"id":"gs2","name":"Grundschule Süd","lat":52.448,"lon":13.382,"wert":69},
    {"id":"gs3","name":"Lindenschule","lat":52.511,"lon":13.455,"wert":77}
  ]
}
```

## `<tba3-fragebogenskalen>` — Fragebogenskalen neben dem Testergebnis

- Daten aus: `Fragebogendaten von außen (nicht Teil der Schnittstelle)`
- Ereignisse: `skala-gewaehlt`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "antworten": {"min":1,"max":4,"unten":"","oben":""},
  "skalen": [],
  "gruppen": []
}
```

Beispiel:

```json
{
  "titel": "Begleitfragebogen (Beispielwerte)",
  "antworten": {"min":1,"max":4,"unten":"trifft nicht zu","oben":"trifft zu"},
  "skalen": [
    {"id":"sw","label":"Selbstwirksamkeit"},
    {"id":"uq","label":"Unterrichtsqualität"}
  ],
  "gruppen": [
    {"id":"3a","label":"3a","werte":{"sw":{"min":1.6,"q1":2.6,"median":3.1,"q3":3.5,"max":4},"uq":{"min":2,"q1":2.9,"median":3.3,"q3":3.7,"max":4}}},
    {"id":"3b","label":"3b","werte":{"sw":{"min":1.2,"q1":2.2,"median":2.7,"q3":3.2,"max":3.9},"uq":{"min":1.8,"q1":2.7,"median":3.1,"q3":3.5,"max":4}}}
  ]
}
```

## `<tba3-aufgabenbrowser>` — Aufgabenbrowser

- Daten aus: `Aufgabenkatalog mit Inhalt von außen, Lösungshäufigkeit aus /items`
- Ereignisse: `aufgabe-gewaehlt`, `sammlung-geaendert`

Eigenschaften mit Vorgabe:

```json
{
  "titel": "",
  "aufgaben": [],
  "sammlung": []
}
```

Beispiel (Listen gekürzt — `aufgaben`: 3 von 4):

```json
{
  "titel": "Aufgaben der Erhebung",
  "aufgaben": [
    {"id":"LE-026","titel":"Geheimsache","stufe":"II","bereich":"Lesen","loesungshaeufigkeit":41,"text":"Lies den Brief von Tim und kreuze an."},
    {"id":"LE-027","titel":"Ausflug","stufe":"IV","bereich":"Lesen","loesungshaeufigkeit":88},
    {"id":"ZH-011","titel":"Das kranke Kaninchen","stufe":"I","bereich":"Zuhören","loesungshaeufigkeit":72}
  ]
}
```

## `<tba3-aufgabenvorschau>` — Aufgabenvorschau

- Daten aus: `Aufgabeninhalt von außen, Lösungshäufigkeit aus /items`
- Ereignisse: `geschlossen`

Eigenschaften mit Vorgabe:

```json
{
  "aufgabe": null,
  "offen": false,
  "eingebettet": false
}
```

Beispiel:

```json
{
  "offen": true,
  "eingebettet": true,
  "aufgabe": {"id":"LE-026","titel":"Geheimsache","text":"Lies den Brief von Tim. Was will Tim seiner Freundin sagen? Kreuze an.","stufe":"II","loesungshaeufigkeit":41,"erwartet":63}
}
```
