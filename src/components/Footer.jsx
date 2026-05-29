import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactMethods, navItems, openingHours, socialLinks } from '../data/siteData.js';
import Logo from './Logo.jsx';

const socialIcons = {
  Instagram,
  Facebook,
  YouTube: Youtube,
};

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-2)]">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.3fr_0.7fr_0.8fr_0.8fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
            Premium strength, conditioning, and recovery coaching for members who want a gym that feels as
            intentional as their goals.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-base font-black">Pages</h3>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href} className="text-sm text-[var(--muted)] transition hover:text-[var(--accent)]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base font-black">Hours</h3>
          <div className="mt-5 grid gap-3 text-sm">
            {openingHours.map((item) => (
              <div key={item.day}>
                <p className="font-bold text-[var(--text)]">{item.day}</p>
                <p className="text-[var(--muted)]">{item.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base font-black">Contact</h3>
          <div className="mt-5 grid gap-4 text-sm text-[var(--muted)]">
            <a className="flex gap-3 transition hover:text-[var(--accent)]" href={`tel:${contactMethods.phone}`}>
              <Phone className="mt-0.5 shrink-0" size={17} />
              <span>{contactMethods.phone}</span>
            </a>
            <a className="flex gap-3 transition hover:text-[var(--accent)]" href={`mailto:${contactMethods.email}`}>
              <Mail className="mt-0.5 shrink-0" size={17} />
              <span>{contactMethods.email}</span>
            </a>
            <p className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0" size={17} />
              <span>{contactMethods.address}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--line)] py-5">
        <div className="container-page flex flex-col gap-2 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 Titan Fitness Studio. All rights reserved.</p>
          <p>Built for performance, recovery, and consistency.</p>
        </div>
      </div>
    </footer>
  );
}
