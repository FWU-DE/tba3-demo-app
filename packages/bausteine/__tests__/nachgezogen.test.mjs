// Was die Erhebung vom 1.12.2026 an den Bausteinen nachgezogen hat — je ein
// Verhalten, das das Original hat und unser Baustein vorher nicht.

import { describe, it, expect } from 'vitest';
import { abweichung, wertung } from '../kern/abweichung-je-gruppe.js';
import { einschaetzung } from '../kern/selbsteinschaetzung.js';
import { raster, zustandVon } from '../kern/aufgaben-heatmap.js';
import { homogenitaet, lage } from '../kern/homogenitaet.js';
import { verlauf } from '../kern/lernverlauf-figuren.js';

describe('Abweichung je Lerngruppe: günstig und ungünstig statt Richtung (zepf 1.0)', () => {
  it('färbt bei „höher ist besser“ wie bisher', () => {
    expect(wertung(8)).toBe('guenstig');
    expect(wertung(-8)).toBe('unguenstig');
    expect(wertung(3)).toBe('im-rahmen');
  });

  it('kehrt die Wertung um, wenn ein niedrigerer Wert günstig ist', () => {
    // Anteil unter dem Mindeststandard: ein Balken nach oben ist schlecht.
    expect(wertung(8, 5, 'niedriger-besser')).toBe('unguenstig');
    expect(wertung(-8, 5, 'niedriger-besser')).toBe('guenstig');
    const a = abweichung({
      richtung: 'niedriger-besser',
      bezug: { label: 'Schule', wert: 20 },
      gruppen: [{ id: 'a', label: '8a', wert: 32 }, { id: 'b', label: '8b', wert: 11 }],
    });
    expect(a.zeilen.map((z) => [z.bewertung, z.wertung])).toEqual([['ueber', 'unguenstig'], ['unter', 'guenstig']]);
  });
});

describe('Selbsteinschätzung: Stufenskala mit Toleranz (Lernstand-Barometer)', () => {
  const stufen = ['I', 'II', 'III', 'IV', 'V'];

  it('zählt eine Stufe Abstand als stimmig, zwei als auffällig', () => {
    const e = einschaetzung({
      stufen,
      zeilen: [
        { label: 'Lesen', selbst: 4, gemessen: 3 },
        { label: 'Zuhören', selbst: 5, gemessen: 2 },
        { label: 'Schreiben', selbst: 1, gemessen: 3 },
      ],
    });
    expect(e.ordinal).toBe(true);
    expect(e.zeilen.map((z) => z.lage)).toEqual(['stimmig', 'darueber', 'darunter']);
    expect(e.auffaellig).toBe(2);
    expect(e.zeilen[0].selbstText).toBe('IV');
    expect(e.ticks.map((t) => t.text)).toEqual(stufen);
    expect(e.xTitel).toBe('');
  });

  it('bleibt ohne Stufen bei Prozent und Schwelle', () => {
    const e = einschaetzung({ zeilen: [{ label: 'Lesen', selbst: 80, gemessen: 60 }] });
    expect(e.ordinal).toBe(false);
    expect(e.zeilen[0].lage).toBe('darueber');
    expect(e.ticks.map((t) => t.text)).toEqual(['0%', '25%', '50%', '75%', '100%']);
  });

  it('nimmt eine engere Toleranz', () => {
    const e = einschaetzung({ stufen, toleranz: 0, zeilen: [{ label: 'Lesen', selbst: 4, gemessen: 3 }] });
    expect(e.zeilen[0].lage).toBe('darueber');
  });
});

