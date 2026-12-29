import { Compiler, Story } from 'inkjs/full';
import { parseTags } from './tagParser';
import type { CharacterMood, Register, StoryBeat, StoryChoice } from '../types/game';

export interface InkSnapshot {
  beat: StoryBeat | null;
  choices: StoryChoice[];
  canContinue: boolean;
  isEnded: boolean;
}

export class EpisodeRunner {
  private story: Story;
  private sceneId = 'hbf_platform';
  private lighting = 'morning_gold';
  private speakerId = 'narrator';
  private mood: CharacterMood = 'neutral';
  private register: Register = 'narrator';
  private beatCounter = 0;

  constructor(inkSource: string, playerName = 'Alex') {
    const compiler = new Compiler(inkSource);
    this.story = compiler.Compile();
    this.setVariable('player_name', playerName);
  }

  setVariable(name: string, value: string | number | boolean): void {
    try {
      this.story.variablesState[name] = value;
    } catch {
      // Variable may not exist in every episode script
    }
  }

  /**
   * Injects persisted cross-episode story flags and NPC relationship scores into
   * any matching VAR declarations inside the current episode's Ink script.
   */
  injectMemory(
    flags: Record<string, boolean | string>,
    relationships: Record<string, number>
  ): void {
    for (const [key, val] of Object.entries(flags)) {
      if (this.story.variablesState.$(key) !== undefined) {
        this.setVariable(key, val);
      }
    }
    for (const [npcId, score] of Object.entries(relationships)) {
      const varName = `rel_${npcId}`;
      if (this.story.variablesState.$(varName) !== undefined) {
        this.setVariable(varName, score);
      }
    }
  }

  getVariable<T = unknown>(name: string): T | undefined {
    return this.story.variablesState[name] as T | undefined;
  }

  saveStateJson(): string {
    return this.story.state.ToJson();
  }

  loadStateJson(json: string, beat?: StoryBeat | null): void {
    this.story.state.LoadJson(json);
    if (beat) {
      this.sceneId = beat.sceneId;
      this.lighting = beat.lighting;
      this.speakerId = beat.speakerId;
      this.mood = beat.mood;
      this.register = beat.register;
    }
  }

  /**
   * Advances by a single visible line (skipping purely empty lines) and returns
   * the updated beat plus any choices immediately following it.
   */
  step(): InkSnapshot {
    let rawText = '';
    let rawTags: string[] = [];

    while (this.story.canContinue) {
      const nextLine = this.story.Continue() ?? '';
      const nextTags = this.story.currentTags ?? [];
      if (nextLine.trim().length > 0 || nextTags.length > 0) {
        rawText = nextLine.trim();
        rawTags = nextTags;
        break;
      }
    }

    const tags = parseTags(rawTags);
    if (tags.scene) this.sceneId = tags.scene;
    if (tags.lighting) this.lighting = tags.lighting;
    if (tags.speaker) this.speakerId = tags.speaker;
    if (tags.mood) this.mood = tags.mood;
    if (tags.register) this.register = tags.register;

    const beat: StoryBeat | null =
      rawText || rawTags.length > 0
        ? {
            id: `beat-${++this.beatCounter}`,
            text: rawText,
            speakerId: this.speakerId,
            mood: this.mood,
            register: this.register,
            sceneId: this.sceneId,
            lighting: this.lighting,
            tags,
          }
        : null;

    return {
      beat,
      choices: this.getChoices(),
      canContinue: this.story.canContinue,
      isEnded: !this.story.canContinue && this.story.currentChoices.length === 0,
    };
  }

  choose(choiceIndex: number): InkSnapshot {
    this.story.ChooseChoiceIndex(choiceIndex);
    return this.step();
  }

  private getChoices(): StoryChoice[] {
    return this.story.currentChoices.map((c) => {
      const tags = parseTags(c.tags ?? []);
      return {
        index: c.index,
        text: c.text,
        cleanText: c.text.trim(),
        tags,
      };
    });
  }
}
