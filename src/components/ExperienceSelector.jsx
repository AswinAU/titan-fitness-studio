import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Clock, User } from 'lucide-react';
import { useState } from 'react';
import { experienceModes } from '../data/siteData.js';
import Reveal from './Reveal.jsx';

const updatePointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
  event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
};

export default function ExperienceSelector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = experienceModes[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <Reveal>
      <div
        className="luxury-surface interactive-spotlight rounded-lg"
        onPointerMove={updatePointer}
      >
        <div className="grid min-h-[620px] lg:grid-cols-[1.04fr_0.96fr]">
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.name}
                src={active.image}
                alt={`${active.name} at Titan Fitness Studio`}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.2),rgba(0,0,0,0.78)),linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.7))]" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-2 text-xs font-black uppercase text-white/80 backdrop-blur-md">
                <ActiveIcon size={16} />
                {active.label}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.name}-copy`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.34, ease: 'easeOut' }}
                >
                  <h3 className="mt-5 text-4xl font-bold uppercase leading-none text-white sm:text-6xl">
                    {active.name}
                  </h3>
                  <p className="mt-4 max-w-xl text-base font-semibold leading-8 text-white/75">{active.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="p-5 sm:p-8 lg:p-10">
            <p className="premium-kicker">Interactive club programming</p>
            <h2 className="mt-3 text-3xl font-bold uppercase leading-tight text-[var(--text)] sm:text-5xl">
              Select the energy of your session.
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              A premium gym should feel curated before the first rep. Explore signature training lanes with coach,
              timing, and capacity cues built into the experience.
            </p>

            <div className="mt-8 grid gap-3">
              {experienceModes.map((mode, index) => {
                const Icon = mode.icon;
                const isActive = index === activeIndex;

                return (
                  <motion.button
                    key={mode.name}
                    type="button"
                    onPointerMove={updatePointer}
                    onClick={() => setActiveIndex(index)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`interactive-spotlight flex min-h-20 items-center gap-4 rounded-lg border p-4 text-left transition duration-300 ${
                      isActive
                        ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_14%,var(--surface))] text-[var(--text)]'
                        : 'border-[var(--line)] bg-white/[0.035] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                    }`}
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--accent)]">
                      <Icon size={22} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-black uppercase text-[var(--text)]">{mode.name}</span>
                      <span className="mt-1 block text-sm leading-6">{mode.intensity}</span>
                    </span>
                    <span className="display-font text-2xl font-bold text-[var(--accent)]">{mode.time}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-[var(--line)] pt-7">
              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <Clock size={17} />
                    <p className="text-xs font-black uppercase">Next</p>
                  </div>
                  <p className="mt-2 text-xl font-black text-[var(--text)]">{active.time}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <User size={17} />
                    <p className="text-xs font-black uppercase">Coach</p>
                  </div>
                  <p className="mt-2 text-xl font-black text-[var(--text)]">{active.coach}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <Activity size={17} />
                    <p className="text-xs font-black uppercase">Capacity</p>
                  </div>
                  <p className="mt-2 text-xl font-black text-[var(--text)]">{active.capacity}%</p>
                </div>
              </div>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-[var(--surface-strong)]">
                <motion.div
                  key={active.name}
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--champagne)] to-[var(--accent-3)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${active.capacity}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
