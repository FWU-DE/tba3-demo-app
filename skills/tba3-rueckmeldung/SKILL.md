---
name: tba3-rueckmeldung
description: Baut aus TBA3-Ergebnissen (VERA, Kompetenzstufen, Aufgaben, Aggregationen) eine Rückmeldung für Lehrkraft, Fachkonferenz, Schulleitung, Schulaufsicht oder Schüler:innen — als HTML-Seite mit den TBA3-Bausteinen (Web Components) oder als Text. Nutzen, wenn jemand Ergebnisse einer Lerngruppe, Schule oder eines Landes einordnen, vergleichen, erklären oder als Rückmeldung aufbereiten will, oder nach der TBA3-Schnittstelle, den Bausteinen oder den Rückmeldungen des Konsortiums fragt.
---

# TBA3: eine Rückmeldung bauen

TBA3 ist die gemeinsame Schnittstelle, über die Ergebnisse der
Vergleichsarbeiten (VERA 3 und VERA 8) zurück an Schulen gehen. Die Seite
<https://tba3.softwarehub.schule> zeigt, was sich daraus bauen lässt. **Alle
Daten dort sind Beispieldaten, keine echten Testergebnisse** — sag das, wenn du
Zahlen von dort zeigst.

Eine Rückmeldung beantwortet eine Frage, die jemand im Kollegium wirklich
stellt. Sie ist nicht die vollständige Auswertung. Der Ablauf:

1. **Zielgruppe und Frage klären.** Wer liest das, und was will die Person
   danach tun? Lehrkraft (Unterricht planen), Fachkonferenz (Schwerpunkte
   setzen), Schulleitung (Lage der Schule), Schulaufsicht (Schulen begleiten),
   Schüler:in (eigener Stand), Eltern (Elternabend, Elternbrief; siehe
   „Für Eltern“ unten). Fehlt die Zielgruppe, frag nach — sie bestimmt
   alles Weitere.
2. **Bausteine wählen.** Nimm die Bausteine, die genau diese Frage
   beantworten, in [references/katalog.md](references/katalog.md). Dort steht
   auch, welche der elf Rückmeldungen des Konsortiums sich an diese Zielgruppe
   richten und welche Bausteine sie benutzen — das ist der erprobte
   Ausgangspunkt. Drei bis sechs Bausteine reichen meist.
3. **Daten holen** (unten), immer mit einer Vergleichsebene.
4. **Bauen**: als HTML-Seite mit den Web Components
   ([references/bausteine.md](references/bausteine.md)) oder als Text, wenn
   eine Seite nicht passt.
5. **Prüfen** gegen die Regeln unten, bevor du etwas zeigst.

## Daten holen

Bevorzugt über den **TBA3-MCP-Server**, wenn er eingebunden ist (Werkzeuge
`tba3_list_entities`, `tba3_list_subjects`, `tba3_list_grades`,
`tba3_list_materials`, `tba3_get_competence_levels`, `tba3_get_aggregations`,
`tba3_get_items`). Hol Ids immer mit `tba3_list_entities`, rate sie nie.

Sonst direkt über HTTP (JSON, ohne Anmeldung, nur `GET`):

| Basis | Was |
|---|---|
| `https://tba3.softwarehub.schule` | Beispieldaten der Seite, stabil — für Demos |
| `https://apps.indibit.eu/tba3-api` | Referenzserver; Werte können sich je Abruf ändern |

Neun Endpunkte, je Ebene (`groups`, `schools`, `states`) dieselben drei:

- `/{ebene}/{id}/competence-levels` — Verteilung auf die Kompetenzstufen I–V
- `/{ebene}/{id}/items` — je Aufgabe: Lösungshäufigkeit, erwartete Quote,
  Stufe, Kompetenzen (`competences`)
- `/{ebene}/{id}/aggregations` — Mittelwerte, Häufigkeiten, nach Merkmal
  (`aggregation=competence|gender`)

Parameter: `comparison` (z. B. `3b-deutsch`, `state-average`,
`faircomparison`), `type` (`group`, `students`, `group,students`), `domain`,
`aggregation`. Nicht jeder Server liefert jeden Vergleich mit: fehlt die
Vergleichsgruppe in der Antwort, ruf sie einzeln ab (`/groups/3b-deutsch/…`,
`/schools/gs-musterstadt/…`, `/states/beispielland/…`). Beispiel-Ids:
`3a-deutsch`, `3b-deutsch`, `8a-mathe`, `gs-musterstadt`,
`gym-beispielstadt`, `beispielland`. Antwort ohne Daten: `200` mit `[]`.
Domänen kommen oft als Kürzel (`le` Leseverstehen, `ho` Hörverstehen,
`rs` Rechtschreibung); nenne sie ausgeschrieben.

### Vergleichsebenen

- **Schule** ist für die meisten Zielgruppen der beste Bezugswert. Die
  Antwort von `/schools/{id}/competence-levels` enthält neben der Schule auch
  jede ihrer Klassen; nimm für den Schulwert die Wertegruppen mit der Id der
  Schule. Sag dazu, dass die eigene Klasse im Schulwert mitgezählt ist.
