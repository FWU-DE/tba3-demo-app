// Aus den Antworten der Schnittstelle die Eigenschaften der Bausteine machen.
//
// Der Katalog in `apps/shared/konsortium.js` sagt je Baustein, welche Ressource
// ihn speist (`quelle`). Hier steht, wie aus dieser Antwort die Eigenschaften
// werden, die `@tba3/bausteine` erwartet — eine Funktion je Katalogeintrag, in
// `ELEMENT_PROPS` nachschlagbar.
//
// Zwei Regeln, die den Unterschied zwischen ehrlich und hübsch ausmachen:
//
//   1. **Nichts erfinden, was die Antwort nicht hergibt.** Die Schnittstelle
//      liefert kein Konfidenzintervall — also bekommt der Mittelwert-Vergleich
//      keines, statt eines ausgedachten. Sie unterscheidet nicht zwischen
//      „falsch" und „ausgelassen" — also steht der ausgelassene Anteil auf 0,
//      und die Ansicht sagt das dazu.
//   2. **Beschriftungen kommen von außen.** Diese Datei kennt keine Sprache;
//      Domänennamen, Stufenfarben und Hinweistexte reicht die Ansicht herein.

/** Einträge der Antwort, die keine einzelne Schüler:in sind. */
const aggregate = (daten) => (Array.isArray(daten) ? daten.filter((e) => e.type !== 'student') : []);
const schuelerEintraege = (daten) => (Array.isArray(daten) ? daten.filter((e) => e.type === 'student') : []);

const prozent = (anteil) => Math.round((anteil ?? 0) * 100);
const mittel = (zahlen) => (zahlen.length ? zahlen.reduce((s, z) => s + z, 0) / zahlen.length : 0);

/**
 * Die Erwartung zu einer Aufgabe. Die Spezifikation führt je Schulform eine
 * eigene Lösungshäufigkeit; welche gilt, hängt an der Schule und steht in der
 * Antwort nicht. Genommen wird die erste, die überhaupt einen Wert hat — und
 * fehlt jede, bleibt die Erwartung leer statt bei null zu landen, was die
 * Abweichung jeder Aufgabe auf 100 Punkte triebe.
 */
const erwartung = (item) => {
  const p = item.parameters ?? {};
  const wert = [
    p.solutionFrequencyPrimarySchool,
    p.solutionFrequencyGymnasium,
    p.solutionFrequencyNonGymnasium,
  ].find((w) => typeof w === 'number');
  return wert == null ? null : prozent(wert);
};

const stufeVon = (item) => item.parameters?.competenceLevel?.nameShort ?? '';
const aufgabenSchluessel = (item) => item.iqbId ?? item.name ?? '';

/** Die Aufgaben der Aggregatebene, ohne Dopplungen über die Domänen hinweg. */
const aufgabenListe = (daten) => {
  const gesehen = new Map();
  for (const eintrag of aggregate(daten)) {
    for (const item of eintrag.items ?? []) {
      const schluessel = aufgabenSchluessel(item);
      if (!gesehen.has(schluessel)) gesehen.set(schluessel, { item, domaene: eintrag.domain?.name });
    }
  }
  return [...gesehen.values()];
};

/** Je Schüler:in ein Eintrag, die Domänen zusammengeführt. */
const schuelerZusammenfuehren = (daten) => {
  const proSchueler = new Map();
  for (const eintrag of schuelerEintraege(daten)) {
    const vorhanden = proSchueler.get(eintrag.id) ?? {
      id: eintrag.id,
      name: eintrag.name,
      geschlecht: eintrag.covariates?.find((k) => k.type === 'gender')?.value,
      domaenen: new Map(),
    };
    vorhanden.domaenen.set(eintrag.domain?.name ?? 'gesamt', eintrag.items ?? []);
    proSchueler.set(eintrag.id, vorhanden);
  }
  return [...proSchueler.values()];
};

