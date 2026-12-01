<!-- Übersetzung von demo-rezepte.md, sha256:726dfee3469d16b2762aa3898ca10d4ccb65136726cf532e52eb5fa7b5d79df0 -->

# TBA3 demo application: recipes

The [recipes for the interface](rezepte.md) answer which request fits which
question. This document describes what a user interface does with the answers.
The examples come from this repository's demo application. They describe
patterns, not components; each of them can be rebuilt in another application.

This document belongs to this site and is maintained here, not in
`indibit-eu/tba3`.

## Showing individual results without showing names: observer mode

### The situation

Analyses at the individual level are rarely read alone. They are shown on the
projector in the class conference, shared on screen in a video call, or attached
as a screenshot to a bug report. Often someone is watching who may see the
numbers but not the names behind them.

Not showing the individual level at all in such situations does not help: anyone
discussing support needs needs the individual row, and the distribution across
the group says nothing about that. What is needed is the same content without the
name.

### The toggle

For this, the header of the demo application has a toggle with an eye, labeled
“Names” or “Observer” (`apps/demo/src/components/layout/Header.jsx`). One click
switches the entire application, not just one view, because the projector shows
the next view too.

The state lives next to the filters in `FilterContext`
(`apps/demo/src/context/FilterContext.jsx`), because every view that shows names
already depends on that context:

```jsx
const { observerMode } = useFilters();

<span className={observerMode ? 'blur select-none' : ''}>
  {student.firstName} {student.lastName}
</span>
```

There are two classes: `blur` softens the text, and `select-none` keeps anyone
from selecting the illegible name with the mouse and copying it to the clipboard.

![Student list in observer mode: gray smears where the names would be; next to them, learning group, subject, grade, and competence level remain readable.](/dokumentation/bilder/observer-liste-en.png "The student list with observer mode switched on. Only the first column is blurred. Learning group, subject, grade, and competence level stay readable, because otherwise the view would be no use for the conversation.")

### What gets hidden

| Place | normally | in observer mode |
|---|---|---|
| Student list | first and last name | blurred |
| Member list of a custom group | first and last name | blurred |
| Selection list in the group editor | first and last name | blurred |
| Data sheet (modal and full view) | name as heading | blurred |
| Student map, point label | initials (`AM`) | `••` |
| Student map, tooltip | name | blurred |

For the point label, blurring is not enough: even blurred, two initials are still
two characters in a known position, and in a class of twelve they identify the
person. So they are replaced (`StudentMapCard.jsx`). Where only a few characters
need hiding, they have to be removed.

### What stays visible on purpose

Class, subject, grade, competence level, and the covariates stay readable. What
is hidden is the person, not the result.

This also shows what the mode does not protect against. Anyone who knows the
class can often infer the person from class, gender, and language spoken at home;
in a group of twelve, one covariate is sometimes enough. Observer mode protects
against people who do *not* know the group: in a full room in front of the
projector, during screen sharing, in a screenshot. No anonymization that leaves
the results in place protects against the colleague who teaches the class.

### What the mode does not do

- **The name is still in the DOM.** `blur` is a display filter, not a redaction.
  In the developer console, in the page source, and for screen readers, the name
  is there unchanged. The mode makes the name invisible but does not remove it.
- **The export carries the real name.** The PDF of an individual report writes the
  name and file name unchanged (`apps/demo/src/utils/studentPdfExport.js`), even
  with observer mode switched on. This is defensible because a report goes to the
  person themselves, and a PDF without the name would be useless there. So far,
  however, it has not been an explicit decision. Anyone adopting the pattern
  should make that decision deliberately.
- **The toggle does not survive a reload.** It lives in `useState`, not in the
  address bar: after `F5` the names are back, and a shared deep link does not
  carry the mode. For a toggle flipped during a conversation, that is enough. As
  the default for an “observer” role it would not be.

### Where the boundary really lies

With the delivering system. The interface does not require a real name: `name` on
the value group is described in the specification as “label of the value group”,
and the example there is already `Schüler 1`. Whether a response with
`type=students` contains a name, an abbreviation, or a pseudonym is decided by
whoever delivers it, not by the user interface that displays it. For value groups
and `type`, see the [endpoint reference](endpunkt-referenz.md).

The demo application itself has no real names. It generates them
deterministically in the browser (`apps/demo/src/utils/studentData.js`) so that a
user interface with names can be shown. So observer mode protects nothing here.
It shows a pattern for a real application.

For a real project, this gives the following order:

1. Don't deliver names where none are needed. Pseudonymization belongs in the
   backend, not in a CSS filter.
2. Show names only where the role needs them (the class teacher needs them, the
   school supervisory authority does not).
3. For situations in which someone is watching, add a toggle like this one.