describe('Aufgaben-Heatmap: Antwortmatrix mit drei Zuständen (Klassenbericht Mathematik)', () => {
  it('nimmt den angegebenen Zustand, sonst den aus dem Wert', () => {
    expect(zustandVon({ zustand: 'unbearbeitet', wert: null })).toBe('unbearbeitet');
    expect(zustandVon({ wert: 100 })).toBe('richtig');
    expect(zustandVon({ wert: 0 })).toBe('falsch');
    expect(zustandVon({ zustand: 'quatsch' })).toBeNull();
    expect(zustandVon(null)).toBeNull();
  });

  it('färbt nach Zustand und hält „nicht bearbeitet“ als eigene Zelle', () => {
    const g = raster({
      skala: 'zustand',
      zeilen: [{ id: 's1', label: 'S-01' }],
      spalten: [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }],
      werte: [
        { zeile: 's1', spalte: '1', wert: 100 },
        { zeile: 's1', spalte: '2', wert: 0 },
        { zeile: 's1', spalte: '3', wert: null, zustand: 'unbearbeitet' },
      ],
    });
    const zellen = g.zeilen[0].zellen;
    expect(zellen.map((z) => z.zustand)).toEqual(['richtig', 'falsch', 'unbearbeitet', null]);
    expect(zellen.map((z) => z.leer)).toEqual([false, false, false, true]);
    expect(zellen[0].farbe).not.toBe(zellen[1].farbe);
  });
});

describe('Homogenität der Lerngruppe (Klassenbericht Mathematik)', () => {
  it('setzt die Marke wie das Original: Streuung durch 25, gedeckelt', () => {
    expect(lage(0)).toBe(0);
    expect(lage(12.5)).toBe(0.5);
    expect(lage(40)).toBe(1);
    expect(lage(Number.NaN)).toBeNull();
  });

  it('macht die erste Gruppe zur Hauptgruppe und lässt Gruppen ohne Wert weg', () => {
    const h = homogenitaet({
      gruppen: [
        { label: '8a', streuung: 17.44 },
        { label: 'Schule', streuung: null },
        { label: 'Land', streuung: 30 },
      ],
    });
    expect(h.zeilen.map((z) => z.label)).toEqual(['8a', 'Land']);
    expect(h.zeilen[0].haupt).toBe(true);
    expect(h.zeilen[0].streuungText).toBe('17,4');
    expect(h.zeilen[1].ueberMaximum).toBe(true);
    expect(homogenitaet({}).leer).toBe(true);
  });
});

describe('Aufgaben-Heatmap: Zeilen auswählen (indibit, für Fördergruppen)', () => {
  it('markiert die gewählten Zeilen', () => {
    const g = raster({ auswahl: ['s2'], zeilen: [{ id: 's1' }, { id: 's2' }], spalten: [{ id: 'a' }], werte: [] });
    expect(g.zeilen.map((z) => z.gewaehlt)).toEqual([false, true]);
  });

  it('meldet die Auswahl über ein Kästchen je Zeile', async () => {
    const { registrieren } = await import('../webcomponents/index.js');
    registrieren();
    const el = document.createElement('tba3-aufgaben-heatmap');
    document.body.append(el);
    el.auswaehlbar = true;
    el.zeilen = [{ id: 's1', label: 'S-01' }, { id: 's2', label: 'S-02' }];
    el.spalten = [{ id: 'a', label: 'A' }];
    el.werte = [{ zeile: 's1', spalte: 'a', wert: 60, erwartet: 50 }];
    await Promise.resolve();
    const gemeldet = [];
    el.addEventListener('auswahl-geaendert', (e) => gemeldet.push(e.detail.auswahl));
    const kasten = el.shadowRoot.querySelectorAll('input[type=checkbox]');
    expect(kasten).toHaveLength(2);
    kasten[1].click();
    expect(gemeldet).toEqual([['s2']]);
    el.remove();
  });
});

