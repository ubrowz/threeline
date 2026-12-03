# Threeline

A bass transcription editor: staff and tab one above the other, with the note
names underneath if you want them — what to play, where to play it, and what it
is called. (It started as three rows on paper, hence the name.)

**→ https://ubrowz.github.io/threeline/**

To practise rather than write: [Thumpline](https://thumpline.com/), by the same
maker, is a bass practice app with a band that plays along.

The two files that get served:

- `index.html` — the landing page
- `bass-notation.html` — the editor itself, 1059 KB

The editor is self-contained and works offline. Transcriptions are saved as
plain `.json` on your own machine; nothing is uploaded anywhere.

**As an app:** open the editor in Chrome or Edge and use the install button at
the right of the address bar (or ⋮ → Cast, save and share → Install page as
app). It then opens from the Dock or Launchpad in its own window, and works
without internet: `sw.js` keeps a copy, which is refreshed whenever it is
opened online. `manifest.webmanifest` and `icons/` make it installable; the
icons are the editor's own, drawn larger. A downloaded copy of the editor
opened as a file needs none of this.

**With Tunewarp and Thumpbox at a gig:** each song in the playlist can carry a
Tunewarp shift (the selector in its row, −12…+12 semitones) and a
[Thumpbox](https://ubrowz.github.io/thumpbox/) board (stored from Thumpbox with
*Store for song*; *TB ✕* forgets it). With them open in another window or tab
of the same browser, opening a song from the list (or `n` for the next one)
sets Tunewarp to its shift and loads its board in Thumpbox. Once a list has any
shift, a song without one sets Tunewarp back to 0 (as played); a song without a
board leaves Thumpbox as it is. Both are saved with the list. All must be
opened from the same site (ubrowz.github.io, installed or not); the messages go
through the browser itself (a `BroadcastChannel`), so it works offline.

The one exception is opt-in. The editor can read a picture of bass tab (a
screenshot from a tab site, a photo of a book) and turn it into notes, and that
is done by Claude: when you press *Read it*, the picture goes to Anthropic's API
under your own API key. The key is kept in your browser only, never in the
editor file or in your songs, and without one the feature does nothing.

Besides its own `.json` it opens MIDI files, iReal Pro charts and Guitar Pro
files (`.gp` from Guitar Pro 7 and 8, and `.gp5`, `.gp4`, `.gp3`) as a draft to
start from. From a Guitar Pro file it takes the bass track with its strings,
frets and tuning, rhythm, techniques, repeats, sections and chords. Guitar Pro 6
(`.gpx`) is not read; save it as `.gp` or `.gp5` first.

## Working on it

`bass-notation.html` is the editor and is edited directly — it has no build step
and nothing to install. Open it in a browser and it runs.

The one outside piece is [VexFlow](https://github.com/0xfe/vexflow) 4.2.2 (MIT;
its Bravura glyphs are under the SIL Open Font License), embedded unmodified in
its own `<script>` with both licences above it. It draws only the Staff + TAB
view (`drawVexSystem`), which can be edited in as well as practised from;
everything else is Threeline's own SVG. It is
the `vexflow-bravura.js` build from npm, about 560 KB of the editor's size.

`index.html` is generated. It embeds its images and notation so that it is a
single file with no external requests, which makes the built page unreadable, so
edit the source and rebuild:

    # change the words, the layout, the styling
    $EDITOR src/landing.html
    python3 build.py

    python3 build.py --check     # report only, write nothing

    src/landing.html        the page: copy, styling, the audio player
    src/assets/             the photograph and the screenshot
    src/demo/               the notation shown on the page

The built `index.html` is committed because GitHub Pages serves it straight from
the repository. The editor's size is measured during the build and stamped into
both the download button and this file, so it cannot fall out of date.

The notation on the page is the editor's own output rather than a drawing of it.
When the editor's rendering or playback changes, regenerate it — this drives the
real editor in headless Chrome and keeps what it produces:

    node src/demo/make-demos.mjs
    python3 build.py

## Licence

MIT — see [LICENSE](LICENSE). Use it, change it, pass it on.
