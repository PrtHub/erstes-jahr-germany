# Build Progress Log — *Ankunft: Freiburg*

A chronological log of everything built, decided, fixed, and verified as we bring Season 1 (A1 Freiburg) to life.

---

## Timeline

### 1. Project Kickoff & Planning Docs
- Locked in core design decisions: **Season 1 (Goethe A1 in Freiburg)** first, **Vite + React + TypeScript + Tailwind + `inkjs`**, international university student protagonist arriving with 2 suitcases & tight budget, and **painterly 2D illustrated scenes + expressive portraits**.
- Initialized the workspace in `d:\explore\learning-german` with Vite 8, React 19, TypeScript, Tailwind CSS v4, `inkjs`, `zustand`, `framer-motion`, and `lucide-react`.
- Added `src/vite-env.d.ts` for Vite client/CSS/raw asset TypeScript declarations and verified clean initial build (`tsc -b && vite build`).
- Authored foundational planning documents:
  - `docs/idea.md` — Core vision & 3-season A1→B1 arc (Freiburg → Leipzig → Berlin).
  - `docs/series-bible.md` — Protagonist, Freiburg setting, 6 recurring characters, and core learning mechanics.
  - `docs/season1-freiburg-map.md` — 10-episode Goethe A1 curriculum & story grid.
  - `docs/architecture.md` — Folder layout, Ink tag protocol, and TypeScript data contracts.

### 2. Illustrated Art Pipeline (Episode 1)
- Generated painterly 2D illustrated artwork and copied into `public/assets/`:
  - `public/assets/scenes/hbf_platform.jpg` (Freiburg Hauptbahnhof morning platform with ICE train).
  - `public/assets/portraits/frau_sommer.jpg` (Frau Sommer warm station portrait).
- Hit temporary Nano Banana server 503 capacity limits on the remaining 5 assets (`hbf_tram_bridge`, `tram_vag_interior`, `stusie_exterior`, `herr_richter`, `jonas_weber`).
- Built custom stylized SVG architectural backdrops (`SceneBackdrop.tsx`) and character portrait illustrations (`CharacterStage.tsx`) as seamless fallbacks—ready to automatically switch to generated `.jpg` illustrations the moment they are added to `public/assets/`.

### 3. Core Engine, State Store & Curated A1 Lexicon
- Created strict TypeScript domain types in `src/types/game.ts`.
- Created cast & location registries in `src/data/characters.ts` and `src/data/scenes.ts`.
- Authored curated Episode 1 Goethe A1 lexicon in `src/data/dictionary.ts` (110+ German words & conjugated forms with `der`/`die`/`das` gender metadata, plurals, English glosses, and Freiburg cultural tips).
- Built the narrative & learning engine:
  - `src/engine/tagParser.ts` — Parses `# scene:`, `# lighting:`, `# speaker:`, `# mood:`, `# register:`, `# prop:`, `# satzbau:`, `# phone_ping:`, `# euro:`, `# kultur:`, `# vocab:`, `# upgrade:`, `# xray:`, `# freeze_hint_1..3:`, `# english:`, and `# episode_complete:`.
  - `src/engine/tokenizer.ts` — Tokenizes German sentences into clickable dictionary words with Grammar X-Ray role spans.
  - `src/engine/inkRunner.ts` — Compiles `.ink` scripts client-side via `inkjs/full`, binds player/game variables, and steps beats & choices cleanly.
  - `src/store/useGameStore.ts` — Persisted Zustand store (`ankunft-freiburg-v1`) managing €450 budget, *Kultur-Meter*, *DeutschPhone* chat & ledger, *Notizbuch*, phrasing upgrades, HUD toasts, and learning toggles.

### 4. Episode 1 Screenplay & Interactive Mechanics
- Authored full branching Episode 1 screenplay (`src/data/episodes/ep01.ink` — **„Endlich in Freiburg“**) spanning 4 Freiburg scenes: Gleis 3 arrival with Frau Sommer, Stühlingerbrücke tram stop & VAG kiosk, inside VAG Linie 4 (*Entwerter* stamp trap + Herr Richter ticket inspection), and StuSie dorm courtyard arrival with Jonas.
- Authored `src/data/episodes/ep01.meta.ts` with the 10-episode Season 1 roadmap, incoming *DeutschPhone* messages from Jonas, two *Satzbau* challenges, and Episode Autopsy phrasing upgrades.
- Built the complete visual-novel & active-learning UI:
  - `src/components/TitleScreen.tsx` — Hero landing screen, customizable protagonist name, and 10-episode Season 1 roadmap.
  - `src/components/stage/SceneBackdrop.tsx` & `CharacterStage.tsx` — Full-bleed painterly scenes, lighting grades, location plates, and Persona-style framed character portraits with mood badges.
  - `src/components/stage/HudBar.tsx` — Top HUD with live € Konto, Kultur-Meter bar, `der/die/das` gender toggle, Grammar X-Ray toggle, English Assist toggle, DeutschPhone unread badge, Notizbuch counter, and animated feedback toasts.
  - `src/components/dialogue/InteractiveText.tsx` & `DialogueBox.tsx` — Click-any-word dictionary popovers, gender color-coding, Grammar X-Ray inline annotations, formal `Sie` / casual `du` register pills, and 3-Tier Freeze Shield rescue hints.
  - `src/components/mechanics/PropInspector.tsx` — Interactive Freiburg Hbf DB signboard and VAG Ticket Kiosk (*Einzelfahrschein €2.80* vs *Regio24 €10.80* vs *Ohne Ticket*).
  - `src/components/mechanics/SatzbauModal.tsx` — Tactile word-tile sentence-order snapping challenges with 3-tier Freeze Shield and live German word-order feedback.
  - `src/components/mechanics/EpisodeAutopsy.tsx` — Post-episode debrief showing remaining budget, Kultur-Meter rank, phrasing/culture upgrades, and Goethe A1 skills practiced.
  - `src/components/overlays/DeutschPhone.tsx` & `NotizbuchDrawer.tsx` — Diegetic smartphone (Chat, VAG live departures, Konto ledger, Briefkasten 14-day *Anmeldung* countdown) and filterable *Notizbuch*.

### 5. Automated Verification & Bug Fixes
- **Bug caught & fixed (Ink tag syntax):** Smoke-testing `ep01.ink` with `inkjs/full` revealed that `|` inside Ink `# kultur:` / `# euro:` tags conflicts with Ink's inline conditional syntax. Switched delimiter to `::` in `tagParser.ts` and `ep01.ink` → 0 compiler errors.
- **Bug caught & fixed (Freeze Shield tag attachment):** Moving `# freeze_hint_1..3` tags directly onto the dialogue line block immediately above choices eliminated empty tag-only beats before choices.
- **Verified all 5 major Episode 1 branches end-to-end** via Node + `inkjs/full`:
  - Polite + Single Ticket + Stamped (26 beats → complete)
  - Casual + Single Ticket + Unstamped + Polite Apology (28 beats → complete)
  - Casual + Single Ticket + Unstamped + €60 Fine (27 beats → complete)
  - Station Signboard + Day Ticket + Stamped (23 beats → complete)
  - No Ticket + €60 Fine (23 beats → complete)
- Verified clean TypeScript + Vite production build (`tsc -b && vite build` → 0 errors).

### 6. Live Browser Playtest & Polish Pass
- Started Vite dev server cleanly on `http://127.0.0.1:5180/` (fixed PowerShell positional argument quirk with `npx vite --port 5180 --host 127.0.0.1`).
- Ran full end-to-end interactive browser playtest across Title Screen → Freiburg Hbf → Frau Sommer (dictionary popover, Grammar X-Ray, Freeze Shield) → Stühlingerbrücke → DeutschPhone unread chat → Satzbau #1 → VAG Ticket Kiosk (`€450.00 → €447.20`) → Entwerter stamp → Herr Richter inspection → StuSie arrival & Jonas Satzbau #2 → Episode 1 Autopsy (`Freiburg-Profi 🌟`, `90 / 100 Kultur`, `48 Notizbuch entries`).
- **Fixes applied from live browser testing:**
  - Added `translate="no" class="notranslate"` and `<meta name="google" content="notranslate" />` to `index.html` so Chrome Auto-Translate never translates the German learning dialogue or mutates React DOM nodes.
  - Added an inline SVG favicon to `index.html` (eliminated `/favicon.ico` 404).
  - Floated the tap-any-word `WordPopover` above the dialogue line (`InteractiveText.tsx`) and tuned `CharacterStage` height across desktop viewports so choices, portrait, and popover stay cleanly above the fold on 720p screens.
  - Polished 3 minor `ep01.ink` metadata lines (`# xray:` match alignment on Frau Sommer & Herr Richter lines, narrator attribution on the scanner prompt, and removed literal asterisks on the Entwerter choice).
- Re-verified clean production build (`tsc -b && vite build` → 0 errors).

### 7. Core Philosophy Locked — "Real Germany vs. Textbook German" Manifesto
- Aligned deeply on the real newcomer experience: when a student lands in Germany for the first time, textbook phrases fall apart because the real world is 100% German and moves fast.
- Permanently codified the **Real Germany Struggle & Decode Manifesto** across all planning documents:
  - `docs/idea.md` — Added Section 1B (*The Core Manifesto: Real Germany vs. Textbook German*): struggling protagonist, 100% pure German props (zero printed English), relatable newcomer inner voice that shifts into German over time, built-in survival escapes (*„Wie bitte?“*, *„Langsamer, bitte!“*), and real-world friction in every episode.
  - `docs/series-bible.md` — Updated Protagonist profile & Design Guardrails to enforce non-robotic beginner phrasing, pure-German tappable props, and NPC slow-down/rephrase behavior.
  - `docs/season1-freiburg-map.md` — Added Section 2B (*Real-World Friction Matrix: Textbook vs. Real Germany*) mapping the exact authentic German traps across all 10 Freiburg episodes.

### 8. Episode 1 Realism Upgrade & Ultra-Easy Tap-to-Decode Navigation
- Expanded `src/data/dictionary.ts` to 170+ real-world A1 words with **compound word breakdowns** (`Stadt + Bahn + Brücke`, `ent- + Wert`, `Einzel + Fahr + Schein`, `Preis + Stufe`, `Wohnung + Geber + Bestätigung`) and full coverage across dialogue, choices, signs, ticket machine, PA announcements, and DeutschPhone.
- Upgraded `src/components/dialogue/InteractiveText.tsx` with `Esc`/outside-click popover dismiss, compound word-piece callouts, and `popoverPosition="inline" | "above"` so popovers never clip inside modals or push below the fold.
- Upgraded `src/components/dialogue/DialogueBox.tsx` with:
  - Distinct visual treatments for **Inner Thoughts** (`💭 Alex · Inner Thought`), **PA Announcements** (`🔊 VAG Lautsprecher`), and **NPC Formal `Sie` / Casual `du`**.
  - One-click **Decode Choices** toggle right beside Freeze Shield so beginners can tap and decode every German word inside dialogue options without accidentally selecting one.
- Added **Dialogue History (`Verlauf` / `Log`) drawer** (`src/components/overlays/HistoryDrawer.tsx` + HUD button) so learners can always re-read and tap any previous German line they clicked past.
- Upgraded `src/components/mechanics/PropInspector.tsx` and `src/components/overlays/DeutschPhone.tsx` to **100% pure authentic German** (removed printed English footnotes on DB signboard & VAG kiosk) with **every German word tappable** and separate `Kaufen` action buttons on the ticket kiosk.
- Added a **Word Meanings** toggle inside `SatzbauModal.tsx` so beginners can peek at word glosses while practicing German word order.
- Rewrote `src/data/episodes/ep01.ink` around the *Real Germany vs. Textbook German* manifesto:
  - Opening VAG/ICE PA announcement + Alex's relatable struggling Day-1 inner voice.
  - Natural fast German from Frau Sommer (*„Kommen Sie allein klar, oder soll ich kurz mit anpacken?“*) with the real newcomer survival escape (**„Äh… wie bitte? Langsamer, bitte? Ich bin neu in Deutschland.“**) that makes her genuinely slow down and rephrase in clear A1 German.
  - Pure-German DB Signboard + VAG Ticket Kiosk decoding moments, tram PA (`Zurückbleiben bitte!`), honest struggling beginner inspection apology, and earned Day-1 arrival payoff.
- Verified all 5 Episode 1 branches end-to-end (`Slowdown+Single+Stamped`, `Polite+Single+Unstamped+Honest`, `Casual+Single+Unstamped+Fine`, `Polite+Day+Stamped`, `NoTicket+Fine`) and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).

- Verified live in Chrome at `http://127.0.0.1:5180/` with zero console errors, zero 404s, and zero Chrome auto-translate interference across all 6 new features (PA Announcement, Inner Thought panel, floating `anpacken` popover, `Decode Choices` + `Langsamer, bitte?` slow-down loop, `Log` history drawer, pure-German DB signboard & VAG kiosk with `Word pieces` compound breakdowns, and Satzbau `Word Meanings`).
- Applied 3 final micro-UX fixes spotted during live testing: prevented `Kaufen` button shift on first click while an inline popover is open (`click` dismiss + top-aligned CTA), forced crisp high-contrast white text on the red-orange VAG kiosk header while keeping every word tappable, and prevented Satzbau's `Word Meanings` toggle from wrapping + added `der`/`die`/`das` glosses on article tiles.

### 9. Complete Visual Overhaul — 7/7 Cohesive Watercolor-and-Ink Artwork & Cinema FX
- Generated all 5 previously missing Episode 1 illustrations one-by-one in a unified **Franco-Belgian ligne-claire ink & luminous watercolor** style matching `hbf_platform.jpg` and `frau_sommer.jpg`:
  - `public/assets/scenes/hbf_tram_bridge.jpg` — Stühlingerbrücke elevated tram stop, red-and-white VAG tram, Black Forest hills & Freiburger Münster spire.
  - `public/assets/scenes/tram_vag_interior.jpg` — Sunlit modern Freiburg VAG tram interior with the bright yellow *Entwerter* box mounted right beside the glass doors.
  - `public/assets/scenes/stusie_exterior.jpg` — Golden-autumn Studentensiedlung (*StuSie*) dorm courtyard with parked student bicycles and warm cobblestone walkway.
  - `public/assets/portraits/herr_richter.jpg` — VAG ticket inspector portrait in dark-navy silver-trimmed uniform holding a ticket scanner.
  - `public/assets/portraits/jonas_weber.jpg` — Friendly biology student neighbor portrait in olive corduroy overshirt & backpack strap.
