"""
Generates studio-quality native German neural voiceovers for all Episode .ink scripts
using Microsoft Edge Neural TTS (edge-tts — 100% free, zero API keys).

Outputs:
  - public/assets/voices/<ep>/<id>.mp3
  - src/data/voiceManifest.json  (maps "<speaker>::<normalized_text>" -> { url, speaker, isPA })

Re-running this script skips already-generated MP3 files so adding Episode 3..10 takes seconds.
"""

import asyncio
import hashlib
import json
import re
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
EPISODES_DIR = ROOT / "src" / "data" / "episodes"
VOICES_OUT_DIR = ROOT / "public" / "assets" / "voices"
MANIFEST_PATH = ROOT / "src" / "data" / "voiceManifest.json"

SPEAKER_VOICES = {
    "frau_sommer": ("de-DE-KatjaNeural", "+2%"),
    "frau_becker": ("de-DE-KatjaNeural", "+3%"),
    "herr_richter": ("de-DE-KillianNeural", "+0%"),
    "jonas": ("de-DE-FlorianMultilingualNeural", "+4%"),
    "herr_hoffmann": ("de-DE-ConradNeural", "+3%"),
    "mina": ("de-DE-AmalaNeural", "+2%"),
    "kevin": ("de-DE-ChristophNeural", "+7%"),
    "herr_bergmann": ("de-DE-ConradNeural", "-9%"),
    "lukas": ("de-DE-KillianNeural", "+6%"),
    "frau_bauer": ("de-DE-TanjaNeural", "+4%"),
    "dr_lindner": ("de-DE-KatjaNeural", "-4%"),
    "apotheker_kramer": ("de-DE-ChristophNeural", "-3%"),
    "frau_keller": ("de-DE-TanjaNeural", "-2%"),
    "herr_demir": ("de-DE-ConradNeural", "-1%"),
    "frau_schulz": ("de-DE-KatjaNeural", "-1%"),
    "kellnerin_lena": ("de-DE-KatjaNeural", "+6%"),
    "tobi": ("de-DE-ChristophNeural", "+4%"),
    "frau_vogel": ("de-DE-TanjaNeural", "-4%"),
    "pa": ("de-DE-TanjaNeural", "-4%"),
    "narrator": ("de-DE-AmalaNeural", "-3%"),
}

# Natural spoken overrides for lines containing dynamic {player_name}
PLAYER_NAME_SPEECH_OVERRIDES = {
    "Hey! Bist du {player_name}? Mit den zwei riesigen Koffern — auf jeden Fall! Willkommen in der StuSie!": (
        "Hey! Bist du neu hier? Mit den zwei riesigen Koffern — auf jeden Fall! Willkommen in der StuSie!"
    ),
    "Alles da. Kurz für das Schild am Briefkasten: Sie heißen {player_name} — woher kommen Sie und was studieren Sie in Freiburg?": (
        "Alles da. Kurz für das Schild am Briefkasten: Woher kommen Sie und was studieren Sie in Freiburg?"
    ),
    "Noch ein letzter Tipp: Immer schön Stoßlüften — zweimal täglich das Fenster zehn Minuten ganz öffnen, nicht dauerhaft auf Kipp! Schönen Tag noch, {player_name}.": (
        "Noch ein letzter Tipp: Immer schön Stoßlüften — zweimal täglich das Fenster zehn Minuten ganz öffnen, nicht dauerhaft auf Kipp! Schönen Tag noch!"
    ),
    "So — das macht dann zusammen {total_price} Euro, bitte!": (
        "So — das macht dann zusammen vier Euro zwanzig, bitte!"
    ),
    "Du bezahlst {total_price} Euro an der Kasse.": (
        "Du bezahlst an der Kasse."
    ),
}


def normalize_key_text(text: str) -> str:
    return re.sub(r"\s+", " ", text.strip())


