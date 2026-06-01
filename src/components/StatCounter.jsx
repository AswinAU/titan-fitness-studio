import { useRef } from 'react';
import useCountUp from '../hooks/useCountUp.js';

export default function StatCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const count = useCountUp(ref, value);

  return (
    <div ref={ref} className="luxury-surface interactive-spotlight rounded-lg p-6 text-center">
      <p className="display-font text-5xl font-bold text-[var(--accent)] sm:text-6xl">
        {count}
        {suffix}
      </p>
      <p className="mt-3 text-sm font-bold uppercase text-[var(--muted)]">{label}</p>
    </div>
  );
}