/** Alle Aufgaben einer Schüler:in über alle Domänen. */
const alleAufgaben = (schueler) => [...schueler.domaenen.values()].flat();

/** Der Anteil gelöster Aufgaben in Prozent. */
const quote = (items) => Math.round(mittel(items.map((it) => (it.descriptiveStatistics?.mean ?? 0) * 100)));

/** Perzentil einer sortierten Liste — linear interpoliert, wie üblich. */
const perzentil = (sortiert, anteil) => {
  if (sortiert.length === 0) return 0;
  const pos = (sortiert.length - 1) * anteil;
  const unten = Math.floor(pos);
  const oben = Math.ceil(pos);
  if (unten === oben) return sortiert[unten];
  return sortiert[unten] + (sortiert[oben] - sortiert[unten]) * (pos - unten);
};

// ── Kompetenzstufen ────────────────────────────────────────────────────────

export const leisteZeilen = (daten, { domaene, farbe }) =>
  aggregate(daten)
    .filter((e) => e.competenceLevels?.length)
    .map((e) => ({
      label: domaene(e.domain?.name),
      total: e.competenceLevels[0]?.descriptiveStatistics?.total ?? 0,
      levels: e.competenceLevels.map((stufe) => ({
        nameShort: stufe.nameShort,
        pct: prozent(stufe.descriptiveStatistics?.mean),
        color: farbe(stufe.nameShort),
      })),
    }));

export const uebersichtsKarten = (daten, { domaene, farbe }) =>
  aggregate(daten)
    .filter((e) => e.competenceLevels?.length)
    .map((e) => ({
      id: e.domain?.name ?? e.id,
      label: domaene(e.domain?.name),
      wert: e.competenceLevels[0]?.descriptiveStatistics?.total ?? 0,
      einheit: '',
      anteile: e.competenceLevels.map((stufe) => ({
        label: stufe.nameShort,
        wert: stufe.descriptiveStatistics?.frequency ?? 0,
        farbe: farbe(stufe.nameShort),
      })),
      details: e.competenceLevels.map((stufe) => ({
        label: `${stufe.nameShort} · ${stufe.name}`,
        wert: stufe.descriptiveStatistics?.frequency ?? 0,
      })),
    }));

/**
 * Eine Kachel je Domäne: der Anteil, der den Mindeststandard erreicht.
 * Stufe I ist definitionsgemäß darunter — alles andere darüber.
 */
export const kennzahlen = (daten, { domaene, hinweis }) =>
  aggregate(daten)
    .filter((e) => e.competenceLevels?.length)
    .map((e) => {
      const gesamt = e.competenceLevels.reduce((s, l) => s + (l.descriptiveStatistics?.frequency ?? 0), 0);
      const erreicht = e.competenceLevels
        .filter((l) => l.nameShort !== 'I')
        .reduce((s, l) => s + (l.descriptiveStatistics?.frequency ?? 0), 0);
      return {
        id: e.domain?.name ?? e.id,
        label: domaene(e.domain?.name),
        wert: gesamt ? Math.round((erreicht / gesamt) * 100) : null,
        einheit: '%',
        hinweis,
      };
    });

// ── Aufgaben ───────────────────────────────────────────────────────────────

export const aufgabenZeilen = (daten) =>
  aufgabenListe(daten).map(({ item }) => ({
    label: aufgabenSchluessel(item),
    exercise: item.exercise?.name ?? '',
    level: stufeVon(item),
    actual: prozent(item.descriptiveStatistics?.mean),
    expected: erwartung(item),
  }));

/** Dieselben Aufgaben, aber nur die mit Erwartung — ohne sie zeichnet der Baustein nichts. */
export const erwartungsPunkte = (daten) =>
  aufgabenZeilen(daten).filter((z) => z.expected != null);

/**
 * Eine Zeile je Domäne: die mittlere Lösungsquote der Aufgaben.
 * Ohne Konfidenzintervall — die Schnittstelle liefert keins, und eines zu
 * rechnen hieße, eine Genauigkeit zu behaupten, die die Daten nicht tragen.
 */
