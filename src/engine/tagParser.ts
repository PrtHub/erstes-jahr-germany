import type { CharacterMood, ParsedLineTags, Register, XrayRule } from '../types/game';

const XRAY_LABELS: Record<XrayRule['role'], string> = {
  v2: 'Verb (Pos 2)',
  v1: 'Verb (Pos 1 · Frage)',
  sep: 'Trennbares Präfix (Ende)',
  end: 'Verb-Ende (Satzklammer)',
  acc: 'Akkusativ',
  nom: 'Nominativ',
};

export function parseTags(rawTags: string[] | null | undefined): ParsedLineTags {
  const result: ParsedLineTags = {
    vocab: [],
    flags: [],
    xray: [],
    freezeHints: [undefined, undefined, undefined],
  };

  if (!rawTags || rawTags.length === 0) return result;

  for (const raw of rawTags) {
    const colonIdx = raw.indexOf(':');
    if (colonIdx === -1) continue;

    const key = raw.slice(0, colonIdx).trim().toLowerCase();
    const value = raw.slice(colonIdx + 1).trim();

    switch (key) {
      case 'scene':
        result.scene = value;
        break;
      case 'lighting':
        result.lighting = value;
        break;
      case 'speaker':
        result.speaker = value;
        break;
      case 'mood':
        result.mood = value as CharacterMood;
        break;
      case 'register':
        result.register = value as Register;
        break;
      case 'prop':
        result.prop = value;
        break;
      case 'satzbau':
        result.satzbau = value;
        break;
      case 'type':
        result.typedReply = value;
        break;
      case 'flag': {
        const eqIdx = value.indexOf('=');
        if (eqIdx !== -1) {
          const fk = value.slice(0, eqIdx).trim();
          const fvRaw = value.slice(eqIdx + 1).trim();
          const fv: boolean | string =
            fvRaw === 'true' ? true : fvRaw === 'false' ? false : fvRaw;
          if (fk) result.flags.push({ key: fk, value: fv });
        }
        break;
      }
      case 'rel': {
        const parts = value.split(/\s+/).filter(Boolean);
        if (parts.length >= 2) {
          const delta = Number.parseInt(parts[1], 10);
          if (!Number.isNaN(delta)) {
            result.rel = { npcId: parts[0].trim(), delta };
          }
        }
        break;
      }
      case 'phone_ping':
        result.phonePing = value;
        break;
      case 'euro': {
        const [numStr, label] = value.split('::').map((s) => s.trim());
        const parsed = Number.parseFloat(numStr);
        if (!Number.isNaN(parsed)) {
          result.euro = parsed;
          if (label) result.euroLabel = label;
        }
        break;
      }
      case 'kultur': {
        const [numStr, reason] = value.split('::').map((s) => s.trim());
        const parsed = Number.parseInt(numStr, 10);
        if (!Number.isNaN(parsed)) {
          result.kultur = parsed;
          if (reason) result.kulturReason = reason;
        }
        break;
      }
      case 'vocab': {
        const ids = value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        result.vocab.push(...ids);
        break;
      }
      case 'upgrade':
        result.upgrade = value;
        break;
      case 'xray': {
        const parts = value
          .split(';')
          .map((p) => p.trim())
          .filter(Boolean);
        for (const part of parts) {
          const eqIdx = part.indexOf('=');
          if (eqIdx === -1) continue;
          const role = part.slice(0, eqIdx).trim().toLowerCase() as XrayRule['role'];
          const match = part.slice(eqIdx + 1).trim();
          if (role in XRAY_LABELS && match) {
            result.xray.push({ role, match, label: XRAY_LABELS[role] });
          }
        }
        break;
      }
      case 'freeze_hint_1':
        result.freezeHints[0] = value;
        break;
      case 'freeze_hint_2':
        result.freezeHints[1] = value;
        break;
      case 'freeze_hint_3':
        result.freezeHints[2] = value;
        break;
      case 'english':
        result.englishSub = value;
        break;
      case 'episode_complete':
        result.episodeComplete = value === 'true';
        break;
      default:
        break;
    }
  }

  return result;
}
