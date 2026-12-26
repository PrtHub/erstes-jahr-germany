import { useCallback, useEffect, useRef, useState } from 'react';
import ep01InkSource from './data/episodes/ep01.ink?raw';
import { lookupById } from './data/dictionary';
import {
  EP01_PHONE_MESSAGES,
  EP01_SATZBAU,
  EP01_UPGRADES,
} from './data/episodes/ep01.meta';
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
  type TicketPurchaseResult,
} from './components/mechanics/PropInspector';
import { SatzbauModal } from './components/mechanics/SatzbauModal';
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
}

export default function App() {
  const {
    screen,
    playerName,
    settings,
    startEpisode,
    setScreen,
    pushBeatHistory,
    adjustEuros,
    adjustKultur,
    pushPhoneMessage,
    addNotebookEntry,
    addPhrasingUpgrade,
    markEpisodeCompleted,
    restoreSnapshotState,
  } = useGameStore();

  const runnerRef = useRef<EpisodeRunner | null>(null);
  const undoStackRef = useRef<UndoFrame[]>([]);
  const [undoDepth, setUndoDepth] = useState(0);
  const [snapshot, setSnapshot] = useState<InkSnapshot | null>(null);
  const [activePropId, setActivePropId] = useState<string | null>(null);
  const [activeSatzbauId, setActiveSatzbauId] = useState<string | null>(null);

  const activeThemeId: MusicThemeId =
    screen === 'title'
      ? 'title'
      : screen === 'autopsy'
      ? 'autopsy'
      : ((snapshot?.beat?.sceneId as MusicThemeId) ?? 'hbf_platform');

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
    });
    setUndoDepth(undoStackRef.current.length);
  }, [activePropId, activeSatzbauId, snapshot]);

  const applyBeatEffects = useCallback(
    (next: InkSnapshot) => {
      const beat = next.beat;
      if (!beat) return;
      pushBeatHistory(beat);
      const { tags } = beat;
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
        const msg = EP01_PHONE_MESSAGES[tags.phonePing];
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
              note: entry.note,
              episode: 1,
              sceneTitle,
            });
          }
        }
      }

      if (tags.upgrade) {
        const upg = EP01_UPGRADES[tags.upgrade];
        if (upg) addPhrasingUpgrade(upg);
      }

      if (tags.prop) {
        setActivePropId(tags.prop);
      }

      if (tags.satzbau && EP01_SATZBAU[tags.satzbau]) {
        setActiveSatzbauId(tags.satzbau);
      }

      if (tags.episodeComplete) {
        markEpisodeCompleted(1);
      }
    },
    [
      pushBeatHistory,
      adjustEuros,
      adjustKultur,
      pushPhoneMessage,
      addNotebookEntry,
      addPhrasingUpgrade,
      markEpisodeCompleted,
    ]
  );

  const launchEpisode = useCallback(
    (episodeNumber: number) => {
      startEpisode(episodeNumber);
      undoStackRef.current = [];
      setUndoDepth(0);
      setActivePropId(null);
      setActiveSatzbauId(null);
      const runner = new EpisodeRunner(
        ep01InkSource,
        useGameStore.getState().playerName || playerName
      );
      runnerRef.current = runner;
      const first = runner.step();
      setSnapshot(first);
      applyBeatEffects(first);
    },
    [applyBeatEffects, playerName, startEpisode]
  );

  const handleContinue = useCallback(() => {
    const runner = runnerRef.current;
    if (!runner) return;

    if (snapshot?.beat?.tags.episodeComplete || snapshot?.isEnded) {
      setScreen('autopsy');
      return;
    }

    pushUndoFrame();
    pronouncer.stop();
    soundEngine.playStep();
    const next = runner.step();
    setSnapshot(next);
    applyBeatEffects(next);

    if (next.isEnded && !next.beat) {
      setScreen('autopsy');
    }
  }, [applyBeatEffects, pushUndoFrame, setScreen, snapshot]);

  const handleChoose = useCallback(
    (choiceIndex: number) => {
      const runner = runnerRef.current;
      if (!runner) return;
      pushUndoFrame();
      soundEngine.playChoice();
      const next = runner.choose(choiceIndex);
      setSnapshot(next);
      applyBeatEffects(next);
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
    applyBeatEffects(next);
  };

  const handleSatzbauComplete = (usedFreezeTier: number) => {
    const runner = runnerRef.current;
    if (!runner) return;
    pushUndoFrame();
    const challenge = activeSatzbauId ? EP01_SATZBAU[activeSatzbauId] : null;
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
    applyBeatEffects(next);
  };

  if (screen === 'title') {
    return <TitleScreen onPlayEpisode={launchEpisode} />;
  }

  if (screen === 'autopsy') {
    return <EpisodeAutopsy onReplay={() => launchEpisode(1)} />;
  }

  const currentBeat = snapshot?.beat ?? null;
  const activeSatzbau = activeSatzbauId ? EP01_SATZBAU[activeSatzbauId] : null;

  return (
    <div className="relative flex h-screen flex-col justify-end overflow-hidden bg-[#110f0d]">
      <HudBar themeId={activeThemeId} />

      <SceneBackdrop
        sceneId={currentBeat?.sceneId ?? 'hbf_platform'}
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
        keyboardDisabled={Boolean(activePropId || activeSatzbau)}
        onContinue={handleContinue}
        onBack={handleBack}
        onChoose={handleChoose}
      />

      {activePropId && (
        <PropInspector
          propId={activePropId}
          onClose={handlePropClose}
          onBack={undoDepth > 0 ? handleBack : undefined}
          onTicketSelect={handleTicketSelect}
        />
      )}

      {activeSatzbau && (
        <SatzbauModal
          challenge={activeSatzbau}
          onComplete={handleSatzbauComplete}
          onBack={undoDepth > 0 ? handleBack : undefined}
        />
      )}

      <DeutschPhone />
      <NotizbuchDrawer />
      <HistoryDrawer />
    </div>
  );
}
