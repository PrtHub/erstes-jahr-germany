# erstes-jahr-germany

**Ankunft: Freiburg** — An interactive, text-first German life simulator (Goethe **A1 → B1**) built like a playable European indie film.

Step off an ICE train at Freiburg Hauptbahnhof with two heavy suitcases, €450, and 14 days to survive all the way to *Die Anmeldung* at the *Bürgeramt*.

---

## Features (Season 1 · Episode 1 — *„Endlich in Freiburg“*)
- **Real Germany vs. Textbook German:** Authentic Freiburg scenes (*Hauptbahnhof*, *Stadtbahnbrücke*, *VAG Linie 4*, *StuSie*), fast natural German with real survival escapes (*„Wie bitte? Langsamer, bitte?“*), and pure-German tappable signs & ticket machines.
- **Tap-Any-Word Pocket Dictionary:** Instant translations, `der` / `die` / `das` gender color-coding, compound word breakdowns (*Stadt + Bahn + Brücke*), and 100% free `de-DE` German pronunciation (`1× Normal` & `0.6× Langsam`).
- **Active Learning Mechanics:** Toggleable **Grammar X-Ray**, **3-Tier Freeze Shield** hints, **Decode Choices**, **Sentence-Order Snapping (*Satzbau*)**, **DeutschPhone**, auto-collected **Notizbuch**, **Verlauf** dialogue log, full **← Zurück** undo, and post-episode **Auswertung**.
- **Art & Soundtrack:** Franco-Belgian watercolor-and-ink Freiburg backdrops & character portraits paired with 5 adaptive scene soundtrack MP3s.

## Tech Stack
- **Frontend:** Vite + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion
- **Narrative Engine:** Ink (`inkjs`)
- **State & Audio:** Zustand + Web Audio API + Web Speech API (`de-DE`)

## Run Locally
```bash
npm install
npm run dev
```

## Planning & Build Docs
- [docs/idea.md](./docs/idea.md)
- [docs/series-bible.md](./docs/series-bible.md)
- [docs/season1-freiburg-map.md](./docs/season1-freiburg-map.md)
- [docs/architecture.md](./docs/architecture.md)
- [docs/progress.md](./docs/progress.md)