Observer mode is step 3. It does not replace steps 1 and 2.

### Building it yourself

Independent of the framework, you need:

1. **A flag in a place every view already knows**, that is, context, store, or
   whatever the application has for this. A separate toggle per view would be
   wrong, because whoever flips it wants it flipped everywhere.
2. **A rule for what it affects.** In short: the name and nothing else.
   Everything else is result and stays readable.
3. **Special handling for short forms.** Initials, abbreviations, and avatars
   with letters are replaced instead of blurred, because there few characters sit
   in a fixed position.
4. **A test that checks both:** that the name is hidden *and* that the result
   next to it is still readable. In this repository,
   `e2e/demo-schueler.spec.js` checks this against the shipped build.

## A report that leaves the building: PDF export

### The situation

An analysis that exists only in the browser does not help at a parent-teacher
meeting, nor in the class teacher's binder. What is needed is a file that can be
printed, passed on, and filed, and that is readable without the application.

The demo application produces two PDFs. They look alike because they use the same
drawing helpers, but they answer different questions:

| | individual report | material assignment |
|---|---|---|
| Trigger | button in a person's data sheet | button in the materials view |
| Module | `studentPdfExport.js` | `pdfExport.js` |
| Scope | one page per person | one page per group, plus divider pages |
| Content | competence level reached, results by sub-domain, recommended materials | assigned materials by competence level |
| File name | `Rueckmeldung_{Nachname}_{Vorname}.pdf` | `tba3_{Gruppe}_{Datum}.pdf` |

![An A4 page: a blue band with the student's name at the top, below it a colored box with the competence level reached, a list of sub-domains each with its own level, and three material cards with QR codes.](/dokumentation/bilder/pdf-rueckmeldung-en.png "The individual report. The name is in the header; observer mode deliberately does not apply here. The footer marks the addresses as demo URLs.")

![An A4 page titled “By competence level”, below it a colored bar for the competence level and three material cards with QR codes.](/dokumentation/bilder/pdf-materialzuordnung-en.png "The material assignment, here the section for one competence level. Both outputs use the same header, footer, material card, and QR code. That is why they look alike even though they come from different modules.")

The same content is also available as a Common Cartridge (`.imscc`,
`commonCartridgeExport.js`), for the learning management system instead of the
printer. The PDF is the output for people, the cartridge the one for machines.
Usually both are needed.

### Everything in the browser, nothing on a server

Both outputs are created in the browser. No report data goes to a service for
this; there is no export endpoint and no intermediate storage on third-party
infrastructure. Only the file in the download folder leaves the device.

That is why this design is an option for individual data at all. A server-side
PDF service would have to receive names and results, and then data processing
agreements, retention, and deletion periods would have to be settled. Anyone who
later moves the export to a server is shifting more than computing load.

### Loaded only on click

jsPDF is large. So it is not part of the bundle loaded at startup; it is loaded
only when someone exports:

```jsx
const handleDownloadPDF = async () => {
  setPdfLoading(true);
  try {
    const { exportStudentPDF } = await import('../../utils/studentPdfExport');
    await exportStudentPDF(student);
  } finally {
    setPdfLoading(false);
  }
};
```

For scale: the demo application's main bundle is around 870 KB, the lazily loaded
chunk with jsPDF and the QR generator around 410 KB, the one for the Common
Cartridge around 100 KB. Bundled statically, the first page load would grow by
more than half, for a feature most visits never use.

The `finally` is needed: without it, the button would stay in its loading state
after an error.

A lazily loaded chunk can be missing from the build or sit under the wrong path,
and neither shows up during development. The E2E tests therefore wait for the
download event (`e2e/demo-schueler.spec.js`, `e2e/demo-materialien.spec.js`). A
file that arrives also shows that the chunk is being shipped.

### The language is fetched on click, not when the module loads

The labeled constants live at module level, but are fetched again at the start of
every export:

```js
let { COMPETENCE_LEVELS, GRADES, SUBJECTS } = konstantenJetzt();

export const exportStudentPDF = async (student) => {
  ({ COMPETENCE_LEVELS, GRADES, SUBJECTS } = konstantenJetzt());
  // …
};
```

This looks like double work, but it is needed: the module is loaded on the first
export, and the language can still be switched afterward. Without the second
line, the PDF would show the language that was active at the first click, and the
error would be hard to trace back to the time the module was loaded. Everything
translated outside a component therefore calls `uebersetze()` at call time
instead of at import time.

### What the standard font can do — and what it can't

jsPDF ships with PDF's 14 standard fonts; Helvetica is used. It covers Western
Europe: umlauts, accents, and ß are rendered correctly. Emoji come out as
unreadable characters, and the material types in the demo application carry
emoji in the user interface.

So every string passes through `safe()` before it goes into the PDF:

```js
export const safe = (str) =>
  String(str ?? '').replace(
    /[\u{1F000}-\u{1FFFF}]|[\u{2600}-\u{27BF}]|[\u{FE00}-\u{FE0F}]|\u{FEFF}/gu,
    ''
  ).trim();
```

For this purpose the simple solution is enough, because emoji are only
decoration here. For names that don't fit into WinAnsi (Cyrillic, Greek, Turkish
ı, Polish ł), removing characters no longer helps, because parts of the name
would be missing. Then an embedded font is needed (`pdf.addFileToVFS` and
`pdf.addFont`), and the bundle grows by the font file. For a project with real
student data, that should be the default.

