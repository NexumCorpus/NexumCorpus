# How to read the cover

![Eight tracks on a half-twisted ribbon, with one cut in Likeness called out.](public/plate.svg)

Pick the orange ring. That is shot 11 of *Likeness*, starting at frame 191. The next shot starts at 222 and the one after that at 246. Together, the two shots occupy 55 frames. Change their order on paper, leave the voice alone and ask where you would look for a difference. The field guide takes you to frame 1,349.

## Drawing from an edit

Each of the eight films in [First Light](https://github.com/NexumCorpus/First-Light) gets a separate track across the width of a half-twisted ribbon. Every shot starts at one of the 422 dots. Travel around the ribbon by the fraction of the film elapsed, starting at zero and ending at one. A longer shot gets a larger dot, up to a cap. Color distinguishes the tracks. The wire lines describe the surface. They do not claim a relationship between films.

This is a projection. Marks can overlap. Read the exact [public frame register](https://github.com/NexumCorpus/First-Light/blob/ef2106c432b9903a8d9d6b85ba7ab6d66f7487f1/cuts.json) for timing. Frame numbers start at zero. The end of an interval is the first frame beyond it.

The wordmark pairs a plain sans serif with an italic serif. Measurements use monospace. The warm accent marks a choice or a point of attention. On a dark ground the tracks run from violet to ice blue to orange. Both versions have text alternatives.

## Reproduce the plate

Use Python 3.10 or newer with the standard library. From this checkout, pass the public `cuts.json` from First Light at commit `ef2106c`. The drawing script checks its SHA-256 after normalizing CRLF line endings. It needs no footage.

```sh
python -I tools/cover.py ../First-Light/cuts.json --check
```

Omit `--check` to redraw [the profile cover](nexum-hero.svg) and [the web plate](public/plate.svg). The positions, sizes, colors and drawing order are set in [cover.py](tools/cover.py).

## Read the field guide

Download [nexum.html](https://github.com/NexumCorpus/NexumCorpus/releases/download/field-guide-1/nexum.html) and open it in a browser. The six cases work offline. Use a mouse or tab into each set of choices and press the arrow keys. The links out to GitHub require a connection.

The diagrams illustrate a paper edit and a selection of saved outcomes. The choices switch between those views. The page runs no models, compiles no software and sends no data. Follow the source links to inspect each experiment.

The site and offline guide share [one component](app/page.tsx) and [one stylesheet](app/globals.css). To rebuild both, use Node.js 22.13 or newer and the committed lockfile.

```sh
npm ci
npm run edition
npm run check
npm run lint
npm run build
```

`npm run edition` writes the single HTML file with its styles and plate embedded. `npm run check` type-checks the project, compares the offline edition with a fresh render and checks the internal links. No server is needed to read the offline copy.