export const mittelwertZeilen = (daten, { domaene }) =>
  aggregate(daten)
    .filter((e) => e.items?.length)
    .map((e) => ({
      label: domaene(e.domain?.name),
      mean: Math.round(mittel(e.items.map((it) => (it.descriptiveStatistics?.mean ?? 0) * 100))),
      n: e.items[0]?.descriptiveStatistics?.total ?? null,
    }));

// ── Schüler:innen ──────────────────────────────────────────────────────────

/** Wie viele Aufgaben und Personen die Heatmap höchstens zeigt. */
export const HEATMAP_GRENZE = { aufgaben: 14, personen: 12 };

export const heatmapDaten = (datenSchueler, datenAufgaben) => {
  const schueler = schuelerZusammenfuehren(datenSchueler).slice(0, HEATMAP_GRENZE.personen);
  const erwartungen = new Map(
    aufgabenListe(datenAufgaben).map(({ item }) => [aufgabenSchluessel(item), erwartung(item)]),
  );

  // Die Aufgaben der ersten Person geben die Reihenfolge vor; wer eine andere
  // Zusammenstellung im Testheft hatte, fällt in der Zeile einfach aus.
  const ersteAufgaben = schueler.length ? alleAufgaben(schueler[0]) : [];
  const zeilen = ersteAufgaben.slice(0, HEATMAP_GRENZE.aufgaben).map((item) => ({
    id: aufgabenSchluessel(item),
    label: aufgabenSchluessel(item),
  }));
  const zeilenIds = new Set(zeilen.map((z) => z.id));

  const spalten = schueler.map((s) => ({ id: s.id, label: s.name }));
  const werte = [];
  for (const s of schueler) {
    for (const item of alleAufgaben(s)) {
      const id = aufgabenSchluessel(item);
      if (!zeilenIds.has(id)) continue;
      werte.push({
        zeile: id,
        spalte: s.id,
        wert: prozent(item.descriptiveStatistics?.mean),
        erwartet: erwartungen.get(id) ?? undefined,
      });
    }
  }
  return { zeilen, spalten, werte };
};

export const schuelerTabelle = (datenSchueler, { domaene, gesamt }) => {
  const schueler = schuelerZusammenfuehren(datenSchueler);
  const codes = [...new Set(schueler.flatMap((s) => [...s.domaenen.keys()]))];
  const domains = [
    { key: 'total', label: gesamt },
    ...codes.map((code) => ({ key: code, label: domaene(code) })),
  ];

  const rows = schueler.map((s) => {
    const spalten = { total: alleAufgaben(s) };
    for (const [code, items] of s.domaenen) spalten[code] = items;
    return {
      id: s.id,
      name: s.name,
      gender: s.geschlecht,
      domains: Object.fromEntries(
        Object.entries(spalten).map(([key, items]) => {
          const richtig = quote(items);
          // Die Schnittstelle trennt „falsch" nicht von „ausgelassen" — der
          // ausgelassene Anteil bliebe geraten und steht deshalb auf 0.
          return [key, { pctCorrect: richtig, pctOmitted: 0, pctIncorrect: 100 - richtig }];
        }),
      ),
    };
  });

  return { domains, rows };
};

/**
 * Die Punktwolke braucht zwei Achsen. Die Kompetenzstufe kommt aus der
 * Stufen-Antwort je Schüler:in, die Lösungsquote aus der Aufgaben-Antwort —
 * wer in einer der beiden fehlt, wird nicht gezeichnet statt auf 0 gesetzt.
 */
