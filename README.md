# Siyāsat and Samāj: Politics and Society in the Subcontinent

An atlas of politics and society in India, Pakistan and Bangladesh, from the Raj to the present, built as a research instrument. Sixty-seven documents, institutions and episodes, in eight parts, are each read through one governing question:

> When the subcontinent's states were made and remade, who held power, by what claim, who paid, how the centre held its edges, who could call power to account, and what became of each settlement?

Each entry answers six questions: power, warrant, who paid, periphery, check and fate. Each also sits at one of eight levels where the three states are compared directly: the military, the bureaucracy, the political class, the judiciary, civil society and the press, economic elites and the fisc, the centre and its periphery, and the world outside. A seventh part reads the Great Game, then and now: the Durand Line, Caroe's Wells of Power, Gilgit in 1947, Pakistan's alliances and patrons, India's non-alignment and strategic autonomy, and Bangladesh's balancing. An eighth part looks beyond breakup: the Unionists and the United Bengal plan, India's new states, Pakistan's new provinces debate, the Kartarpur Corridor and SAARC. The Big Picture sets the Raj and its three successors against each other at every level.

Around the entries the atlas builds a research canvas:

- **Competing Hypotheses**: twenty-two claims about where the three states are going, from Balkanization and the strategic-partition thesis to geopolitical rent, religion, caste, new provinces, open corridors, reunification and dominance without hegemony, each with its mechanism, the evidence for and against, its nuances, a provisional verdict and the signposts that would change it
- **Futures**: scenarios for each state, with signposts
- **Research Problems**: twenty-eight questions the hypotheses open, with methods
- **Theoretical Lenses**: comparative, institutional and critical theory behind the hypotheses
- **The Library**: sources graded essential, desirable and optional

The atlas is a companion to [Taʿlīm in the Subcontinent](https://github.com/aasem/subcont-edu) and shares its reader and method.

## The non-paper

`nonpaper.html` is the atlas's companion in prose: *South Asia's Three Trajectories*, a non-paper in progress. In diplomatic usage a non-paper is an informal text that floats ideas for discussion without committing its author to them; its verdicts are provisional and will change as the signposts move. The source is `nonpaper/nonpaper.md`; after editing it, rebuild the page with `python3 tools/build_nonpaper.py` (needs `pip install markdown`). Hypothesis numbers (H1–H22) and research problems (R1–R28) link to the atlas automatically.

## What is in the repository

- `index.html` — the atlas: the reader, its styles and the page shell
- `data/frame.js` — the six questions and their classifications, the seven levels and their comparisons, the six parts and their essays, quarrels, open questions, timeline, key words and name links
- `data/hypotheses.js` — the hypotheses, verdicts, research problems, scenarios and lenses
- `data/entries-*.js` — the entries, one file per part
- `data/chart.js` — the Big Picture's cells (levels × states), routes, and short names for tiles
- `data/library.js` — the library, with tiers and the hypotheses each item bears on
- `nonpaper.html`, `nonpaper/nonpaper.md`, `tools/build_nonpaper.py` — the non-paper, its markdown source and its build script
- `readings.js` — the reader's own reading of each entry; write in it directly, or write on the page and use **Copy readings.js**

## Editing an entry

Each entry is a JavaScript object. The fields are:

| Field | Meaning |
|---|---|
| `n`, `by`, `d`, `yr`, `t` | name, actors, date as shown, year for sorting, part |
| `c`, `lv` | country (`raj`, `india`, `pakistan`, `bangladesh`) and level of comparison |
| `pw`, `wa`, `fi`, `pe`, `ch`, `fa` | the six classifications (codes listed in `data/frame.js`) |
| `read`, `ed` | what to read, and where to begin |
| `w`, `a` | the setting, and what it did |
| `pwt`, `wat`, `fit`, `pet`, `cht`, `fat` | the six answers in prose; the first sentence of each appears on the question pages |
| `o` | the strongest objection |
| `hy` | hypotheses it bears on |
| `lib` | phrases that match its sources in the library |
| `v` | what still needs checking against the source |

## Editing a hypothesis

Each hypothesis in `data/hypotheses.js` has an `id`, a family, a verdict (`likely`, `plausible`, `contested`, `unlikely` or `interpretive`), a horizon, the claim, mechanism, evidence for and against, nuance, signposts, research problems and library phrases. Revise the verdict when the signposts move.

The page reads the data files directly, so an edit appears on the next reload. No build step is needed.

## Verification

Recent events were checked against news reports and analyses in December 2026; those sources are marked *seen* in the library. Older dates and attributions follow the standard histories and are listed under *To verify* in each entry. Unless marked *seen*, library items are cited from memory and must be checked before citing.

© 2026 Asim D. Bakhshi. Text and readings: CC BY 4.0. Code: MIT.