describe('Lernverlauf als Figuren: Zonen je Messzeitpunkt (Messwiederholung)', () => {
  const zonen3 = [{ label: 'niedrig', von: 0, bis: 20 }, { label: 'hoch', von: 20, bis: 60 }];
  const zonen4 = [{ label: 'niedrig', von: 0, bis: 30 }, { label: 'hoch', von: 30, bis: 60 }];

  it('teilt die Fläche in Abschnitte mit eigenen Bändern', () => {
    const v = verlauf({
      max: 60,
      zeitpunkte: [{ id: 'k3', label: 'Kl. 3', zonen: zonen3 }, { id: 'k4', label: 'Kl. 4', zonen: zonen4 }],
      personen: [{ id: 'p', name: 'Ada', werte: [{ zeitpunkt: 'k3', wert: 25 }, { zeitpunkt: 'k4', wert: 25 }] }],
    });
    expect(v.abschnitte).toHaveLength(2);
    expect(v.abschnitte[0].x + v.abschnitte[0].breite).toBeCloseTo(v.abschnitte[1].x);
    // 25 Punkte sind in Klasse 3 „hoch“, in Klasse 4 noch „niedrig“ — die letzte Messung zählt.
    expect(v.figuren[0].zone.label).toBe('niedrig');
    expect(v.zonen.map((z) => z.label)).toEqual(['niedrig', 'hoch']);
  });

  it('bleibt ohne Zonen je Zeitpunkt bei einem Band über die ganze Fläche', () => {
    const v = verlauf({ zonen: zonen3, zeitpunkte: [{ id: 'a' }, { id: 'b' }], personen: [] });
    expect(v.abschnitte).toBeNull();
  });
});

describe('Abweichung je Lerngruppe: Kennzahl-Menü (zepf 1.0)', () => {
  const kennzahlen = [
    { id: 'ab3', label: 'Anteil ab Stufe III', bezug: { label: 'Schule', wert: 60 }, gruppen: [{ id: 'a', label: '8a', wert: 70 }] },
    { id: 'unter', label: 'Anteil unter Mindeststandard', richtung: 'niedriger-besser', bezug: { label: 'Schule', wert: 10 }, gruppen: [{ id: 'a', label: '8a', wert: 20 }] },
  ];

  it('zeigt die gewählte Kennzahl mit ihrer Richtung', () => {
    expect(abweichung({ kennzahlen }).zeilen[0].wertung).toBe('guenstig');
    const a = abweichung({ kennzahlen, kennzahl: 'unter' });
    expect(a.kennzahl.id).toBe('unter');
    expect(a.zeilen[0].wertung).toBe('unguenstig');
    expect(a.kennzahlen.map((k) => k.aktiv)).toEqual([false, true]);
  });

  it('übersteht kaputte Einträge', () => {
    expect(() => abweichung({ kennzahlen: [null, { label: 'ohne id' }] })).not.toThrow();
    expect(abweichung({ kennzahlen: [null] }).kennzahlen).toEqual([]);
  });
});

describe('Aufgaben-Heatmap: Färbung nach Aufgabenmerkmal und Sortierung (Klassenbericht Mathematik)', () => {
  const eingabe = {
    skala: 'zustand',
    zeilen: [{ id: 'b', label: 'Ben' }, { id: 'a', label: 'Ada' }],
    spalten: [{ id: '1', merkmal: 'Zahl' }, { id: '2', merkmal: 'Raum' }],
    werte: [
      { zeile: 'b', spalte: '1', wert: 0 }, { zeile: 'b', spalte: '2', wert: 100 },
      { zeile: 'a', spalte: '1', wert: 100 }, { zeile: 'a', spalte: '2', wert: 100 },
    ],
  };

  it('sortiert nach Ergebnis und nach Name, mit neuer Lage', () => {
    const nachErgebnis = raster({ ...eingabe, sortierung: 'ergebnis' });
    expect(nachErgebnis.zeilen.map((z) => z.id)).toEqual(['a', 'b']);
    expect(nachErgebnis.zeilen[0].zellen[0].y).toBeLessThan(nachErgebnis.zeilen[1].zellen[0].y);
    expect(raster({ ...eingabe, sortierung: 'label' }).zeilen.map((z) => z.label)).toEqual(['Ada', 'Ben']);
    expect(raster(eingabe).zeilen.map((z) => z.id)).toEqual(['b', 'a']);
  });

  it('färbt richtige Zellen nach dem Merkmal ihrer Spalte und legt eine Legende an', () => {
    const g = raster({ ...eingabe, nachMerkmal: true });
    const ada = g.zeilen.find((z) => z.id === 'a').zellen;
    expect(ada[0].farbe).not.toBe(ada[1].farbe);
    expect(g.merkmale.map((m) => m.label)).toEqual(['Zahl', 'Raum']);
    const ben = g.zeilen.find((z) => z.id === 'b').zellen;
    expect(ben[0].zustand).toBe('falsch');
    expect(ben[0].farbe).toContain('farbe-unter');
  });
});