def prepare_tts_text(raw: str) -> str:
    if raw in PLAYER_NAME_SPEECH_OVERRIDES:
        text = PLAYER_NAME_SPEECH_OVERRIDES[raw]
    else:
        text = raw.replace("{player_name}", "")
    # Strip parenthetical stage directions like "(Sie blinzelt kurz überrascht...)"
    text = re.sub(r"\([^)]*\)", "", text)
    # Remove German quote symbols & clean spacing
    text = re.sub(r"[„“”«»]", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def parse_ink_beats(ink_path: Path) -> list[dict]:
    ep_id = ink_path.stem  # e.g. ep01, ep02
    lines = ink_path.read_text(encoding="utf-8").splitlines()

    current_speaker = "narrator"
    current_register = "narrator"
    beats: list[dict] = []

    for raw_line in lines:
        stripped = raw_line.strip()
        if not stripped:
            continue

        if stripped.startswith("#"):
            tag = stripped[1:].strip()
            if ":" in tag:
                k, v = [p.strip() for p in tag.split(":", 1)]
                if k.lower() == "speaker":
                    current_speaker = v
                elif k.lower() == "register":
                    current_register = v
            continue

        # Skip Ink syntax directives, choices, conditionals, knots, variables
        if (
            stripped.startswith("VAR ")
            or stripped.startswith("===")
            or stripped.startswith("->")
            or stripped.startswith("~")
            or stripped.startswith("+")
            or stripped.startswith("*")
            or stripped.startswith("{")
            or stripped.startswith("}")
            or stripped.startswith("//")
        ):
            continue

        # Skip English inner thoughts (only voice real German world lines)
        if current_speaker == "thought" or current_register == "thought":
            continue

        norm_text = normalize_key_text(stripped)
        if not norm_text:
            continue

        beats.append(
            {
                "ep": ep_id,
                "speaker": current_speaker,
                "register": current_register,
                "text": norm_text,
            }
        )

    return beats


async def generate_one(sem: asyncio.Semaphore, item: dict) -> tuple[str, dict]:
    ep = item["ep"]
    speaker = item["speaker"]
    text = item["text"]

    voice, default_rate = SPEAKER_VOICES.get(speaker, ("de-DE-KatjaNeural", "+0%"))
    tts_text = prepare_tts_text(text)

    # Extra realism: when an NPC explicitly says "Ich spreche langsamer", actually slow their voice down!
    rate = "-15%" if "spreche langsamer" in tts_text.lower() else default_rate

    key = f"{speaker}::{text}"
    short_hash = hashlib.sha1(key.encode("utf-8")).hexdigest()[:10]
    rel_dir = VOICES_OUT_DIR / ep
    rel_dir.mkdir(parents=True, exist_ok=True)

    filename = f"{ep}_{speaker}_{short_hash}.mp3"
    out_file = rel_dir / filename
    public_url = f"/assets/voices/{ep}/{filename}"

    if not out_file.exists() or out_file.stat().st_size == 0:
        async with sem:
            for attempt in range(4):
                try:
                    communicate = edge_tts.Communicate(tts_text, voice=voice, rate=rate)
                    await communicate.save(str(out_file))
                    print(f"  [GEN] {filename} ({voice}, {rate}) -> {tts_text[:48]}...")
                    break
                except Exception as exc:
                    if attempt == 3:
                        raise
                    await asyncio.sleep(1.5 * (attempt + 1))
    else:
        print(f"  [CACHED] {filename}")

    return key, {
        "url": public_url,
        "speaker": speaker,
        "voice": voice,
        "isPA": speaker == "pa",
    }


async def main() -> None:
    ink_files = sorted(EPISODES_DIR.glob("ep*.ink"))
    all_beats: list[dict] = []
    seen_keys: set[str] = set()

    for ink_file in ink_files:
        for beat in parse_ink_beats(ink_file):
            key = f"{beat['speaker']}::{beat['text']}"
            if key not in seen_keys:
                seen_keys.add(key)
                all_beats.append(beat)

    print(f"Found {len(all_beats)} unique German dialogue lines across {len(ink_files)} episodes.")

    sem = asyncio.Semaphore(4)
    results = await asyncio.gather(*(generate_one(sem, b) for b in all_beats))

    manifest = {k: v for k, v in results}
    MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote {len(manifest)} voice mappings to {MANIFEST_PATH}")


if __name__ == "__main__":
    asyncio.run(main())
