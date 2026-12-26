import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BatteryLow,
  Euro,
  Mail,
  MessageSquare,
  TrainFront,
  Wifi,
  X,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { InteractiveText } from '../dialogue/InteractiveText';

type PhoneTab = 'chat' | 'vag' | 'konto' | 'mail';

export function DeutschPhone() {
  const { activePhoneOpen, setPhoneOpen, messages, transactions, euros, day } = useGameStore();
  const [tab, setTab] = useState<PhoneTab>('chat');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <AnimatePresence>
      {activePhoneOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-[#0c0a09]/68 p-3 sm:p-6 backdrop-blur-sm">
          <div className="flex-1 h-full" onClick={() => setPhoneOpen(false)} />

          {/* Beveled Obsidian Smartphone Chassis */}
          <motion.aside
            initial={{ x: 60, opacity: 0, scale: 0.97 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 60, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-[min(760px,92vh)] w-full max-w-[385px] flex-col overflow-hidden rounded-[38px] border-[5px] border-[#29241f] bg-[#13110f] shadow-[0_32px_90px_-10px_rgba(0,0,0,0.92)] ring-1 ring-[#f5efe3]/12"
          >
            {/* Dynamic Island + Status Bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] text-[#c8bca8]">
              <span className="font-mono font-medium text-[#f5efe3]">09:52</span>
              <div className="h-5 w-24 rounded-full bg-black border border-white/5" />
              <div className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-[#c8bca8]" strokeWidth={1.8} />
                <span className="inline-flex items-center gap-0.5 font-mono font-medium text-[#e88c7d]">
                  <BatteryLow className="w-4 h-4" />
                  8%
                </span>
              </div>
            </div>

            {/* App Header */}
            <div className="flex items-center justify-between border-b border-[#f5efe3]/8 px-5 pb-3 pt-1">
              <div>
                <h2 className="font-editorial text-lg font-medium text-[#f5efe3]">DeutschPhone</h2>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9c907f]">
                  Telekom.de · Tag {day}/14 · Tap any word
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhoneOpen(false)}
                aria-label="Close phone"
                className="rounded-full p-1.5 text-[#9c907f] hover:bg-white/10 hover:text-[#f5efe3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Active App Content */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {tab === 'chat' && (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-2xl rounded-tl-md border border-[#f5efe3]/10 bg-[#1c1815] p-4"
                    >
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="text-xs font-semibold text-[#e6c589]">
                          {msg.senderName}
                        </span>
                        <span className="font-mono text-[10px] text-[#7d7263]">{msg.time}</span>
                      </div>
                      <InteractiveText
                        text={msg.german}
                        sceneTitle="DeutschPhone Chat"
                        popoverPosition="inline"
                        className="text-[13.5px] text-[#f5efe3] leading-relaxed"
                      />
                      <button
                        type="button"
                        onClick={() => toggleReveal(msg.id)}
                        className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8ec0f0] hover:text-[#b8d8f7] cursor-pointer"
                      >
                        {revealedIds[msg.id] ? 'Hide English' : 'Show English Assist'}
                      </button>
                      {revealedIds[msg.id] && (
                        <p className="mt-2 border-t border-[#f5efe3]/8 pt-2 text-xs text-[#9c907f] leading-relaxed">
                          {msg.englishHint}
                        </p>
                      )}
                    </div>
                  ))}
                </>
              )}

              {tab === 'vag' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#f5efe3]/10 bg-[#1a1613] p-4">
                    <InteractiveText
                      text="VAG Abfahrten · Hauptbahnhof"
                      sceneTitle="VAG Navigator"
                      popoverPosition="inline"
                      disableGenderColors
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e88c7d]"
                    />
                    <div className="mt-3 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between rounded-xl border border-[#7bc99f]/35 bg-[#13110f] p-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#b52421] font-mono text-xs font-bold text-white shrink-0">
                            4
                          </span>
                          <div>
                            <InteractiveText
                              text="Richtung Messe"
                              sceneTitle="VAG Navigator"
                              popoverPosition="inline"
                              className="font-semibold text-[#f5efe3]"
                            />
                            <InteractiveText
                              text="über Berliner Allee / StuSie"
                              sceneTitle="VAG Navigator"
                              popoverPosition="inline"
                              className="text-[11px] text-[#8fd8b0]"
                            />
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-medium text-[#e6c589] shrink-0">
                          3 Min
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-[#f5efe3]/8 bg-[#13110f]/70 p-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563a8] font-mono text-xs font-bold text-white shrink-0">
                            1
                          </span>
                          <div>
                            <InteractiveText
                              text="Richtung Littenweiler"
                              sceneTitle="VAG Navigator"
                              popoverPosition="inline"
                              className="font-semibold text-[#c8bca8]"
                            />
                            <InteractiveText
                              text="über Bertoldsbrunnen"
                              sceneTitle="VAG Navigator"
                              popoverPosition="inline"
                              className="text-[11px] text-[#7d7263]"
                            />
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-[#7d7263] shrink-0">6 Min</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border-l-2 border-l-[#d4a353] bg-[#1a1613] p-3.5">
                    <InteractiveText
                      text="Wichtig: Papiertickets aus dem Automaten beim Einsteigen im gelben Entwerter stempeln!"
                      sceneTitle="VAG Navigator"
                      popoverPosition="inline"
                      className="text-xs text-[#e6dccb] leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {tab === 'konto' && (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-[#f5efe3]/12 bg-gradient-to-br from-[#1f1b17] to-[#14110f] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c907f]">
                      Aktueller Kontostand
                    </p>
                    <p className="mt-1.5 font-mono tabular-nums text-3xl font-medium text-[#f5efe3]">
                      €{euros.toFixed(2)}
                    </p>
                    <InteractiveText
                      text="Dein Sperrkonto ist erst nach der Anmeldung frei."
                      sceneTitle="Konto"
                      popoverPosition="inline"
                      className="mt-2 text-[11px] text-[#9c907f]"
                    />
                  </div>
                  <div className="divide-y divide-[#f5efe3]/8 rounded-2xl border border-[#f5efe3]/8 bg-[#181411]">
                    {transactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between px-4 py-3 text-xs"
                      >
                        <div>
                          <p className="font-medium text-[#f5efe3]">{tx.label}</p>
                          <p className="font-mono text-[10px] text-[#7d7263]">
                            Tag {tx.day} · {tx.time}
                          </p>
                        </div>
                        <span
                          className={`font-mono tabular-nums font-medium ${
                            tx.amount >= 0 ? 'text-[#8fd8b0]' : 'text-[#e88c7d]'
                          }`}
                        >
                          {tx.amount >= 0 ? '+' : '-'}€{Math.abs(tx.amount).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'mail' && (
                <div className="rounded-2xl border border-[#e6c589]/25 bg-[#1b1713] p-5 space-y-3">
                  <InteractiveText
                    text="Briefkasten · Amtliche Erinnerung"
                    sceneTitle="Briefkasten"
                    popoverPosition="inline"
                    disableGenderColors
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d4a353]"
                  />
                  <InteractiveText
                    text="Stadt Freiburg — Bürgeramt (Anmeldung)"
                    sceneTitle="Briefkasten"
                    popoverPosition="inline"
                    className="font-editorial text-base font-medium text-[#f5efe3]"
                  />
                  <InteractiveText
                    text="Bitte melden Sie Ihren Wohnsitz innerhalb von 14 Tagen nach Einzug im Rathaus an. Sie benötigen Ihren Reisepass und die Wohnungsgeberbestätigung."
                    sceneTitle="Briefkasten"
                    popoverPosition="inline"
                    className="text-xs text-[#c8bca8] leading-relaxed"
                  />
                  <div className="rounded-xl border border-[#d4a353]/30 bg-[#d4a353]/10 px-3.5 py-2 font-mono text-[11px] font-medium text-[#e6c589]">
                    Frist · Noch {15 - day} Tage
                  </div>
                </div>
              )}
            </div>

            {/* Bottom iOS-style App Dock */}
            <div className="border-t border-[#f5efe3]/8 bg-[#100e0c] px-3 pt-2 pb-3">
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'chat' as const, label: 'Chat', icon: MessageSquare },
                  { id: 'vag' as const, label: 'VAG', icon: TrainFront },
                  { id: 'konto' as const, label: 'Konto', icon: Euro },
                  { id: 'mail' as const, label: 'Post', icon: Mail },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium transition cursor-pointer ${
                      tab === id
                        ? 'bg-[#f5efe3]/10 text-[#f5efe3]'
                        : 'text-[#7d7263] hover:text-[#c8bca8]'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${tab === id ? 'text-[#d4a353]' : ''}`}
                      strokeWidth={1.7}
                    />
                    {label}
                  </button>
                ))}
              </div>
              <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-[#f5efe3]/20" />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
