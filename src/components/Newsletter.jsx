import { Send } from 'lucide-react';
import { useState } from 'react';
import CTAButton from './CTAButton.jsx';
import Reveal from './Reveal.jsx';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setEmail('');
    window.setTimeout(() => setSubmitted(false), 2600);
  };

  return (
    <Reveal className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-sm font-black uppercase text-[var(--accent)]">Titan weekly</p>
          <h2 className="mt-3 text-3xl font-bold uppercase text-[var(--text)] sm:text-4xl">
            Training insights that fit your week.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
            Get class drops, recovery tips, and strength-focused programming notes from the Titan coaching floor.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@example.com"
              className="min-h-12 flex-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-5 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
            />
            <CTAButton type="submit" icon={false} className="shrink-0">
              <Send size={18} />
              Subscribe
            </CTAButton>
          </div>
          {submitted ? (
            <p className="absolute -bottom-7 left-2 text-sm font-bold text-[var(--accent)]">You are on the list.</p>
          ) : null}
        </form>
      </div>
    </Reveal>
  );
}
