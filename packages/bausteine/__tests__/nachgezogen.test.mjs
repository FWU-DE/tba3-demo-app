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
