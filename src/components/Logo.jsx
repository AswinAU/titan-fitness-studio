import { Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-black shadow-glow transition duration-300 group-hover:scale-105">
        <Dumbbell size={22} strokeWidth={2.5} />
      </span>
      <span className="leading-none">
        <span className="display-font block text-xl font-bold uppercase text-[var(--text)] sm:text-2xl">Titan</span>
        <span className="block text-xs font-bold uppercase text-[var(--muted)]">Fitness Studio</span>
      </span>
    </Link>
  );
}
