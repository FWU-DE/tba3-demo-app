// Der Reiter „Rückmeldeelemente" zeichnet den Katalog aus
// `apps/shared/konsortium.js` mit den Daten der gewählten Ebene.
//
// Geprüft wird das, was still kaputtgehen kann: dass jeder Katalogeintrag
// vorkommt (ein vergessener fiele niemandem auf, weil die Seite lang ist), dass
// ein Eintrag mit Datenweg wirklich zeichnet statt eine leere Karte zu
// hinterlassen, und dass einer ohne Baustein sagt, warum — statt nichts.

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BAUSTEINE, rueckmeldungenZu } from '../../../../../shared/konsortium.js';

const stufen = (typ, id) => ({
  id,
  type: typ,
  name: id,
  domain: { name: 'le' },
  competenceLevels: [
    { nameShort: 'I', name: 'Unter Mindeststandard', descriptiveStatistics: { total: 2, mean: 0.5, frequency: 1 } },
    { nameShort: 'III', name: 'Regelstandard', descriptiveStatistics: { total: 2, mean: 0.5, frequency: 1 } },
  ],
});

const aufgabe = (iqbId, mean) => ({
  iqbId,
  name: iqbId,
  position: 1,
  exercise: { name: 'Geheimsache' },
  descriptiveStatistics: { total: 2, mean },
  parameters: {
    competenceLevel: { nameShort: 'II' },
    solutionFrequencyPrimarySchool: 0.6,
  },
});

const gruppenItems = {
  data: [{ id: 'g1', type: 'group', domain: { name: 'le' }, items: [aufgabe('D38701', 0.8), aufgabe('D38702', 0.4)] }],
};

const schuelerItems = {
  data: [
    { id: 's1', type: 'student', name: 'Anna B.', domain: { name: 'le' },
      covariates: [{ type: 'gender', value: 'f' }],
      items: [aufgabe('D38701', 1), aufgabe('D38702', 0)] },
    { id: 's2', type: 'student', name: 'Ben C.', domain: { name: 'le' },
      covariates: [{ type: 'gender', value: 'm' }],
      items: [aufgabe('D38701', 0), aufgabe('D38702', 1)] },
  ],
};

const api = {
  getGroupCompetenceLevels: vi.fn(),
  getGroupItems: vi.fn(),
  getGroupAggregations: vi.fn(),
  getSchoolCompetenceLevels: vi.fn(),
  getSchoolItems: vi.fn(),
  getSchoolAggregations: vi.fn(),
  getStateCompetenceLevels: vi.fn(),
  getStateItems: vi.fn(),
  getStateAggregations: vi.fn(),
  getMaterials: vi.fn(),
};

vi.mock('../../../services/tba3Api', () => ({ tba3Api: api }));

const { FilterProvider } = await import('../../../context/FilterContext');
const { default: ReportElementsView } = await import('../ReportElementsView');

const zeichnen = () => render(
  <FilterProvider>
    <ReportElementsView />
  </FilterProvider>,
);