- Upgraded `src/index.css` and `src/components/stage/SceneBackdrop.tsx` with living European-cinema presentation:
  - Slow Ken Burns camera drift (`animate-ken-burns`) on stationary locations and subtle rhythmic tram-ride sway (`animate-tram-sway`) inside VAG Linie 4.
  - Scene-specific ambient atmospheric effects: golden canopy sunbeams & floating dust motes (`hbf_platform`), crisp Freiburg sun flare (`hbf_tram_bridge`), passing cabin sunlight sweeps (`tram_vag_interior`), and drifting golden autumn leaves (`stusie_exterior`).
  - Animated European-cinema **Location Stamp Title Card** on every scene change before settling cleanly into the top-left location badge.
  - Active-speaker subtle vignette focus (`hasActiveSpeaker`) to make dialogue & portraits pop.
- Upgraded `src/components/stage/CharacterStage.tsx` with a warm double-bordered **watercolor-editorial portrait card**, gentle idle breathing motion (`animate-portrait-breathe`), and mood-tinted studio glow.
- Upgraded `src/components/TitleScreen.tsx` hero backdrop with slow Ken Burns motion and brighter luminous watercolor visibility.
- Verified clean `npm run build` (`tsc -b && vite build` → 0 errors).
- Live browser visual walkthrough at `http://127.0.0.1:5180/` confirmed all **7/7 artwork assets** return `200 OK` with zero SVG fallbacks, zero 404s, and zero console errors across Title Screen, Freiburg Hbf, Stühlingerbrücke, VAG Tram Interior, and StuSie Courtyard.

### 10. True Step-Back (`← Zurück`) & Undo Navigation
- Added full state-snapshot undo stack in `src/App.tsx` + `restoreSnapshotState` in `src/store/useGameStore.ts` capturing exact `inkjs` story state (`saveStateJson` / `loadStateJson`), Euros, Kultur-Meter, DeutschPhone messages, upgrades, and dialogue history before every beat, choice, ticket purchase, and Satzbau submission (while preserving manually saved *Notizbuch* notes).
- Added a crisp **`← Zurück`** button right in `src/components/dialogue/DialogueBox.tsx` plus `ArrowLeft` / `Backspace` keyboard shortcuts so accidentally clicking the dialogue box, pressing `Space`, or misclicking a choice can always be undone cleanly in one click.

### 11. Complete "Baden Editorial Cinema" Premium UI Redesign (Eliminating Generic AI UI)
- Replaced generic Tailwind dark-mode SaaS styling, harsh neon-amber badges, and UI emojis with a cohesive **European Indie Cinema / Editorial Print** visual identity tailored to our Franco-Belgian watercolor artwork:
  - **Bespoke Typography (`index.html`, `src/index.css`):** Paired **`Fraunces`** (optical editorial serif) for titles, character names & inner thoughts + **`Plus Jakarta Sans`** for crisp German reading + **`JetBrains Mono`** for tabular prices, timestamps, PA displays & indices.
  - **Refined Palette:** Warm Espresso Ink (`#110f0d`, `surface-cinema`), Cream Parchment (`#f5efe3` / `#f4ebd9`), Brushed Brass (`#d4a353`), and harmonious ceramic gender hues (`der` cobalt porcelain, `die` Baden terracotta, `das` Black Forest sage, `plural` muted wisteria).
  - **Title Screen (`TitleScreen.tsx`):** Rebuilt as a full-bleed A24 cinema opening letting `hbf_platform.jpg` breathe edge-to-edge, minimalist underline protagonist field, featured widescreen Episode 01 still card, and clean architectural chapter index for Episodes 02–10.
  - **Floating Cinema HUD (`HudBar.tsx`):** Removed heavy opaque header bar; replaced with two whisper-quiet floating glass clusters so the watercolor sky fills the entire viewport.
  - **Portrait Stage (`CharacterStage.tsx`):** Mounted character portraits in museum-matte cream passe-partout lithograph frames (`#f4ebd9`) honoring their parchment watercolor backgrounds.
  - **Dialogue Canvas & Pocket Dictionary (`DialogueBox.tsx`, `InteractiveText.tsx`):** Airy fine-press dialogue canvas, literary italic Inner Thoughts, authentic DB-blue monospace PA strip, whisper-quiet on-demand `Decode Choices` & `Freeze Shield` pills, and pocket-dictionary word popover.
  - **Tactile Props & Overlays:** Authentic Bahnhofsblau DB enamel signboard & VAG crimson touchscreen kiosk (`PropInspector.tsx`), letterpress Satzbau atelier (`SatzbauModal.tsx`), beveled obsidian smartphone chassis (`DeutschPhone.tsx`), Moleskine-style ruled pocket notebook (`NotizbuchDrawer.tsx`), Drehbuch script log (`HistoryDrawer.tsx`), and Freiburg Episode Dossier (`EpisodeAutopsy.tsx`).
- **Live Browser UI Audit & 9 Precision Fixes Applied:**
  - Decoupled `CharacterStage` from vertical flex flow (`App.tsx`, `CharacterStage.tsx`, `DialogueBox.tsx`) so all 3 dialogue choices, Frau Sommer's full prompt, `← Zurück`, and portrait stay 100% visible above the fold on 720p laptop viewports.
  - Added a dedicated full-width Pocket Dictionary Decode Tray inside `PropInspector.tsx` so tapping words in narrow 2-column DB signboard tiles never distorts card height or clips `×`.
  - Grouped words with trailing punctuation (`?`, `!`, `.`, `,`) in `InteractiveText.tsx` to eliminate orphaned punctuation line-wraps, and left-constrained floating dialogue popovers (`max-w-lg`) so they never clip character portraits.
  - Aligned the corner location capsule with the HUD grid on a smoked-glass pill for sky legibility, reset `NotizbuchDrawer` scroll on open/filter switch, equalized VAG Kiosk valid-fare button styling so players genuinely decode `Preisstufe 1` vs. `Gesamtnetz`, tightened `DeutschPhone` eyebrow wrapping, and added input `id`/`name` + stronger top hero contrast on `TitleScreen.tsx`.

### 12. Adaptive Freiburg Soundtrack & Tactile Foley Engine (`soundEngine.ts`)
- Built a $0-dependency Web Audio API acoustic film-score and foley engine (`src/engine/soundEngine.ts`) using procedural warm hall convolution reverb, felt-piano harmonic synthesis, breathing acoustic pad beds, and subtle filtered tram rail ambience.
- Composed **5 adaptive musical themes** that transition smoothly across locations & screens:
  - *Morgen am Gleis* (Title & Freiburg Hbf)
  - *Freiburg im Licht* (Stühlingerbrücke)
  - *Linie 4 · Richtung Messe* (Inside VAG Tram + subtle rail hum)
  - *Ankunft in der StuSie* (StuSie Courtyard)
  - *Abendlicht über Freiburg* (Episode Autopsy Dossier)
- Added subtle tactile UI & world foley sounds: paper step clicks, gender-pitched kalimba word-tap notes, choice confirmations, *DeutschPhone* chime, mechanical *KLICK-KLACK* **Entwerter** ticket punch, Euro coin chime, Kultur feedback intervals, and Satzbau success chord.
- Added persisted `audioMuted` and `musicVolume` controls to `useGameStore.ts` and embedded a sleek **`MusicControl`** widget (mute toggle, volume popover & now-playing Freiburg track title) in both `TitleScreen.tsx` and the floating `HudBar.tsx`.
- Verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 13. Tap-to-Pronounce German Speech Engine (`pronouncer.ts` — 100% Free `de-DE`)
- Built `src/engine/pronouncer.ts` using the browser-native **Web Speech API (`de-DE`)**, automatically ranking the highest-quality German neural/natural voices available on the user's device (*Microsoft Online Natural*, *Google Deutsch*, *Apple Anna/Helena*, *Hedda/Stefan*) with zero API cost and zero backend dependencies.
- Added smooth **soundtrack ducking** (`soundEngine.duckMusic`) so the Freiburg piano score dips gently while German pronunciation plays and swells back up afterward.
- Automatically pronounces nouns **with their grammatical article** (e.g., tapping *Fahrkarte* speaks *„die Fahrkarte“*) to train `der`/`die`/`das` instinctively on every tap.
- Added interactive audio controls across the entire app:
  - **Auto-pronounce on word tap** (respects Mute setting) + **`Hören` (normal)** and **`0.6×` (slow)** replay buttons inside every `PocketDictionaryCard` (`InteractiveText.tsx`).
  - **`Vorlesen`** button on German dialogue & PA lines (`DialogueBox.tsx`) to hear the entire German sentence aloud.
  - Individual **`🔊`** audio buttons on every saved entry in **`NotizbuchDrawer.tsx`**.
  - Clean speech cancellation (`pronouncer.stop()`) when advancing or stepping back.

### 14. Real Audio Track Files (`public/assets/audio/`) & Upgraded Pronunciation UX
- Created an offline stereo acoustic film-score renderer (`scripts/generate-audio.mjs`) and rendered all **5 seamlessly looping 32 kHz 16-bit stereo `.wav` soundtrack files** directly into `public/assets/audio/` (+ `README.md`) so the user can preview or replace any track directly:
  - `public/assets/audio/01_morgen_am_gleis.wav`
  - `public/assets/audio/02_freiburg_im_licht.wav`
  - `public/assets/audio/03_linie_4_tram.wav`
  - `public/assets/audio/04_ankunft_stusie.wav`
  - `public/assets/audio/05_abendlicht_dossier.wav`
- Upgraded `src/engine/soundEngine.ts` to stream, cache, and smoothly crossfade the real `.wav` tracks from `public/assets/audio/` with sample-accurate zero-gap looping and speech ducking.
- Added an interactive **5-track live preview list** inside `MusicControl.tsx` (plus animated brass equalizer bars).
- Completely redesigned the word pronunciation controls (replacing the flat `Hören` / `0.6×` pills):
  - Added reactive speaking-state subscriptions (`pronouncer.subscribe`) and toggle play/stop (`toggleSpeakGerman`) in `src/engine/pronouncer.ts`.
  - Built a unified tactile **Pronunciation Bar** inside `PocketDictionaryCard` (`InteractiveText.tsx`) showing the exact spoken German phrase (e.g. `„die Fahrkarte“`), Play/Stop button with live animated 3-bar brass equalizer waveform while speaking, and a clean segmented speed toggle (`1× Normal` | `0.6× Langsam`).
  - Added live equalizer waveform & Stop feedback on `DialogueBox` (`Vorlesen`) and `NotizbuchDrawer` audio buttons.
- Verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 15. Removed Synthetic WAV Audio — Upgraded Engine for Real Studio `.mp3`/`.ogg`/`.wav` Tracks
- Deleted the programmatically synthesized `.wav` files and `scripts/generate-audio.mjs` after user review caught comb-filter/synth artifacts (real recorded or AI-studio music is vastly better than procedural sine synthesis).
- Updated `src/engine/soundEngine.ts` to auto-resolve `.mp3` → `.ogg` → `.wav` inside `public/assets/audio/` cleanly (silently skipping missing files until real studio tracks are dropped in, while keeping smooth crossfading, speech ducking, and crisp UI micro-SFX ready).

### 16. Installed 5 Studio Lyria 3 Soundtrack MP3s & Upgraded to Dual-Deck Streaming Engine
- Verified all 5 user-generated Lyria 3 `.mp3` tracks inside `public/assets/audio/`:
  - `01_morgen_am_gleis.mp3` (4.22 MB) — Title & Freiburg Hbf
  - `02_freiburg_im_licht.mp3` (4.28 MB) — Stühlingerbrücke
  - `03_linie_4_tram.mp3` (4.31 MB) — Inside VAG Tram Linie 4
  - `04_ankunft_stusie.mp3` (3.82 MB) — StuSie Courtyard
  - `05_abendlicht_dossier.mp3` (4.24 MB) — Episode Autopsy Dossier
- Upgraded `src/engine/soundEngine.ts` to a **dual-deck streaming `HTMLAudioElement` + Web Audio `GainNode`** engine for instant playback (<100ms startup, minimal RAM footprint vs. full PCM decoding), silky 1.4s crossfades between Freiburg scenes, balanced background mixing (`0.52`), and smooth speech ducking (`0.14`) whenever German pronunciation plays.
- Verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 17. Built Episode 2 (*„Willkommen im Wohnheim“*) & Multi-Episode Engine Architecture
- Created a clean episode-agnostic registry (`src/data/episodes/registry.ts`) and generalized `App.tsx`, `useGameStore.ts`, `TitleScreen.tsx`, and `EpisodeAutopsy.tsx` so Episodes 1–10 drop in cleanly with stat carry-over (`Weiter zu Episode 02 →` right from Episode 1's Autopsy Dossier).
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations** matching Episode 1's exact art direction:
  - `public/assets/portraits/herr_hoffmann.jpg` — Stern-yet-fair *Hausmeister* Herr Manfred Hoffmann holding brass dorm keys & wooden clipboard.
  - `public/assets/scenes/stusie_corridor.jpg` — Sunlit 2nd-floor StuSie dorm hallway with cork *Hausordnung* notice board.
  - `public/assets/scenes/stusie_room.jpg` — Cozy Zimmer 204 with wooden desk, unlit desk lamp, German tilt-window, wardrobe, radiator, and your two suitcases.
- Expanded `src/data/dictionary.ts` with 70+ Episode 2 Goethe A1 & real-world housing words and compound breakdowns (*Hausordnung*, *Ruhezeit*, *Übergabeprotokoll*, *Stoßlüften*, *Waschküche*, *Waschmarke*, *Mietvertrag*, *Kaution*, *Mülltrennung*, *Briefkastenschlüssel*, *WLAN*, *per Du*).
- Authored the complete branching Episode 2 Ink screenplay (`src/data/episodes/ep02.ink` & `ep02.meta.ts`):
  - Fast-talking *Hausmeister* gatekeeper moment with real survival escape (*„Langsamer, bitte?“*), polite *Sie* path, and iconic *„Wir sind hier nicht per Du!“* clash.
  - Pure-German tappable **StuSie Hausordnung** board (`prop: stusie_hausordnung`) followed by Herr Hoffmann's live *Ruhezeit* quiz.
  - **Satzbau #1** (`Entschuldigung, wo ist bitte die Waschküche?`) + optional **€5.00 Waschmarken** budget decision.
  - Sunlit **Zimmer 204** reveal + interactive pure-German **Übergabeprotokoll** form (`prop: uebergabe_form`) where catching and flagging the broken desk lamp protects your *Kaution* and earns Herr Hoffmann's rare smile.
  - Casual student *du* visit from Jonas (sharing the dorm *WLAN* password), **Satzbau #2** (*Präsens* `ich wohne / ich lerne`), and **Mina's** *DeutschPhone* message teasing Episode 3 at *Bäckerei Becker*.
- Verified all 3 major Episode 2 Ink branches via Node + `inkjs/full` and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).
- Completed full end-to-end Chrome browser playtest of Episode 2 at `http://127.0.0.1:5180/` (7/7 checkpoints passed, zero 404s across all 129 requests, zero console errors) and polished 5 `# xray:` tags in `ep02.ink` + lifted `CharacterStage` clearance by 30px so portrait nameplates never tuck behind the dialogue box.

