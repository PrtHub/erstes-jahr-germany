import { useEffect, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import {
  AUDITION_TRACKS,
  soundEngine,
  THEME_META,
  type MusicThemeId,
} from '../../engine/soundEngine';
import { useGameStore } from '../../store/useGameStore';

interface MusicControlProps {
  themeId: MusicThemeId;
  showTrackLabel?: boolean;
}

export function MusicControl({ themeId, showTrackLabel = false }: MusicControlProps) {
  const { settings, toggleSetting, setMusicVolume } = useGameStore();
  const [openPopover, setOpenPopover] = useState(false);
  const [auditionTheme, setAuditionTheme] = useState<MusicThemeId | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Reset manual audition when scene transitions naturally
  useEffect(() => {
    setAuditionTheme(null);
  }, [themeId]);

  const effectiveTheme = auditionTheme ?? themeId;
  const trackMeta = THEME_META[effectiveTheme] ?? THEME_META.title;
  const muted = Boolean(settings.audioMuted);
  const volume = typeof settings.musicVolume === 'number' ? settings.musicVolume : 0.65;

  useEffect(() => {
    if (!openPopover) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenPopover(false);
      }
    };
    window.addEventListener('click', onOutside);
    return () => window.removeEventListener('click', onOutside);
  }, [openPopover]);

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.unlock();
    const nextMuted = !muted;
    toggleSetting('audioMuted');
    soundEngine.setMuted(nextMuted);
    if (!nextMuted && volume <= 0) {
      setMusicVolume(0.65);
      soundEngine.setVolume(0.65);
    }
  };

  const handleAudition = (id: MusicThemeId) => {
    soundEngine.unlock();
    if (muted) {
      toggleSetting('audioMuted');
      soundEngine.setMuted(false);
    }
    setAuditionTheme(id);
    soundEngine.setTheme(id);
  };

  return (
    <div ref={wrapRef} className="relative">
      <div className="surface-pill flex items-center rounded-full p-1 gap-1">
        <button
          type="button"
          onClick={handleToggleMute}
          title={muted ? 'Musik einschalten (Unmute)' : 'Musik stummschalten (Mute)'}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer ${
            muted
              ? 'text-[#7d7263] hover:text-[#e6dccb]'
              : 'bg-[#d4a353]/18 text-[#e6c589] hover:bg-[#d4a353]/28'
          }`}
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5" strokeWidth={1.75} />
          ) : (
            <Volume2 className="w-3.5 h-3.5" strokeWidth={1.75} />
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            soundEngine.unlock();
            setOpenPopover((o) => !o);
          }}
          title="Freiburg Soundtrack & Lautstärke"
          className="flex items-center gap-1.5 rounded-full pr-2.5 pl-1 py-1 text-[11px] font-medium text-[#c8bca8] hover:text-[#f5efe3] transition cursor-pointer"
        >
          {muted ? (
            <Music className="w-3 h-3 text-[#7d7263]" strokeWidth={1.7} />
          ) : (
            <span className="inline-flex items-end gap-[2px] h-3">
              <span className="animate-eq-1 w-[2px] h-full rounded-full bg-[#d4a353]" />
              <span className="animate-eq-2 w-[2px] h-full rounded-full bg-[#d4a353]" />
              <span className="animate-eq-3 w-[2px] h-full rounded-full bg-[#d4a353]" />
            </span>
          )}
          {showTrackLabel ? (
            <span className="font-editorial italic text-xs text-[#e6dccb] max-w-[145px] truncate">
              {muted ? 'Stumm' : trackMeta.titleDe}
            </span>
          ) : (
            <span className="hidden xl:inline font-editorial italic text-xs text-[#e6dccb] max-w-[130px] truncate">
              {muted ? 'Stumm' : trackMeta.titleDe}
            </span>
          )}
        </button>
      </div>

      {/* Editorial Soundtrack & Volume Drawer */}
      {openPopover && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="surface-cinema absolute right-0 top-full mt-2 z-50 w-72 rounded-2xl p-4"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a353]">
            Freiburg Soundtrack
          </p>
          <p className="mt-1 font-editorial italic text-base text-[#f5efe3]">
            {trackMeta.titleDe}
          </p>

          {/* Volume Slider */}
          <div className="mt-3 flex items-center gap-2.5 pb-3 border-b border-[#f5efe3]/10">
            <VolumeX className="w-3.5 h-3.5 text-[#7d7263] shrink-0" />
            <input
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : Math.round(volume * 100)}
              onChange={(e) => {
                const next = Number(e.target.value) / 100;
                soundEngine.unlock();
                setMusicVolume(next);
                soundEngine.setVolume(next);
                soundEngine.setMuted(next <= 0);
              }}
              aria-label="Music volume"
              className="w-full accent-[#d4a353] cursor-pointer h-1 bg-white/15 rounded-lg"
            />
            <span className="font-mono text-[10px] text-[#c8bca8] w-7 text-right">
              {muted ? '0%' : `${Math.round(volume * 100)}%`}
            </span>
          </div>

          {/* Preview All 5 Tracks Live */}
          <div className="mt-3 space-y-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#9c907f] mb-1.5">
              Preview Tracks (public/assets/audio)
            </p>
            {AUDITION_TRACKS.map((t, idx) => {
              const isActive = trackMeta.audioUrl === t.audioUrl && !muted;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleAudition(t.id)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left transition cursor-pointer ${
                    isActive
                      ? 'bg-[#d4a353]/16 text-[#f5efe3]'
                      : 'text-[#c8bca8] hover:bg-white/6 hover:text-[#f5efe3]'
                  }`}
                >
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="font-mono text-[10px] text-[#9c907f]">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate">{t.titleDe}</p>
                      <p className="text-[10px] text-[#7d7263] truncate">{t.subtitle}</p>
                    </div>
                  </div>
                  {isActive && (
                    <span className="inline-flex items-end gap-[2px] h-2.5 shrink-0">
                      <span className="animate-eq-1 w-[2px] h-full rounded-full bg-[#d4a353]" />
                      <span className="animate-eq-2 w-[2px] h-full rounded-full bg-[#d4a353]" />
                      <span className="animate-eq-3 w-[2px] h-full rounded-full bg-[#d4a353]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