export const streuPunkte = (datenSchueler, datenStufen, { domaene }) => {
  const stufenRang = { I: 1, II: 2, III: 3, IV: 4, V: 5 };
  const stufeJeSchueler = new Map();
  for (const e of schuelerEintraege(datenStufen)) {
    const stufe = e.competenceLevels?.[0]?.nameShort;
    if (stufe && !stufeJeSchueler.has(e.id)) stufeJeSchueler.set(e.id, stufe);
  }

  return schuelerZusammenfuehren(datenSchueler)
    .filter((s) => stufeJeSchueler.has(s.id))
    .map((s) => ({
      id: s.id,
      name: s.name,
      x: stufenRang[stufeJeSchueler.get(s.id)],
      y: quote(alleAufgaben(s)),
      details: [...s.domaenen].map(([code, items]) => ({ label: domaene(code), wert: quote(items) })),
    }));
};

/** Der mittlere Bereich je Domäne: das 25.- bis 75.-Perzentil der Lösungsquoten. */
export const perzentilBaender = (datenSchueler, { domaene }) => {
  const schueler = schuelerZusammenfuehren(datenSchueler);
  const codes = [...new Set(schueler.flatMap((s) => [...s.domaenen.keys()]))];
  return codes.map((code) => {
    const quoten = schueler
      .filter((s) => s.domaenen.has(code))
      .map((s) => quote(s.domaenen.get(code)))
      .sort((a, b) => a - b);
    return {
      label: domaene(code),
      bandLeft: Math.round(perzentil(quoten, 0.25)),
      bandRight: Math.round(perzentil(quoten, 0.75)),
      studentScore: null,
    };
  });
};

/** Mittlere Lösungsquote über alle Schüler:innen — die Marke im Streudiagramm. */
export const gesamtQuote = (datenSchueler) => {
  const schueler = schuelerZusammenfuehren(datenSchueler);
  if (!schueler.length) return null;
  return Math.round(mittel(schueler.map((s) => quote(alleAufgaben(s)))));
};


/**
 * Eine Zeile für die Kompetenzstufen-Leiste, über alle Domänen einer Ebene
 * zusammengefasst — für den Vergleich zwischen Lerngruppe, Schule und Land,
 * wo die Domäne nicht die Frage ist, sondern die Ebene.
 */
export const gesamtZeile = (daten, { label, farbe, fair = false }) => {
  const eintraege = aggregate(daten).filter((e) => e.competenceLevels?.length);
  if (eintraege.length === 0) return null;

  const summen = new Map();
  let gesamt = 0;
  for (const e of eintraege) {
    for (const stufe of e.competenceLevels) {
      const anzahl = stufe.descriptiveStatistics?.frequency ?? 0;
      summen.set(stufe.nameShort, (summen.get(stufe.nameShort) ?? 0) + anzahl);
      gesamt += anzahl;
    }
  }
  if (gesamt === 0) return null;

  return {
    label,
    fair,
    total: eintraege[0].competenceLevels[0]?.descriptiveStatistics?.total ?? gesamt,
    levels: [...summen].map(([nameShort, anzahl]) => ({
      nameShort,
      pct: Math.round((anzahl / gesamt) * 100),
      color: farbe(nameShort),
    })),
  };
};

// ── Aus den Rückmeldungen des Konsortiums ──────────────────────────────────

/**
 * Ein Kontextmerkmal als Ring. Die Schnittstelle führt Kovariaten je
 * Schüler:in (`covariates: [{ type, value }]`) — genau die Angaben, aus denen
 * die Schulrückmeldung von indibit ihre vier Ringe baut.
 */
/**
 * Farben für ungeordnete Kategorien. Die Vorgabe des Bausteins läuft durch die
 * Stufenfarben von Rot nach Grün — richtig für A–E, falsch für „männlich,
 * weiblich, divers": eine Skala mit Richtung behauptet eine Rangfolge.
 */
export const UNGEORDNET = ['#2563eb', '#7c3aed', '#0891b2', '#d97706', '#64748b'];

