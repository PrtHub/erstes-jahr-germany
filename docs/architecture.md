# Technical & Narrative Architecture — *Ankunft: Freiburg*

This document defines the exact folder layout, `inkjs` scripting conventions, TypeScript contracts, and learning subsystems so the codebase stays clean from Episode 1 through Episode 10 (and future Seasons 2–3).

---

## 1. Tech Stack

- **Build & UI:** Vite + React 19 + TypeScript (strict mode) + Tailwind CSS v4
- **Narrative Runtime:** `inkjs` (runs compiled Ink JSON stories 100% client-side)
- **State & Persistence:** `zustand` + `localStorage` persistence middleware
- **Animation & Polish:** `framer-motion` + `lucide-react`

---

## 2. Planned Directory Structure

```text
learning-german/
├── docs/
│   ├── series-bible.md            # World, cast, tone, core mechanics
│   ├── season1-freiburg-map.md    # 10-episode Goethe A1 curriculum & story arc
│   └── architecture.md            # This file
├── public/
│   ├── assets/
│   │   ├── scenes/                # Illustrated Freiburg backdrops (.webp/.png)
│   │   ├── portraits/             # Character expressions: <char>_<mood>.png
│   │   └── audio/                 # Optional ambient loops & UI SFX
├── src/
│   ├── engine/
│   │   ├── inkRunner.ts           # Wrapper around inkjs Story, tag parser, save/load
│   │   ├── tagParser.ts           # Parses # scene:, # speaker:, # mood:, # mechanic:, etc.
│   │   ├── tokenizer.ts           # Splits German lines into clickable dictionary tokens
│   │   └── grammarXray.ts         # Annotates V2 verb, Accusative, separable prefixes
│   ├── store/
│   │   └── useGameStore.ts        # Euros, Kultur-Meter, relationships, Notizbuch, settings
│   ├── data/
│   │   ├── characters.ts          # Cast metadata (name, default register, portrait paths)
│   │   ├── scenes.ts              # Backdrop metadata & lighting filters
│   │   ├── dictionary.ts          # Season 1 A1 curated German-English lexicon + gender/forms
│   │   └── episodes/
│   │       ├── ep01.ink           # Human-readable screenplay source
│   │       ├── ep01.story.json    # Compiled inkjs JSON (or compiled in dev/build)
│   │       └── ep01.meta.ts       # Episode title, A1 goals, props, Satzbau challenges
│   ├── components/
│   │   ├── stage/
│   │   │   ├── SceneBackdrop.tsx  # Illustrated backdrop + atmospheric overlay + camera drift
│   │   │   ├── CharacterStage.tsx # Animated character portraits with mood transitions
│   │   │   └── HudBar.tsx         # Top HUD: Euros, Kultur-Meter, X-Ray, Gender, Phone, Notizbuch
│   │   ├── dialogue/
│   │   │   ├── DialogueBox.tsx    # Cinematic dialogue box + Sie/du badge + speaker tag
│   │   │   ├── InteractiveText.tsx# Tap-any-word tokens + gender colors + Grammar X-Ray
│   │   │   ├── WordPopover.tsx    # Instant lexical card (gender, plural, verb stem, gloss)
│   │   │   └── ChoiceList.tsx     # Consequential choices + Freeze Shield hint button
│   │   ├── mechanics/
│   │   │   ├── SatzbauModal.tsx   # Sentence-order snapping challenge + 3-tier Freeze Shield
│   │   │   ├── PropInspector.tsx  # In-world reading (DB board, Speisekarte, Formular, Receipt)
│   │   │   └── EpisodeAutopsy.tsx # Post-episode debrief: upgrades, Euros, A1 skills
│   │   └── overlays/
│   │       ├── DeutschPhone.tsx   # Diegetic phone: Chat, DB/VAG, Konto, Briefkasten
│   │       └── NotizbuchDrawer.tsx# Auto-collected phrases, vocab & A1 grammar notes
│   ├── App.tsx
│   └── main.tsx
```

---

## 3. Ink Tag Protocol (How Scripts Control the "Movie")

Writers author episodes in clean `.ink` files. Simple `# key: value` tags on any line control visuals, audio, *DeutschPhone* notifications, and interactive learning mechanics—with zero React code mixed into the script.

```ink
# scene: hbf_platform
# lighting: morning_gold
# ambience: train_station
# speaker: narrator
Der ICE aus Frankfurt hält an Gleis 3. Zwei schwere Koffer, ein neuer Anfang — willkommen in Freiburg.

# speaker: local_passerby
# mood: friendly
# register: Sie
# xray: v2=brauchen
Entschuldigung, brauchen Sie Hilfe mit dem Koffer?

# vocab: der_koffer, die_hilfe, brauchen
# phone_ping: jonas_welcome
# freeze_hint_1: Polite 'Sie' + 'Ja, bitte' or 'Nein, danke'
# freeze_hint_2: Ja, vielen Dank! Wo ist bitte...?
# freeze_hint_3: Ja, vielen Dank! Wo ist bitte die Straßenbahn?
+ [„Ja, vielen Dank! Wo ist bitte die Straßenbahn?“] -> polite_reply
+ [„Hey, wo ist die Tram?“] -> casual_faux_pas
+ [*(Inspect the station signs first)* # prop: hbf_signboard] -> read_signs
```

### Supported Tag Reference

