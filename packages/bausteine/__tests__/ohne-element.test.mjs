// Acht Katalogeinträge, die bis Dezember 2026 kein Element hatten. Vier haben
// Daten, die nicht aus der Schnittstelle kommen (Ortsangaben, Fragebögen,
// Aufgabeninhalte) oder aus einem Entwurf (/materials); diese Elemente sagen
// es sichtbar.

import { describe, it, expect, beforeEach } from 'vitest';
import { registrieren } from '../webcomponents/index.js';
import { materialanbindung, passung } from '../kern/materialanbindung.js';
import { auszeichnungen } from '../kern/auszeichnungen.js';
import { einzelbericht } from '../kern/einzelbericht.js';
import { ablauf } from '../kern/gefuehrter-ablauf.js';
import { gebietskarte, klasse, projizieren } from '../kern/gebietskarte.js';
import { fragebogenskalen, kennwerte } from '../kern/fragebogenskalen.js';
import { aufgabenbrowser, passt, sammeln } from '../kern/aufgabenbrowser.js';
import { aufgabenvorschau } from '../kern/aufgabenvorschau.js';

const gezeichnet = () => new Promise((r) => queueMicrotask(r));

async function element(name, props) {
  registrieren();
  const el = document.createElement(`tba3-${name}`);
  document.body.append(el);
  el.props = props;
  await gezeichnet();
  return el;
}

const ereignis = (el, typ) => new Promise((r) => el.addEventListener(typ, (e) => r(e.detail), { once: true }));

beforeEach(() => document.body.replaceChildren());

describe('Materialanbindung', () => {
  const materialien = [
    { id: 'a', titel: 'Lesespur', fach: 'Deutsch', stufen: ['I'], bereiche: ['Lesen'], link: 'javascript:alert(1)' },
    { id: 'b', titel: 'Hörspiel', fach: 'Deutsch', stufen: ['I'], bereiche: ['Zuhören'] },
    { id: 'c', titel: 'Brüche', fach: 'Mathematik', stufen: ['I'], bereiche: ['Lesen'] },
  ];

  it('ordnet nach Passung, schließt fremde Fächer aus und lässt nur http(s)-Links durch', () => {
    const g = materialanbindung({ anfrage: { fach: 'deutsch', stufe: 'I', bereich: 'Lesen' }, materialien });
    expect(g.materialien.map((m) => m.id)).toEqual(['a', 'b']);
    expect(g.materialien[0].gruende).toEqual(['fach', 'stufe', 'bereich']);
    expect(g.materialien[0].link).toBeNull();
    expect(passung(materialien[2], { fach: 'Deutsch' })).toBeNull();
    expect(materialanbindung({ materialien, hoechstens: 1 }).weitere).toBe(2);
    expect(materialanbindung({ materialien: 'x' }).leer).toBe(true);
  });

  it('zeigt den Hinweis auf den Entwurf und meldet die Wahl', async () => {
    const el = await element('materialanbindung', { befund: 'Stufe I', anfrage: { fach: 'Deutsch' }, materialien });
    expect(el.shadowRoot.querySelector('.aussen').textContent).toMatch(/Entwurf/);
    const gewaehlt = ereignis(el, 'material-gewaehlt');
    el.shadowRoot.querySelector('.material').click();
    expect((await gewaehlt).id).toBe('b');
  });
});

describe('Auszeichnungen', () => {
  it('zeigt nur erfüllte Regeln und sagt, wie viele geprüft wurden', async () => {
    const props = {
      kennzahlen: { regel: 71, schule: 58 },
      regeln: [
        { id: 'ja', kennzahl: 'regel', bezug: 'schule', vergleich: '>=', wert: 10, text: '{abstand} über der Schule' },
        { id: 'nein', kennzahl: 'regel', vergleich: '>', wert: 90, text: 'fast alle' },
        { id: 'kaputt', kennzahl: 'fehlt', vergleich: '>', wert: 1, text: 'x' },
      ],
    };
    const g = auszeichnungen(props);
    expect(g.auszeichnungen).toEqual([{ id: 'ja', text: '13 über der Schule', regel: 'regel − schule >= 10' }]);
    expect(g.geprueft).toBe(2);
    const el = await element('auszeichnungen', props);
    expect(el.shadowRoot.textContent).toContain('1 von 2 Regeln erfüllt');
  });
});

