import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import CTAButton from './CTAButton.jsx';

const updatePointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
  event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
};

export default function PlanCard({ plan }) {
  const Icon = plan.icon;

  return (
    <motion.article
      onPointerMove={updatePointer}
      whileHover={{ y: -12, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`interactive-spotlight group relative isolate flex h-full flex-col overflow-hidden rounded-lg p-5 transition duration-500 sm:p-7 ${
        plan.recommended
          ? 'border border-[color-mix(in_srgb,var(--accent)_70%,white)] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--accent)_16%,var(--surface)),rgba(255,255,255,0.048)_48%,rgba(62,213,200,0.09))] shadow-[0_30px_95px_rgba(215,180,106,0.18)]'
          : 'border border-[var(--line)] bg-[linear-gradient(145deg,rgba(255,244,215,0.082),rgba(255,255,255,0.035)_58%,rgba(241,95,60,0.045))] shadow-premium backdrop-blur-xl'
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-60 transition duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.08),transparent)] opacity-0 transition duration-500 group-hover:opacity-100" />
      {plan.recommended ? (
        <span className="absolute right-5 top-5 rounded-full border border-black/10 bg-[var(--accent)] px-3 py-1 text-xs font-black uppercase text-black shadow-glow">
          Most Popular
        </span>
      ) : null}
      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--accent)] transition duration-500 group-hover:border-[var(--accent)] group-hover:bg-[color-mix(in_srgb,var(--accent)_12%,var(--surface-strong))]">
        <Icon size={28} />
      </div>
      <h3 className="relative z-10 mt-8 text-3xl font-black uppercase text-[var(--text)]">{plan.name}</h3>
      <p className="relative z-10 mt-3 text-sm leading-6 text-[var(--muted)] sm:min-h-14">{plan.description}</p>
      <div className="relative z-10 mt-6 flex items-end gap-1">
        <span className="display-font text-5xl font-bold text-[var(--text)] sm:text-6xl">{plan.price}</span>
        <span className="pb-2 text-sm font-bold text-[var(--muted)]">{plan.cadence}</span>
      </div>
      <ul className="relative z-10 mt-8 grid gap-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm leading-6 text-[var(--muted)]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-black shadow-[0_0_20px_rgba(231,255,70,0.22)]">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <CTAButton to="/contact" variant={plan.recommended ? 'primary' : 'secondary'} className="relative z-10 mt-8 w-full" icon={false}>
        Join {plan.name}
      </CTAButton>
    </motion.article>
  );
}