| Tag | Example | Engine Behavior |
| :--- | :--- | :--- |
| `# scene:` | `# scene: baeckerei_becker` | Crossfades background to the specified Freiburg backdrop |
| `# lighting:` | `# lighting: rainy_afternoon` | Applies atmospheric color grade / weather overlay |
| `# speaker:` | `# speaker: frau_becker` | Sets dialogue nameplate & brings character onto stage |
| `# mood:` | `# mood: skeptical` | Swaps character portrait expression (`neutral`, `warm`, `confused`, `impatient`, `amused`, `stern`) |
| `# register:` | `# register: Sie` | Displays `Sie (Formal)` or `du (Casual)` pill on dialogue box |
| `# prop:` | `# prop: v_ticket_kiosk` | Opens an interactive in-world prop/document overlay |
| `# satzbau:` | `# satzbau: ep01_ask_tram` | Triggers a Sentence-Order Snapping challenge before advancing |
| `# phone_ping:` | `# phone_ping: jonas_arrival` | Pushes a message to *DeutschPhone* with subtle unread badge |
| `# euro:` | `# euro: -2.80` | Updates player *Konto* balance & logs a transaction in *DeutschPhone* |
| `# kultur:` | `# kultur: +5` | Adjusts *Kultur-Meter* and shows a subtle toast (`+5 Kultur · Höfliches „Sie“`) |
| `# vocab:` | `# vocab: die_fahrkarte, entwerten` | Auto-saves key phrases/words into the player's *Notizbuch* with scene context |
| `# upgrade:` | `# upgrade: blunt_want_to_haette_gern` | Queues a phrasing upgrade for the post-episode Autopsy screen |
| `# xray:` | `# xray: v2=fährt;sep=ab;acc=die Fahrkarte` | Supplies exact grammar-role spans for Grammar X-Ray mode |
| `# freeze_hint_1..3:` | `# freeze_hint_1: ...` | Configures the 3-tier Freeze Shield rescue hints for the current decision |

---

## 4. Core TypeScript Data Contracts

### Dictionary Entry (Tap-Any-Word)
```ts
export type NounGender = 'der' | 'die' | 'das' | 'plural' | null;

export interface LexiconEntry {
  id: string;                 // e.g. "die_fahrkarte"
  lemma: string;              // "Fahrkarte"
  forms: string[];            // ["Fahrkarte", "Fahrkarten"] (matched case-insensitively)
  partOfSpeech: 'noun' | 'verb' | 'adj' | 'adv' | 'prep' | 'pron' | 'phrase';
  gender: NounGender;
  plural?: string;            // "die Fahrkarten"
  english: string;            // "ticket (transit)"
  note?: string;              // "Must be stamped (entwertet) on Freiburg trams!"
  cefr: 'A1' | 'A2' | 'B1';
}
```

### Persistent Game State (`useGameStore`)
```ts
export interface GameState {
  playerName: string;
  currentEpisode: number;
  day: number;                           // Day 1..14 until Anmeldung deadline
  euros: number;                         // Starts at 450.00
  kulturMeter: number;                   // 0..100 (starts at 50)
  relationships: Record<string, number>; // jonas, frau_becker, herr_hoffmann, mina
  transactions: BankTransaction[];       // Displayed in DeutschPhone -> Konto
  messages: PhoneMessage[];              // Displayed in DeutschPhone -> Chat
  notizbuch: NotebookEntry[];            // Auto-saved vocab & phrases with context
  pendingUpgrades: PhrasingUpgrade[];    // Shown in Episode Autopsy
  completedEpisodes: number[];
  settings: {
    showGenderColors: boolean;
    showGrammarXray: boolean;
    showEnglishHints: boolean;
    audioMuted: boolean;
  };
  inkSaveJson: string | null;            // Exact inkjs Story.state.ToJson() snapshot
}
```

---

## 5. Compilation Workflow for Ink Scripts

`inkjs` includes a built-in TypeScript/JS `Compiler` (`inkjs/full`) **and** a tiny runtime (`inkjs`).
- **During v1 development:** We can compile `.ink` files right at import/load time using `inkjs/full` (or pre-compile via a tiny Node script into `.story.json` during `npm run build`) so editing a German line in `.ink` updates the game **instantly** in Vite HMR—no external desktop binary required!
- **For production builds:** Pre-compile `.ink` → `.story.json` so the production bundle uses the lightweight `inkjs` runtime only.

---

## 6. Execution Roadmap (Phase 3 → Phase 4)

1. **Step A — Core Engine & UI Shell:** Build `useGameStore`, `inkRunner`, `InteractiveText` + `WordPopover` (gender colors + Grammar X-Ray), `DialogueBox`, `SceneBackdrop`, `CharacterStage`, `DeutschPhone`, `NotizbuchDrawer`, and `SatzbauModal`.
2. **Step B — Episode 1 Vertical Slice („Endlich in Freiburg“):** Write the complete `ep01.ink` script, curated Episode 1 A1 dictionary (~70 words), interactive *Freiburg Hbf* departure board & *VAG* ticket validator prop, and generate custom illustrated Freiburg backdrops + portraits.
3. **Step C — Playtest & Polish Episode 1:** Play through every branch, test Freeze Shield, Grammar X-Ray, and *Konto/Kultur* consequences until Episode 1 feels like a real indie game.
4. **Step D — Scale Episodes 2–10:** Author and polish one episode at a time until all of **Season 1: Freiburg (A1)** is complete.