### QR codes up front, because drawing is synchronous

Every material card carries a QR code. Generating it is asynchronous, placing it
in the PDF is not: `pdf.addImage` does not accept a promise. So the codes are
generated before the drawing loop starts:

```js
const qrCodes = await Promise.all(
  materialien.map((m) => generateQR(m.url || getMaterialUrl(m)).catch(() => null))
);
```

The codes are generated at the same time instead of one after another, and the
`catch` returns `null`. If a QR code fails, the card has no image, but the export
continues. When someone has started an operation and is waiting for the result,
partial output is almost always better than an error message.

In the demo application the codes deliberately lead nowhere:
`https://tba3.bildung.example/materialien/{id}` is a placeholder address, and the
footer of every page says so (“Demo-URLs – keine echten Links”, “demo URLs – not
real links”). Printouts are often still read years later. A dead link that is not
marked as such then misleads readers who no longer know where the sheet came
from.

### Page breaks are computed by hand

jsPDF has no text flow. There is a pointer `y` that the drawing code moves
forward. Whether the next block still fits on the page has to be checked
**before** drawing:

```js
if (y + CARD_H > PAGE_H - 16) {
  drawFooter(pdf, datum);
  pdf.addPage();
  y = MARGIN;
}
drawMaterialCard(pdf, material, y, qrCodes[i]);
y += CARD_H + 4;
```

The footer is drawn on the **old** page before the new one begins. Anyone who
wants to set all footers at the end has to walk through every page again and can
easily miss the last one. The block heights are constants (`CARD_H`,
`LEVEL_BAR_H`, `HEADER_H`) rather than numbers in the drawing code. A card height
maintained in two places will otherwise eventually break the page in the wrong
spot.

### What the export does not do