describe('Einzelbericht', () => {
  it('zeigt Stufe, Gekonntes und nächsten Schritt, ohne Vergleich', async () => {
    const props = { name: 'Anna', bereiche: [{ id: 'le', label: 'Lesen', stufe: 'III', gekonnt: ['finden'], naechsterSchritt: 'schließen' }, null] };
    const g = einzelbericht(props);
    expect(g.bereiche).toHaveLength(1);
    expect(g.bereiche[0].index).toBe(2);
    const el = await element('einzelbericht', props);
    const text = el.shadowRoot.textContent;
    expect(text).toContain('ohne Rangliste und ohne Note');
    expect(text).toContain('Nächster Schritt: schließen');
    expect(el.shadowRoot.querySelectorAll('.treppe i.erreicht')).toHaveLength(3);
  });
});

describe('Geführter Ablauf', () => {
  it('begrenzt den aktiven Schritt und wechselt mit Weiter', async () => {
    expect(ablauf({ schritte: [{ id: 'a' }, { id: 'b' }], aktiv: 9 }).aktiv).toBe(1);
    expect(ablauf({ schritte: 'x' }).leer).toBe(true);
    const el = await element('gefuehrter-ablauf', { schritte: [{ id: 'a', titel: 'Eins' }, { id: 'b', titel: 'Zwei' }] });
    expect(el.shadowRoot.querySelector('slot').name).toBe('a');
    const gewechselt = ereignis(el, 'schritt-gewechselt');
    [...el.shadowRoot.querySelectorAll('.fuss button')][1].click();
    expect(await gewechselt).toEqual({ index: 1, id: 'b', titel: 'Zwei' });
    await gezeichnet();
    expect(el.shadowRoot.querySelector('slot').name).toBe('b');
    expect(el.shadowRoot.querySelector('[aria-current="step"]').textContent).toContain('Zwei');
  });
});

describe('Gebietskarte', () => {
  it('rechnet Lage und Farbklassen und zählt Schulen ohne Ort', () => {
    const lage = projizieren([{ lat: 52, lon: 13 }, { lat: 53, lon: 13 }]);
    expect(lage[0].y).toBe(1);
    expect(lage[1].y).toBe(0);
    expect(lage[0].x).toBeCloseTo(0.5);
    expect(klasse(10, 10, 40)).toBe(0);
    expect(klasse(40, 10, 40)).toBe(2);
    const g = gebietskarte({ schulen: [{ id: 'a', name: 'A', lat: 52, lon: 13, wert: 10 }, { id: 'b', name: 'B', lat: 999, lon: 13 }], richtung: 'niedriger-besser' });
    expect(g.ohneOrt).toBe(1);
    expect(g.schulen[0].klasse).toBe(1);
  });

  it('sucht an Ort und Stelle und sagt, dass die Orte von außen kommen', async () => {
    const el = await element('gebietskarte', { schulen: [{ id: 'a', name: 'Nordschule', lat: 52.5, lon: 13.4, wert: 80 }, { id: 'b', name: 'Südschule', lat: 52.4, lon: 13.4, wert: 60 }] });
    expect(el.shadowRoot.querySelector('.aussen').textContent).toMatch(/keine Geodaten/);
    const suche = el.shadowRoot.querySelector('input');
    suche.value = 'nord';
    suche.dispatchEvent(new Event('input'));
    expect([...el.shadowRoot.querySelectorAll('li')].map((li) => li.hidden)).toEqual([false, true]);
    expect(el.shadowRoot.querySelectorAll('circle.blass')).toHaveLength(1);
    const gewaehlt = ereignis(el, 'schule-gewaehlt');
    el.shadowRoot.querySelector('circle').dispatchEvent(new MouseEvent('click'));
    expect((await gewaehlt).name).toBe('Nordschule');
  });
});

