// Was die Erhebung vom 1.12.2026 an den Bausteinen nachgezogen hat — je ein
// Verhalten, das das Original hat und unser Baustein vorher nicht.

import { describe, it, expect } from 'vitest';
import { abweichung, wertung } from '../kern/abweichung-je-gruppe.js';
import { einschaetzung } from '../kern/selbsteinschaetzung.js';
import { raster, zustandVon } from '../kern/aufgaben-heatmap.js';
import { homogenitaet, lage } from '../kern/homogenitaet.js';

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
