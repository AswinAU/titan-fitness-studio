import { AnimatePresence, motion } from 'framer-motion';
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
      ? 'bg-[var(--accent)] text-black'
      : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
  }`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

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
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-xl">
      <nav className="container-page flex min-h-20 items-center justify-between gap-4 py-3">
        <Logo />

        <div className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 lg:flex">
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

        <div className="fixed right-4 top-5 z-[60] flex shrink-0 items-center gap-2 lg:hidden">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setIsOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)]"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[var(--line)] bg-[var(--bg)] lg:hidden"
          >
            <div className="container-page flex flex-col gap-3 py-5">
              {navItems.map((item) => (
                <NavLink key={item.href} to={item.href} className={getLinkClass}>
                  {item.label}
                </NavLink>
              ))}
              <CTAButton to="/membership" className="mt-2 w-full">
                Join Now
              </CTAButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