describe('Fragebogenskalen', () => {
  it('ordnet Kennwerte, ergänzt fehlende mit dem Median und rechnet auf die Skala', () => {
    expect(kennwerte({ median: 3, q1: 3.5, q3: 2 })).toEqual({ min: 2, q1: 3, median: 3, q3: 3, max: 3.5 });
    expect(kennwerte({ q1: 2 })).toBeNull();
    const g = fragebogenskalen({ skalen: [{ id: 'sw', label: 'SW' }], gruppen: [{ label: '3a', werte: { sw: { min: 1, q1: 2, median: 2.5, q3: 3, max: 4 } } }] });
    expect(g.zeilen[0].boxen[0].lage.median).toBeCloseTo(0.5);
    expect(fragebogenskalen({ antworten: { min: 5, max: 1 } }).antworten).toMatchObject({ min: 1, max: 4 });
  });

  it('zeichnet Boxen und sagt, dass die Daten von außen kommen', async () => {
    const el = await element('fragebogenskalen', { skalen: [{ id: 'sw', label: 'SW' }], gruppen: [{ label: '3a', werte: { sw: { median: 3 } } }] });
    expect(el.shadowRoot.querySelectorAll('rect.box')).toHaveLength(1);
    expect(el.shadowRoot.querySelector('.aussen').textContent).toMatch(/nicht Teil der TBA3-Schnittstelle/);
  });
});

describe('Aufgabenbrowser', () => {
  const aufgaben = [{ id: 'LE-1', titel: 'Geheimsache', stufe: 'II', bereich: 'Lesen' }, { id: 'ZH-2', titel: 'Kaninchen', stufe: 'I', bereich: 'Zuhören' }];

  it('sucht, filtert nach Stufe und sammelt', () => {
    expect(passt(aufgaben[0], 'geheim')).toBe(true);
    expect(passt(aufgaben[0], '', 'I')).toBe(false);
    expect(sammeln(['a'], 'b')).toEqual(['a', 'b']);
    expect(sammeln(['a', 'b'], 'a')).toEqual(['b']);
    expect(aufgabenbrowser({ aufgaben, sammlung: ['ZH-2'] }).gesammelt).toBe(1);
  });

  it('filtert an Ort und Stelle und meldet die Sammlung', async () => {
    const el = await element('aufgabenbrowser', { aufgaben });
    const stufe = el.shadowRoot.querySelector('select');
    stufe.value = 'I';
    stufe.dispatchEvent(new Event('change'));
    expect([...el.shadowRoot.querySelectorAll('li')].map((li) => li.hidden)).toEqual([true, false]);
    expect(el.shadowRoot.querySelector('.stand').textContent).toBe('1 von 2 Aufgaben, 0 gesammelt');
    const geaendert = ereignis(el, 'sammlung-geaendert');
    el.shadowRoot.querySelector('[aria-pressed]').click();
    expect(await geaendert).toEqual({ id: 'LE-1', gesammelt: true, sammlung: ['LE-1'] });
    expect(el.shadowRoot.querySelector('.aussen')).not.toBeNull();
  });
});

describe('Aufgabenvorschau', () => {
  it('ist zu, bis sie offen ist, und lässt nur http(s)-Bilder zu', () => {
    expect(aufgabenvorschau({ aufgabe: { id: 'x', titel: 'X' } }).offen).toBe(false);
    expect(aufgabenvorschau({ aufgabe: 'kaputt', offen: true }).aufgabe).toBeNull();
    expect(aufgabenvorschau({ offen: true, aufgabe: { titel: 'X', bild: 'data:image/png;base64,AA' } }).aufgabe.bild).toBeNull();
  });

  it('öffnet als Dialog und schließt mit Escape', async () => {
    const el = await element('aufgabenvorschau', { offen: true, aufgabe: { id: 'LE-1', titel: 'Geheimsache', text: 'Lies.', loesungshaeufigkeit: 41 } });
    const dialog = el.shadowRoot.querySelector('[role="dialog"]');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.textContent).toContain('41 %');
    const zu = ereignis(el, 'geschlossen');
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(await zu).toEqual({ id: 'LE-1' });
    await gezeichnet();
    expect(el.shadowRoot.querySelector('[role="dialog"]')).toBeNull();
  });
});