export const kontextmerkmal = (datenSchueler, { typ, label, beschriften }) => {
  const gesehen = new Map();
  for (const s of schuelerZusammenfuehren(datenSchueler)) gesehen.set(s.id, s);

  const zaehler = new Map();
  for (const eintrag of schuelerEintraege(datenSchueler)) {
    if (!gesehen.has(eintrag.id)) continue;
    gesehen.delete(eintrag.id); // je Schüler:in einmal zählen, nicht je Domäne
    const wert = eintrag.covariates?.find((k) => k.type === typ)?.value;
    if (!wert) continue;
    zaehler.set(wert, (zaehler.get(wert) ?? 0) + 1);
  }

  return {
    label,
    segmente: [...zaehler].map(([wert, anzahl], i) => ({
      label: beschriften ? beschriften(wert) : wert,
      wert: anzahl,
      farbe: UNGEORDNET[i % UNGEORDNET.length],
    })),
  };
};

/**
 * Standard-Erreichung: der Anteil ab Mindeststandard, gesamt und je Domäne.
 * Stufe I ist definitionsgemäß darunter, alles andere darüber.
 */
export const standardErreichung = (daten, { domaene, label }) => ({
  label,
  zeilen: aggregate(daten)
    .filter((e) => e.competenceLevels?.length)
    .map((e) => {
      const gesamt = e.competenceLevels.reduce((n, l) => n + (l.descriptiveStatistics?.frequency ?? 0), 0);
      const erreicht = e.competenceLevels
        .filter((l) => l.nameShort !== 'I')
        .reduce((n, l) => n + (l.descriptiveStatistics?.frequency ?? 0), 0);
      return { label: domaene(e.domain?.name), wert: gesamt ? Math.round((erreicht / gesamt) * 100) : 0, gesamt };
    }),
});

/**
 * Zeugnissätze aus den Kompetenzstufen der Gruppe.
 *
 * Die Vorlagen kommen von außen — welcher Satz über eine Lerngruppe
 * geschrieben wird, ist keine Entscheidung der Datenaufbereitung. Hier wird
 * nur bestimmt, welche Werte einzusetzen sind und welcher Satz zutrifft.
 */
export const zeugnissatzWerte = (daten, { domaene }) => {
  const eintraege = aggregate(daten).filter((e) => e.competenceLevels?.length);
  if (eintraege.length === 0) return null;

  // Die Domäne mit dem größten Anteil unter Mindeststandard — über die wird im
  // Zeugnis am ehesten etwas zu sagen sein.
  const bewertet = eintraege.map((e) => {
    const gesamt = e.competenceLevels.reduce((n, l) => n + (l.descriptiveStatistics?.frequency ?? 0), 0);
    const unter = e.competenceLevels
      .filter((l) => l.nameShort === 'I')
      .reduce((n, l) => n + (l.descriptiveStatistics?.frequency ?? 0), 0);
    const haeufigste = [...e.competenceLevels]
      .sort((a, b) => (b.descriptiveStatistics?.frequency ?? 0) - (a.descriptiveStatistics?.frequency ?? 0))[0];
    return {
      domaene: domaene(e.domain?.name),
      gesamt,
      unterAnteil: gesamt ? Math.round((unter / gesamt) * 100) : 0,
      abMindest: gesamt ? Math.round(((gesamt - unter) / gesamt) * 100) : 0,
      stufe: haeufigste?.nameShort ?? '',
    };
  }).sort((a, b) => b.unterAnteil - a.unterAnteil);

  const schwach = bewertet[0];
  return {
    domaene: schwach.domaene,
    stufe: schwach.stufe,
    abMindest: String(schwach.abMindest),
    unterAnteil: String(schwach.unterAnteil),
    anzahl: String(schwach.gesamt),
    lage: schwach.unterAnteil >= 20 ? 'auffaellig' : 'unauffaellig',
  };
};

// ── Aus der zweiten Erhebung (14.10.2026) ──────────────────────────────────