### 18. Full German Neural Voice Cast (`edge-tts`) + Auto-Voice & `0.7×` Sentence Replay
- Built reusable voice generation pipeline (`scripts/generate-voices.py`) using free Microsoft Edge Neural TTS (`edge-tts`) and generated **73 studio-quality native German character voice MP3s** across Episode 1 and Episode 2 (`public/assets/voices/ep01/`, `public/assets/voices/ep02/`, mapped cleanly in `src/data/voiceManifest.json`):
  - **Frau Sommer:** `de-DE-KatjaNeural` (including real `-15%` slowed-down delivery when you ask *„Langsamer, bitte?“*!)
  - **Herr Richter:** `de-DE-KillianNeural`
  - **Jonas Weber:** `de-DE-FlorianMultilingualNeural`
  - **Herr Hoffmann:** `de-DE-ConradNeural` (including real `-15%` slowed-down delivery!)
  - **VAG / DB PA Announcer:** `de-DE-TanjaNeural` routed through a live Web Audio **station-speaker bandpass EQ** (`360–3200 Hz`)!
  - **Narrator / Mina:** `de-DE-AmalaNeural`
- Upgraded `src/engine/pronouncer.ts` to play the pre-generated studio cast MP3s with pitch-preserved `1.0×` normal and `0.72×` slow replay, smooth soundtrack ducking, dynamic `{player_name}` key matching, and seamless Web Speech API fallback for individual tapped words & *Notizbuch*.
- Added an **`Auto-Voice` (`Voice`) toggle** in the floating HUD (`HudBar.tsx`, `useGameStore.ts`, `App.tsx`) — enabled by default so every German NPC, PA announcement, and narration line comes alive automatically — plus a sleek segmented **`Vorlesen | 0.7×`** studio playback control with live animated equalizer bars right in `DialogueBox.tsx`.
- Verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 19. Built Episode 3 (*„Einmal Brötchen, bitte!“*) — Real Freiburg Bakery & Cash-Only Culture
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`) for **Mina Al-Mansoor** (2nd-year international student mentor) and **Frau Helga Becker** (warm, brisk corner bakery owner on *Sedanstraße*, Tag 2 / 14).
- Generated **4 new Franco-Belgian watercolor-and-ink illustrations** matching Season 1's cohesive art direction:
  - `public/assets/portraits/mina_al_mansoor.jpg` — Mina Al-Mansoor in camel coat and burgundy herringbone scarf.
  - `public/assets/portraits/frau_becker.jpg` — Frau Helga Becker in white linen bakery apron holding a wooden bread peel.
  - `public/assets/scenes/sedanstrasse_morning.jpg` — Sunlit golden-autumn Freiburg *Sedanstraße* with sparkling *Bächle* street stream, cobblestone sidewalk, and corner bakery display windows.
  - `public/assets/scenes/baeckerei_becker.jpg` — Warm sunlit *Bäckerei Becker* interior with curved glass counter of *Laugenbrezeln*, *Körnerbrötchen*, croissants, crusty sourdough loaves, brass espresso machine, and slate chalkboard wall.
- Expanded `src/data/dictionary.ts` with 80+ Episode 3 Goethe A1 & real-world bakery/money words (`Weckle / Brötchen`, `Laugenbrezel`, `Buttercroissant`, `Vollkornbrot`, `Preistafel / Tagesangebot`, `Theke`, `Schlange`, `Bächle`, `Barzahlung / Kartenzahlung`, `Wechselgeld`, `ich hätte gern`, `Was darf's sein?`, `geschnitten / am Stück`, `Sonst noch etwas?`, `leider gerade aus`, `einen Kaffee`, `Brotschneidemaschine`, `Brotmesser`, `Auf Wiedersehen`).
- Authored the complete branching Episode 3 Ink screenplay (`src/data/episodes/ep03.ink` & `src/data/episodes/ep03.meta.ts`):
  - Day 2 morning walk down *Sedanstraße* with Mina's iconic *Bächle* legend warning and pre-counter coaching (*„Ich hätte gern…“* vs. blunt *„Ich will…“*).
  - Pure-German tappable **Bäckerei Becker Chalkboard Menu** (`prop: baeckerei_speisekarte`) with realistic `Kartenzahlung erst ab 10,00 Euro — darunter nur Barzahlung!` notice.
  - Brisk *„Was darf's sein?“* counter exchange with three branches (polite Accusative `einen Kaffee`, authentic survival escape asking what *„Was darf's sein?“* means, or blunt *„Ich will…“* correction).
  - Real-world sold-out croissants curveball (*„leider gerade aus“*) → **Satzbau #1** (`Kein Problem! Dann nehme ich eine Brezel und einen Kaffee, bitte.`).
  - Optional *Vollkornbrot* (+3,60 €) triggering the quintessential German bakery question **„Geschnitten oder am Stück?“** (with hilarious unsliced-loaf consequence if you accidentally pick *am Stück*!).
  - Interactive **Cash-Only Bakery Checkout** (`prop: baeckerei_kasse`) showing exact itemized receipt (`7,80 €` or `4,20 €`), authentic under-€10 card rejection alert if you try tapping card, and `10 € Schein` cash payment with live `Wechselgeld` & Konto deduction.
  - **Satzbau #2** polite small-shop goodbye (`Vielen Dank! Auf Wiedersehen und einen schönen Tag noch!`) → outside celebration on *Sedanstraße* + Jonas's *DeutschPhone* teaser for Episode 4 (*REWE & Pfandautomat*).
- Generated **25 new studio German neural voice clips** for Episode 3 via `scripts/generate-voices.py` (now **98 total cached neural MP3s** across Episodes 1–3 in `src/data/voiceManifest.json`).
- Smoke-tested all 3 major Episode 3 Ink branches via Node + `inkjs/full`, ran full end-to-end live Chrome playtest at `http://127.0.0.1:5180/` (zero console errors, zero failed network requests across scenes, portraits, voices, and soundtrack), and polished 4 subtle UX details caught in playtesting:
  - Dynamic `Tag ${day}` on narrator dialogue headers in `DialogueBox.tsx` (replacing hardcoded `Tag 1`).
  - German apostrophe contraction tokenization (`darf's`, `geht's`, `gibt's`) kept as one single clickable word & X-Ray target in `src/engine/tokenizer.ts`.
  - Moved the portrait mood pill to the top-right corner of the matte frame in `CharacterStage.tsx` so full character names (`Mina Al-Mansoor`, `Frau Helga Becker`) never truncate.
  - Refined Episode 3 `# xray:` tags (`sep=auf`, `v1=Haben`, `v2=darf's`) and verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 20. Learning Engine Upgrades — Listening-First Mode (*Hörverstehen*) & *Notizbuch* Active Recall (`Üben`)
- **Listening-First Mode (`Hören`)** (`src/store/useGameStore.ts`, `src/components/stage/HudBar.tsx`, `src/components/dialogue/DialogueBox.tsx`, `src/App.tsx`):
  - Added a persistent `listeningFirst` setting and **`Hören`** toggle right inside the floating HUD study pill (`der·die·das` · `X-Ray` · `Voice` · `Hören` · `EN`). Turning `Hören` ON automatically ensures spoken character voices are enabled.
  - Decoupled German character voice auto-play from background music mute (`audioMuted`) in `App.tsx`, so muting BGM (`Stumm`) never silences German NPC voices.
  - When `Hören` is enabled, every spoken German NPC & PA beat plays its native studio neural voice first behind a warm editorial **„Hörverstehen · Erst zuhören“** veil with live animated equalizer bars, **`Nochmal` (1×)**, **`0.7×`**, and **`Text zeigen`** controls (plus `R`, `S`, and `Space` keyboard shortcuts that lift the veil before advancing so you never accidentally skip a line).
- ***Notizbuch* Active Recall Quiz (`Üben` Mode) & Spaced Mastery Tracking** (`src/types/game.ts`, `src/store/useGameStore.ts`, `src/components/overlays/NotizbuchQuiz.tsx`, `src/components/overlays/NotizbuchDrawer.tsx`):
  - Added persisted per-word mastery state (`wordMastery: Record<string, WordMastery>`) and `recordWordReview` action in `useGameStore` (`ankunft-freiburg-v1`), marking words as **`Sitzt` (Gemeistert)** once answered correctly twice in a row.
  - Added a segmented **`Einträge | Üben (Active Recall)`** header switch and **`60-Sekunden-Training starten`** quick-launch footer inside `NotizbuchDrawer.tsx`, alongside inline mastery counts and `Sitzt` badges on collected words.
  - Built `NotizbuchQuiz.tsx` with smart spaced-priority 6-card sprints (reviewing missed and unmastered words first, with a curated Freiburg A1 Starter Deck fallback for fresh sessions) across 3 selectable drill modes:
    - **`Gemischt`** — Balanced mix of all 3 recall formats.
    - **`der · die · das` (Artikel-Blitz)** — Ceramic color-coded noun gender blitz that immediately speaks the full gendered noun (`der/die/das + Nomen`) on answer to lock article + noun together.
    - **`Hör-Quiz`** — Audio-first multiple choice that auto-plays the German word while hiding its spelling until answered, then reveals spelling, gender, and cultural *Hinweis*.
    - **Active Recall Flashcard** — Reveal-and-self-grade (`Noch üben` / `Sitzt!`) with end-of-sprint accuracy scorecard and missed-word audio recap.
- Verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 21. Built Episode 4 (*„Kasse 2 öffnet!“*) — REWE Supermarkt, *Pfandautomat* & Turbo Checkout
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Kevin Brandt** (olympic-speed Freiburg student cashier at REWE, Tag 3 / 14) and REWE entrance/checkout scenes.
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations** matching Season 1's cohesive art direction:
  - `public/assets/portraits/kevin_rewe.jpg` — Kevin Brandt in dark-charcoal vest, muted crimson polo, and subtle single-ear checkout earpiece.
  - `public/assets/scenes/rewe_pfand.jpg` — Modern Freiburg supermarket entrance & brushed-steel *Pfandautomat* alcove with blue/green beverage crates and autumn produce tables.
  - `public/assets/scenes/rewe_checkout.jpg` — Gleaming black *Kassenband* conveyor belt featuring milk, pasta, red apples, eggs, and the iconic chunky red triangular *Warentrenner* divider bar.
