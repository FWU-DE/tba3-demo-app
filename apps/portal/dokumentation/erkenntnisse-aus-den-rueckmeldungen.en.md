# Findings from the reports

Besides the building blocks, the consortium's eleven reports contain
rationales, rules and texts. They record what the institutions learned over
three years with teachers, school leaders and school supervision. This page
collects what can be reused, each with its source.

Survey date: **1 December 2026**. The building blocks themselves are under
[Building blocks of the reports](/dokumentation/bausteine-der-rueckmeldungen).

**On reuse:** the source code of kompetenztest.de, zepf and indibit
(tba3-elements, specification) is MIT-licensed; texts from it can be reused
with a copyright notice. The documentation of the indibit demo and the ISQ
portal carry no licence and their source is not public; from those, this page
only describes findings. Details at the end of the page.

## What has changed since October

- **zepf** released **TBA3 1.0** on 30 October. The three reports now read their
  data through the shared API, say "Lerngruppe" (learning group) instead of
  "Klasse" (class) throughout and share one start page. New features include
  groupable item rings in mathematics, a metric menu for the deviation per
  learning group, and the rule not to mix solution rates from different test
  booklets. Every module now has a "Design/Idee" section describing what the
  participating teachers and school leaders wanted.
- **kompetenztest.de** did not change its code but added detailed rationales
  to all four READMEs.
