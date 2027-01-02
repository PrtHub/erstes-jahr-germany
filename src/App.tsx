import { useCallback, useEffect, useRef, useState } from 'react';
import { lookupById } from './data/dictionary';
import { getEpisodeBundle } from './data/episodes/registry';
import { SCENES } from './data/scenes';
import { EpisodeRunner, type InkSnapshot } from './engine/inkRunner';
import { pronouncer } from './engine/pronouncer';
import { soundEngine, type MusicThemeId } from './engine/soundEngine';
import { useGameStore } from './store/useGameStore';
import type {
  BankTransaction,
  PhoneMessage,
  PhrasingUpgrade,
  StoryBeat,
} from './types/game';
import { TitleScreen } from './components/TitleScreen';
import { SceneBackdrop } from './components/stage/SceneBackdrop';
import { CharacterStage } from './components/stage/CharacterStage';
import { HudBar } from './components/stage/HudBar';
import { DialogueBox } from './components/dialogue/DialogueBox';
import {
  PropInspector,
  type AnmeldeformularResult,
  type ApothekePayResult,
  type BakeryCheckoutResult,
  type BankAccountChoiceResult,
  type BikeBuyResult,
  type BikeInspectResult,
  type CafeBillResult,
  type CafeOrderChoiceResult,
  type DhlCardResult,
  type DhlLabelResult,
  type GleiswechselResult,
  type MarketPurchaseResult,
  type MeldebestaetigungResult,
  type MensaOrderResult,
  type SimTariffResult,
  type TicketPurchaseResult,
  type UebergabeSubmitResult,
  type UniEnrollmentResult,
  type UniTimetableResult,
  type WohnungsgeberResult,
} from './components/mechanics/PropInspector';
import { SatzbauModal } from './components/mechanics/SatzbauModal';
import { TypedReplyModal } from './components/mechanics/TypedReplyModal';
import { EpisodeAutopsy } from './components/mechanics/EpisodeAutopsy';
import { DeutschPhone } from './components/overlays/DeutschPhone';
import { NotizbuchDrawer } from './components/overlays/NotizbuchDrawer';
import { HistoryDrawer } from './components/overlays/HistoryDrawer';

interface UndoFrame {
  inkStateJson: string;
  snapshot: InkSnapshot;
  euros: number;
  kulturMeter: number;
  transactions: BankTransaction[];
  messages: PhoneMessage[];
  upgrades: PhrasingUpgrade[];
  beatHistory: StoryBeat[];
  activePropId: string | null;
  activeSatzbauId: string | null;
  activeTypedId: string | null;
}

