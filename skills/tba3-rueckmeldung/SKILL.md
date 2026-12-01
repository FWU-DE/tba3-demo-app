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
   Schüler:in (eigener Stand). Fehlt die Zielgruppe, frag nach — sie bestimmt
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
- **Die Rückmeldung ersetzt nicht das Gespräch.** Formuliere Befunde als
  Anlass zum Nachsehen, nicht als Urteil über Unterricht.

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