/** Die Aggregation nach Geschlecht einer Ebene: { [Ausprägung]: Lösungsquote in % }. */
const nachMerkmal = (daten, typ) => {
  const eintrag = aggregate(daten).find((e) => Array.isArray(e.aggregations));
  if (!eintrag) return null;
  const werte = {};
  const n = {};
  for (const a of eintrag.aggregations.filter((x) => x.type === typ)) {
    werte[a.value] = prozent(a.descriptiveStatistics?.mean);
    n[a.value] = a.descriptiveStatistics?.total ?? null;
  }
  return Object.keys(werte).length ? { werte, n } : null;
};

/**
 * Lösungsquote nach Merkmal: dieselbe Aggregation auf drei Ebenen. Eine Ebene
 * ohne Daten fällt weg, statt eine Reihe aus Nullen zu zeichnen.
 */
export const merkmalGradient = (ebenen, { typ = 'gender', merkmal, auspraegungName }) => {
  const reihen = ebenen
    .map(({ id, label, daten }) => ({ id, label, ...nachMerkmal(daten, typ) }))
    .filter((r) => r.werte);
  const codes = [...new Set(reihen.flatMap((r) => Object.keys(r.werte)))];
  // Feste Reihenfolge, wo bekannt, sonst die der Antwort.
  const ordnung = ['f', 'm', 'd'];
  const rang = (c) => (ordnung.includes(c) ? ordnung.indexOf(c) : ordnung.length);
  codes.sort((x, y) => rang(x) - rang(y));
  return {
    merkmal,
    auspraegungen: codes.map((c) => ({ id: c, label: auspraegungName(c) })),
    reihen,
  };
};

/** Anteil ab Regelstandard (Stufe III und darüber) über alle Domänen einer Ebene. */
const abRegelstandard = (daten) => {
  const zeile = gesamtZeile(daten, { label: '', farbe: () => null });
  if (!zeile) return null;
  return zeile.levels.filter((l) => ['III', 'IV', 'V'].includes(l.nameShort)).reduce((s, l) => s + l.pct, 0);
};

/**
 * Abweichung je Lerngruppe: alle Gruppen derselben Schule gegen den Wert der
 * Schule im selben Fach. Der wird aus den Gruppen zusammengezählt — die
 * Schulantwort der Schnittstelle führt alle Fächer zugleich und taugt deshalb
 * nicht als Nulllinie für ein einzelnes Fach.
 */
export const abweichungGruppen = (geschwister, { schule }) => ({
  bezug: {
    label: schule,
    wert: abRegelstandard((geschwister ?? []).flatMap(({ daten }) => (Array.isArray(daten) ? daten : []))),
  },
  gruppen: (geschwister ?? [])
    .map(({ id, name, daten }) => ({ id, label: name, wert: abRegelstandard(daten) }))
    .filter((g) => g.wert !== null),
});

/** Zwei Gruppen gespiegelt: die gewählte gegen die nächste derselben Schule. */
export const gruppenPyramide = (geschwister, gewaehlt) => {
  const liste = (geschwister ?? []).filter((g) => gesamtZeile(g.daten, { label: '', farbe: () => null }));
  const links = liste.find((g) => g.id === gewaehlt) ?? liste[0];
  const rechts = liste.find((g) => g !== links);
  if (!links || !rechts) return null;
  const seite = (g) => ({
    label: g.name,
    stufen: gesamtZeile(g.daten, { label: g.name, farbe: () => null }).levels
      .map((l) => ({ stufe: l.nameShort, anteil: l.pct })),
  });
  return { links: seite(links), rechts: seite(rechts) };
};

/**
 * Netzdiagramm: eine Schüler:in gegen den Mittelwert der Lerngruppe, je
 * Teilbereich die Lösungsquote. Mit weniger als drei Teilbereichen sagt der
 * Baustein selbst, dass ein Netz keine Fläche mehr ist.
 */