- **Parallelklassen** stecken in derselben Antwort, ein eigener Abruf ist nicht
  nötig. Sie sind ein guter Vergleich für Lehrkräfte und Fachkonferenzen
  (Baustein „Abweichung je Lerngruppe“). Für Eltern biete sie höchstens als
  zweite Ebene an, mit dem Hinweis, dass Klassen sich in ihrer
  Zusammensetzung unterscheiden und ein Unterschied kein Zeugnis für eine
  Klasse oder Lehrkraft ist.
- **Land**: Die Antwort kann viele Wertegruppen mit verschiedenen
  Stufenmodellen enthalten, ohne zu sagen, welche zum Test der Klasse gehört.
  Ist das so, lass den Landeswert weg oder frag nach. Erwähne einen
  weggelassenen Wert nicht, wenn niemand nach ihm gefragt hat.
- **Erwartung je Aufgabe**: `/items` liefert je Aufgabe die übliche
  Lösungsquote (`solutionFrequencyPrimarySchool` in Klasse 3,
  `solutionFrequencyGymnasium` bzw. `…NonGymnasium` in Klasse 8). Das ist der
  Bezugswert für „leichter oder schwerer als anderswo“.

### Fördermaterial

`GET /materials` (Entwurf, noch in Abstimmung; Spezifikation:
`https://tba3.softwarehub.schule/schnittstelle/material-spec.yml`) liefert
Material, das an etwas aus der Rückmeldung gehängt ist (`attachments`: eine
Kompetenzstufe, eine Aufgabe, ein Test, oder allgemein). Filter über HTTP:
`subject`, `domain`, `competenceLevel`, `kind`, `audience`, `scope`, `item`,
`test`, `language` (das MCP-Werkzeug `tba3_list_materials` nennt seine Filter
anders). Wichtige Felder: `kind` (`support`,
`example`, `info`, `solution`, `diagnostic` …) und `audience` (`teacher`,
`student`, `parents`).

- Ordne Material der Stufe zu, auf der Kinder **dieser** Gruppe stehen, und
  sag, für wie viele es gedacht ist.
- Prüf, ob es zum Test passt: Die Stufen Ia und Ib gibt es nur in VERA 8;
  Material zu VERA 8 gehört nicht in eine Rückmeldung zu VERA 3.
- Findet sich für einen Bereich nichts (z. B. Zuhören), sag das, statt
  anderes Material einzusetzen.
- Im Entwurf sind die Adressen Platzhalter (`materials.example.org`); nenne
  dann Titel, Art und Quelle, aber verlinke nicht.

Spezifikation: `https://tba3.softwarehub.schule/schnittstelle/tba3-spec.yml`.
Rezepte für schwierige Fälle (Kovariaten, Leitideen in Mathematik,
Aggregationen kombinieren):
`https://tba3.softwarehub.schule/dokumentation/rezepte`.

## Regeln für eine gute Rückmeldung

Aus den Rückmeldungen des Konsortiums
(`https://tba3.softwarehub.schule/dokumentation/bausteine-der-rueckmeldungen`):

- **Keine Zahl ohne Bezugswert.** Jedes Ergebnis steht neben einer
  Vergleichsebene (Parallelklasse, Schule, Land, fairer Vergleich), und die
  Rückmeldung sagt, welche es ist.
- **Unsicherheit zeigen.** Bei kleinen Gruppen (eine Klasse hat 20–30
  Kinder) ist ein Unterschied von wenigen Prozentpunkten kein Befund. Sag das,
  statt eine klare Aussage zu erfinden.
- **Zusammensetzung der Gruppe nennen**, wo sie das Ergebnis einordnet.
- **Beide Werte nennen**, wenn du vergleichst: „62 % der Klasse, 71 %
  erwartet“, nicht nur „9 Punkte darunter“.
- **Test, Jahrgang und Testheft nennen**, wenn die Antwort mehrere enthält;
  nie stillschweigend eines wählen.
- **Keine Rangliste von Personen.** Stärken und Entwicklungsbedarfe gelten
  Kompetenzen, nicht Kindern.
- **Weniger ist mehr.** Eine Rückmeldung, die alles enthält, wird nicht
  gelesen. Nimm, was die Frage beantwortet.
- **Testhefte nicht vermischen.** Lösungsquoten aus verschiedenen Testheften
  (`properties.booklet`) weder vergleichen noch zusammenfassen; Kompetenzstufen
  darf man vergleichen.
- **Nach günstig und ungünstig färben, nicht nach Richtung.** Ein steigender
  Anteil unter dem Mindeststandard ist schlecht. Als „auffällig“ gilt bei den
  Einrichtungen übereinstimmend ein Abstand ab 5 Prozentpunkten.
- **Verläufe vorsichtig lesen.** Eine Veränderung nach einer Maßnahme beweist
  nicht, dass die Maßnahme sie bewirkt hat. Ein Vergleich aufeinanderfolgender
  Jahrgänge ist kein Längsschnitt derselben Gruppe.
- **Hinweise mit offengelegter Regel.** Wer automatisch etwas hervorhebt, nennt
  die Bedingung, die Zahlen im Satz und einen Impuls für das Gespräch.
