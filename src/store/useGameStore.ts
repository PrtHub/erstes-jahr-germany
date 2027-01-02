import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { computeNextMastery } from '../engine/srs';
import type {
  ActiveEpisodeSave,
  BankTransaction,
  NotebookEntry,
  PhoneMessage,
  PhrasingUpgrade,
  StoryBeat,
  WordMastery,
} from '../types/game';

export type NotizbuchTab = 'entries' | 'quiz' | 'shadow';

export interface HudToast {
  id: string;
  kind: 'kultur_up' | 'kultur_down' | 'euro' | 'vocab' | 'phone';
  text: string;
}

export interface GameSettings {
  showGenderColors: boolean;
  showGrammarXray: boolean;
  showEnglishSub: boolean;
  autoSpeakDialogue: boolean;
  listeningFirst: boolean;
  audioMuted: boolean;
  musicVolume: number;
}

interface GameStoreState {
  screen: 'title' | 'playing' | 'autopsy';
  playerName: string;
  currentEpisode: number;
  day: number;
  euros: number;
  kulturMeter: number;
  transactions: BankTransaction[];
  messages: PhoneMessage[];
  notizbuch: NotebookEntry[];
  wordMastery: Record<string, WordMastery>;
  storyFlags: Record<string, boolean | string>;
  relationships: Record<string, number>;
  activeEpisodeSave: ActiveEpisodeSave | null;
  upgrades: PhrasingUpgrade[];
  completedEpisodes: number[];
  settings: GameSettings;
  toasts: HudToast[];
  beatHistory: StoryBeat[];
  activePhoneOpen: boolean;
  activeNotizbuchOpen: boolean;
  notizbuchTab: NotizbuchTab;
  activeHistoryOpen: boolean;

  setScreen: (screen: 'title' | 'playing' | 'autopsy') => void;
  setPlayerName: (name: string) => void;
  startEpisode: (
    episodeNumber: number,
    options?: { carryStats?: boolean; startEuros?: number; startKultur?: number; day?: number }
  ) => void;
  pushBeatHistory: (beat: StoryBeat) => void;
  adjustEuros: (delta: number, label: string, time?: string) => void;
  adjustKultur: (delta: number, reason?: string) => void;
  pushPhoneMessage: (msg: Omit<PhoneMessage, 'unread'>) => void;
  markAllMessagesRead: () => void;
  addNotebookEntry: (entry: NotebookEntry) => void;
  queueMistakeCard: (entry: NotebookEntry) => void;
  recordWordReview: (wordId: string, correct: boolean) => void;
  setStoryFlag: (key: string, value: boolean | string) => void;
  adjustRelationship: (npcId: string, delta: number) => void;
  saveActiveEpisode: (save: ActiveEpisodeSave) => void;
  clearActiveEpisodeSave: () => void;
  addPhrasingUpgrade: (upgrade: PhrasingUpgrade) => void;
  markEpisodeCompleted: (episodeNumber: number) => void;
  toggleSetting: (
    key:
      | 'showGenderColors'
      | 'showGrammarXray'
      | 'showEnglishSub'
      | 'autoSpeakDialogue'
      | 'listeningFirst'
      | 'audioMuted'
  ) => void;
  setMusicVolume: (volume: number) => void;
  setPhoneOpen: (open: boolean) => void;
  setNotizbuchOpen: (open: boolean, tab?: NotizbuchTab) => void;
  setNotizbuchTab: (tab: NotizbuchTab) => void;
  setHistoryOpen: (open: boolean) => void;
  restoreSnapshotState: (data: {
    euros: number;
    kulturMeter: number;
    transactions: BankTransaction[];
    messages: PhoneMessage[];
    upgrades: PhrasingUpgrade[];
    beatHistory: StoryBeat[];
  }) => void;
  pushToast: (kind: HudToast['kind'], text: string) => void;
  dismissToast: (id: string) => void;
  resetSeasonProgress: () => void;
}

const INITIAL_TRANSACTIONS: BankTransaction[] = [
  {
    id: 'tx-init',
    label: 'Startbudget (Reise-Bargeld & Karte)',
    amount: 450.0,
    day: 1,
    time: '08:00',
  },
];

const INITIAL_MESSAGES: PhoneMessage[] = [
  {
    id: 'msg-studentenwerk-init',
    senderId: 'studentenwerk',
    senderName: 'Studentenwerk Freiburg',
    time: '08:15',
    german: 'Willkommen in Freiburg! Ihr Zimmer in der StuSie (Sundgauallee) ist ab 10:00 Uhr frei.',
    englishHint: 'Welcome to Freiburg! Your room at StuSie (Sundgauallee) is ready from 10:00.',
    unread: false,
  },
];