describe('Rückmeldeelemente', () => {
  beforeEach(() => {
    Object.values(api).forEach((fn) => fn.mockReset());
    // Die Stufen-Antwort hängt am Datentyp: type=students liefert eine Zeile je
    // Schüler:in, alles andere die Aggregatebene.
    const stufenAntwort = (id, params = {}) => Promise.resolve({
      data: params.type === 'students'
        ? [stufen('student', 's1'), stufen('student', 's2')]
        : [stufen('group', id)],
    });
    api.getGroupCompetenceLevels.mockImplementation(stufenAntwort);
    api.getSchoolCompetenceLevels.mockImplementation(stufenAntwort);
    api.getStateCompetenceLevels.mockImplementation(stufenAntwort);

    const itemAntwort = (_id, params = {}) =>
      Promise.resolve(params.type === 'students' ? schuelerItems : gruppenItems);
    api.getGroupItems.mockImplementation(itemAntwort);
    api.getSchoolItems.mockImplementation(itemAntwort);
    api.getStateItems.mockImplementation(itemAntwort);

    // Aggregation nach Geschlecht — für die Lösungsquote nach Merkmal.
    const merkmalAntwort = (id) => Promise.resolve({
      data: [{
        id, type: 'group', aggregations: [
          { type: 'gender', value: 'f', descriptiveStatistics: { mean: 0.61, total: 12 } },
          { type: 'gender', value: 'm', descriptiveStatistics: { mean: 0.54, total: 11 } },
        ],
      }],
    });
    api.getGroupAggregations.mockImplementation(merkmalAntwort);
    api.getSchoolAggregations.mockImplementation(merkmalAntwort);
    api.getStateAggregations.mockImplementation(merkmalAntwort);

    // Material aus dem Entwurf /materials, an Stufe I gehängt — die Stufe, auf
    // der in diesen Daten die Hälfte der Lerngruppe steht.
    api.getMaterials.mockResolvedValue({
      data: [{ id: 'm1', title: 'Lesespur', kind: 'support', attachments: [{ scope: 'competence-level', refName: 'Ia' }] }],
    });

    window.history.replaceState({}, '', '/');
    localStorage.clear();
  });

  it('führt jeden Baustein des Katalogs mit einer eigenen Karte', async () => {
    zeichnen();
    await waitFor(() => expect(api.getGroupItems).toHaveBeenCalled());

    for (const baustein of BAUSTEINE) {
      expect(screen.getByTestId(`baustein-${baustein.id}`), baustein.id).toBeInTheDocument();
    }
  });

  it('zeichnet jeden Baustein, für den ein Datenweg hinterlegt ist', async () => {
    zeichnen();

    for (const baustein of BAUSTEINE.filter((b) => b.quelle)) {
      await waitFor(
        () => expect(screen.getByTestId(`zeichnung-${baustein.id}`)).toBeInTheDocument(),
        { timeout: 3000 },
      );
    }
  });

  it('sagt bei einem Baustein ohne Datenweg, woran es liegt', async () => {
    zeichnen();
    await waitFor(() => expect(api.getGroupItems).toHaveBeenCalled());

    // Der Verlauf über Messzeitpunkte ist gebaut, aber die Schnittstelle
    // liefert eine Erhebung — die Karte muss das sagen statt leer zu bleiben.
    const verlauf = await screen.findByTestId('ohne-daten-verlauf-ueber-messzeitpunkte');
    expect(verlauf.textContent).toMatch(/Erhebungen|measurements/);

    // Die Gebietskarte hat einen Baustein, aber die Schnittstelle keine
    // Ortsangaben — die Karte sagt, was fehlt.
    const karte = screen.getByTestId('ohne-daten-gebietskarte');
    expect(karte.textContent).toMatch(/Ortsangabe|location/);
  });

  it('verbindet den Befund mit Material aus /materials', async () => {
    zeichnen();
    const zeichnung = await screen.findByTestId('zeichnung-materialanbindung', {}, { timeout: 3000 });
    const el = zeichnung.querySelector('tba3-materialanbindung');
    await waitFor(() => expect(el.shadowRoot.textContent).toContain('Lesespur'));
    expect(el.shadowRoot.querySelector('.befund').textContent).toBe('50 % der Lerngruppe auf Stufe I');
    expect(el.shadowRoot.querySelector('.aussen').textContent).toMatch(/Entwurf/);
  });

  it('zeigt im Einzelbericht einen Code statt des Namens', async () => {
    zeichnen();
    const zeichnung = await screen.findByTestId('zeichnung-einzelbericht', {}, { timeout: 3000 });
    const el = zeichnung.querySelector('tba3-einzelbericht');
    await waitFor(() => expect(el.shadowRoot.textContent).toContain('Schüler:in A'));
    expect(el.shadowRoot.textContent).not.toContain('Anna');
  });

  it('ordnet im geführten Ablauf andere Bausteine als Schritte', async () => {
    zeichnen();
    const zeichnung = await screen.findByTestId('zeichnung-gefuehrter-ablauf', {}, { timeout: 3000 });
    const ablauf = zeichnung.querySelector('tba3-gefuehrter-ablauf');
    expect(ablauf.querySelector('[slot="ueberblick"]').tagName.toLowerCase()).toBe('tba3-uebersichtskarten');
    expect(ablauf.querySelector('[slot="vergleich"]')).not.toBeNull();
    await waitFor(() => expect(ablauf.shadowRoot.querySelector('slot').name).toBe('ueberblick'));
  });

  it('zeigt zu jedem Baustein, welche Einrichtungen ihn genannt haben', async () => {
    zeichnen();
    await waitFor(() => expect(api.getGroupItems).toHaveBeenCalled());

    const karte = screen.getByTestId('baustein-gefuehrter-ablauf');
    // Den geführten Ablauf nennen nur die beiden Berichte des Kompetenzstands
    // Mathematik — dieselbe Einrichtung, also eine Marke, nicht zwei.
    expect([...new Set(rueckmeldungenZu('gefuehrter-ablauf').map((r) => r.einrichtung))]).toEqual(['kt']);
    expect(within(karte).getAllByTestId('traeger-kt')).toHaveLength(1);
    expect(within(karte).getByTestId('traeger-kt')).toBeInTheDocument();
    expect(within(karte).queryByTestId('traeger-isq')).toBeNull();
  });

  it('schränkt den Katalog auf eine Einrichtung ein', async () => {
    zeichnen();
    await waitFor(() => expect(api.getGroupItems).toHaveBeenCalled());

    await userEvent.selectOptions(screen.getByTestId('elemente-einrichtung'), 'zepf');

    const vomZepf = BAUSTEINE.filter((b) => rueckmeldungenZu(b.id).some((r) => r.einrichtung === 'zepf'));
    expect(vomZepf.length).toBeGreaterThan(0);
    expect(vomZepf.length).toBeLessThan(BAUSTEINE.length);

    for (const baustein of vomZepf) {
      expect(screen.getByTestId(`baustein-${baustein.id}`), baustein.id).toBeInTheDocument();
    }
    // Den geführten Ablauf nennt das zepf nicht — er darf jetzt nicht dastehen.
    expect(screen.queryByTestId('baustein-gefuehrter-ablauf')).toBeNull();
    expect(screen.getByTestId('elemente-anzahl').textContent).toContain(String(vomZepf.length));
  });
});
