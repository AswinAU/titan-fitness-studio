import { Facebook, Instagram, Mail, MapPin, Phone, Send, Youtube } from 'lucide-react';
import { useState } from 'react';
import CTAButton from '../components/CTAButton.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { contactMethods, imageUrls, openingHours } from '../data/siteData.js';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [toast, setToast] = useState('');

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setToast('Message sent. A Titan coach will reply soon.');
    setForm({ name: '', email: '', message: '' });
    window.setTimeout(() => setToast(''), 3200);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg)]">
        <div className="absolute inset-0 image-vignette">
          <img src={imageUrls.contact} alt="Titan Fitness Studio cardio area" className="h-full w-full object-cover" />
        </div>
        <div className="container-page relative z-10 flex min-h-[500px] items-end py-16">
          <Reveal className="max-w-4xl">
            <p className="mb-4 text-sm font-black uppercase text-[var(--accent)]">Contact</p>
            <h1 className="text-4xl font-bold uppercase leading-none text-white sm:text-7xl">Step inside Titan.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Ask a question, book a tour, or tell us what kind of transformation you are training for next.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="glass-panel rounded-lg p-6 sm:p-8">
            <SectionHeader
              eyebrow="Send a message"
              title="Let's build your plan."
              text="Share your goals and availability. The team will help you choose the best starting point."
            />
            <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold text-[var(--text)]">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    className="min-h-12 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-4 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold text-[var(--text)]">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    className="min-h-12 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-4 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-bold text-[var(--text)]">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows="6"
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className="w-full resize-none rounded-lg border border-[var(--line)] bg-[var(--bg)] px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                  placeholder="Tell us about your goals"
                />
              </div>
              <CTAButton type="submit" className="w-full sm:w-auto" icon={false}>
                <Send size={18} />
                Send Message
              </CTAButton>
              {toast ? (
                <p className="rounded-lg border border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-4 py-3 text-sm font-bold text-[var(--accent)]">
                  {toast}
                </p>
              ) : null}
            </form>
          </Reveal>

          <div className="grid gap-5">
            <Reveal className="glass-panel rounded-lg p-6">
              <h2 className="text-2xl font-black text-[var(--text)]">Studio details</h2>
              <div className="mt-6 grid gap-4 text-sm text-[var(--muted)]">
                <a href={`tel:${contactMethods.phone}`} className="flex gap-3 transition hover:text-[var(--accent)]">
                  <Phone className="mt-0.5 shrink-0" size={18} />
                  <span>{contactMethods.phone}</span>
                </a>
                <a href={`mailto:${contactMethods.email}`} className="flex gap-3 transition hover:text-[var(--accent)]">
                  <Mail className="mt-0.5 shrink-0" size={18} />
                  <span>{contactMethods.email}</span>
                </a>
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 shrink-0" size={18} />
                  <span>{contactMethods.address}</span>
                </p>
              </div>
              <div className="mt-6 flex gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal className="glass-panel rounded-lg p-6">
              <h2 className="text-2xl font-black text-[var(--text)]">Opening hours</h2>
              <div className="mt-6 grid gap-3">
                {openingHours.map((item) => (
                  <div key={item.day} className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-3 last:border-none last:pb-0">
                    <span className="text-sm font-bold text-[var(--text)]">{item.day}</span>
                    <span className="text-right text-sm text-[var(--muted)]">{item.time}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-2)] pb-16 sm:pb-20 lg:pb-24">
        <div className="container-page">
          <Reveal className="overflow-hidden rounded-lg border border-[var(--line)]">
            <iframe
              title="Titan Fitness Studio map"
              src="https://www.google.com/maps?q=San%20Francisco%20gym&output=embed"
              className="h-[360px] w-full border-0 grayscale sm:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
