# Ein Skill, mit dem ein Sprachmodell eine Rückmeldung baut

## Anlass

Die Seite ist für Werkzeuge lesbar (Fassungen ohne JavaScript,
`konsortium.json`, Sitemap), und der MCP-Server gibt einem Modell die Daten.
Was fehlt, ist das Wissen dazwischen: welche Bausteine es gibt und welche
Eigenschaften sie nehmen, welche Rückmeldung sich an wen richtet, und welche
Regeln eine gute Rückmeldung einhält. Die Machbarkeitsstudie zum Assistenten
hält fest, dass ein Modell rät, wenn man ihm nicht sagt, beide Werte zu nennen.

## Was zu tun ist

1. Einen Skill nach Agent Skills (`SKILL.md` mit Nachschlageteil) unter
   `skills/tba3-rueckmeldung/`, eingecheckt, damit er sich direkt aus dem
   Repository einbinden lässt.
2. Den Nachschlageteil (Bausteine mit Eigenschaften und Beispiel, Katalog nach
   Zielgruppe) aus `packages/bausteine` und `apps/shared/konsortium.js`
   erzeugen, nicht von Hand schreiben.
3. Ausliefern unter `/skill/tba3-rueckmeldung/`, dazu `/llms.txt`.

## Akzeptanzkriterien

- `npm run skill:update` erzeugt den Nachschlageteil; ein Test schlägt fehl,
  wenn er nicht aktuell eingecheckt ist.
- Jeder in `SKILL.md` genannte Baustein existiert; jeder relative Verweis trifft.
- CI ruft `/llms.txt` und die drei Skill-Dateien im ausgelieferten Stand ab.

## Nicht Teil des Tickets

- Ein Verweis auf den Skill auf der Startseite.
- Eine englische Fassung des Skills.
