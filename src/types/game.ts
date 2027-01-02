export type NounGender = 'der' | 'die' | 'das' | 'plural' | null;

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adj'
  | 'adv'
  | 'prep'
  | 'pron'
  | 'conj'
  | 'phrase'
  | 'num';

export interface LexiconEntry {
  id: string;
  lemma: string;
  forms: string[];
  partOfSpeech: PartOfSpeech;
  gender: NounGender;
  plural?: string;
  english: string;
  breakdown?: string;
  note?: string;
  cefr: 'A1' | 'A2' | 'B1';
}

export type Register = 'Sie' | 'du' | 'narrator' | 'thought' | 'pa';

export type CharacterMood =
  | 'neutral'
  | 'warm'
  | 'friendly'
  | 'confused'
  | 'impatient'
  | 'amused'
  | 'stern';

export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  defaultRegister: Register;
  accentColor: string;
  portraitUrl?: string;
  bio: string;
}

export interface SceneProfile {
  id: string;
  title: string;
  subtitle: string;
  locationDe: string;
  backdropUrl: string;
  defaultLighting: 'morning_gold' | 'daylight_crisp' | 'warm_tram' | 'dusk_warm';
}

export interface BankTransaction {
  id: string;
  label: string;
  amount: number;
  day: number;
  time: string;
}

export interface PhoneMessage {
  id: string;
  senderId: string;
  senderName: string;
  time: string;
  german: string;
  englishHint: string;
  unread: boolean;
}

export interface NotebookEntry {
  id: string;
  german: string;
  english: string;
  gender: NounGender;
  note?: string;
  episode: number;
  sceneTitle: string;
  /** 'vocab' = dictionary word, 'upgrade' = auto-queued mistake / phrasing chunk */
  kind?: 'vocab' | 'upgrade';
}

export interface WordMastery {
  correct: number;
  wrong: number;
  streak: number;
  lastReviewed: number;
  /** Spaced Repetition Leitner box (0=Today, 1=1d, 2=3d, 3=7d, 4=14d, 5=30d) */
  box?: number;
  /** Timestamp (ms) when card is next due for review */
  nextReviewAt?: number;
  /** True if flagged from an in-episode mistake or missed quiz card */
  flaggedMistake?: boolean;
}

export interface PhrasingUpgrade {
  id: string;
  whatYouSaid: string;
  localWay: string;
  explanation: string;
}

export interface XrayRule {
  role: 'v2' | 'v1' | 'sep' | 'end' | 'acc' | 'nom';
  match: string;
  label: string;
}

export interface ParsedLineTags {
  scene?: string;
  lighting?: string;
  speaker?: string;
  mood?: CharacterMood;
  register?: Register;
  prop?: string;
  satzbau?: string;
  typedReply?: string;
  phonePing?: string;
  euro?: number;
  euroLabel?: string;
  kultur?: number;
  kulturReason?: string;
  vocab: string[];
  upgrade?: string;
  flags: Array<{ key: string; value: boolean | string }>;
  rel?: { npcId: string; delta: number };
  xray: XrayRule[];
  freezeHints: [string?, string?, string?];
  episodeComplete?: boolean;
  englishSub?: string;
}

export interface StoryChoice {
  index: number;
  text: string;
  cleanText: string;
  tags: ParsedLineTags;
}

export interface StoryBeat {
  id: string;
  text: string;
  speakerId: string;
  mood: CharacterMood;
  register: Register;
  sceneId: string;
  lighting: string;
  tags: ParsedLineTags;
}

export interface SatzbauChallenge {
  id: string;
  promptEn: string;
  contextDe: string;
  targetTokens: string[];
  distractorTokens?: string[];
  acceptedSolutions: string[][];
  grammarTip: string;
  freezeHints: [string, string, string];
  kulturBonus: number;
}

export interface TypedDiagnosticRule {
  /** Regex pattern tested against normalized user input */
  pattern: string;
  /** Helpful A1 German explanation when this mistake is detected */
  feedbackDe: string;
}

export interface TypedReplyChallenge {
  id: string;
  promptEn: string;
  contextDe: string;
  placeholderDe: string;
  /** Exact ideal model sentence shown on success & Tier 3 Freeze Shield */
  modelAnswerDe: string;
  /** Full accepted variants (normalized automatically: umlauts ae/oe/ue, ss/ß, case, punctuation) */
  acceptedAnswers: string[];
  /** Optional flexible keyword groups: every inner group must match at least one word (for open-ended answers like hobbies!) */
  requiredKeywordGroups?: string[][];
  /** Optional specific A1 mistake detectors (e.g., „ich will“ vs „ich hätte gern“, „nicht“ vs „keine“) */
  diagnostics?: TypedDiagnosticRule[];
  grammarTip: string;
  freezeHints: [string, string, string];
  kulturBonus: number;
}

export interface ActiveEpisodeSave {
  episodeNumber: number;
  day: number;
  inkStateJson: string;
  beat: StoryBeat | null;
  choices: StoryChoice[];
  canContinue: boolean;
  isEnded: boolean;
  activePropId: string | null;
  activeSatzbauId: string | null;
  activeTypedId: string | null;
  euros: number;
  kulturMeter: number;
  transactions: BankTransaction[];
  messages: PhoneMessage[];
  upgrades: PhrasingUpgrade[];
  beatHistory: StoryBeat[];
  savedAt: number;
}

export interface PropDefinition {
  id: string;
  kind: 'hbf_signboard' | 'vag_ticket_kiosk' | 'entwerter_info';
  titleDe: string;
  titleEn: string;
}

export interface EpisodeSummaryMeta {
  number: number;
  titleDe: string;
  titleEn: string;
  setting: string;
  day: number;
  playable: boolean;
  grammarGoals: string[];
  a1Skills: string[];
  description: string;
}