- **indibit**: library and demos unchanged. Two proposals are open in the
  specification: a general filter parameter (PR #55, breaks `domain`) and
  figures for wrong and skipped items (`descriptiveStatistics.other`, PR #57).
- **ISQ**: the portal was redeployed on 19 November; access is granted on
  request. The source code is still not publicly reachable.

## What teachers need from a report

- **Timely, tailored, actionable.** That is how both kompetenztest.de
  mathematics reports sum up their starting point.
- **Publish only once fair comparison values exist.** The mathematics class
  report explains why: whoever opens a report without them does not come back.
- **Show rather than explain.** In zepf's development groups teachers asked for
  visualisations with little text. The comparison with school and state was
  contested, so it can be switched off on every chart.
- **Interpretation aids to switch on**, not as mandatory text (Lernstand-Barometer).
- **The VERA cycle as structure.** The Lernstand-Barometer arranges its menu
  along the cycle of the comparative tests: preparation, administration,
  marking, analysis, measures and their planning (`InfoPage.vue`).

## Rules for reports to students

From the mathematics student report (kompetenztest.de):

- VERA is not an individual diagnosis. The wording stays careful.
- A sub-area is reported only if it has **at least five items**.
- No numbers and **no state or fair comparison**. The report should reach the
  students quickly instead of waiting for comparison values.
- Every student gets **at least one strength**. Three or more weak areas share
  one page, so the negative does not dominate.
- For students the key ideas are sorted by result, for teachers they keep a
  fixed order.

## Making comparisons honest

- **Do not mix test booklets.** Solution rates from different booklets can be
  neither compared nor pooled; competence levels can, because they are anchored
  on the same scale (zepf, `slBooklets.js`; indibit, tba3-elements).
- **Colour by favourable and unfavourable, not by direction.** A rising share
  below the minimum standard is bad even though the bar goes up (zepf 1.0,
  deviation per learning group).
- **±5 percentage points** as the threshold for "notable" is used by indibit
  and zepf alike, and by our building block.
- **Strengths and weaknesses against the corrected state mean**, because item
  difficulty distorts raw solution rates; deliberately limited to three
  (mathematics class report).
- **Homogeneity as one value.** The class report shows the class's spread as one
  marker between "rather homogeneous" and "rather heterogeneous", computed from
  the standard deviation the API delivers in `aggregations`.
- **Ranges instead of class comparison for supervision.** The indibit demo shows
  school supervision the range between classes and keeps individual classes
  collapsed.

## Reading progressions

- **A change is not proof.** The repeated measurement (kompetenztest.de) explains
  how to read progressions: rising, stable or falling, short-term fluctuation or
  stable pattern. That something changes after a support measure does not show
  that the measure caused it.
- **Cohorts are not a longitudinal study.** zepf's school-leader report compares
  successive year groups. That is different from measuring the same group
  repeatedly.

## Hints that show their rule

Four institutions generate hints automatically. What they share: the rule is
visible, and the hint states its figures.

- **Repeated measurement** (kompetenztest.de): "Besonderheiten hervorheben"
  marks standstill against the previous point, more than 10 % and more than two
  errors in one part, and subtests more than eight points apart. The rules are
  shown in the interface.
- **Mathematics student report** (kompetenztest.de): six special cases, such as
  few attempted but mostly correct items, each with advice for the teacher. They
  take working time and unattempted items into account.
- **School leaders** (zepf): text templates with placeholders for general
  statements, praise and alarm (`info-boxes.json`).
- **School leaders and supervision** (indibit): a rule catalogue applied to key
  figures yields cards with a priority, the figures in the sentence and prompts
  for discussion. The interpretation deliberately sits outside the API, as a
  setting each state defines itself.
- **Feedback portal** (ISQ): the report for school supervision uses fixed
  thresholds instead of comparison groups, for example for the share of levels
  I and II or IV and V; hints on individual characteristics compare against a
  reference band.

In one of the originals the labels of two levels of a rule are swapped, in the
code as in the documentation. A disclosed rule should therefore be tested too.

## Self-assessment

The Lernstand-Barometer (kompetenztest.de) lets students assess how well they
did right after the test. Teachers had asked for this.

- Voluntary, per domain, on a five-step scale. The scale's wording is explicitly
  a placeholder that must fit the subject and school track.
- "Good" is equated with competence level III. That is an assumption still to
  be tested.
- One level apart counts as "roughly matches".
- The result is a basis for conversation. The printout has lines for agreed
  learning goals.

## Support groups and material

- **indibit** splits the class by solution rate into four groups (up to 25 %,
  up to 50 %, up to 75 %, above), named intensive support, support,
  consolidation and challenge. Teachers move children via a click menu. The
  assignment lasts only for the session, for data protection. If material is
  missing, the group says so.
- **kompetenztest.de** forms three training groups by score thresholds in the
  repeated measurement and attaches material to each.
- **ISQ** builds learning paths from recommended items for students to work
  through, and is trialling individually generated tasks (both marked beta).

## Explanation and accessibility

- **Glossary in the text.** At zepf, technical terms in running text are
  clickable and open their explanation. Every term has synonyms.
- **The glossary as data.** The 57 terms of the zepf reports are available as
  data for the `<tba3-glossar>` building block at `/gemeinsam/glossar-zepf.js`
  (MIT, © zepf), and the skill uses them to explain technical terms.
- **The tour from the glossary.** The steps of the guided tour are derived from
  the glossary entries; a new step needs no code change (zepf,
  `docs/tutorial-tour-system.md`).
- **Implementation standards** (zepf, `docs/standards-reference.md`):
  - Colour pairs that stay distinguishable with colour-vision deficiency
    (Okabe-Ito).
  - Level colours come from the data.
  - Each chart is one tab stop with arrow keys, every mark has a label for
    screen readers, every chart has a table.
  - Differences in percentage points, missing values as "–".
- **Codes by default.** The Lernstand-Barometer shows codes instead of names;
  names can only be assigned in the user's own browser.
- **Focus handling and read-aloud** in both mathematics reports
  (kompetenztest.de).

## What applies to the whole application

Nine ideas from the reports concern the whole application rather than a single
display. They therefore have no element; whoever assembles a report from
the building blocks has to build them in.

- **Role views** (kompetenztest.de, ISQ): supervision, leadership, teacher and
  student see the same data at their own depth. All four views are built from
  the same library.
- **Filter bar** (indibit, ISQ): level, subject, year and data type belong in
  the address bar. Otherwise a view cannot be shared, and the back button does
  not return to the previous view.
- **Working state** (ISQ, zepf): saving filters, notes and comments. A report
  is rarely read in one sitting.
- **Export the report** and **Export with a selection** (kompetenztest.de,
  ISQ, zepf): meetings work with printouts. Choose what goes in
  before exporting; a report containing everything does not get read.
- **Names versus codes** (kompetenztest.de): one action that replaces names
  with codes, for projectors and screen sharing.
- **Explanatory texts** (all): keep tooltips, glossary and tours separate from
  the data, so text can change without touching the analysis.
- **Bilingualism** (ISQ): the language choice belongs to the reader and holds
  in every view; data stay untranslated.
- **Accessibility** (all, see above): set it down as checkable requirements.

## Cross-check per report

As of 1 December 2026: every building block the catalogue assigns to a report
has an element, except the ideas for the whole application above.

| Report | Building blocks | of which without an element |
|---|---|---|
| kompetenztest.de, repeated measurement German 3 | 11 | Role views, Names versus codes |
| kompetenztest.de, Lernstand-Barometer German 8 | 14 | Role views, Export the report, Names versus codes, Explanatory texts |
| kompetenztest.de, mathematics: student report | 6 | Accessibility |
| kompetenztest.de, mathematics: class report | 8 | Explanatory texts |
| indibit, class report | 11 | – |
| indibit, school report | 12 | Filter bar |
| indibit, school supervision report | 9 | Filter bar |
| ISQ, feedback portal | 21 | Role views, Filter bar, Working state, Export the report, Explanatory texts, Bilingualism, Accessibility |
| zepf, mathematics 3 | 10 | Explanatory texts, Export with a selection, Working state |
| zepf, English 8 | 11 | Explanatory texts, Export with a selection, Working state |
| zepf, school leadership | 12 | Explanatory texts, Export with a selection, Working state |

## What this means for the building blocks

The comparison also showed where our building blocks fell short of the
originals. Caught up with this survey:

| Building block | New |
|---|---|
| Self-assessment | Level scale (`stufen`) instead of percentages, tolerance in levels (`toleranz`, default 1) |
| Item heatmap | Answer matrix with three states per cell: correct, wrong, not attempted (`skala: 'zustand'`) |
| Item heatmap | Select rows with a checkbox, e.g. children for a support group (`auswaehlbar`, event `auswahl-geaendert`) |
| Deviation per learning group | Colouring by favourable and unfavourable (`richtung: 'niedriger-besser'`), read out in words; metric menu (`kennzahlen`) |
| Learning progress as figures | Zones per measurement point (`zonen` on the point), like the per-grade zones of the repeated measurement |
| Item heatmap | Sorting by result or name (`sortierung`), correct cells coloured by item attribute (`nachMerkmal`) |
| Scatter plot | Two solution rates against each other, e.g. reading against listening, with thresholds on both axes (`xSkala: 'prozent'`) |
| Item ring per key idea | new: one ring per key idea, one segment per sub-item, notable sub-items below |
| Hints following disclosed rules | new: rules over key figures yield cards with a priority, the figures in the sentence, a prompt and the visible rule; fixed comparisons only, never code |
| Table of subgroups | new: schools or classes sortable, parent levels fixed on top, metric menu, difference by favourable and unfavourable |
| Scatter plot | Selection by drawing a frame (`auswahlRahmen`, event `auswahl-geaendert`) |
| Learning paths | new: paths from recommended items with progress; students tick off steps (view `schueler`) |
| All charts | "Show as table": a toggle on every chart shows the same figures as a table, as zepf does throughout |
| Homogeneity of the learning group | new: one marker per group from the standard deviation, as in the mathematics class report |

Still open:

| Building block | What the original can do in addition |
|---|---|
| Self-assessment | Agreed learning goals on the printout |
| Learning progress as figures | Click to the individual view |
| Competence level bar | Switch to difference in percentage points, comparison can be switched off |

Every building block this comparison added now has an element. The
**learning paths** (ISQ) get their data from outside, because item catalogue and
recommendations are not part of the API; the block only computes progress and
reports what was ticked off.

The eight older entries of the element layer without an element have one too
since then: material link-up, awards, individual report, guided sequence, area
map, questionnaire scales, item browser and item preview. Where the data do not
come from the API (locations, questionnaires, item content) or come from a
draft (`/materials`), the element says so visibly. Only the framework blocks
remain without an element, because they are properties of the whole
application.

## Sources and licences

| Institution | Source | Licence |
|---|---|---|
| kompetenztest.de | READMEs and source code of the four repositories at github.com/kompetenztestde | MIT; illustrations of the mathematics reports CC BY-SA 4.0 (outermedia GmbH) |
| zepf | github.com/zepf-RPTU/TBA3, version 1.0, and the documentation at zepf-rptu.github.io/TBA3/docs/ | MIT, © zepf, RPTU |
| indibit | tba3-elements and specification (github.com/indibit-eu) | MIT, © indibit GmbH |
| indibit | Documentation of the demo (apps.indibit.eu/tba3/docs/) | none stated: only described here |
| ISQ | Feedback portal (tba3.isqberlin.de) | none stated, source not public: only described here |
