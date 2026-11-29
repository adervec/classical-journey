# The Classical Journey

**Live: https://adervec.github.io/classical-journey/**

A personal listening companion: a catalogue of about 8,300 works, the classical canon in
chronological order plus a journey for every other genre (jazz, rock, folk, hip-hop, electronic and
more). Every work has a full entry: what the music is, the world it came from, what most listeners
miss, how judgment has changed, and how to listen. Theory stops sit where history invented the idea.

- **Nothing is hosted here.** Each work links to live searches on YouTube, Spotify, Apple Music, the
  Internet Archive, IMSLP and Wikipedia, and the built-in player finds a free Internet Archive
  recording at the moment you press play.
- **Your data stays yours.** Progress, ratings and notes live in your browser. Optional cloud sync
  keeps one file in your own private app folder and merges devices record by record; nothing goes to
  any other service, and there is no analytics.
- **17 languages** for the interface (16 machine translated, and marked as such), colour themes,
  offline use, autoplay with spoken notes, a blind listening quiz, and "Something new" for one-tap
  discovery.

## Run and test

This repository is the published site: static files, no build step, no dependencies.

```
npx serve .                      # or any static file server, then open the printed address
npm i --no-save playwright-core && node .github/smoke.mjs     # the CI smoke test (needs Chrome)
```

## How it is built

`index.html` is one page of plain HTML, CSS and JavaScript. The catalogue is `db.js` (the index)
plus `prose*.js` (the write-ups, fetched when a work opens); `locales/` holds the translations and
`app-data.json` lists every place the app keeps a reader's data. These files are generated from the
catalogue data and build scripts, which are kept outside this repository. Shared pieces (font,
themes, languages, cloud sync, the cowork panel) come from the maker's house scripts; the rules the
app follows are the
[house standards](https://github.com/adervec/CoworkSyncHub/blob/main/HOUSE-STANDARDS.md).

## Reuse

Built with Claude Code. Released under the MIT licence (see `LICENSE`): take it, change it, reuse
the ideas.
