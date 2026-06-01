import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navItems } from '../data/siteData.js';
import CTAButton from './CTAButton.jsx';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const getLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-bold transition duration-300 ${
    isActive
      ? 'bg-[var(--accent)] text-[var(--ink)] shadow-[0_10px_28px_rgba(215,180,106,0.22)]'
      : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
  }`;

const getMobileLinkClass = ({ isActive }) =>
  `rounded-lg border px-4 py-4 text-base font-black transition duration-300 ${
    isActive
      ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[var(--text)]'
      : 'border-[var(--line)] bg-white/[0.04] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]'
  }`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 14);
  });

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`sticky top-0 z-50 border-b border-[var(--line)] backdrop-blur-xl transition duration-500 ${
        isScrolled
          ? 'bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] shadow-[0_18px_60px_rgba(0,0,0,0.22)]'
          : 'bg-[color-mix(in_srgb,var(--bg)_74%,transparent)]'
      }`}
    >
      <nav className="container-page flex min-h-20 items-center justify-between gap-4 py-3">
        <Logo />

        <div className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_58%,transparent)] p-1 shadow-[inset_0_1px_0_rgba(255,240,198,0.08)] lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} className={getLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <CTAButton to="/membership" icon={false} className="min-h-11 px-5">
            Join Now
          </CTAButton>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] transition duration-300 hover:border-[var(--accent)]"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_94%,transparent)] lg:hidden"
          >
            <div className="container-page flex flex-col gap-3 py-4 pb-6">
              {navItems.map((item) => (
                <NavLink key={item.href} to={item.href} className={getMobileLinkClass}>
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center">
                <ThemeToggle />
              </div>
              <CTAButton to="/membership" className="mt-2 w-full">
                Join Now
              </CTAButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