export const netzProfil = (datenSchueler, { domaene, leitidee, klasse }) => {
  const schueler = schuelerZusammenfuehren(datenSchueler);
  if (!schueler.length) return null;
  // Die Teilbereiche, wenn es mindestens drei gibt. Sonst die Leitideen:
  // Mathematik führt keine Teilbereiche, aber an jeder Aufgabe ihre Leitidee.
  const nachDomaene = (s) => s.domaenen;
  const nachLeitidee = (s) => {
    const karte = new Map();
    for (const it of alleAufgaben(s)) {
      const l = (it.parameters?.competences ?? []).find((k) => k.type === 'Leitidee')?.name;
      if (l) karte.set(l, [...(karte.get(l) ?? []), it]);
    }
    return karte;
  };
  const anzahl = (gruppieren) => new Set(schueler.flatMap((s) => [...gruppieren(s).keys()])).size;
  const gruppieren = anzahl(nachDomaene) >= 3 || anzahl(nachLeitidee) < 3 ? nachDomaene : nachLeitidee;
  const beschriften = gruppieren === nachDomaene ? domaene : leitidee;
  const gruppiert = schueler.map((s) => ({ ...s, gruppen: gruppieren(s) }));
  const codes = [...new Set(gruppiert.flatMap((s) => [...s.gruppen.keys()]))].sort();
  const person = gruppiert[0];
  const werte = (s) => Object.fromEntries(codes.map((c) => [c, quote(s.gruppen.get(c) ?? [])]));
  const mittelwerte = Object.fromEntries(codes.map((c) => [
    c, Math.round(mittel(gruppiert.filter((s) => s.gruppen.has(c)).map((s) => quote(s.gruppen.get(c))))),
  ]));
  return {
    achsen: codes.map((c) => ({ id: c, label: beschriften(c) })),
    reihen: [
      { id: person.id, label: person.name, werte: werte(person) },
      { id: 'klasse', label: klasse, werte: mittelwerte },
    ],
  };
};

// ── Bausteine aus der Erhebung vom Dezember 2026 ───────────────────────────
//
// Dieselben Regeln wie oben: nur, was die Antwort hergibt. Was von außen käme
// (Ortsangaben, Fragebögen, Aufgabeninhalte), zeichnet die Ansicht nicht.

/** Standardabweichung der Lösungsquoten je Schüler:in — die Streuung der Lerngruppe. */
export const homogenitaetGruppen = (datenSchueler, { label }) => {
  const quoten = schuelerZusammenfuehren(datenSchueler).map((s) => quote(alleAufgaben(s)));
  if (quoten.length < 2) return [];
  const m = mittel(quoten);
  const streuung = Math.sqrt(quoten.reduce((s, q) => s + (q - m) ** 2, 0) / (quoten.length - 1));
  return [{ id: 'gruppe', label, streuung: Math.round(streuung * 10) / 10, n: quoten.length }];
};

/** Ein Ring je Domäne, ein Segment je Aufgabe mit Ergebnis und Erwartung. */
export const aufgabenRinge = (daten, { domaene }) =>
  aggregate(daten)
    .filter((e) => e.items?.length)
    .map((e) => ({
      id: e.domain?.name ?? 'gesamt',
      label: domaene(e.domain?.name),
      aufgaben: e.items.map((item) => ({
        id: aufgabenSchluessel(item),
        label: aufgabenSchluessel(item),
        wert: prozent(item.descriptiveStatistics?.mean),
        erwartet: erwartung(item) ?? undefined,
      })),
    }));

/** Anteil auf Stufe I — unter dem Mindeststandard. */
const unterMindest = (daten) => {
  const zeile = gesamtZeile(daten, { label: '', farbe: () => null });
  if (!zeile) return null;
  return zeile.levels.filter((l) => l.nameShort === 'I').reduce((s, l) => s + l.pct, 0);
};

