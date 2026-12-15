# Design document

## Readers

Campus visitors, students, and anyone curious about Berkeley's trees can look up a species
from the Forest Science Tree Trail and explore the named places on Esri World Imagery.
The map is not a current tree inventory or navigation map.

## Data

The app's 25 trail species, selected natural-history notes, and eight stops with described
locations come from the [UC Berkeley Forest Science Tree Trail PDF](http://gif.berkeley.edu/documents/UCB%20Forestry%20Tree%20Trail.pdf)
(4 pages). The [Trees of the Berkeley Campus booklet](https://creeks.berkeley.edu/sites/default/files/publications/treesoftheberkeleycampus.pdf)
(52 scanned pages) is linked for further reading; it is not parsed as app data. Esri World
Imagery is served from Esri's public ArcGIS tile endpoint and works without an API key.
Leaflet renders and navigates the tiles. Eight landmark descriptions come from the trail
guide; stops 1–17 and 19–25, plus stop 18's Campanile pin, use coordinates supplied by the app
user. The other guide landmark anchors are approximate, not surveyed tree coordinates.

## Interactions

The search field matches common names, scientific names, notes, and described locations.
Leaflet provides map pan and zoom over the Esri satellite layer. The location dropdown
shows all 25 stops or only the twenty-five mapped locations. Selecting a stop in the list or
a map pin updates the detail panel. Search results filter the list and pins.

## Path

Path 1, a static web app, keeps the explorer easy to publish on GitHub Pages. The browser
requests public Esri imagery tiles directly, without a server or API key.

## Dependencies

Leaflet 1.9.4 (loaded from unpkg) provides map rendering, pan/zoom, and markers. Esri's
World Imagery tile service provides the satellite basemap; attribution is shown on the map.
Approximate landmark coordinates were referenced against OpenStreetMap.

## Tests

`tests/test_app.py` checks Leaflet initialization and zoom, Esri tile loading, trail count,
filtering, search, details, empty results, browser errors, and phone-width overflow. Tile
responses are mocked for deterministic browser tests. The tests cannot verify the historic
guide's facts against a modern inventory or establish exact tree positions.

## License

The app code is offered under MIT; see `LICENSE`. Esri World Imagery is subject to Esri's
service terms and is not redistributed by the app; the map includes required attribution.
OpenStreetMap landmark references are © OpenStreetMap contributors under ODbL. The linked
UC Berkeley PDFs do not state a reuse license in the documents. The app links to them and
paraphrases short factual notes; it does not redistribute their scans or illustrations.

## Accessibility and layout

The interface uses native search/select controls and buttons, visible keyboard focus, text
labels in addition to marker colors, and a single-column layout on narrow screens. The
Playwright smoke test checks a 390 px-wide viewport; keyboard and screen-reader testing
should also be done manually before publication.