describe('Streudiagramm: zwei Lösungsquoten mit Schwellen (zepf, Englisch)', () => {
  it('legt Lesen waagerecht gegen Hören senkrecht, mit Schwellen auf beiden Achsen', async () => {
    const { geometrie } = await import('../kern/streudiagramm.js');
    const g = geometrie({
      xSkala: 'prozent', xTitel: 'Lesen (%)', yTitel: 'Hören (%)',
      punkte: [{ id: 'a', name: 'Ada', x: 0, y: 0 }, { id: 'b', name: 'Ben', x: 100, y: 100 }],
      schwellenX: [{ wert: 50, label: 'B1' }, { wert: null }], schwellenY: [{ wert: 50, label: 'B1' }],
    });
    const [a, b] = [g.punkte.find((p) => p.id === 'a'), g.punkte.find((p) => p.id === 'b')];
    expect(a.x).toBe(g.feld.x);
    expect(b.x).toBe(g.feld.x + g.feld.breite);
    expect(g.stufen).toEqual([]);
    expect(g.xTeilstriche).toHaveLength(5);
    expect(g.schwellenX).toEqual([{ wert: 50, label: 'B1', x: g.feld.x + g.feld.breite / 2 }]);
    expect(g.schwellenY).toHaveLength(1);
  });

  it('bleibt ohne Angabe beim Stufen-Modus', async () => {
    const { geometrie } = await import('../kern/streudiagramm.js');
    const g = geometrie({ punkte: [{ id: 'a', x: 3, y: 60 }] });
    expect(g.xSkala).toBe('stufen');
    expect(g.stufen).toHaveLength(5);
    expect(g.schwellenX).toEqual([]);
  });
});

describe('Aufgabenring je Leitidee (zepf, Mathematik)', () => {
  it('zeichnet einen Ring je Leitidee mit einem Segment je Aufgabe und dem Mittel in der Mitte', async () => {
    const { ringe } = await import('../kern/aufgabenring.js');
    const g = ringe({
      ringe: [
        { id: 'zo', label: 'Zahl', aufgaben: [{ label: '1', wert: 80 }, { label: '2', wert: 70 }, { label: '3', wert: 30 }] },
        { id: 'leer', label: 'Leer', aufgaben: [] },
        null,
      ],
    });
    expect(g.ringe).toHaveLength(1);
    const [zahl] = g.ringe;
    expect(zahl.segmente).toHaveLength(3);
    expect(zahl.mittel).toBe(60);
    expect(zahl.segmente.every((s) => s.pfad.startsWith('M '))).toBe(true);
    // 30 % liegt mehr als 20 Punkte unter dem Mittel von 60 %.
    expect(zahl.auffaellig.map((a) => a.label)).toEqual(['3']);
  });

  it('färbt nach Abstand zur Erwartung und begrenzt die Liste', async () => {
    const { ringe, ausschlag } = await import('../kern/aufgabenring.js');
    expect(ausschlag({ wert: 70, erwartet: 50 })).toBe(1);
    expect(ausschlag({ wert: 70 })).toBeNull();
    // Mittel 40 %: die acht mit 10 % liegen 30 Punkte darunter, gezeigt werden drei.
    const viele = Array.from({ length: 12 }, (_, i) => ({ label: String(i), wert: i < 8 ? 10 : 100 }));
    expect(ringe({ ringe: [{ label: 'X', aufgaben: viele }], hoechstens: 3 }).ringe[0].auffaellig).toHaveLength(3);
    expect(ringe({}).leer).toBe(true);
  });
});