- Expanded `src/data/dictionary.ts` with 65+ Episode 4 Goethe A1 grocery, *Pfand*, plural, and checkout entries (`Pfandautomat`, `Pfandbon`, `Einweg`, `Mehrweg`, `Flasche/Flaschen`, `Dose/Dosen`, `Milchtüte`, `Warentrenner`, `Kassenband`, `Kassenbon`, `Vollmilch`, `Nudeln`, `Tomatensoße`, `Apfel/Äpfel`, `Ei/Eier`, `Käse`, `Rucksack`, `Kühlschrank`, `Packtisch`, `Payback-Punkte`, `legen`, `sammeln`, `abziehen`, `auflegen`, `entsorgen`, `achtundfünfzig`) with zero missing `# vocab:` IDs.
- Authored the complete branching Episode 4 Ink screenplay (`src/data/episodes/ep04.ink` & `src/data/episodes/ep04.meta.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx`:
  - **`rewe_pfandautomat`:** Interactive 4-item German bottle-return machine (*Plastikflasche 0,25 €*, *Bierflasche Glas 0,08 €*, *Aludose 0,25 €*, plus authentic red rejection on *Milchtüte / Tetrapak* → *„Artikel nicht erkannt — kein Pfand! Bitte im Gelben Sack entsorgen.“*) printing a live `0,58 €` *Pfandbon*.
  - Ceiling PA announcement (`de-DE-TanjaNeural` + bandpass EQ): *„Liebe Kundinnen und Kunden: Kasse 2 öffnet für Sie!“*
  - Sacred German **`Warentrenner`** conveyor-belt etiquette choice (polite placement, survival escape asking Jonas, or ignoring the shopper behind you).
  - Kevin's rapid-fire checkout: **Satzbau #1** (`Nein, danke — ich habe keine Payback-Karte.` contrasting `keine` vs. `nicht`), handing in your `0,58 €` *Pfandbon* (Accusative masculine `einen Pfandbon`), **Satzbau #2** (`Ich brauche keine Tüte, und ich zahle mit Karte, bitte.`), and **`Brauchen Sie den Kassenbon?`** contrasting definite-article negation (`ich brauche den Bon nicht`) vs. inspecting **`rewe_kassenbon`** (pure-German thermal receipt showing live `7,67 €` vs. `8,25 €` total).
  - Wrap-up celebration with Jonas + **Herr Hoffmann's** *DeutschPhone* warning about plastic in the dorm kitchen *Biomüll* teasing **Episode 5 („Mülltrennung & Mitbewohner“)**.
- Generated **28 new studio German neural voice clips** via `scripts/generate-voices.py` (including Kevin's brisk `+7%` `de-DE-ChristophNeural` delivery — now **126 total cached neural MP3s** across Episodes 1–4 in `src/data/voiceManifest.json`).
- Smoke-tested all 4 major Episode 4 Ink branches via Node + `inkjs/full` (zero compiler errors, zero empty beats, exact Euro deductions `-7.67` vs. `-8.25`, all props/Satzbaus/upgrades verified) and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 22. Built Episode 5 (*„Mülltrennung & Abendlicht“*) + Added "Survival + Wonder Balance" Manifesto
- Added **Rule 6 (*Survival + Wonder Balance*)** to `docs/idea.md`: real life in Germany is not only errands, queues, and forms — from Episode 5 onward, episodes pair practical German survival with roaming Freiburg's beauty, architecture, and warm spontaneous local conversations.
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Herr Otto Bergmann** (warm retired Freiburg clockmaker & Black Forest hiker met at golden hour in the Old Town, Tag 5 / 14).
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/scenes/stusie_kitchen.jpg` — Sunlit StuSie shared kitchen (*Gemeinschaftsküche*) with oak table, French press, tilt-window, and all 4 color-coded German waste-sorting bins (black, yellow, brown, green/blue).
  - `public/assets/scenes/freiburg_altstadt_sunset.jpg` — Golden-hour sunset panorama of Freiburg's *Augustinerplatz* with the towering red-sandstone *Freiburger Münster* spire, sparkling *Bächle*, warm stone steps, and misty *Schlossberg* / Black Forest hills.
  - `public/assets/portraits/herr_bergmann.jpg` — Silver-haired, tortoiseshell-glasses portrait of Herr Otto Bergmann in olive knit cardigan and autumn scarf.
- Expanded `src/data/dictionary.ts` with 55+ Episode 5 Goethe A1 entries covering possessive articles (`mein/dein/unser`), separable verbs (`aufräumen`, `mitkommen`, `untergehen`), German clock time (`halb sieben`, `pünktlich`), 4-bin *Mülltrennung*, and Freiburg sightseeing (`Freiburger Münster`, `Schlossberg`, `Dreisam-Ufer`, `Sonnenuntergang`, `Abendlicht`, `Kopfsteinpflaster`, `plaudern`, `wunderschön`, `Zuhause`) — verified 0 missing `# vocab:` IDs.
- Authored the complete two-act Episode 5 screenplay (`src/data/episodes/ep05.ink` & `src/data/episodes/ep05.meta.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx`:
  - **Act 1 (StuSie Kitchen):** Possessive roommate banter with Mina & Jonas → interactive 4-bin **`stusie_muelltrennung`** sorter (5 dorm items across *Biomüll*, *Gelber Sack*, *Altpapier*, *Restmüll* with instant German feedback) → **Satzbau #1** (`Wir räumen jetzt unsere Küche ordentlich auf.`) → Herr Hoffmann's rare 18:00 sharp praise!
  - **Act 2 (Freiburg Altstadt Sunset Roaming):** Classic German clock-time trap (`halb sieben` = `18:30`, NOT `19:30`!) → **Satzbau #2** (`Jonas, kommst du um halb sieben mit in die Altstadt?`) → pure-German **`freiburg_altstadt_karte`** historic signpost (*Münster*, *Schlossberg*, *Dreisam-Ufer*, *Uni-Mensa*) → warm spontaneous sunset conversation with **Herr Otto Bergmann** (3 branching wonder topics!) → Jonas's *DeutschPhone* invite teasing **Episode 6 („Kaffee in der Mensa“)**.
- Generated **22 new studio German neural voice clips** via `scripts/generate-voices.py` (including Herr Bergmann's warm southern `de-CH-JanNeural` voice — now **148 total cached neural MP3s** across Episodes 1–5 in `src/data/voiceManifest.json`).
- Smoke-tested all 3 major Episode 5 Ink branches via Node + `inkjs/full` (zero compiler errors, zero empty beats) and verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 23. Built Episode 6 (*„Kaffee in der Mensa“*) — Campus Life, Modal Verbs & Making Friends
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Lukas Stein** (cheerful 4th-semester geography student at Uni Freiburg, Tag 6 / 14) and campus dining/courtyard scenes.
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/scenes/mensa_hall.jpg` — Sunlit *Uni-Mensa Rempartstraße* dining hall with stainless-and-oak serving counter, brass heat lamps over *Käsespätzle* & salads, and birchwood student tables overlooking golden campus trees.
  - `public/assets/scenes/uni_courtyard.jpg` — Neo-baroque red-sandstone *Kollegiengebäude I* courtyard with golden ginkgo trees, stone benches, café espresso tables, and parked bicycles.
  - `public/assets/portraits/lukas_stein.jpg` — Lukas Stein portrait in sage-green canvas overshirt over cream henley with backpack strap.
- Expanded `src/data/dictionary.ts` with 35+ Episode 6 Goethe A1 campus, modal-verb, stem-change, hobby, and weekday entries (`Mensa`, `Speiseplan`, `Tagesgericht`, `Studierendenpreis / Gästepreis`, `UniCard`, `Käsespätzle`, `vegetarisch`, `vegan`, `Beilage`, `Innenhof`, `Fahrrad`, `Geografie`, `Hobby`, `wandern`, `fotografieren`, `kochen`, `gern / lieber / am liebsten`, `essen → isst`, `Bock haben`, `Montag`, `Mittwoch`, `Freitag`, `Samstag`) — verified 0 missing `# vocab:` IDs.
- Authored the complete two-act Episode 6 screenplay (`src/data/episodes/ep06.ink` & `src/data/episodes/ep06.meta.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleMensaSelect` in `src/App.tsx`):
  - **Act 1 (*Uni-Mensa Rempartstraße*):** Real student slang (`Bock auf…?`), interactive pure-German **`mensa_speiseplan`** menu board with live **`UniCard`** toggle (`Studierendenpreis` `3,10–3,90 €` vs. `Gästepreis` `5,60–6,40 €`) deducting your exact lunch price from Konto → **Satzbau #1** modal-verb bracket (`Ich möchte heute gern Käsespätzle und einen Salat essen.`).
  - **Act 2 (*Uni-Innenhof* Coffee & Friendship):** Meet Lukas Stein in the sunlit sandstone courtyard → pure-German campus **`uni_wochenplan`** (*Schwarzes Brett* weekly student activities) → talk hobbies & preferences (`gern / lieber` + stem-changing `er isst` check!) → **Satzbau #2** (`Am Samstag kann ich sehr gern auf den Schlossberg mitkommen!`) → Lukas's *DeutschPhone* invite teasing **Episode 7 („Samstag auf dem Münstermarkt“)**.
- Generated **18 new studio German neural voice clips** via `scripts/generate-voices.py` (including Lukas Stein in cheerful `de-AT-JonasNeural` — now **166 total cached neural MP3s** across Episodes 1–6 in `src/data/voiceManifest.json`).
- Smoke-tested all 3 major Episode 6 Ink branches via Node + `inkjs/full` (zero compiler errors, zero empty beats, `UniCard` & `stem_change_essen` branches verified) and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 24. Built Episode 7 (*„Samstag auf dem Münstermarkt“*) — Market Weights, *Imperativ*, *Sonntagsruhe* & *Schlossberg* Panorama
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Frau Renate Bauer** (warm lively Black Forest farm-stand vendor at *Münstermarkt*, Tag 8 / 14) and weekend market/panorama scenes.
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/frau_bauer.jpg` — Frau Renate Bauer in navy-and-cream striped market apron, forest-green cable-knit cardigan, and terracotta scarf.
  - `public/assets/scenes/muenstermarkt.jpg` — Bustling Saturday morning *Freiburger Münstermarkt* with striped umbrellas, golden *Bergkäse* wheels, grapes, pumpkins, sunflowers, and the towering red-sandstone *Freiburger Münster* right behind the stalls.
  - `public/assets/scenes/schlossberg_view.jpg` — Sweeping sunlit panorama from the wooden *Schlossberg* lookout terrace down over Freiburg's medieval rooftops, the *Münster* spire, and the Rhine valley toward France.
- Expanded `src/data/dictionary.ts` with 28+ Episode 7 Goethe A1 market, weight, *Imperativ*, weather, and *Sonntagsruhe* entries (`Marktstand`, `Obst`, `Bergkäse`, `Traube/Trauben`, `Gramm`, `Kilo / ein halbes Kilo`, `Lange Rote`, `Zwiebel`, `Apfelmost`, `Sonntagsruhe`, `geschlossen`, `einkaufen`, `Wetter / Wetterbericht`, `Aussicht`, `Wind`, `kühl`, `windig`, `bewölkt`, `regnerisch`, `Grad`, `Schal`, `Gesundheit`, `heiß`) — verified 0 missing `# vocab:` IDs.
- Authored the complete two-act Episode 7 screenplay (`src/data/episodes/ep07.ink` & `src/data/episodes/ep07.meta.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleMarketBuy` in `src/App.tsx`):
  - **Act 1 (*Freiburger Münstermarkt*):** Polite *Sie*-Imperative (`Probieren Sie mal!`) → **Satzbau #1** (`Ich hätte gern zweihundert Gramm Bergkäse und ein halbes Kilo Trauben, bitte.`) → authentic German market phrase **`Darf's ein bisschen mehr sein?`** (`230 g` vs. `200 g`) → interactive pure-German **`muenstermarkt_stand`** with optional Freiburg **`Lange Rote`** (`+4,00 €`) and live cash payment → Mina & Jonas's **`Sonntagsruhe`** check (all supermarkets closed on Sunday!).
  - **Act 2 (*Schlossberg Aussichtspunkt* Panorama):** Sweeping Freiburg vista → **Satzbau #2** plural `ihr`-Imperative (`Kommt schnell her und schaut mal auf das Münster!`) → pure-German **`freiburg_wetter_app`** weekend weather & *Sonntagsruhe* card → icy Black Forest wind & *Hatschi!* sneeze + Mina's ginger-tea *DeutschPhone* warning seamlessly bridging into **Episode 8 („Ich habe Fieber!“)**.
- Generated **16 new studio German neural voice clips** via `scripts/generate-voices.py` (including Frau Bauer in warm lively `de-AT-IngridNeural` — now **182 total cached neural MP3s** across Episodes 1–7 in `src/data/voiceManifest.json`).
- Smoke-tested all 3 major Episode 7 Ink branches via Node + `inkjs/full` (zero compiler errors, zero empty beats) and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 25. Core Game Architecture Upgrade — Typed German Production, Cross-Episode Memory, Mid-Episode Auto-Save & A1 Audit
- **Forgiving Typed German Production (`Selbst schreiben`)** (`src/engine/germanMatcher.ts`, `src/components/mechanics/TypedReplyModal.tsx`, `src/data/episodes/typedChallenges.ts`):
  - Built a forgiving German evaluation engine supporting ASCII umlaut/ß typing (`ae/oe/ue/ss`), minor 1-character typo tolerance, quick on-screen **`ä ö ü ß`** buttons, open-ended keyword matching (e.g., typing your own real hobby in Ep 6!), specific Goethe A1 mistake diagnostics (catching `ich will` at the bakery, `ein Kaffee` vs. Accusative `einen Kaffee`, `nicht` vs. `keine`, `halb acht` vs. `halb sieben`, `Gramms` vs. `Gramm`), audio playback of the model sentence, and 3-tier Freeze Shield backup.
  - Added `# type: <challengeId>` protocol to `tagParser.ts` + `App.tsx` and wired **1 active typed German reply into every playable episode (Episodes 1–7)**.
- **Cross-Episode Character Memory & Real Stakes** (`src/store/useGameStore.ts`, `src/engine/inkRunner.ts`, `src/engine/tagParser.ts`, `src/App.tsx`):
  - Added persisted `storyFlags` (`duzed_hoffmann`, `noted_lamp_defect`, `tried_card_bakery`, `forgot_warentrenner`, `used_pfandbon`, `used_unicard`, `bought_sausage`) and NPC `relationships` (`hoffmann`, `jonas`, `mina`, `lukas`, `frau_becker`) injected automatically into every episode's Ink variables on launch via `EpisodeRunner.injectMemory(...)`.
  - Wired real cross-episode consequences: Herr Hoffmann remembers in Episode 5 if you *duzt* him or missed your broken lamp in Episode 2; Jonas remembers in Episode 4 if you tried tapping your card under €10 at *Bäckerei Becker*; added real Kultur penalties on cultural/grammar slips across Episodes 5–7.
- **Mid-Episode Auto-Save & Resume** (`src/store/useGameStore.ts`, `src/App.tsx`, `src/components/TitleScreen.tsx`):
  - Automatically persists `activeEpisodeSave` (`inkStateJson`, current beat, choices, props/modals, Euro balance, Kultur-Meter, and beat history) to `localStorage` so refreshing never loses your spot, with a crisp **`Ep 0X fortsetzen`** Resume button on the Title Screen.
- **Strict Goethe A1 German Audit & Pure `de-DE` Cast Voices** (`ep05.ink`, `ep06.ink`, `ep07.ink`, `scripts/generate-voices.py`):
  - Removed premature *Perfekt* / *Präteritum* / subordinate `als` clauses before Episodes 8–9 and fixed unnatural phrasing (*„Nach zwölf Minuten bergauf… steht ihr…“*).
  - Switched Herr Bergmann (`de-DE-ConradNeural -9%`), Lukas (`de-DE-KillianNeural +6%`), and Frau Bauer (`de-DE-TanjaNeural +4%`) to 100% pure `de-DE` voices (now **192 cached neural clips** in `src/data/voiceManifest.json`).
- Smoke-tested all 7 episodes (`ep01.ink`–`ep07.ink`) with injected cross-episode memory & typed reply checks, unit-tested all 8 `germanMatcher` diagnostic cases (8/8 PASS), and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 26. Built Episode 8 (*„Ich habe Fieber!“*) — *Hausarztpraxis*, *Apotheke*, *Präteritum* (`war/hatte`) & `sollen`
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Dr. Sabine Lindner** (*Hausärztin* in Stühlinger) and **Herr Thomas Kramer** (*Apotheker* at *Löwen-Apotheke*, Tag 10 / 14).
- Generated **4 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/dr_lindner.jpg` — Dr. Sabine Lindner in tailored white coat, muted teal blouse, and navy stethoscope.
  - `public/assets/portraits/apotheker_kramer.jpg` — Herr Thomas Kramer in wire-rimmed glasses and crisp white pharmacist coat.
  - `public/assets/scenes/hausarzt_praxis.jpg` — Bright, reassuring Freiburg family doctor's *Sprechzimmer* with pale-oak desk, botanical prints, teal exam bench, and autumn trees outside.
  - `public/assets/scenes/apotheke_freiburg.jpg` — Warm oak-and-brass *Löwen-Apotheke* interior with apothecary drawer cabinets, amber glass bottles, herbal tea tins, and sunlit arched windows.
- Expanded `src/data/dictionary.ts` with 25+ Episode 8 Goethe A1 medical, healthcare, *Präteritum*, and temporal-preposition entries (`Hausarztpraxis`, `Fieber`, `Erkältung`, `Sprechstunde / Akutsprechstunde`, `Versichertenkarte`, `Kassenpatient`, `Krankenkasse`, `Halsschmerzen`, `Kopfschmerzen`, `Husten`, `Rezept`, `Krankschreibung (AU)`, `Apotheke`, `Apotheker`, `Tablette`, `Hustensaft`, `Dosierung`, `Zuzahlung`, `Gute Besserung`, `seit`, `gestern`, `war / hatte`) — verified 0 missing `# vocab:` IDs.
- Authored the complete two-act Episode 8 screenplay (`src/data/episodes/ep08.ink`, `ep08.meta.ts`, `EP08_TYPED` in `typedChallenges.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleApothekePay` in `src/App.tsx`):
  - **Act 1 (*Hausarztpraxis Dr. Lindner*):** Pure-German **`praxis_sprechstunde`** door hours plaque (`von 08:00 bis 12:00 Uhr`, `ab 09:30 Uhr`) → `Versichertenkarte` vs. `UniCard` check-in → **Typed German Reply** (`ep08_type_symptoms`, typing your symptoms + `seit` yourself!) → **Satzbau #1** *Präteritum* (`Am Samstag war ich auf dem Schlossberg, und gestern hatte ich Fieber.`) → `sollen` advice + free `Krankschreibung (AU)` decision.
  - **Act 2 (*Löwen-Apotheke Freiburg*):** Interactive **`apotheke_dosierung`** prescription & dosage comprehension check (`3× täglich nach dem Essen` vs. empty stomach) with live **`€12.50`** checkout deduction → **Satzbau #2** modal `sollen` (`Ich soll die Tabletten dreimal täglich nach dem Essen nehmen.`) → Mina's *DeutschPhone* alert teasing **Episode 9 („Wo ist das Formular?“ — only 4 days left for *Anmeldung* & Herr Hoffmann's *Wohnungsgeberbestätigung*!)**.
- Generated **20 new pure `de-DE` studio neural voice clips** via `scripts/generate-voices.py` (Dr. Lindner `de-DE-KatjaNeural -4%`, Herr Kramer `de-DE-ChristophNeural -3%` — now **212 total cached pure `de-DE` clips** across Episodes 1–8 in `src/data/voiceManifest.json`).
- Smoke-tested all 3 major Episode 8 Ink branches via Node + `inkjs/full` (zero compiler errors, zero empty beats, all props, Satzbaus, typed reply, and upgrades verified) and confirmed clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 27. Re-Paced Season 1 to Realistic 30-Day Calendar (*„Der erste Monat in Freiburg“*)
- Expanded Season 1's story calendar from a cramped 14-day timeline to a human, calendar-accurate **30-day first month (`Tag X / 30`)** across `HudBar.tsx`, `EpisodeAutopsy.tsx`, `TitleScreen.tsx`, `PropInspector.tsx`, `scenes.ts`, `ep01.meta.ts`, `ep04.ink`–`ep08.ink`, `ep08.meta.ts`, and `docs/season1-freiburg-map.md`:
  - **Week 1:** Ep 01–02 (*Tag 1 · Montag*), Ep 03 (*Tag 2 · Dienstag*), Ep 04 (*Tag 4 · Donnerstag*).
  - **Week 2:** Ep 05 (*Tag 8 · Montag*), Ep 06 (*Tag 10 · Mittwoch*), Ep 07 (*Tag 13 · Samstag* — real Saturday *Münstermarkt*!).
  - **Week 3:** Ep 08 (*Tag 15 · Montag* — real Monday doctor/pharmacy visit + genuine days to recover on *Krankschreibung*).
  - **Week 4:** Ep 09 (*Tag 24 · Mittwoch*) & Ep 10 (*Tag 28 · Montag* — real-world *Bürgeramt Anmeldung* appointment after booking within the 14-day legal window!).
- Regenerated the 5 updated narrator opening date voice clips (`python scripts/generate-voices.py`) and verified clean `npm run build` (`tsc -b && vite build` → 0 errors).

### 28. Expanded Season 1 to 15 Episodes Across 30 Days & Built Episode 9 (*„Konto & SIM-Karte!“*, Tag 11 · Donnerstag)
- Expanded Season 1 (*„Der erste Monat in Freiburg“*) from 10 to **15 human-paced episodes across 30 days** (`src/data/episodes/ep01.meta.ts`, `docs/season1-freiburg-map.md`, `src/data/scenes.ts`, `ep04.ink`–`ep08.ink`, `PropInspector.tsx`) so Phase 1 (*Tag 1–15*) covers settling in, office connections, **Bank Account & German SIM Card** by Tag 11, and DHL parcel pickup on Tag 13, while Phase 2–3 (*Tag 16–29*) build real Freiburg life (*International Office*, *Dreisam Café*, used bicycle, *WG-Abend* & *Wohnungsgeberbestätigung*, culminating in **Episode 15: *„Die Anmeldung!“*** on Tag 29 · Montag).
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/components/TitleScreen.tsx`) for **Frau Martina Keller** (*Kundenberaterin* at *Sparkasse Freiburg*) and two new Altstadt interiors.
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/frau_keller.jpg` — Frau Martina Keller in tailored navy blazer, ivory blouse, burgundy scarf, and pearl studs.
  - `public/assets/scenes/sparkasse_freiburg.jpg` — Sunlit modern-meets-historic Freiburg bank consultation room with arched pale-sandstone windows, warm oak & frosted glass desk, and herringbone parquet floor.
  - `public/assets/scenes/handy_shop.jpg` — Warm oak Freiburg Altstadt phone shop with brass pendant lamps, unbranded smartphones/starter boxes, and sunlit cobblestone street view.
- Expanded `src/data/dictionary.ts` with 25 new Episode 9 Goethe A1 banking, SIM/telecom, and *Perfekt* entries (`Bank`, `Girokonto`, `IBAN`, `eröffnen`, `Gebühr`, `kostenlos`, `Unterlagen`, `Reisepass`, `mitbringen / mitgebracht`, `Kontoführung`, `gebührenfrei`, `Girocard`, `Lastschrift`, `Post`, `PIN`, `SIM-Karte`, `Tarif`, `Vertrag`, `Prepaid`, `Laufzeit`, `Datenvolumen`, `kündbar`, `Ausweis-Prüfung`, `Paket`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 9.
- Authored the complete two-act Episode 9 screenplay (`src/data/episodes/ep09.ink`, `ep09.meta.ts`, `EP09_TYPED` in `typedChallenges.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleBankSelect` and `handleSimSelect` in `src/App.tsx`):
  - **Act 1 (*Sparkasse Freiburg*):** *DeutschPhone* *Bürgeramt* confirmation for Tag 29 → **Typed German Reply** (`ep09_type_konto`, politely asking in formal German to open a student *Girokonto*) → pure-German **`sparkasse_konto_info`** comparison sheet (`Girokonto Campus 0,00 €` vs. `Klassik-Konto 6,90 €/Monat` trap) → **Satzbau #1** introducing your **first spoken German *Perfekt* sentence bracket** (`Ich habe meinen Reisepass und meinen Mietvertrag mitgebracht.`) → classic German banking surprise (**Girocard & PIN arrive in two separate paper letters by post!**).
  - **Act 2 (*Freiburger Handy-Shop* with Mina):** Pure-German **`sim_tarif_karte`** comparison (`Prepaid 15 GB · 9,99 € · jederzeit kündbar` vs. `24-Monate-Vertrag · 29,99 €` trap) + mandatory `Ausweis-Prüfung` rule → **Satzbau #2** (`Ich möchte bitte eine Prepaid-Karte ohne Vertrag nehmen.`) → Jonas's *DeutschPhone* ping on your new `+49` number about a yellow DHL slip teasing **Episode 10 (*„Paket für Zimmer 204!“*, Tag 13 · Samstag)**.
- Generated **19 new pure `de-DE` studio neural voice clips** (Frau Keller on `de-DE-TanjaNeural -2%`) plus **5 synced day-opening clips** for Ep 4–8 via `scripts/generate-voices.py` (**231 total cached pure `de-DE` clips** in `src/data/voiceManifest.json`).
- Smoke-tested both Episode 9 Ink branches (`Smart Path` & `Trap Path`) via Node + `inkjs/full` (20 beats, `completed=true`, 0 compiler errors, 0 empty beats, all `# xray:` targets audited against line text) and verified clean production build (`tsc -b && vite build` → 0 errors).

### 29. Built Episode 10 (*„Paket für Zimmer 204!“*, Tag 13 · Samstag) — Yellow DHL *Abholkarte*, *Perfekt* (`sein` & `haben`) & Neighborhood *Paketshop*
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Herr Kemal Demir** (*Inhaber* of *Kiosk & DHL-Paketshop Demir* on Sundgauallee) and two new Freiburg scenes (`stusie_mailboxes`, `dhl_paketshop`).
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/herr_demir.jpg` — Herr Kemal Demir in warm charcoal-navy knit cardigan and sky-blue collared shirt with salt-and-pepper beard and friendly smile.
  - `public/assets/scenes/stusie_mailboxes.jpg` — Sunlit *StuSie* entrance lobby with brushed-steel mailbox wall (featuring a bright yellow slip sticking partway out!), noticeboard, and glass doors opening to bicycles & golden autumn trees.
  - `public/assets/scenes/dhl_paketshop.jpg` — Cozy sunlit Freiburg *Kiosk & Paketshop* with wooden counter, handheld parcel scanner, candy/magazine showcase, and tall shelves of twine-tied kraft parcels.
- Expanded `src/data/dictionary.ts` with 25 new Episode 10 Goethe A1 parcel, mail, *Perfekt* (`sein`/`haben`), and campus entries (`Abholkarte / Benachrichtigungskarte`, `Absender`, `Empfänger`, `Brief / Briefkästen`, `abholen / abgeholt`, `gegangen`, `gezeigt`, `Frist / Lagerfrist`, `Paketshop`, `Kiosk`, `Pakete`, `Inhaber / Bote`, `abgegeben`, `Klingelschild`, `Familienname / Nachname`, `Scanner`, `Sendungsnummer`, `Seepark`, `Heimat`, `Semesterticket`, `Stundenplan`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 10.
- Authored the complete two-act Episode 10 screenplay (`src/data/episodes/ep10.ink`, `ep10.meta.ts`, `EP10_TYPED` in `typedChallenges.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleDhlCardDecision` and `handleDhlLabelSign` in `src/App.tsx`):
  - **Act 1 (*StuSie Briefkästen* with Jonas):** Ep 9 continuity payoff (your *Sparkasse Girocard* arrived in your mailbox!) + pure-German yellow **`dhl_abholkarte`** prop (`Abholort: Kiosk Demir`, `Lagerfrist: 7 Werktage`, mandatory `Reisepass` check!) → **Satzbau #1** combining ***Perfekt* with `sein` AND `haben`** (*„Am Donnerstag bin ich zur Bank gegangen und habe ein Konto eröffnet.“*) + German neighbor parcel etiquette (`Mina hat einen Buchbrief angenommen`).
  - **Act 2 (*Kiosk & DHL-Paketshop Demir*):** **Typed German Reply** (`ep10_type_paket` — politely telling Herr Demir you want to pick up a parcel) → pure-German **`dhl_paket_etikett`** shipping label check (`Absender`, `Empfänger`, `Sendungsnummer`, `Zimmer 204`) before signing the handheld scanner → warm care package from home (favorite snacks & wool scarf after the Schlossberg wind!) → **Satzbau #2** separable *Perfekt* (*„Ich habe mein Paket im Paketshop abgeholt und meinen Ausweis gezeigt!“*) → *DeutschPhone* reminder from **Uni Freiburg International Office** teasing **Episode 11 (*„International Office & Stundenplan“*, Tag 16 · Dienstag)**.
- Generated **21 new pure `de-DE` studio neural voice clips** (Herr Demir on `de-DE-ConradNeural -1%`) via `scripts/generate-voices.py` (**252 total cached pure `de-DE` clips** across Episodes 1–10 in `src/data/voiceManifest.json`).
- Smoke-tested both Episode 10 Ink branches (`Pro Path` & `Slip Path`) via Node + `inkjs/full` (21 beats, `completed=true`, 0 errors, 0 empty beats, all `# xray:` targets audited against strict Goethe A1 lines) and confirmed clean production build (`tsc -b && vite build` → 0 errors).

### 30. Built Episode 11 (*„International Office & Stundenplan“*, Tag 16 · Dienstag) — *Immatrikulation*, *Semesterticket*, `c.t. vs. s.t.`, `denn` & Ordinal Dates
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Frau Anja Schulz** (*Studienberaterin* at Uni Freiburg's *International Office*) and two campus interiors (`international_office`, `kg1_hallway`).
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/frau_schulz.jpg` — Frau Anja Schulz in tortoise glasses, sage-green blazer, and cream knit turtleneck.
  - `public/assets/scenes/international_office.jpg` — Sunlit Uni Freiburg *Service Center Studium* interior with oak desk, brass ink stamp, monstera plant, frosted glass dividers, and red-sandstone campus buildings outside arched windows.
  - `public/assets/scenes/kg1_hallway.jpg` — Grand neo-baroque vaulted sandstone corridor of Freiburg's historic *Kollegiengebäude I (KG I)* with diagonal autumn sunbeams on inlaid terrazzo floors and carved oak lecture-hall doors.
- Expanded `src/data/dictionary.ts` with 19 new Episode 11 Goethe A1 university, connector, and ordinal-date entries (`Immatrikulation`, `Zulassung`, `Studienbescheinigung`, `Semester / Erstsemester`, `Service Center`, `um`, `denn`, `Kollegiengebäude`, `Hörsaal / Audimax`, `Obergeschoss (OG)`, `Erdgeschoss (EG)`, `Kurs / Deutschkurs`, `akademisches Viertel (c.t. / s.t.)`, `Oktober / sechzehnten / erster`, `beginnen`, `lernen`, `Dreisam`, `feiern`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 11.
- Authored the complete two-act Episode 11 screenplay (`src/data/episodes/ep11.ink`, `ep11.meta.ts`, `EP11_TYPED` in `typedChallenges.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleUniEnroll` and `handleUniTimetable` in `src/App.tsx`):
  - **Act 1 (*Uni Freiburg International Office* with Frau Schulz):** **Typed German Reply** (`ep11_type_immatrikulation` — politely stating your 10:00 enrollment appointment) → pure-German **`uni_immatrikulation_check`** checklist (`Reisepass`, `Zulassungsbescheid`, `Krankenkasse`, plus activating your unlimited VAG **`Semesterticket`** on your UniCard!) → **Satzbau #1** mastering Position-0 connector **`denn`** (*„Ich brauche das Semesterticket, denn ich fahre jeden Tag Straßenbahn.“*) → stamped *Studienbescheinigung*!
  - **Act 2 (*Kollegiengebäude I* with Mina & Lukas):** Pure-German **`uni_stundenplan_ct`** timetable decoding Germany's legendary **`c.t.` (+15 min academic quarter!) vs. `s.t.` (sharp)** rule and **`EG` vs. `1. OG`** German floor numbering → **Satzbau #2** mastering German **ordinal dates** (*„Am sechzehnten Oktober beginnt mein erster Deutschkurs!“*) → *DeutschPhone* invite from Mina teasing **Episode 12 (*„Kaffee & Kuchen an der Dreisam“*, Tag 20 · Samstag)**.
- Generated **20 new pure `de-DE` studio neural voice clips** (Frau Schulz on `de-DE-KatjaNeural -1%`) via `scripts/generate-voices.py` (**272 total cached pure `de-DE` clips** across Episodes 1–11 in `src/data/voiceManifest.json`).
- Smoke-tested both Episode 11 Ink branches (`Pro Path` & `Trap Path`) via Node + `inkjs/full` (20 beats, `completed=true`, 0 errors, 0 empty beats, strict A1 & `# xray:` verified) and confirmed clean production build (`tsc -b && vite build` → 0 errors).

### 31. Built Episode 12 (*„Kaffee & Kuchen an der Dreisam“*, Tag 20 · Samstag) — *Schwarzwälder Kirschtorte*, *„Zusammen oder getrennt?“*, *Trinkgeld* & *Perfekt* Storytelling
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Lena Vogt** (*Service* at *Café Dreisamblick*) and two golden-hour riverside scenes (`cafe_dreisam`, `dreisam_ufer`).
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/kellnerin_lena.jpg` — Lena Vogt in warm cream linen café apron over terracotta-brown blouse with honey-blonde messy bun and sunny smile.
  - `public/assets/scenes/cafe_dreisam.jpg` — Sunlit *Café Dreisamblick* interior with marble bistro tables, glowing pastry counter displaying Black Forest cherry cake & apple strudel, and open arched windows overlooking golden willows and the sparkling river.
  - `public/assets/scenes/dreisam_ufer.jpg` — Golden-hour panorama of Freiburg's pebbled *Dreisam* river, three-arch stone bridge, riverside path lined with golden willows & maples, and misty Black Forest hills.
- Expanded `src/data/dictionary.ts` with 26 new Episode 12 Goethe A1 café, family, tipping, and cycling entries (`Café`, `Kuchen`, `Schwarzwälder Kirschtorte`, `Apfelstrudel`, `Apfelschorle`, `Cappuccino`, `Familie`, `Eltern`, `Schwester`, `Bruder`, `telefonieren / telefoniert`, `erzählen / erzählt`, `vermissen`, `Rechnung`, `getrennt`, `Trinkgeld`, `Stimmt so!`, `einladen`, `Ufer`, `Spaziergang`, `Radweg`, `gebraucht / Verhandlungsbasis`, `Nachmittag`, `Schloss`, `Licht`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 12.
- Authored the complete two-act Episode 12 screenplay (`src/data/episodes/ep12.ink`, `ep12.meta.ts`, `EP12_TYPED` in `typedChallenges.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleCafeOrderSelect` and `handleCafeBillPay` in `src/App.tsx`):
  - **Act 1 (*Café Dreisamblick* with Lena, Mina, Jonas & Lukas):** Pure-German **`cafe_kuchen_karte`** (*Schwarzwälder Kirschtorte* vs. *warmer Apfelstrudel*) → **Typed German Reply** (`ep12_type_cafe_order` — ordering cake & drink politely yourself with Accusative `einen Cappuccino`) → warm table talk about family back home + **Satzbau #1** non-`ge-` *Perfekt* (`telefoniert` & `erzählt`) → iconic pure-German **`cafe_rechnung_split`** (*„Zusammen oder getrennt?“* with live Euro deduction: `9,00 €` verbal rounding tip `Stimmt so!`, `8,40 €` exact, or accidentally paying `32,60 €` for all four!).
  - **Act 2 (*Dreisam-Ufer* Golden-Hour Stroll):** Pure Freiburg wonder walk watching cyclists along the river → **Satzbau #2** pairing *haben* + *sein* *Perfekt* (*„Der Kuchen hat super geschmeckt, und wir sind zusammen an der Dreisam spazieren gegangen!“*) → Jonas's *DeutschPhone* *Kleinanzeigen* message teasing **Episode 13 (*„Ein gebrauchtes Fahrrad!“*, Tag 22 · Montag)**.
- Generated **20 new pure `de-DE` studio neural voice clips** (Lena on `de-DE-KatjaNeural +6%`) via `scripts/generate-voices.py` (**292 total cached pure `de-DE` clips** across Episodes 1–12 in `src/data/voiceManifest.json`).
- Smoke-tested all 3 Episode 12 Ink branches (`Getrennt+Tip`, `Getrennt Exact`, `Zusammen Whole Table`) via Node + `inkjs/full` (20 beats, `completed=true`, 0 errors, 0 empty beats, strict A1 & `# xray:` verified) and confirmed clean production build (`tsc -b && vite build` → 0 errors).

### 32. Built Episode 13 (*„Ein gebrauchtes Fahrrad!“*, Tag 22 · Montag) — *Kleinanzeigen*, *VB* Bargaining, *Perfekt* (`bin gefahren`) & StVZO Bike Lights
- Added new cast & location data (`src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`) for **Tobi Berger** (5th-semester Freiburg student selling his trusty dark-green *Stadtrad*) and two Stühlinger cycling scenes (`stuehlinger_kirchplatz`, `fahrrad_laden`).
- Generated **3 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/portraits/tobi_berger.jpg` — Tobi Berger in retro mustard-ochre fleece zip jacket over heather-charcoal tee.
  - `public/assets/scenes/stuehlinger_kirchplatz.jpg` — Sunlit *Stühlinger Kirchplatz* featuring the twin red-sandstone spires of *Herz-Jesu-Kirche*, golden chestnut trees, and a classic dark-green German *Stadtrad* with wicker basket & chain lock on the cobblestones.
  - `public/assets/scenes/fahrrad_laden.jpg` — Warm brick-and-timber Freiburg neighborhood *Fahrradwerkstatt* with pegboard wrenches, brass bells, black U-locks, clip-on lights, and two bikes on repair stands.
- Expanded `src/data/dictionary.ts` with 20 new Episode 13 Goethe A1 cycling, bargaining, adjective, and traffic entries (`dunkelgrün`, `Probefahrt`, `bequem`, `Bremse / Gangschaltung`, `Reifen`, `Klingel`, `Rücklicht`, `Sattel`, `testen`, `gefahren`, `Preis / VB`, `verhandeln`, `Einverstanden`, `günstiger`, `Werkstatt`, `Polizei`, `Luft`, `Bußgeld`, `Donnerstag`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 13.
- Authored the complete two-act Episode 13 screenplay (`src/data/episodes/ep13.ink`, `ep13.meta.ts`, `EP13_TYPED` in `typedChallenges.ts`) and 2 pure-German interactive props in `src/components/mechanics/PropInspector.tsx` (wired via `handleBikeInspect` and `handleBikeBuy` in `src/App.tsx`):
  - **Act 1 (*Stühlinger Kirchplatz* with Tobi & Jonas):** Pure-German **`kleinanzeigen_fahrrad`** 5-point safety check spotting the dead rear light (`Rücklicht leuchtet nicht`) → **Typed German Reply** (`ep13_type_probefahrt` — asking Tobi for a test ride with modal `Kann ich kurz eine Probefahrt machen?`) → **Satzbau #1** ***Perfekt* with `sein`** (*„Ich bin einmal um den Kirchplatz gefahren — die Bremsen funktionieren super!“*) → pure-German **`fahrrad_verhandlung`** polite `95 € VB` negotiation saving `€15` (`80,00 € + 9,90 €` light vs. `95,00 € + 9,90 €` full price) deducted live from Konto.
  - **Act 2 (*Freiburger Fahrradwerkstatt* with Jonas):** Free tire air + new StVZO rear light (`9,90 €`) avoiding Freiburg's €20 dusk bike-light police fine → **Satzbau #2** pairing modal `muss` + Position-0 `denn` (*„Am Abend muss mein Licht funktionieren, denn die Polizei kontrolliert am Radweg!“*) → **Herr Hoffmann's** *DeutschPhone* reminder for Thursday (**Tag 25**) teasing **Episode 14 (*„Wo ist das Formular?“*)**.
- Generated **18 new pure `de-DE` studio neural voice clips** (Tobi on `de-DE-ChristophNeural +4%`) via `scripts/generate-voices.py` (**310 total cached pure `de-DE` clips** across Episodes 1–13 in `src/data/voiceManifest.json`).
- Smoke-tested both Episode 13 Ink branches (`Smart Negotiated 80 €` & `Full Price 95 €`) via Node + `inkjs/full` (18 beats, `completed=true`, 0 errors, 0 empty beats, strict A1 & `# xray:` verified) and confirmed clean production build (`tsc -b && vite build` → 0 errors).

### 33. Built Episode 14 (*„Wo ist das Formular?“*, Tag 25 · Donnerstag) — Herr Hoffmann Memory Payoff, *Wohnungsgeberbestätigung*, *Anmeldeformular* & *WG-Abend*
- Added two atmospheric Episode 14 scenes (`hoffmann_office`, `stusie_dinner`) across `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, and `src/components/TitleScreen.tsx`.
- Generated **2 new Franco-Belgian watercolor-and-ink illustrations**:
  - `public/assets/scenes/hoffmann_office.jpg` — Ultra-tidy *StuSie Hausmeisterbüro* with color-coded German *Aktenordner* binders, wooden ink stamp & pad, glass-front brass key cabinet, and golden autumn courtyard outside.
  - `public/assets/scenes/stusie_dinner.jpg` — Cozy twilight *WG-Abend* inside the *StuSie* kitchen with golden fairy lights framing Freiburg's *Münster* spire, steaming pasta, crusty bread, salad, four glasses of *Apfelschorle*, and your dark-blue *Bürgeramt* folder resting safely on the side shelf.
- Expanded `src/data/dictionary.ts` with 24 new Episode 14 Goethe A1 bureaucracy, form-filling, and dinner entries (`Formular`, `Ordner / Aktenordner`, `formell`, `Einzugsdatum`, `Anschrift`, `Fehler / Tippfehler`, `Zimmernummer`, `korrigieren`, `Abendessen`, `Pasta`, `Lichterkette`, `Anmeldeformular / Meldebestätigung`, `Familienstand`, `ledig`, `verheiratet`, `Geburtsdatum`, `Staatsangehörigkeit`, `ausfüllen / ausgefüllt`, `anstoßen`, `nervös`, `Prost`, `mutig`, `Monat`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 14.
- Authored the complete two-act Episode 14 screenplay (`src/data/episodes/ep14.ink`, `ep14.meta.ts`, `EP14_TYPED` in `typedChallenges.ts`) and 2 pure-German official form props in `src/components/mechanics/PropInspector.tsx` (wired via `handleWohnungsgeberCheck` and `handleAnmeldeformularSubmit` in `src/App.tsx`):
  - **Act 1 (*StuSie Hausmeisterbüro* with Herr Hoffmann):** True cross-episode RPG memory payoff reading `duzed_hoffmann` from Episode 2 (if you were polite, your document is already printed & waiting for `+5 Kultur`; if you *duzt* him on Day 1, he makes you prove proper formal *Sie* first!) → **Typed German Reply** (`ep14_type_hoffmann` — requesting his signature in formal *Sie*) → pure-German **`wohnungsgeber_bestaetigung`** (§ 19 BMG) typo hunt catching `Zimmer 205` instead of `204` (`+7 Kultur`, `rel: hoffmann +15`!) before he stamps it.
  - **Act 2 (*StuSie WG-Abend* with Mina, Jonas & Lukas):** Pure-German **`anmeldeformular_prep`** decoding real German registration fields (`Familienname`, `Geburtsdatum`, `Staatsangehörigkeit`, `Einzugsdatum`, and `Familienstand: ledig` vs. `verheiratet`!) → **Satzbau #1** separable *Perfekt* (*„Ich habe das Formular ausgefüllt und meine Zimmernummer genau geprüft!“*) → **Satzbau #2** Position-0 `aber` toast (*„Am Montag bin ich ein bisschen nervös, aber ich habe alle Unterlagen dabei!“*) → official **Bürgeramt Freiburg** SMS reminder (`Tag 29 · Montag · 09:00 Uhr · Schalter 4 · Frau Dr. Vogel · Wartemarke A-042`) setting up the **Season 1 Finale**!
- Generated **19 new pure `de-DE` studio neural voice clips** via `scripts/generate-voices.py` (**329 total cached pure `de-DE` clips** across Episodes 1–14 in `src/data/voiceManifest.json`).
- Smoke-tested both Episode 14 Ink branches (`Polite Memory + Caught Typo + Clean Form` & `Duzed Memory + Missed Typo + Form Slip`) via Node + `inkjs/full` (17 beats, `completed=true`, 0 errors, 0 empty beats, strict A1 & `# xray:` verified) and confirmed clean production build (`tsc -b && vite build` → 0 errors).

### 34. Built Episode 15 (*„Die Anmeldung & Schwarzwald-Fahrt“*, Tag 29 · Montag) — **SEASON 1 (GOETHE A1 · FREIBURG) 15/15 COMPLETE!**
- Added the Season 1 Finale cast, scenes, and Graduation UI across `src/data/characters.ts`, `src/data/scenes.ts`, `src/engine/soundEngine.ts`, `src/data/episodes/registry.ts`, `src/data/episodes/ep01.meta.ts`, `src/components/TitleScreen.tsx`, and `src/components/mechanics/EpisodeAutopsy.tsx` (featuring **Frau Dr. Ingrid Vogel** at *Rathaus im Stühlinger · Schalter 4* and a golden **`Staffel 1 abgeschlossen · Goethe A1 · Staffel 2: Leipzig A2`** graduation badge on completion!).
- Installed **Frau Dr. Ingrid Vogel's** custom Franco-Belgian watercolor portrait (`public/assets/portraits/frau_vogel.jpg`). Note: the image generator hit its temporary daily quota (`HTTP 429`, ~4.5h reset) right before the final 2 backdrops, so `public/assets/scenes/buergeramt_schalter.jpg` and `public/assets/scenes/schwarzwald_train.jpg` currently use cohesive watercolor stand-ins (`international_office.jpg` with oak desk + official stamp and `schlossberg_view.jpg` Black Forest panorama) so all **50/50** portraits & backdrops render with zero 404s until custom replacements are generated.
- Expanded `src/data/dictionary.ts` with 24 new Episode 15 Goethe A1 finale, transit, and Black Forest entries (`Wartemarke`, `Schalter`, `sich anmelden`, `Amtliche Meldebestätigung`, `Hausnummer`, `Zahlendreher`, `Steuer-ID`, `eingezogen`, `Bürger / Bürgerin`, `Hauptbahnhof`, `Gleiswechsel`, `Durchsage`, `sondern`, `wiederholen`, `laufen`, `souverän`, `Höllentalbahn`, `Tanne`, `stolz`, `unvergesslich`, `Abenteuer`, `Zuhause`, `Leipzig`, plus helper forms) — verified **0 missing `# vocab:` IDs** in Episode 15.
- Authored the complete two-act Season 1 Finale screenplay (`src/data/episodes/ep15.ink`, `ep15.meta.ts`, `EP15_TYPED` in `typedChallenges.ts`) and 2 pure-German Finale props in `src/components/mechanics/PropInspector.tsx` (wired via `handleMeldebestaetigungCheck` and `handleGleiswechselSelect` in `src/App.tsx`):
  - **Act 1 (*Rathaus im Stühlinger · Bürgeramt · Schalter 4* with Frau Dr. Vogel):** *Wartemarke A-042* desk call → **Final Boss Typed German Reply** (`ep15_type_anmeldung` — formally opening your *Anmeldung* in German yourself!) → pure-German **`meldebestaetigung_check`** catching swapped street digits (`Sundgauallee 63` vs. `36`!) before the official seal → **Satzbau #1** (`ep15_boss_korrektur` — *„Entschuldigung, ich wohne in der Sundgauallee 36 und bin am ersten Oktober eingezogen!“*) → *KLACK!* official stamped ***Amtliche Meldebestätigung*** + real-world **`Steuer-ID` per Post** briefing!
  - **Act 2 (*Freiburg Hbf Gleiswechsel* → *Höllentalbahn* Black Forest Finale):** Full-circle callback to Episode 1! Live DB PA announcement (`pa` voice): *„Achtung, Gleiswechsel! Die S-Bahn S1 nach Titisee-Neustadt fährt heute nicht von Gleis 7, sondern von Gleis 5!“* → pure-German glowing DB **`db_gleiswechsel_tafel`** board → climbing into the golden **Schwarzwald** aboard the *Höllentalbahn* with Mina, Jonas & Lukas → **Satzbau #2** Goethe A1 Finale synthesis (*„In einem Monat habe ich so viel gelernt, neue Freunde gefunden und meine Anmeldung geschafft!“*) → **Season 2 (Goethe A2 · Leipzig)** *DeutschPhone* teaser invitation!
- Generated **21 new pure `de-DE` studio neural voice clips** (Frau Dr. Vogel on `de-DE-TanjaNeural -4%`, plus live DB `Gleiswechsel` PA announcement!) via `scripts/generate-voices.py` — **350 total cached pure `de-DE` voice clips** across all 15 Season 1 episodes in `src/data/voiceManifest.json`!
- Verified **15/15 Ink scripts** compile cleanly via `inkjs/full`, smoke-tested both Episode 15 Finale branches (`Flawless Finale` & `Recovery Finale` — 22 beats, `completed=true`, 0 errors), confirmed **50/50** portrait & backdrop files exist on disk, and verified final production build (`tsc -b && vite build` → `0` errors).

### 35. Season 1 Episode-by-Episode QA Polish — Episode 01 (*„Endlich in Freiburg“*)
- **Engine-Wide Grammar X-Ray Fix (`end` Verb-End Bracket Role):** Discovered `XrayRule['role']` in `src/types/game.ts`, `XRAY_LABELS` in `src/engine/tagParser.ts`, and `XRAY_RING_CLASSES` in `src/components/dialogue/InteractiveText.tsx` did not yet support `end` (`Verb-Ende · Satzklammer`). Added full support so Perfekt participles and modal end-infinitives highlight cleanly across the entire season.
- **Episode 1 Script, Pacing & Strict Day-1 A1 Fixes (`src/data/episodes/ep01.ink`, `typedChallenges.ts`):**
  - Updated opening inner thought from `14 days` to the full 30-day Freiburg calendar (`one full month to get settled — bank, SIM, uni & Anmeldung!`).
  - Removed parenthetical third-person stage narration from Frau Sommer's speech bubble in `station_too_casual` (split cleanly onto `narrator`).
  - Relocated `# type: ep01_type_slow` from `station_directions` (where it previously fired awkwardly right after Frau Sommer already slowed down AND got skipped entirely on `station_too_casual`!) to a new expanded beat on **Stühlingerbrücke** (`tram_bridge`): Frau Sommer warmly recognizes you (`Ach, hallo nochmal!`) and speaks fast over the bridge wind → EVERY branch now hits the typed survival challenge naturally and earns an authentic `-15%` slowed voice reply!
  - Replaced premature *Perfekt* / *weil*-Nebensatz / *ob*-Nebensatz lines (`Warum haben Sie nicht gestempelt?`, `Weil heute Ihr erster Tag ist…`) with strictly natural Day-1 Goethe A1 German.
  - Wired cross-episode flags (`used_slowdown`, `fined_on_tram`) and `# rel: jonas +10` into Episode 1.
- **Dictionary & Voice Polish (`src/data/dictionary.ts`, `src/data/voiceManifest.json`):**
  - Added missing `# vocab:` entry `aussteigen` plus 30 uncovered Day-1 tap-to-decode words (`Datum`, `Stange`, `Uniform`, `Mann`, `entwertete`, `VAG`, `Bertoldsbrunnen`, `blinzelt`, `nochmal`, `Minuten`, etc.) — verified **0 missing `# vocab:` IDs** and **0 bad `# xray:` targets**.
  - Regenerated 7 updated/new pure `de-DE` voice clips (including Frau Sommer's `-15%` slowed bridge reply — **353 total cached clips**).
  - Visually inspected all 7 Episode 1 portraits & scene backdrops (10/10 cohesive watercolor quality, 0 artifacts), ran an exhaustive 5-scenario all-branch Ink matrix check (all 5 paths PASS), and verified clean `npm run build` (`tsc -b && vite build` → `0` errors).

### 36. Season 1 Episode-by-Episode QA Polish — Episode 02 (*„Willkommen im Wohnheim“*)
- **Fixed Self-Narration Voice Bug (`src/data/episodes/ep02.ink`):** Discovered `# speaker: herr_hoffmann` was speaking third-person stage narration (*„Er hält seinen Stift über das Etikett für den Briefkasten.“*) in his own voice! Replaced with direct in-character formal dialogue (*„Also — wie heißen Sie genau, und was studieren Sie hier in Freiburg?“*).
- **Strict Day-1 Goethe A1 Polish (`ep02.ink`, `ep02.meta.ts`):** Removed premature *Bevor*-Nebensatz (`Bevor Sie den Schlüssel bekommen…` → `Erst die Regeln, dann der Schlüssel!`) and premature *Perfekt* (`Du hast Herr Hoffmann überlebt / ich habe … aufgeschrieben / hat dir geschrieben`) in favor of crisp, natural Day-1 Präsens.
- **Cross-Episode Memory & Real Stakes:** Wired Episode 1's `fined_on_tram` flag into Episode 2 so Jonas remembers your €60 VAG fine and treats your first coffee (`geht dieser Kaffee natürlich auf mich!`), added a real `-4 Kultur` penalty for missing the broken desk lamp on the *Übergabeprotokoll*, and added `# rel: hoffmann +8` when catching the defect.
- **Dictionary, Retry Pipeline & Verification (`src/data/dictionary.ts`, `scripts/generate-voices.py`):**
  - Added missing `# vocab:` entry `woher`, core A1 word `nein`, plus 44 uncovered dorm check-in words (`Klemmbrett`, `Schlüsselbund`, `Staubsaugen`, `Mitternacht`, `Bewohner`, `früh`, `zweimal`, `lassen`, `Lies`, `strikt`, etc.) — verified **0 missing `# vocab:` IDs** and **0 broken `# xray:` targets**.
  - Added 4-attempt exponential backoff retry to `scripts/generate-voices.py` and generated the 5 updated/new pure `de-DE` Episode 2 clips (**354 total cached clips**).
  - Visually inspected all 3 Episode 2 artworks (`herr_hoffmann.jpg`, `stusie_corridor.jpg`, `stusie_room.jpg` — 10/10 cohesive quality, 0 defects), smoke-tested all 3 Episode 2 full-matrix branches (3/3 PASS), and verified clean `npm run build` (`tsc -b && vite build` → `0` errors).

### 37. Season 1 Episode-by-Episode QA Polish — Episodes 03–05 (*Bäckerei Becker*, *REWE*, *Mülltrennung & Altstadt*)
- **Engine-Wide Fixes Unlocked During Ep 03–05 Audit:**
  - **Hyphenated Compound Grammar X-Ray (`src/engine/tokenizer.ts`):** Updated `# xray:` target token splitting to `/[\s-]+/` so hyphenated German compounds (e.g., `Payback-Punkte`) highlight properly in Grammar X-Ray mode.
  - **Complete 30-Prop Scene Labels (`src/components/mechanics/PropInspector.tsx`):** Expanded `sceneLabelMap` to cover all 30 interactive props across Episodes 01–15 so every word saved to *Notizbuch* from a prop records its exact Freiburg location.
  - **Global Dictionary Form-Collision Fixes (`src/data/dictionary.ts`):** Caught and fixed three sneaky prefix collisions where tapping common words returned separable verbs instead (`Ein` → `einsteigen`, `auf` → `aufpassen`, `An` → `anmelden`), expanded `klarkommen` to cover both *„Alles klar!“* and *„klarkommen“*, and added core missing entries (`Frau`, `von`/`vom`, `es`, `Ihrem`/`Ihrer`/`Ihren`, `einem`/`einer`, `ihn`, `das_protokoll`, `darf's`, plus 25+ individual Ep 03–05 A1 entries like `Bestellung`, `Kaffeemaschine`, `piepen`, `wessen`, `begeistert`, `herzlich`, `vorn`, `los`, `weg`, `Neuling`).
- **Episode 03 (*„Einmal Brötchen, bitte!“*, Tag 2 · Dienstag — `ep03.ink`, `ep03.meta.ts`):**
  - Removed spoken stage direction inside Frau Becker's *„Kommt sofort!“* beat (split bread-slicer description cleanly onto `narrator`).
  - Removed premature Day-2 *Perfekt* / *Präteritum* / *dass*-clauses (`Haben Sie schon gewählt?` → `Sind Sie so weit?`, `hast geschafft` → `meisterst`, `Schön, dass Sie fragen!` → `Sehr gut — fragen Sie immer gern!`, and `Wie war Bäckerei Becker?!` in `jonas_ep3_rewe_teaser` → `Na, wie schmeckt die Brezel von Bäckerei Becker?!`).
  - Fixed Day 2 → Day 3 timeline consistency across both Alex's closing thought and Jonas's REWE teaser SMS (`Heute Nachmittag` → `Morgen Nachmittag`).
  - Added a natural diegetic beat from Frau Becker (*espresso machine too loud*) bridging `ep03_pivot_order` Satzbau and `ep03_type_order` typed reply so the two challenges flow seamlessly.
- **Episode 04 (*„Kasse 2 öffnet!“*, Tag 3 · Mittwoch — `ep04.ink`):**
  - Replaced premature *damit*-Nebensatz, *dass*-Nebensatz, and *Perfekt* (`hat geschrieben` → `eine neue Nachricht… kommt`) with strict A1 clauses.
  - Added a natural diegetic beat from Kevin (*loud checkout scanner beep*) between `ep04_kein_payback` Satzbau and `ep04_type_negation` typed reply.
  - Added a real `-2 Kultur` nudge on `wrong_negation_bon` (*„keinen den Bon“*).
- **Episode 05 (*„Mülltrennung & Abendlicht“*, Tag 4 · Donnerstag — `ep05.ink`, `PropInspector.tsx`):**
  - Fixed broken `# xray: v2=bleibt` tag on the `duzed_hoffmann` branch, fixed Tag 4 timeline references (`Five days` → `Four days`, `seit einer Woche` → `seit vier Tagen`), and replaced all premature `bevor` / `um…zu` / `bis` / `ob` / `dass` subordinate clauses with strict Goethe A1.
  - Added a warm Mina bridge beat (*„Super! Und jetzt frag noch Jonas: ‚Kommst du um halb sieben mit?‘ — los!“*) separating `ep05_type_time` and `ep05_time_mitkommen`.
  - Fixed two prop immersion & A1 spots in `PropInspector.tsx` (`stusie_muelltrennung` completion text and removing the anachronistic *„Treffpunkt morgen um halb eins!“* from the municipal `freiburg_altstadt_karte` street signpost).
- **Art, Voices, Full-Matrix Tests & Build:**
  - Visually inspected all **10/10** Episode 03–05 portraits & scene backdrops (10/10 cohesive watercolor quality, 0 defects).
  - Generated **18 updated/new pure `de-DE` studio neural voice clips** via `scripts/generate-voices.py` (**358 total cached pure `de-DE` clips** in `src/data/voiceManifest.json`).
  - Verified **9/9** full-matrix Ink branches across Episodes 03–05 (`completed=true`, `0` empty beats, `0` missing `# vocab:` IDs, `0` bad `# xray:` targets, `100%` verified pure `de-DE` MP3 files on disk) and confirmed clean `npm run build` (`tsc -b && vite build` → `0` errors).

### 38. Season 1 Episode-by-Episode QA Polish — Episodes 06–08 (*Uni-Mensa*, *Münstermarkt & Schlossberg*, *Hausarzt & Apotheke*)
- **Fixed 17 Broken Grammar X-Ray Tags & Missing Core Dictionary Entries (`ep06.ink`, `ep07.ink`, `ep08.ink`, `dictionary.ts`):**
  - Repaired all **17** silently failing `# xray:` tags across Episodes 06–08 (4 in Ep 06, 7 in Ep 07, 6 in Ep 08) and upgraded modal verb beats (`möchtest … essen`, `müssen … kochen`, `sollen … bleiben`) to highlight our new `end=` Verb-End bracket role!
  - Added missing `# vocab:` entry **`der_magen`**, split **`der_tee`** (`Tee` / `Ingwertee`) cleanly off `der_apfelmost` (so tapping `Tee` no longer shows *"apple cider"*!), added missing global pronoun **`er_pron`**, and added 25+ individual A1 entries & forms (`kalt`, `denken`, `lachen`, `läuten`, `Klassiker`, `Wolke`, `Tafel`, `Dach`, `Vorsicht`, `Ruhe`, `Stress`, `Job`, `Verlauf`, `Wirkung`, `zwischen`, `danach`, `toll`, `Sekunde`, `Schluck`, `Glasflasche`, `Wohnheimküche`, `Frage`, `sparst`, `schaust`, `schreibe`, `bezahlst`, `Preise`, `Supermärkte`) — hitting **0 missing `# vocab:`**, **0 bad `# xray:`**, and **0 uncovered German words** across all three episodes.
- **Episode 06 (*„Kaffee in der Mensa“*, Tag 5 · Freitag — `ep06.ink`):**
  - Wired previously unused `mensa_meal` (`spaetzle` / `curry` / `schnitzel`) into dynamic Jonas lunch reactions so your actual Mensa choice changes dialogue.
  - Replaced premature `bevor` + `was`-Nebensatz on Jonas's tray prompt with crisp A1 (`Was möchtest du heute essen?`), wired `# rel: lukas` friendship bonuses (`+10` / `+5`), and fixed closing thought timeline (`Six days` → `Five days`).
- **Episode 07 (*„Samstag auf dem Münstermarkt“*, Tag 6 · Samstag — `ep07.ink`, `ep07.meta.ts`):**
  - **Expanded & Enriched Story:** Eliminated the back-to-back narrator `type` → `prop` jump by adding natural **Frau Bauer** bridge beats (cathedral bells ringing loudly + wrapping the cheese), wired previously unused **`bought_sausage`** into dynamic Jonas reactions to your Freiburg *Lange Rote* choice, and added a new social market choice with **Lukas** (*Apfelmost* at the stand vs. straight up to the Schlossberg terrace with `# rel: lukas +8` / `+6`).
  - Removed premature Day-6 *Perfekt* (`geworden`, `habe vorgesorgt`), premature Day-6 *Präteritum* (`war` in `mina_ep7_cold_teaser`), and all `bevor`/`dass`/`wie` subordinate clauses; synced Jonas's temperature line (`16 °C` today / `11 °C` tomorrow) with `freiburg_wetter_app`.
- **Episode 08 (*„Ich habe Fieber!“*, Tag 8 · Montag — `ep08.ink`, `ep08.meta.ts`):**
  - **Synced 30-Day Continuity into Episode 9:** Updated Mina's closing SMS (`mina_ep8_anmeldung_clock`) and Alex's closing thought from the legacy 14-day schedule to cleanly tee up **Thursday, Day 11 — Episode 9 (*Sparkasse Konto & SIM-Karte!*)** (also removing premature *Perfekt* `Hab … gestellt!` from Mina's SMS).
  - Fixed narrator register consistency (`nimmt Ihr Rezept` → `nimmt dein Rezept`), replaced mis-tagged `# vocab: der_apfelmost` with `der_tee`, and removed `was`-Nebensatz on the symptom typing prompt.
- **Art, Voices, Full-Matrix Tests & Build:**
  - Visually inspected all **10/10** Episode 06–08 portraits & scene backdrops (`mensa_hall`, `uni_courtyard`, `muenstermarkt`, `schlossberg_view`, `hausarzt_praxis`, `apotheke_freiburg`, `lukas_stein`, `frau_bauer`, `dr_lindner`, `apotheker_kramer`) — all 10/10 museum-grade cohesive watercolor, 0 defects.
  - Generated **19 updated/new pure `de-DE` studio neural voice clips** via `scripts/generate-voices.py` (**368 total cached pure `de-DE` clips** in `src/data/voiceManifest.json`).
  - Verified **9/9** full-matrix Ink branches across Episodes 06–08 (`completed=true`, `0` empty beats, `0` missing `# vocab:`, `0` bad `# xray:`, `0` uncovered words, `100%` verified pure `de-DE` MP3 files on disk) and confirmed clean `npm run build` (`tsc -b && vite build` → `0` errors).

### 39. Season 1 Episode-by-Episode QA Polish — Episodes 09–11 (*Sparkasse & SIM-Karte*, *DHL-Paketshop*, *International Office & Stundenplan*)
- **Critical Cross-Episode Continuity Fixes (`ep09.meta.ts`, `ep10.meta.ts`):**
  - **Bürgeramt Time Sync:** Fixed `buergeramt_ep9_confirm` from `10:15 Uhr` → **`09:00 Uhr`** so Episodes 09, 14, and 15 all agree on **`Tag 29 · Montag · 09:00 Uhr · Schalter 4`**.
  - **DHL Delivery Timeline Sync:** Fixed `dhl_ep9_parcel_teaser` (`als du beim Arzt warst` — Monday Day 8!) → **`hat heute Morgen bei uns geklingelt!`** (Thursday Day 11 — matching Episode 10's `ep10_perfekt_sein` bank-visit timeline AND removing the `als`-Nebensatz!).
  - Fixed `intl_office_ep10_teaser` `senderId` from `'mina'` → `'frau_schulz'`.
- **Episode 09 (*„Konto & SIM-Karte!“*, Tag 11 · Donnerstag — `ep09.ink`):**
  - Fixed broken `# xray: v2=dauert` on `pin_ask` (now `# xray: v2=dauert;v1=steht` with natural A1 wording), removed `dass`-Nebensätze on narrator/Mina/Frau Keller lines, updated `Als Student` → gender-inclusive `Für Studierende`, and added `# rel: mina +6` on smart Prepaid choice.
- **Episode 10 (*„Paket für Zimmer 204!“*, Tag 13 · Samstag — `ep10.ink`):**
  - Removed back-to-back `narrator` beats in `parcel_wrapup` by adding a warm **Jonas** bridge beat reacting to your wool scarf & treats from home (`# xray: v1=Schreib;v2=freut`).
  - Removed `als` / `dass` / `warum` subordinate clauses across narrator prompts and `paketshop_visit`.
- **Episode 11 (*„International Office & Stundenplan“*, Tag 16 · Dienstag — `ep11.ink`):**
  - Fixed English-vs-German subtitle mismatch on Mina's `kg1_timetable` choice (`explore the historic KG I courtyard` → `check out Room 1015 on the first floor`), removed `dass` / `wann` clauses on narrator prompts, and added `# rel: mina +6` / `# rel: lukas +6` on the KG I choice.
- **Dictionary, Art, Voices, Full-Matrix Tests & Build (`dictionary.ts`, `voiceManifest.json`):**
  - Added missing core global reflexive pronoun **`sich`** (`sich_pron`), **`Straße`** (`die_strasse` covering `Kaiser-Joseph-Straße`, `Sedanstraße`, `Sundgauallee`), and **`Snack`** (`der_snack`) — hitting **0 missing `# vocab:`**, **0 bad `# xray:`**, and **0 uncovered German words**.
  - Visually verified all **9/9** Episode 09–11 artworks (`frau_keller`, `sparkasse_freiburg`, `handy_shop`, `herr_demir`, `stusie_mailboxes`, `dhl_paketshop`, `frau_schulz`, `international_office`, `kg1_hallway`) — 10/10 cohesive watercolor, 0 defects.
  - Generated **11 updated/new pure `de-DE` studio neural voice clips** (**369 total cached pure `de-DE` clips** in `src/data/voiceManifest.json`).
  - Verified **6/6** full-matrix Ink branches across Episodes 09–11 (`completed=true`, `0` missing voices, `0` missing `# vocab:`, `0` bad `# xray:`, `0` uncovered words) and confirmed clean `npm run build` (`tsc -b && vite build` → `0` errors).

### 40. Season 1 Episode-by-Episode QA Polish — Episodes 12–15 (*Café Dreisamblick*, *Fahrrad*, *Hausmeisterbüro & WG-Abend*, *Bürgeramt Finale*) + **15/15 Full-Season Grand Sweep!**
- **Episode 12 (*„Kaffee & Kuchen an der Dreisam“*, Tag 20 · Samstag — `ep12.ink`):**
  - Wired previously unused **`cafe_order`** (`kirschtorte` vs. `apfelstrudel`) into Lena's serving response so your exact cake order is remembered at the table.
  - Fixed broken `# xray: v2=wünsche` on `getrennt_exact`, cleaned `wie`-Nebensatz on Lukas's Dreisam line into crisp main-clause V2, and added `# rel: jonas +6` / `# rel: mina +6`.
- **Episode 13 (*„Ein gebrauchtes Fahrrad!“*, Tag 22 · Montag — `ep13.ink`):**
  - Wired previously unused **`spotted_light_defect`** into a dynamic Jonas whisper right after the 5-point `kleinanzeigen_fahrrad` check so spotting the dead rear light pays off immediately before bargaining.
  - Removed `ob`-Nebensatz on the Probefahrt prompt and made Jonas's cycling line gender-inclusive (`jetzt fährst du offiziell wie echte Freiburger Rad!`).
- **Episode 14 (*„Wo ist das Formular?“*, Tag 25 · Donnerstag — `ep14.ink`, `ep14.meta.ts`, `PropInspector.tsx`):**
  - Fixed narrator register consistency (`Bitten Sie Herr Hoffmann…` → `Bitte Herr Hoffmann…`), removed `welches`/`wofür`/`dass` subordinate clauses, and fixed `buergeramt_ep14_finale_ping` `senderId` (`herr_hoffmann` → `frau_vogel`).
  - **Authentic Typo Hunt UX (`PropInspector.tsx`):** Removed the visual pink-highlight giveaway on `Zimmer 205` inside `wohnungsgeber_bestaetigung` so all 4 lines render in uniform official ink and the player genuinely catches the typo by reading German!
- **Episode 15 (*„Die Anmeldung & Schwarzwald-Fahrt“*, Tag 29 · Montag — `ep15.ink`, `ep15.meta.ts`, `PropInspector.tsx`):**
  - Fixed `buergeramt_ep15_called` `senderId` (`herr_hoffmann` → `frau_vogel`), removed `dass`-Nebensatz on the Final Boss opening prompt, and removed the pink-highlight giveaway on `Sundgauallee 63` inside `meldebestaetigung_check` so catching the swapped street number is a genuine A1 Boss Fight reading test!
- **Dictionary, Art, Voices & 15/15 Full-Season Grand Verification (`dictionary.ts`, `voiceManifest.json`):**
  - Added `die_verhandlung` (`Verhandlung`) and `das_rad` (`Rad` / `Räder`) so Episodes 12–15 hit **0 missing `# vocab:`**, **0 bad `# xray:`**, and **0 uncovered German words**.
  - Visually verified all Episode 12–15 custom watercolors (`kellnerin_lena`, `cafe_dreisam`, `dreisam_ufer`, `tobi_berger`, `stuehlinger_kirchplatz`, `fahrrad_laden`, `hoffmann_office`, `stusie_dinner`, `frau_vogel`) — all 10/10 cohesive art, 0 defects.
  - Generated **12 updated/new pure `de-DE` studio neural voice clips** (**372 total cached pure `de-DE` clips** across all 15 Season 1 episodes in `src/data/voiceManifest.json`, **0 bad/missing files**).
  - **Season 1 Grand Sweep — 100% PASS:** Verified **15/15 episodes** (`33/33` full-matrix branches), **50/50** portrait & backdrop artworks present on disk, **372/372** pure `de-DE` neural voice clips verified on disk, **0** missing `# vocab:` IDs, **0** bad `# xray:` targets across the entire season, and clean production build (`tsc -b && vite build` → **0 errors**)!

### 41. Documented Language Learning Playbook (`docs/learning-techniques.md`)
- Created `docs/learning-techniques.md` capturing the 7 highest-impact, research-backed language acquisition techniques (Comprehensible Input `i+1`, Active Recall + SRS with `der/die/das`, Chunk Learning, Shadowing, Forced Early Output, Survival Repair Phrases, and the 30-Minute Daily Study Loop), mapped directly against *Ankunft: Freiburg*'s built-in features and future high-leverage app upgrades.

### 42. Integrated True Spaced Repetition (SRS), Auto-Queued Mistakes, German Voice Mic Speaking & Shadowing Studio
- **Spaced Repetition Engine (`src/engine/srs.ts`, `src/types/game.ts`, `src/store/useGameStore.ts`):**
  - Built a backward-compatible Leitner/SM-2 SRS scheduler (`Box 0 = Heute fällig → 1d → 3d → 7d → 14d → 30d Gemeistert`) persisted in `wordMastery`.
  - Added `queueMistakeCard` and wired it directly into `App.tsx`'s `tags.upgrade` handler so every in-episode mistake or phrasing upgrade (*„Ich will“ → „Ich hätte gern“*, *„halb sieben“*, *„keinen den Bon“*, etc.) is automatically saved into *Notizbuch* as a high-priority **`Fehler-Fokus`** SRS card.
  - Upgraded `NotizbuchQuiz.tsx` with a **`Fällig (SRS)`** mode, mistake-first priority sorting, and exact next-review interval readouts (`Nächste Wiederholung: in 3 Tagen`) after every card.
  - Surfaced live **`N fällig`** badges in `HudBar.tsx`, `NotizbuchDrawer.tsx` (`Fällig` & `Fehler` filter chips), and a clean **`5-Minuten-Training`** bar right on `TitleScreen.tsx` (with `<NotizbuchDrawer />` now accessible directly from both the Title Screen and Episode Autopsy!).
- **Free German Speech Recognition & Shadowing Studio (`src/engine/speechRecognizer.ts`, `src/components/overlays/NotizbuchShadowing.tsx`, `TypedReplyModal.tsx`, `DialogueBox.tsx`):**
  - Built a free browser-native `de-DE` Web Speech API wrapper with forgiving German pronunciation scoring (`scoreShadowingAttempt`, umlaut/number normalization, Levenshtein word matching) plus `MediaRecorder` self-recording playback fallback.
  - Upgraded all **15 `TypedReplyModal` challenges** with a **`Sprechen` (DE Mic)** button so learners can either **speak OR type** their German responses out loud to Frau Becker, Herr Hoffmann, Dr. Lindner, and Frau Dr. Vogel!
  - Added the **`Sprechen` (Shadowing Studio)** tab inside `NotizbuchDrawer.tsx` pulling authentic NPC studio neural voice clips across all 15 episodes (`1×` / `0.7×` playback, optional *Nur hören* blind mode, live word-by-word green/terracotta pronunciation diff, and optional *Eigene Stimme aufnehmen & selbst hören* accent playback).
  - Added a whisper-quiet inline **`Nachsprechen`** mic button directly on live NPC lines in `DialogueBox.tsx`.
- **Bonus Polish & Build Verification:** Fixed `Ep 010`–`Ep 015` zero-padding across `TitleScreen.tsx`, `HudBar.tsx`, `NotizbuchDrawer.tsx`, and `NotizbuchQuiz.tsx`, updated Title Screen episode counter (`/ 10` → `/ 15`), and verified clean `npm run build` (`tsc -b && vite build` → `0` errors).

---

## Season 1 Complete & Fully QA-Polished (15/15 Episodes!) — What’s Next
- **Optional Art Swap (after daily image quota resets ~14:55 IST):** Replace the two cohesive temporary stand-ins (`buergeramt_schalter.jpg` & `schwarzwald_train.jpg`) with bespoke custom watercolor paintings.
- **GitHub Push (whenever you say the word):** Ready to commit and push the entire polished Season 1 QA pass (`Steps 35–40`) to `PrtHub/erstes-jahr-germany`.
- **Playtest & Learn Full Season 1:** Run `npm run dev` and play through all 30 days in Freiburg!
- **Season 2 (Goethe A2 · Leipzig):** Ready to design whenever you want to expand *Erstes Jahr*!
