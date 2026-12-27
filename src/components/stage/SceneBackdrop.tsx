import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { SCENES } from '../../data/scenes';

interface SceneBackdropProps {
  sceneId: string;
  lighting: string;
  hasActiveSpeaker?: boolean;
}

const LIGHTING_GRADES: Record<string, string> = {
  morning_gold: 'bg-gradient-to-br from-[#f2c879]/14 via-transparent to-[#110f0d]/55',
  daylight_crisp: 'bg-gradient-to-b from-[#9dc5e8]/10 via-transparent to-[#110f0d]/52',
  warm_tram: 'bg-gradient-to-tr from-[#e8a660]/12 via-transparent to-[#110f0d]/60',
  dusk_warm: 'bg-gradient-to-b from-[#d97d6c]/16 via-transparent to-[#110f0d]/72',
};

const DUST_MOTES = [
  { left: '14%', top: '34%', size: 3.5, dur: '10s', delay: '0s' },
  { left: '28%', top: '52%', size: 2.5, dur: '12s', delay: '1.5s' },
  { left: '42%', top: '28%', size: 4, dur: '11s', delay: '3s' },
  { left: '58%', top: '44%', size: 2.5, dur: '9.5s', delay: '0.8s' },
  { left: '72%', top: '32%', size: 3.5, dur: '13s', delay: '2.2s' },
];

const AUTUMN_LEAVES = [
  { left: '12%', dur: '14s', delay: '0s', color: '#d4943e' },
  { left: '34%', dur: '16s', delay: '3.2s', color: '#c46233' },
  { left: '56%', dur: '12.5s', delay: '6.1s', color: '#e2b258' },
  { left: '74%', dur: '15s', delay: '1.8s', color: '#b8762c' },
];

function SceneAtmosphereFX({ sceneId }: { sceneId: string }) {
  if (
    sceneId === 'hbf_platform' ||
    sceneId === 'stusie_corridor' ||
    sceneId === 'stusie_room' ||
    sceneId === 'baeckerei_becker'
  ) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[18%] h-[78vh] w-56 rotate-[22deg] bg-gradient-to-b from-[#f5d594]/18 via-[#f5d594]/5 to-transparent blur-2xl" />
        <div className="absolute -top-20 left-[54%] h-[72vh] w-72 rotate-[20deg] bg-gradient-to-b from-[#f5e3ba]/14 via-transparent to-transparent blur-3xl" />
        {DUST_MOTES.map((m, i) => (
          <span
            key={i}
            className="animate-dust-mote absolute rounded-full bg-[#f5e3ba]/75 shadow-[0_0_8px_rgba(245,213,148,0.65)]"
            style={
              {
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                '--dur': m.dur,
                '--delay': m.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (sceneId === 'hbf_tram_bridge') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#f5d594]/16 blur-3xl" />
        {DUST_MOTES.slice(0, 3).map((m, i) => (
          <span
            key={i}
            className="animate-dust-mote absolute rounded-full bg-[#f5efe3]/65"
            style={
              {
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                '--dur': m.dur,
                '--delay': m.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  if (sceneId === 'tram_vag_interior') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-tram-sweep absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-transparent via-[#f5d594]/22 to-transparent blur-xl" />
        <div
          className="animate-tram-sweep absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-[#e8a660]/14 to-transparent blur-2xl"
          style={{ animationDelay: '3.6s' }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-24 left-[28%] h-80 w-96 rounded-full bg-[#f5d594]/18 blur-3xl" />
      {AUTUMN_LEAVES.map((leaf, i) => (
        <span
          key={i}
          className="animate-autumn-leaf absolute top-0 block h-2.5 w-3.5 rounded-tl-full rounded-br-full opacity-80"
          style={
            {
              left: leaf.left,
              backgroundColor: leaf.color,
              '--dur': leaf.dur,
              '--delay': leaf.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function SceneBackdrop({
  sceneId,
  lighting,
  hasActiveSpeaker = false,
}: SceneBackdropProps) {
  const scene = SCENES[sceneId] ?? SCENES.hbf_platform;
  const [showChapterStamp, setShowChapterStamp] = useState(true);

  useEffect(() => {
    setShowChapterStamp(true);
    const timer = window.setTimeout(() => setShowChapterStamp(false), 2100);
    return () => window.clearTimeout(timer);
  }, [scene.id]);

  const lightingClass = LIGHTING_GRADES[lighting] ?? LIGHTING_GRADES.morning_gold;
  const motionClass =
    scene.id === 'tram_vag_interior' ? 'animate-tram-sway' : 'animate-ken-burns';

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#110f0d]">
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.id}
          initial={{ opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Living Watercolor Illustration Layer */}
          <div className={`absolute inset-[-2%] ${motionClass}`}>
            <img
              src={scene.backdropUrl}
              alt={scene.title}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <SceneAtmosphereFX sceneId={scene.id} />
          <div className={`absolute inset-0 ${lightingClass}`} />

          {/* Soft cinematic edge vignette */}
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              background:
                'radial-gradient(ellipse at 50% 35%, transparent 45%, rgba(17, 15, 13, 0.5) 100%)',
              opacity: hasActiveSpeaker ? 0.92 : 0.7,
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#110f0d] via-[#110f0d]/68 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#110f0d]/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* A24 / European Cinema Location Chapter Stamp on Scene Transitions */}
      <AnimatePresence>
        {showChapterStamp && (
          <motion.div
            key={`stamp-${scene.id}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 top-20 z-20 flex justify-center px-4"
          >
            <div className="surface-pill flex items-center gap-3.5 rounded-full px-6 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4a353]" />
              <span className="font-editorial text-sm sm:text-base font-medium tracking-wide text-[#f5efe3]">
                {scene.title}
              </span>
              <span className="h-3.5 w-px bg-[#f5efe3]/20" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c8bca8]">
                {scene.subtitle}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Understated Corner Location Capsule */}
      <AnimatePresence>
        {!showChapterStamp && (
          <motion.div
            key={`plate-${scene.id}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none fixed inset-x-0 top-18 z-10 hidden sm:block px-4 sm:px-6"
          >
            <div className="mx-auto max-w-6xl">
              <div className="surface-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-[#f5efe3]">
                <MapPin className="w-3.5 h-3.5 text-[#d4a353] shrink-0" strokeWidth={1.8} />
                <span className="font-editorial text-xs font-medium tracking-wide">
                  {scene.title}
                </span>
                <span className="text-[#c8bca8]/50">·</span>
                <span className="font-mono text-[10px] text-[#e6dccb]/85">{scene.subtitle}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