/** Alle Lerngruppen der Schule als Tabelle, die Schule fest darüber. */
export const teilgruppenDaten = (geschwister, { schule, abRegel, unterMindest: unterLabel }) => {
  const alle = (geschwister ?? []).flatMap(({ daten }) => (Array.isArray(daten) ? daten : []));
  const gruppen = (geschwister ?? [])
    .map(({ id, name, daten }) => ({ id, label: name, werte: { regel: abRegelstandard(daten), unter: unterMindest(daten) } }))
    .filter((g) => g.werte.regel !== null);
  return {
    kennzahlen: [
      { id: 'regel', label: abRegel },
      { id: 'unter', label: unterLabel, richtung: 'niedriger-besser' },
    ],
    oben: gruppen.length ? [{ id: 'schule', label: schule, werte: { regel: abRegelstandard(alle), unter: unterMindest(alle) } }] : [],
    gruppen,
  };
};

/**
 * Die Kennzahlen, auf die Hinweise und Auszeichnungen schauen: die Lerngruppe
 * gegen ihre Schule, beide aus denselben Gruppenantworten gerechnet.
 */
export const stufenKennzahlen = (datenGruppe, geschwister) => {
  const alle = (geschwister ?? []).flatMap(({ daten }) => (Array.isArray(daten) ? daten : []));
  const werte = {
    abRegel: abRegelstandard(datenGruppe),
    unterMindest: unterMindest(datenGruppe),
    schuleAbRegel: abRegelstandard(alle),
    schuleUnterMindest: unterMindest(alle),
  };
  return Object.fromEntries(Object.entries(werte).filter(([, w]) => w !== null));
};

/**
 * Einzelbericht für eine Schüler:in: je Domäne die Stufe aus der
 * Stufen-Antwort. Gezeigt wird ein Code statt des Namens — der Bericht gehört
 * der Person, nicht dem Beamer.
 */
export const einzelDaten = (datenStufen, { domaene, code }) => {
  const eintraege = schuelerEintraege(datenStufen);
  const erste = eintraege[0]?.id;
  if (!erste) return null;
  const bereiche = eintraege
    .filter((e) => e.id === erste && e.competenceLevels?.[0]?.nameShort)
    .map((e) => ({ id: e.domain?.name ?? 'gesamt', label: domaene(e.domain?.name), stufe: e.competenceLevels[0].nameShort }));
  return bereiche.length ? { name: code, bereiche } : null;
};

/**
 * Materialien aus `/materials` für den Baustein: Titel, Beschreibung, Art und
 * die Stufen, an denen ein Material hängt.
 */
export const materialDaten = (materialien, stufeAusAnhang, artName = (k) => k) =>
  (Array.isArray(materialien) ? materialien : []).map((m, i) => ({
    id: m.id ?? String(i),
    titel: m.title ?? m.id,
    beschreibung: m.description ?? '',
    art: m.kind ? artName(m.kind) : '',
    stufen: (m.attachments ?? []).filter((a) => a.scope === 'competence-level').map(stufeAusAnhang).filter(Boolean),
    link: m.url,
  }));

/** Die Stufe, auf der die meisten Kinder der Lerngruppe stehen, ab der untersten gezählt — Stufe I, sobald jemand dort steht. */
export const foerderStufe = (datenGruppe) => {
  const zeile = gesamtZeile(datenGruppe, { label: '', farbe: () => null });
  if (!zeile) return null;
  const unterste = zeile.levels.find((l) => l.pct > 0);
  return unterste ? { stufe: unterste.nameShort, anteil: unterste.pct } : null;
};

export default {
  kontextmerkmal,
  standardErreichung,
  zeugnissatzWerte,
  gesamtZeile,
  leisteZeilen,
  uebersichtsKarten,
  kennzahlen,
  aufgabenZeilen,
  erwartungsPunkte,
  mittelwertZeilen,
  heatmapDaten,
  schuelerTabelle,
  streuPunkte,
  perzentilBaender,
  gesamtQuote,
  merkmalGradient,
  abweichungGruppen,
  gruppenPyramide,
  netzProfil,
  homogenitaetGruppen,
  aufgabenRinge,
  teilgruppenDaten,
  stufenKennzahlen,
  einzelDaten,
  materialDaten,
  foerderStufe,
};