describe('Hinweise nach offengelegten Regeln (alle vier Einrichtungen)', () => {
  const regeln = [
    { id: 'a', kennzahl: 'unter', bezug: 'schule', vergleich: '>=', wert: 5, prioritaet: 'hoch', text: '{unter} % unter, {abstand} mehr als die Schule.' },
    { id: 'b', kennzahl: 'ab3', vergleich: '<', wert: 'ziel', prioritaet: 'niedrig', text: 'Ab Stufe III: {ab3} %.' },
    { id: 'c', kennzahl: 'ab3', vergleich: '>', wert: 90, prioritaet: 'mittel', text: 'fast alle' },
  ];

  it('löst nach Regel aus, sortiert nach Priorität und nennt die Zahlen im Satz', async () => {
    const { hinweise } = await import('../kern/hinweise.js');
    const g = hinweise({ kennzahlen: { unter: 41, schule: 17, ab3: 41, ziel: 50 }, regeln });
    expect(g.hinweise.map((x) => x.id)).toEqual(['a', 'b']);
    expect(g.hinweise[0].text).toBe('41 % unter, 24 mehr als die Schule.');
    expect(g.hinweise[0].regel).toEqual({ kennzahl: 'unter', bezug: 'schule', vergleich: '>=', wert: '5', istText: '24' });
    expect(g.ausgeloest).toBe(2);
  });

  it('zeigt auf Wunsch auch nicht ausgelöste Regeln, hinten', async () => {
    const { hinweise } = await import('../kern/hinweise.js');
    const g = hinweise({ kennzahlen: { unter: 41, schule: 17, ab3: 41, ziel: 50 }, regeln, alleZeigen: true });
    expect(g.hinweise.map((x) => [x.id, x.ausgeloest])).toEqual([['a', true], ['b', true], ['c', false]]);
  });

  it('wertet nie Code aus und übersteht kaputte Regeln', async () => {
    const { hinweise, auswerten } = await import('../kern/hinweise.js');
    expect(auswerten({ kennzahl: 'x', vergleich: '); alert(1); (', wert: 1 }, { x: 5 })).toBeNull();
    expect(auswerten({ kennzahl: 'fehlt', vergleich: '>', wert: 1 }, {})).toBeNull();
    expect(auswerten(null, {})).toBeNull();
    const g = hinweise({ kennzahlen: null, regeln: [null, 'quatsch', { vergleich: '>' }] });
    expect(g.leer).toBe(true);
  });
});

describe('Tabelle der Teilgruppen (indibit, subgroups-table)', () => {
  const eingabe = {
    kennzahlen: [{ id: 'ms', label: 'MS' }, { id: 'unter', label: 'unter MS', richtung: 'niedriger-besser' }],
    oben: [{ id: 'land', label: 'Land', werte: { ms: 80, unter: 20 } }, { id: 'bezirk', label: 'Bezirk', werte: { ms: 78, unter: 22 } }],
    vergleich: 'bezirk',
    gruppen: [
      { id: 'a', label: 'Nord', werte: { ms: 85, unter: 15 } },
      { id: 'b', label: 'Süd', werte: { ms: 69, unter: 31 } },
      { id: 'c', label: 'Ost', werte: {} },
    ],
  };

  it('rechnet den Abstand zum gewählten Vergleich und wertet ihn nach der Richtung der Kennzahl', async () => {
    const { tabelle } = await import('../kern/teilgruppen-tabelle.js');
    const g = tabelle(eingabe);
    expect(g.bezug.id).toBe('bezirk');
    expect(g.oben.map((z) => z.fest)).toEqual([true, true]);
    expect(g.zeilen.map((z) => z.id)).toEqual(['a', 'b', 'c']);
    expect(g.zeilen[0]).toMatchObject({ abstand: 7, wertung: 'guenstig' });
    const unter = tabelle({ ...eingabe, kennzahl: 'unter' });
    expect(unter.zeilen.find((z) => z.id === 'b')).toMatchObject({ abstand: 9, wertung: 'unguenstig' });
  });

  it('sortiert nach Wert, Abstand oder Name, Zeilen ohne Wert hinten', async () => {
    const { tabelle } = await import('../kern/teilgruppen-tabelle.js');
    expect(tabelle({ ...eingabe, richtung: 'auf' }).zeilen.map((z) => z.id)).toEqual(['b', 'a', 'c']);
    expect(tabelle({ ...eingabe, sortierung: 'label', richtung: 'auf' }).zeilen.map((z) => z.label)).toEqual(['Nord', 'Ost', 'Süd']);
    expect(tabelle({}).leer).toBe(true);
    expect(() => tabelle({ kennzahlen: [null], gruppen: [null, 5], oben: 'x' })).not.toThrow();
  });
});

