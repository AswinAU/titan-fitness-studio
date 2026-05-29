import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import CTAButton from './CTAButton.jsx';

export default function PlanCard({ plan }) {
  const Icon = plan.icon;

  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`relative flex h-full flex-col rounded-lg p-6 ${
        plan.recommended
          ? 'border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] shadow-glow'
          : 'glass-panel'
      }`}
    >
      {plan.recommended ? (
        <span className="absolute right-5 top-5 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-black uppercase text-black">
          Recommended
        </span>
      ) : null}
      <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--surface-strong)] text-[var(--accent)]">
        <Icon size={28} />
      </div>
      <h3 className="mt-8 text-3xl font-black text-[var(--text)]">{plan.name}</h3>
      <p className="mt-3 min-h-14 text-sm leading-6 text-[var(--muted)]">{plan.description}</p>
      <div className="mt-6 flex items-end gap-1">
        <span className="display-font text-6xl font-bold text-[var(--text)]">{plan.price}</span>
        <span className="pb-2 text-sm font-bold text-[var(--muted)]">{plan.cadence}</span>
      </div>
      <ul className="mt-8 grid gap-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm text-[var(--muted)]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-black">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <CTAButton to="/contact" variant={plan.recommended ? 'primary' : 'secondary'} className="mt-8 w-full" icon={false}>
        Join {plan.name}
      </CTAButton>
    </motion.article>
  );
}