- **Observer mode does not apply.** The individual report carries the real name in
  the header and in the file name, even while the user interface is blurring every
  name. For a report to the person themselves, that is right, because a sheet
  without a name could not be matched to anyone. But it is a *silent* exception to
  a protection someone switched on, and should therefore be decided explicitly;
  see [observer mode](demo-rezepte.md#what-the-mode-does-not-do).
- **The file is checked, not its content.** The E2E tests show that a click
  produces a PDF file with the expected name. No test checks whether the correct
  competence level is in it; that would require reading the PDF back. The content
  is better secured one level down, at the functions that prepare the values.
- **There is no preview.** The click creates the file and starts the download.
  The content is only visible in the viewer.

### Building it yourself

1. **Load only on click.** A PDF library does not belong in the bundle that is
   loaded on every visit.
2. **Translate at call time, not at import time.** Otherwise the output stays in
   the language of the first click.
3. **Settle the font before the content.** Which characters can appear in the
   document decides whether the standard font is enough. This should be settled
   before the first layout, not after the first report of broken names.
4. **Everything asynchronous before the drawing loop.** Images, QR codes, and
   lazily loaded data are fetched first; the loop itself stays synchronous and
   therefore readable.
5. **Partial output before an error message.** Decorative parts may be missing;
   essential parts must be there.

## An assistant that can read the results: the MCP server

> **A pilot, not a product.** The server described here came out of the
> feasibility study and answers only one question: *Is this possible, and what
> would it take?* It is not a recommendation for operation and not part of the
> interface. A project should rely on it only once the questions in the section
> “What real operation would have to solve” have been answered.

What this looks like for teachers is shown in the sub-concept
[An assistant that can read the results](machbarkeitsstudie-assistent.md),
with three conversations as a mockup.

### The idea

An analysis interface answers the questions that were anticipated when the user
interface was designed. “Which task formats in 8b are below the state average,
and is there material for them?” is not one of them. The question involves three
endpoints and a catalog, and building a separate view for every such combination
is not feasible.

With the Model Context Protocol, you describe the available queries to the
language model, and the model combines them itself. The questions do not have to
be known in advance. The pilot tests whether the TBA3 endpoints can be described
in a way that produces useful answers.

### What the server offers

Seven tools (`mcp-server/server-impl.js`). How to start and connect the server
and which environment variables exist is in the package README. This section
describes what is behind the tools:

| Tool | behind it |
|---|---|
| `tba3_list_entities` | schools, learning groups, federal states — built in, not from the interface |
| `tba3_list_subjects` | the four subjects |
| `tba3_list_grades` | grade 3 and grade 8 |
| `tba3_get_competence_levels` | `GET /{ebene}/{id}/competence-levels` |
| `tba3_get_aggregations` | `GET /{ebene}/{id}/aggregations` |
| `tba3_get_items` | `GET /{ebene}/{id}/items` |
| `tba3_list_materials` | a built-in materials catalog, not an endpoint |

Four tools answer “What is there?”, three “What does it look like?”. This split
is essential: a model that has to guess an identifier like `8b-mathe` often
guesses plausibly and wrongly. The three `get` tools pass the request through to
the interface, each with `entityType`, `entityId`, and the `type` parameter.

The demo application's help view lists the same seven tools in a table of its
own. To keep the two lists from drifting apart, anyone extending the server must
also update the view in `apps/demo/src/components/HelpView.jsx`.

### Two ways in

The same server (`createMcpServer()`) runs over two transports:

- **stdio** (`index.js`) for a development environment on the same machine. The
  client starts the process itself; there is no port and no network boundary.
- **Streamable HTTP** (`server-http.js`) for a deployment. `POST /mcp` works
  deliberately without a session (`sessionIdGenerator: undefined`): each request
  creates a server instance that disappears afterward. This makes the service
  arbitrarily scalable, and it stores nothing, including anything it could use to
  recognize a caller.

The core knows nothing about the transport. The tools are described once, and
the mode of operation decides which transport carries them.

### Where it runs — and where it doesn't

In the **Docker image**: `docker-entrypoint.sh` starts it on port 3000, nginx
passes `/mcp` through to it, and `TBA3_API_BASE_URL` points by default to the mock
in the same container. The image is also built separately
(`ghcr.io/FWU-DE/tba3-demo-app-mcp`) so the server can be run without the site.

![The “Help” tab of the demo application: the MCP server heading, below it a box on running the MCP server in Docker with the example command for the container.](/dokumentation/bilder/mcp-hilfe-en.png "The help tab of the demo application explains how to connect. Below it (cut off here) is the client configuration.")

**Not** on the public deployment: `vercel.json` has no `/mcp` route, and there is
no function there that speaks MCP. The help view therefore checks `/mcp` on the
same site when it opens. If nobody answers there (404), it says so and shows a
placeholder address in the examples; in the container it shows the real one.
`VITE_MCP_HTTP_URL` fixes the address at build time. The pilot can therefore only
be demonstrated from the container.

### What real operation would have to solve

Technically, the pilot works. The harder questions remain open, and they have to
be settled before any operation:

- **There is no authentication.** Whoever reaches `/mcp` reaches every learning
  group, every school, and every state. The pilot is protected only as long as its
  container cannot be reached.
- **There is no caller.** The server calls the interface without an identity. So
  it cannot restrict anything to “your class”. A role and permission layer is not
  provided for.
- **Individual data goes to a language model.** All three data tools accept
  `type=students`. Whatever comes back goes to the client and thus to the model
  behind it, depending on the setup to a third-party service. This has to be
  decided before the first line of code, not after the prototype; see
  [observer mode](demo-rezepte.md#where-the-boundary-really-lies), where the
  same boundary is described from the user interface's side.
- **The server is untested.** `mcp-server/` is deliberately not a workspace (its
  own lockfile, its own Docker context) and so does not run with `npm test`. That
  is acceptable for a pilot, not for a service that hands out results data.
- **The directory is built in, not queried.** Learning groups, schools, subjects,
  grades, and the materials catalog are in `server-impl.js`. For the pilot that is
  right, and the README explains why: a tool that first has to make a request to
  say which requests are possible does not help. What remains open is where a real
  server would get the directory from. The interface has no endpoint that lists
  learning groups, and for a caller without an identity the answer would not be
  unambiguous.

### What to take away from it

Regardless of whether an MCP server is the end result:

1. **Lookup tools first.** A model that has to guess identifiers will guess. The
   three list tools cost little and noticeably improve the hit rate.
2. **One tool per endpoint**, not one tool per question. The questions cannot be
   anticipated anyway; that is why the pilot was built.
3. **Separate the core from the transport.** What the tools do does not depend on
   stdio or HTTP, and separated, both can be operated.
4. **Settle the data protection question first.** A prototype that already hands
   out individual data has made that decision silently.

Starting, environment variables, connecting to Claude Code or Cursor, and the
image from CI are covered in the
[README of the MCP package](https://github.com/FWU-DE/tba3-demo-app/blob/main/mcp-server/README.md).