export default function App() {
  const {
    screen,
    currentEpisode,
    playerName,
    settings,
    startEpisode,
    setScreen,
    pushBeatHistory,
    adjustEuros,
    adjustKultur,
    pushPhoneMessage,
    addNotebookEntry,
    queueMistakeCard,
    addPhrasingUpgrade,
    setStoryFlag,
    adjustRelationship,
    saveActiveEpisode,
    clearActiveEpisodeSave,
    markEpisodeCompleted,
    restoreSnapshotState,
  } = useGameStore();

  const runnerRef = useRef<EpisodeRunner | null>(null);
  const activeEpisodeRef = useRef<number>(currentEpisode);
  const undoStackRef = useRef<UndoFrame[]>([]);
  const [undoDepth, setUndoDepth] = useState(0);
  const [snapshot, setSnapshot] = useState<InkSnapshot | null>(null);
  const [activePropId, setActivePropId] = useState<string | null>(null);
  const [activeSatzbauId, setActiveSatzbauId] = useState<string | null>(null);
  const [activeTypedId, setActiveTypedId] = useState<string | null>(null);

  const activeBundle = getEpisodeBundle(currentEpisode);

  const activeThemeId: MusicThemeId =
    screen === 'title'
      ? 'title'
      : screen === 'autopsy'
      ? 'autopsy'
      : ((snapshot?.beat?.sceneId as MusicThemeId) ?? (activeBundle.defaultScene as MusicThemeId));

  // Sync persisted audio preferences with soundEngine
  useEffect(() => {
    const vol = typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.65;
    soundEngine.setVolume(vol);
    soundEngine.setMuted(Boolean(settings.audioMuted));
  }, [settings.audioMuted, settings.musicVolume]);

  // Switch adaptive Freiburg soundtrack smoothly by screen / scene
  useEffect(() => {
    soundEngine.setTheme(activeThemeId);
  }, [activeThemeId]);

  // Unlock browser Web Audio smoothly on first user interaction anywhere
  useEffect(() => {
    const handleFirstGesture = () => {
      soundEngine.unlock();
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
    window.addEventListener('pointerdown', handleFirstGesture);
    window.addEventListener('keydown', handleFirstGesture);
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const pushUndoFrame = useCallback(() => {
    const runner = runnerRef.current;
    if (!runner || !snapshot) return;
    const state = useGameStore.getState();
    undoStackRef.current.push({
      inkStateJson: runner.saveStateJson(),
      snapshot,
      euros: state.euros,
      kulturMeter: state.kulturMeter,
      transactions: [...state.transactions],
      messages: [...state.messages],
      upgrades: [...state.upgrades],
      beatHistory: [...state.beatHistory],
      activePropId,
      activeSatzbauId,
      activeTypedId,
    });
    setUndoDepth(undoStackRef.current.length);
  }, [activePropId, activeSatzbauId, activeTypedId, snapshot]);

  const applyBeatEffects = useCallback(
    (next: InkSnapshot, episodeNum: number) => {
      const beat = next.beat;
      if (!beat) return;
      pushBeatHistory(beat);
      const { tags } = beat;
      const bundle = getEpisodeBundle(episodeNum);
      const sceneTitle = SCENES[beat.sceneId]?.title ?? 'Freiburg';

      if (typeof tags.euro === 'number') {
        adjustEuros(tags.euro, tags.euroLabel ?? 'Ausgabe in Freiburg');
        soundEngine.playEuro();
      }

      if (beat.text.includes('KLICK-KLACK')) {
        soundEngine.playEntwerter();
      } else if (typeof tags.kultur === 'number') {
        if (tags.kultur > 0) soundEngine.playKulturUp();
        else if (tags.kultur < 0) soundEngine.playKulturDown();
      }

      if (typeof tags.kultur === 'number') {
        adjustKultur(tags.kultur, tags.kulturReason);
      }

      if (tags.phonePing) {
        const msg = bundle.phoneMessages[tags.phonePing];
        if (msg) {
          pushPhoneMessage(msg);
          soundEngine.playPhonePing();
        }
      }

      if (tags.vocab.length > 0) {
        for (const vocabId of tags.vocab) {
          const entry = lookupById(vocabId);
          if (entry) {
            addNotebookEntry({
              id: entry.id,
              german: entry.gender ? `${entry.gender} ${entry.lemma}` : entry.lemma,
              english: entry.english,
              gender: entry.gender,
              note: entry.note ?? entry.breakdown,
              episode: episodeNum,
              sceneTitle,
            });
          }
        }
      }

      if (tags.upgrade) {
        const upg = bundle.upgrades[tags.upgrade];
        if (upg) {
          addPhrasingUpgrade(upg);
          // Automatically queue in-episode phrasing mistakes into Notizbuch SRS ("Fehler-Fokus")
          queueMistakeCard({
            id: `upgrade_${upg.id}`,
            german: upg.localWay,
            english: upg.explanation,
            gender: null,
            note: `Statt: ${upg.whatYouSaid}`,
            episode: episodeNum,
            sceneTitle,
            kind: 'upgrade',
          });
        }
      }

      if (tags.prop) {
        setActivePropId(tags.prop);
      }

      if (tags.satzbau && bundle.satzbau[tags.satzbau]) {
        setActiveSatzbauId(tags.satzbau);
      }

      if (tags.typedReply && bundle.typedReplies?.[tags.typedReply]) {
        setActiveTypedId(tags.typedReply);
      }

      if (tags.flags.length > 0) {
        for (const f of tags.flags) {
          setStoryFlag(f.key, f.value);
        }
      }

      if (tags.rel) {
        adjustRelationship(tags.rel.npcId, tags.rel.delta);
      }

      if (tags.episodeComplete) {
        markEpisodeCompleted(episodeNum);
      }

      // Auto-speak studio neural German voice for NPCs, PA speakers & German narration
      // Independent of background music mute so muting BGM never silences German voices
      const currentSettings = useGameStore.getState().settings;
      const isGermanVoiceLine =
        beat.speakerId !== 'thought' &&
        beat.register !== 'thought' &&
        !tags.prop &&
        !tags.satzbau &&
        !tags.typedReply;

      if (
        isGermanVoiceLine &&
        (currentSettings.autoSpeakDialogue || currentSettings.listeningFirst)
      ) {
        pronouncer.speakBeat(beat.text, beat.speakerId, {
          playerName: useGameStore.getState().playerName,
          muted: false,
        });
      }
    },
    [
      pushBeatHistory,
      adjustEuros,
      adjustKultur,
      pushPhoneMessage,
      addNotebookEntry,
      queueMistakeCard,
      addPhrasingUpgrade,
      setStoryFlag,
      adjustRelationship,
      markEpisodeCompleted,
    ]
  );

  // Auto-persist mid-episode progress so page reloads never lose your spot
  useEffect(() => {
    const runner = runnerRef.current;
    if (screen !== 'playing' || !runner || !snapshot) return;
    if (snapshot.beat?.tags.episodeComplete || snapshot.isEnded) return;
    const state = useGameStore.getState();
    saveActiveEpisode({
      episodeNumber: activeEpisodeRef.current,
      day: state.day,
      inkStateJson: runner.saveStateJson(),
      beat: snapshot.beat,
      choices: snapshot.choices,
      canContinue: snapshot.canContinue,
      isEnded: snapshot.isEnded,
      activePropId,
      activeSatzbauId,
      activeTypedId,
      euros: state.euros,
      kulturMeter: state.kulturMeter,
      transactions: state.transactions,
      messages: state.messages,
      upgrades: state.upgrades,
      beatHistory: state.beatHistory,
      savedAt: Date.now(),
    });
  }, [screen, snapshot, activePropId, activeSatzbauId, activeTypedId, saveActiveEpisode]);

  const launchEpisode = useCallback(
    (episodeNumber: number, carryStats = false) => {
      const bundle = getEpisodeBundle(episodeNumber);
      activeEpisodeRef.current = episodeNumber;
      pronouncer.stop();
      clearActiveEpisodeSave();
      startEpisode(episodeNumber, {
        carryStats,
        startEuros: bundle.startingEuros,
        startKultur: bundle.startingKultur,
        day: bundle.meta.day,
      });
      undoStackRef.current = [];
      setUndoDepth(0);
      setActivePropId(null);
      setActiveSatzbauId(null);
      setActiveTypedId(null);
      const state = useGameStore.getState();
      const runner = new EpisodeRunner(
        bundle.inkSource,
        state.playerName || playerName
      );
      runner.injectMemory(state.storyFlags, state.relationships);
      runnerRef.current = runner;
      const first = runner.step();
      setSnapshot(first);
      applyBeatEffects(first, episodeNumber);
    },
    [applyBeatEffects, clearActiveEpisodeSave, playerName, startEpisode]
  );

  const resumeSavedEpisode = useCallback(() => {
    const saved = useGameStore.getState().activeEpisodeSave;
    if (!saved) return;
    const bundle = getEpisodeBundle(saved.episodeNumber);
    activeEpisodeRef.current = saved.episodeNumber;
    pronouncer.stop();
    startEpisode(saved.episodeNumber, {
      carryStats: false,
      startEuros: saved.euros,
      startKultur: saved.kulturMeter,
      day: saved.day,
    });
    restoreSnapshotState({
      euros: saved.euros,
      kulturMeter: saved.kulturMeter,
      transactions: saved.transactions,
      messages: saved.messages,
      upgrades: saved.upgrades,
      beatHistory: saved.beatHistory,
    });
    undoStackRef.current = [];
    setUndoDepth(0);
    const runner = new EpisodeRunner(
      bundle.inkSource,
      useGameStore.getState().playerName || playerName
    );
    runner.loadStateJson(saved.inkStateJson, saved.beat);
    runnerRef.current = runner;
    setSnapshot({
      beat: saved.beat,
      choices: saved.choices,
      canContinue: saved.canContinue,
      isEnded: saved.isEnded,
    });
    setActivePropId(saved.activePropId);
    setActiveSatzbauId(saved.activeSatzbauId);
    setActiveTypedId(saved.activeTypedId);
  }, [playerName, restoreSnapshotState, startEpisode]);

  const handleContinue = useCallback(() => {
    const runner = runnerRef.current;
    if (!runner) return;

    if (snapshot?.beat?.tags.episodeComplete || snapshot?.isEnded) {
      pronouncer.stop();
      setScreen('autopsy');
      return;
    }

    pushUndoFrame();
    pronouncer.stop();
    soundEngine.playStep();
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);

    if (next.isEnded && !next.beat) {
      setScreen('autopsy');
    }
  }, [applyBeatEffects, pushUndoFrame, setScreen, snapshot]);

  const handleChoose = useCallback(
    (choiceIndex: number) => {
      const runner = runnerRef.current;
      if (!runner) return;
      pushUndoFrame();
      pronouncer.stop();
      soundEngine.playChoice();
      const next = runner.choose(choiceIndex);
      setSnapshot(next);
      applyBeatEffects(next, activeEpisodeRef.current);
    },
    [applyBeatEffects, pushUndoFrame]
  );

  const handleBack = useCallback(() => {
    const runner = runnerRef.current;
    const prev = undoStackRef.current.pop();
    if (!runner || !prev) return;
    setUndoDepth(undoStackRef.current.length);
    pronouncer.stop();
    soundEngine.playStep();

    runner.loadStateJson(prev.inkStateJson, prev.snapshot.beat);
    setSnapshot(prev.snapshot);
    restoreSnapshotState({
      euros: prev.euros,
      kulturMeter: prev.kulturMeter,
      transactions: prev.transactions,
      messages: prev.messages,
      upgrades: prev.upgrades,
      beatHistory: prev.beatHistory,
    });
    setActivePropId(prev.activePropId);
    setActiveSatzbauId(prev.activeSatzbauId);
    setActiveTypedId(prev.activeTypedId);
  }, [restoreSnapshotState]);

  const handlePropClose = () => {
    setActivePropId(null);
    handleContinue();
  };

  const handleTicketSelect = (result: TicketPurchaseResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('ticket_type', result.ticketType);
    if (result.cost > 0) {
      adjustEuros(-result.cost, result.label, '09:54');
      soundEngine.playEuro();
    } else {
      soundEngine.playChoice();
    }
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleUebergabeSubmit = (result: UebergabeSubmitResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('noted_lamp_defect', result.notedLampDefect);
    setStoryFlag('noted_lamp_defect', result.notedLampDefect);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleBakeryPay = (result: BakeryCheckoutResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('tried_card', result.triedCard);
    setStoryFlag('tried_card_bakery', result.triedCard);
    adjustEuros(-result.totalCost, result.label, '08:28');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleMensaSelect = (result: MensaOrderResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('mensa_meal', result.mealId);
    runner.setVariable('used_unicard', result.usedUniCard);
    setStoryFlag('used_unicard', result.usedUniCard);
    adjustEuros(-result.cost, result.label, '12:34');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleMarketBuy = (result: MarketPurchaseResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('bought_sausage', result.boughtSausage);
    setStoryFlag('bought_sausage', result.boughtSausage);
    adjustEuros(-result.cost, result.label, '10:24');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleApothekePay = (result: ApothekePayResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('understood_dosage', result.understoodDosage);
    adjustEuros(-result.cost, result.label, '10:42');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleBankSelect = (result: BankAccountChoiceResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('picked_campus_konto', result.pickedCampus);
    setStoryFlag('picked_campus_konto', result.pickedCampus);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleSimSelect = (result: SimTariffResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('picked_prepaid_sim', result.pickedPrepaid);
    setStoryFlag('picked_prepaid_sim', result.pickedPrepaid);
    adjustEuros(-result.cost, result.label, '11:25');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleDhlCardDecision = (result: DhlCardResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('brought_passport', result.broughtPassport);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleDhlLabelSign = (result: DhlLabelResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('checked_label_carefully', result.checkedLabelCarefully);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleUniEnroll = (result: UniEnrollmentResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('activated_semesterticket', result.activatedSemesterticket);
    setStoryFlag('has_semesterticket', result.activatedSemesterticket);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleUniTimetable = (result: UniTimetableResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('decoded_ct_correctly', result.decodedCtCorrectly);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleCafeOrderSelect = (result: CafeOrderChoiceResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('cafe_order', result.orderId);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleCafeBillPay = (result: CafeBillResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('bill_choice', result.billChoice);
    adjustEuros(-result.cost, result.label, '15:45');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleBikeInspect = (result: BikeInspectResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('spotted_light_defect', result.spottedLightDefect);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleBikeBuy = (result: BikeBuyResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('negotiated_bike_price', result.negotiated);
    setStoryFlag('bought_bike', true);
    adjustEuros(-result.cost, result.label, '17:05');
    soundEngine.playEuro();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleWohnungsgeberCheck = (result: WohnungsgeberResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('caught_room_typo', result.caughtRoomTypo);
    setStoryFlag('caught_room_typo', result.caughtRoomTypo);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleAnmeldeformularSubmit = (result: AnmeldeformularResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('filled_form_cleanly', result.filledCleanly);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleMeldebestaetigungCheck = (result: MeldebestaetigungResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('caught_street_swap', result.caughtStreetSwap);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleGleiswechselSelect = (result: GleiswechselResult) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    runner.setVariable('caught_gleiswechsel', result.caughtGleiswechsel);
    soundEngine.playChoice();
    setActivePropId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleSatzbauComplete = (usedFreezeTier: number) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    const bundle = getEpisodeBundle(activeEpisodeRef.current);
    const challenge = activeSatzbauId ? bundle.satzbau[activeSatzbauId] : null;
    if (challenge) {
      const bonus =
        usedFreezeTier === 0
          ? challenge.kulturBonus
          : Math.max(2, challenge.kulturBonus - usedFreezeTier);
      adjustKultur(bonus, 'Satzbau gemeistert');
    }
    setActiveSatzbauId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  const handleTypedComplete = (usedFreezeTier: number) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    const bundle = getEpisodeBundle(activeEpisodeRef.current);
    const challenge = activeTypedId ? bundle.typedReplies?.[activeTypedId] : null;
    if (challenge) {
      const bonus =
        usedFreezeTier === 0
          ? challenge.kulturBonus
          : Math.max(2, challenge.kulturBonus - usedFreezeTier);
      adjustKultur(bonus, 'Selbst geschrieben');
    }
    setActiveTypedId(null);
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next, activeEpisodeRef.current);
  };

  if (screen === 'title') {
    return (
      <>
        <TitleScreen
          onPlayEpisode={(ep) => launchEpisode(ep, false)}
          onResumeSaved={resumeSavedEpisode}
        />
        <NotizbuchDrawer />
      </>
    );
  }

  if (screen === 'autopsy') {
    return (
      <>
        <EpisodeAutopsy
          onReplay={() => launchEpisode(currentEpisode, false)}
          onPlayNextEpisode={(nextEp) => launchEpisode(nextEp, true)}
        />
        <NotizbuchDrawer />
      </>
    );
  }

  const currentBeat = snapshot?.beat ?? null;
  const activeSatzbau = activeSatzbauId ? activeBundle.satzbau[activeSatzbauId] : null;
  const activeTyped = activeTypedId ? activeBundle.typedReplies?.[activeTypedId] ?? null : null;

  return (
    <div className="relative flex h-screen flex-col justify-end overflow-hidden bg-[#110f0d]">
      <HudBar themeId={activeThemeId} />

      <SceneBackdrop
        sceneId={currentBeat?.sceneId ?? activeBundle.defaultScene}
        lighting={currentBeat?.lighting ?? 'morning_gold'}
        hasActiveSpeaker={Boolean(
          currentBeat?.speakerId &&
            !['narrator', 'player', 'thought', 'pa'].includes(currentBeat.speakerId)
        )}
      />

      <CharacterStage
        speakerId={currentBeat?.speakerId ?? 'narrator'}
        mood={currentBeat?.mood ?? 'neutral'}
        hasChoices={(snapshot?.choices ?? []).length > 0}
      />

      <DialogueBox
        beat={currentBeat}
        choices={snapshot?.choices ?? []}
        canContinue={Boolean(snapshot?.canContinue || currentBeat?.tags.episodeComplete)}
        canGoBack={undoDepth > 0}
        keyboardDisabled={Boolean(activePropId || activeSatzbau || activeTyped)}
        onContinue={handleContinue}
        onBack={handleBack}
        onChoose={handleChoose}
      />

      {activePropId && (
        <PropInspector
          propId={activePropId}
          playerName={playerName}
          bakeryBoughtBread={Boolean(runnerRef.current?.getVariable<boolean>('bought_bread'))}
          bakeryTotal={runnerRef.current?.getVariable<boolean>('bought_bread') ? 7.8 : 4.2}
          reweUsedPfandbon={Boolean(runnerRef.current?.getVariable<boolean>('used_pfandbon'))}
          onClose={handlePropClose}
          onBack={undoDepth > 0 ? handleBack : undefined}
          onTicketSelect={handleTicketSelect}
          onUebergabeSubmit={handleUebergabeSubmit}
          onBakeryPay={handleBakeryPay}
          onMensaSelect={handleMensaSelect}
          onMarketBuy={handleMarketBuy}
          onApothekePay={handleApothekePay}
          onBankSelect={handleBankSelect}
          onSimSelect={handleSimSelect}
          onDhlCardDecision={handleDhlCardDecision}
          onDhlLabelSign={handleDhlLabelSign}
          onUniEnroll={handleUniEnroll}
          onUniTimetable={handleUniTimetable}
          onCafeOrderSelect={handleCafeOrderSelect}
          onCafeBillPay={handleCafeBillPay}
          onBikeInspect={handleBikeInspect}
          onBikeBuy={handleBikeBuy}
          onWohnungsgeberCheck={handleWohnungsgeberCheck}
          onAnmeldeformularSubmit={handleAnmeldeformularSubmit}
          onMeldebestaetigungCheck={handleMeldebestaetigungCheck}
          onGleiswechselSelect={handleGleiswechselSelect}
        />
      )}

      {activeSatzbau && (
        <SatzbauModal
          challenge={activeSatzbau}
          onComplete={handleSatzbauComplete}
          onBack={undoDepth > 0 ? handleBack : undefined}
        />
      )}

      {activeTyped && (
        <TypedReplyModal
          challenge={activeTyped}
          onComplete={handleTypedComplete}
          onBack={undoDepth > 0 ? handleBack : undefined}
        />
      )}

      <DeutschPhone />
      <NotizbuchDrawer />
      <HistoryDrawer />
    </div>
  );
}