- **Für Schüler:innen**: einen Teilbereich nur ab mindestens fünf Aufgaben
  zurückmelden, keine Zahlen und keinen Landesvergleich, jede Schüler:in bekommt
  mindestens eine Stärke.

Begründungen und Quellen zu diesen Regeln:
`https://tba3.softwarehub.schule/dokumentation/erkenntnisse-aus-den-rueckmeldungen`.
- **Die Rückmeldung ersetzt nicht das Gespräch.** Formuliere Befunde als
  Anlass zum Nachsehen, nicht als Urteil über Unterricht.

## Für Eltern

Keine der elf Rückmeldungen des Konsortiums richtet sich an Eltern. Fragt
eine Lehrkraft nach einer Rückmeldung für einen Elternabend oder Elternbrief,
übersetze die Bausteine für Lehrkräfte:

- **Nur Klassenwerte.** Einzelne Kinder gehören ins Einzelgespräch; sag das
  auf der Seite.
- **Sagen, was VERA ist und was nicht**: keine Note, nicht im Zeugnis, ein
  einziger Tag. VERA 3 misst schon am Ziel für das Ende der Klasse 4.
- **Weniger Stufen.** Fasse I–V zu drei Gruppen zusammen (unter
  Mindeststandard, Mindeststandard, Regelstandard oder höher) und erkläre die
  Begriffe in einem Satz.
- **Brüche statt nur Prozente**: „9 von 22 Kindern (41 %)“. Bei 22 Kindern
  macht ein Kind 4,5 Prozentpunkte aus; sag das.
- **Was gut läuft zuerst**, dann woran die Klasse arbeitet. Maßnahmen der
  Lehrkraft kommen aus ihren Worten, nicht aus den Daten; trenn beides
  sichtbar. VERA misst einmal, eine Entwicklung lässt sich daraus nicht zeigen.
- **Was Eltern tun können**, passend zu den Bereichen (Lesen, Zuhören …), und
  Material mit `audience: "parents"` aus `/materials` zum Mitnehmen.
- **Einfache Sprache**, keine Fachbegriffe ohne Erklärung, keine
  Aufgabennummern ohne Titel. Erklärungen für Fachbegriffe stehen in
  [references/glossar.md](references/glossar.md).

## Datenschutz

Arbeite mit **Gruppendaten** (`type=group`), solange niemand ausdrücklich nach
Einzelnen fragt. Einzeldaten (`type=students`) enthalten Merkmale wie
Geschlecht und Familiensprache; im Betrieb wären das personenbezogene Daten,
die nicht an ein Sprachmodell gehen dürfen, ohne dass das geklärt ist. Fragt
jemand nach einzelnen Kindern, weise darauf hin und schlage die Gruppensicht
oder die Ausgabe ohne Namen (Codes statt Namen) vor.

## Als HTML-Seite bauen

Die Bausteine sind Web Components ohne Abhängigkeit, direkt von der Seite
geladen:

```html
<!doctype html>
<html lang="de">
<meta charset="utf-8">
<style>:root { color-scheme: light dark }</style>
<script type="module">
  import { registrieren } from 'https://tba3.softwarehub.schule/bausteine/webcomponents/index.js';
  registrieren();
</script>

<h1>Leseverstehen: 3a im Vergleich</h1>
<tba3-kompetenzstufen-leiste id="leiste" title="3a Deutsch" domain="Leseverstehen"></tba3-kompetenzstufen-leiste>

<script type="module">
  // Daten als Eigenschaft setzen, nicht als Attribut.
  document.getElementById('leiste').rows = [
    { label: '3a Deutsch', total: 25, levels: [
      { nameShort: 'I', pct: 8 }, { nameShort: 'II', pct: 22 }, { nameShort: 'III', pct: 34 },
      { nameShort: 'IV', pct: 24 }, { nameShort: 'V', pct: 12 } ] },
    { label: 'Schule', total: 78, levels: [ /* … */ ] },
  ];
</script>
```

- Welche Eigenschaften jeder Baustein nimmt, mit Beispiel, steht in
  [references/bausteine.md](references/bausteine.md). Rechne die Antworten der
  Schnittstelle in diese Form um (z. B. `frequency / total` → `pct`).
- Aussehen über CSS-Variablen (`--tba3-farbe-marke`, `--tba3-stufe-1` …
  `--tba3-stufe-5`), Sprache über `lang`, hell/dunkel über `color-scheme`.
- Stell über jeden Baustein eine Überschrift, die die Frage nennt, und
  darunter ein, zwei Sätze, was man sieht — mit Bezugswert.
- Alle Bausteine nebeneinander ansehen:
  `https://tba3.softwarehub.schule/bausteine/`.

## Was es noch nicht gibt

Materialempfehlungen (`/materials`) sind ein Entwurf; der Katalog darin ist
klein. Rückmeldeelemente ohne Web Component (Fördergruppen, Geführter Ablauf,
Automatische Hinweise …) baust du als Text oder einfaches HTML nach ihrer
Beschreibung im Katalog — sag dazu, dass es dafür noch keinen Baustein gibt.