let toastSeq = 0;

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      screen: 'title',
      playerName: 'Alex',
      currentEpisode: 1,
      day: 1,
      euros: 450.0,
      kulturMeter: 50,
      transactions: INITIAL_TRANSACTIONS,
      messages: INITIAL_MESSAGES,
      notizbuch: [],
      wordMastery: {},
      storyFlags: {},
      relationships: {
        hoffmann: 50,
        jonas: 55,
        mina: 55,
        lukas: 50,
        frau_becker: 50,
      },
      activeEpisodeSave: null,
      upgrades: [],
      completedEpisodes: [],
      settings: {
        showGenderColors: true,
        showGrammarXray: false,
        showEnglishSub: false,
        autoSpeakDialogue: true,
        listeningFirst: false,
        audioMuted: false,
        musicVolume: 0.65,
      },
      toasts: [],
      beatHistory: [],
      activePhoneOpen: false,
      activeNotizbuchOpen: false,
      notizbuchTab: 'entries',
      activeHistoryOpen: false,

      setScreen: (screen) => set({ screen }),

      setPlayerName: (name) => set({ playerName: name.trim() || 'Alex' }),

      startEpisode: (episodeNumber, options) =>
        set((state) => {
          const nextEuros = options?.carryStats
            ? state.euros
            : (options?.startEuros ?? (episodeNumber === 1 ? 450.0 : 447.2));
          const nextKultur = options?.carryStats
            ? state.kulturMeter
            : (options?.startKultur ?? (episodeNumber === 1 ? 50 : 60));

          const nextDay = options?.day ?? 1;
          const startTx: BankTransaction[] = options?.carryStats
            ? state.transactions
            : [
                {
                  id: `tx-ep${episodeNumber}-init`,
                  label:
                    episodeNumber === 1
                      ? 'Startbudget (Reise-Bargeld & Karte)'
                      : `Kontostand zu Beginn von Episode 0${episodeNumber}`,
                  amount: nextEuros,
                  day: nextDay,
                  time: episodeNumber === 1 ? '08:00' : episodeNumber === 2 ? '10:20' : '08:10',
                },
              ];

          return {
            screen: 'playing',
            currentEpisode: episodeNumber,
            day: nextDay,
            euros: nextEuros,
            kulturMeter: nextKultur,
            transactions: startTx,
            messages: options?.carryStats ? state.messages : INITIAL_MESSAGES,
            upgrades: [],
            beatHistory: [],
            activePhoneOpen: false,
            activeNotizbuchOpen: false,
            activeHistoryOpen: false,
          };
        }),

      pushBeatHistory: (beat) =>
        set((state) => ({
          beatHistory: state.beatHistory.some((b) => b.id === beat.id)
            ? state.beatHistory
            : [...state.beatHistory, beat],
        })),

      adjustEuros: (delta, label, time = '09:54') => {
        const nextEuros = Math.max(0, Number((get().euros + delta).toFixed(2)));
        const tx: BankTransaction = {
          id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label,
          amount: delta,
          day: get().day,
          time,
        };
        set((state) => ({
          euros: nextEuros,
          transactions: [tx, ...state.transactions],
        }));
        const sign = delta >= 0 ? '+' : '-';
        get().pushToast('euro', `${sign}€${Math.abs(delta).toFixed(2)} · ${label}`);
      },

      adjustKultur: (delta, reason) => {
        const nextKultur = Math.max(0, Math.min(100, get().kulturMeter + delta));
        set({ kulturMeter: nextKultur });
        const sign = delta >= 0 ? '+' : '';
        get().pushToast(
          delta >= 0 ? 'kultur_up' : 'kultur_down',
          `${sign}${delta} Kultur${reason ? ` · ${reason}` : ''}`
        );
      },

      pushPhoneMessage: (msg) => {
        const exists = get().messages.some((m) => m.id === msg.id);
        if (exists) return;
        set((state) => ({
          messages: [...state.messages, { ...msg, unread: true }],
        }));
        get().pushToast('phone', `Neue Nachricht von ${msg.senderName}`);
      },

      markAllMessagesRead: () =>
        set((state) => ({
          messages: state.messages.map((m) => ({ ...m, unread: false })),
        })),

      addNotebookEntry: (entry) => {
        const exists = get().notizbuch.some((n) => n.id === entry.id);
        if (exists) return;
        set((state) => ({
          notizbuch: [entry, ...state.notizbuch],
        }));
      },

      queueMistakeCard: (entry) => {
        const now = Date.now();
        set((state) => {
          const exists = state.notizbuch.some((n) => n.id === entry.id);
          const prev = state.wordMastery[entry.id];
          return {
            notizbuch: exists ? state.notizbuch : [entry, ...state.notizbuch],
            wordMastery: {
              ...state.wordMastery,
              [entry.id]: {
                correct: prev?.correct ?? 0,
                wrong: (prev?.wrong ?? 0) + 1,
                streak: 0,
                lastReviewed: prev?.lastReviewed ?? 0,
                box: 0,
                nextReviewAt: now,
                flaggedMistake: true,
              },
            },
          };
        });
      },

      recordWordReview: (wordId, correct) =>
        set((state) => ({
          wordMastery: {
            ...state.wordMastery,
            [wordId]: computeNextMastery(state.wordMastery[wordId], correct),
          },
        })),

      setStoryFlag: (key, value) =>
        set((state) => ({
          storyFlags: { ...state.storyFlags, [key]: value },
        })),

      adjustRelationship: (npcId, delta) =>
        set((state) => {
          const prev = state.relationships[npcId] ?? 50;
          return {
            relationships: {
              ...state.relationships,
              [npcId]: Math.max(0, Math.min(100, prev + delta)),
            },
          };
        }),

      saveActiveEpisode: (save) => set({ activeEpisodeSave: save }),

      clearActiveEpisodeSave: () => set({ activeEpisodeSave: null }),

      addPhrasingUpgrade: (upgrade) => {
        const exists = get().upgrades.some((u) => u.id === upgrade.id);
        if (exists) return;
        set((state) => ({
          upgrades: [...state.upgrades, upgrade],
        }));
      },

      markEpisodeCompleted: (episodeNumber) =>
        set((state) => ({
          completedEpisodes: state.completedEpisodes.includes(episodeNumber)
            ? state.completedEpisodes
            : [...state.completedEpisodes, episodeNumber],
          activeEpisodeSave:
            state.activeEpisodeSave?.episodeNumber === episodeNumber
              ? null
              : state.activeEpisodeSave,
        })),

      toggleSetting: (key) =>
        set((state) => {
          const nextValue = !state.settings[key];
          return {
            settings: {
              ...state.settings,
              [key]: nextValue,
              // Turning Listening-First ON automatically guarantees spoken voices are active
              ...(key === 'listeningFirst' && nextValue
                ? { autoSpeakDialogue: true }
                : {}),
            },
          };
        }),

      setMusicVolume: (volume) =>
        set((state) => ({
          settings: {
            ...state.settings,
            musicVolume: Math.max(0, Math.min(1, volume)),
            audioMuted: volume <= 0 ? true : false,
          },
        })),

      setPhoneOpen: (open) => {
        if (open) {
          get().markAllMessagesRead();
        }
        set({ activePhoneOpen: open, activeNotizbuchOpen: false, activeHistoryOpen: false });
      },

      setNotizbuchOpen: (open, tab) =>
        set((state) => ({
          activeNotizbuchOpen: open,
          notizbuchTab: tab ?? state.notizbuchTab,
          activePhoneOpen: false,
          activeHistoryOpen: false,
        })),

      setNotizbuchTab: (tab) => set({ notizbuchTab: tab }),

      setHistoryOpen: (open) =>
        set({ activeHistoryOpen: open, activePhoneOpen: false, activeNotizbuchOpen: false }),

      restoreSnapshotState: (data) =>
        set({
          euros: data.euros,
          kulturMeter: data.kulturMeter,
          transactions: data.transactions,
          messages: data.messages,
          upgrades: data.upgrades,
          beatHistory: data.beatHistory,
          activePhoneOpen: false,
          activeNotizbuchOpen: false,
          activeHistoryOpen: false,
        }),

      pushToast: (kind, text) => {
        const id = `toast-${++toastSeq}`;
        set((state) => ({ toasts: [...state.toasts.slice(-3), { id, kind, text }] }));
        window.setTimeout(() => {
          get().dismissToast(id);
        }, 3800);
      },

      dismissToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

      resetSeasonProgress: () =>
        set({
          screen: 'title',
          currentEpisode: 1,
          day: 1,
          euros: 450.0,
          kulturMeter: 50,
          transactions: INITIAL_TRANSACTIONS,
          messages: INITIAL_MESSAGES,
          notizbuch: [],
          wordMastery: {},
          storyFlags: {},
          relationships: {
            hoffmann: 50,
            jonas: 55,
            mina: 55,
            lukas: 50,
            frau_becker: 50,
          },
          activeEpisodeSave: null,
          upgrades: [],
          completedEpisodes: [],
        }),
    }),
    {
      name: 'ankunft-freiburg-v1',
      partialize: (state) => ({
        playerName: state.playerName,
        completedEpisodes: state.completedEpisodes,
        notizbuch: state.notizbuch,
        wordMastery: state.wordMastery,
        storyFlags: state.storyFlags,
        relationships: state.relationships,
        activeEpisodeSave: state.activeEpisodeSave,
        settings: state.settings,
      }),
    }
  )
);