describe('Streudiagramm: Auswahl per Rahmen (zepf, Englisch)', () => {
  it('nimmt die Punkte, deren Mitte im Rahmen liegt, Ecken in beliebiger Reihenfolge', async () => {
    const { imRahmen } = await import('../kern/streudiagramm.js');
    const punkte = [{ id: 'a', x: 10, y: 10 }, { id: 'b', x: 50, y: 50 }, { id: 'c', x: 90, y: 90 }];
    expect(imRahmen(punkte, { x1: 60, y1: 60, x2: 0, y2: 0 })).toEqual(['a', 'b']);
    expect(imRahmen(punkte, { x1: Number.NaN, y1: 0, x2: 1, y2: 1 })).toEqual([]);
    expect(imRahmen(null, { x1: 0, y1: 0, x2: 1, y2: 1 })).toEqual([]);
  });

  it('markiert ausgewählte Punkte', async () => {
    const { geometrie } = await import('../kern/streudiagramm.js');
    const g = geometrie({ auswahl: ['b'], punkte: [{ id: 'a', x: 2, y: 40 }, { id: 'b', x: 3, y: 60 }] });
    expect(g.punkte.find((p) => p.id === 'b').gewaehlt).toBe(true);
    expect(g.punkte.find((p) => p.id === 'a').gewaehlt).toBe(false);
  });
});

describe('Lernpfade aus Aufgabenempfehlungen (ISQ)', () => {
  const pfade = [
    { id: 'p', titel: 'Genau lesen', schritte: [{ id: 'a', titel: 'A', erledigt: true }, { id: 'b', titel: 'B', link: 'javascript:alert(1)' }] },
    { id: 'leer', titel: 'Ohne Schritte', schritte: [] },
    null,
  ];

  it('rechnet den Fortschritt und lässt nur http(s)-Links durch', async () => {
    const { lernpfade } = await import('../kern/lernpfade.js');
    const g = lernpfade({ pfade });
    expect(g.pfade).toHaveLength(1);
    expect(g.pfade[0]).toMatchObject({ erledigt: 1, gesamt: 2, anteil: 50, fertig: false });
    expect(g.pfade[0].schritte[1].link).toBeNull();
    expect(lernpfade({ pfade: 'x' }).leer).toBe(true);
  });

  it('schaltet einen Schritt um, ohne die Eingabe zu ändern, und meldet das Abhaken', async () => {
    const { umschalten } = await import('../kern/lernpfade.js');
    const neu = umschalten(pfade, 'p', 'b');
    expect(neu[0].schritte[1].erledigt).toBe(true);
    expect(pfade[0].schritte[1].erledigt).toBeUndefined();

    const { registrieren } = await import('../webcomponents/index.js');
    registrieren();
    const el = document.createElement('tba3-lernpfade');
    document.body.append(el);
    el.ansicht = 'schueler';
    el.pfade = pfade;
    await Promise.resolve();
    const gemeldet = [];
    el.addEventListener('schritt-erledigt', (e) => gemeldet.push([e.detail.schritt, e.detail.erledigt]));
    el.shadowRoot.querySelectorAll('input[type=checkbox]')[1].click();
    expect(gemeldet).toEqual([['b', true]]);
    el.remove();
  });
});
