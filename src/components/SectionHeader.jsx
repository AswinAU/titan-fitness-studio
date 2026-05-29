import Reveal from './Reveal.jsx';

export default function SectionHeader({ eyebrow, title, text, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';

  return (
    <Reveal className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? <p className="mb-3 text-sm font-black uppercase text-[var(--accent)]">{eyebrow}</p> : null}
      <h2 className="text-4xl font-bold uppercase leading-tight text-[var(--text)] sm:text-5xl">{title}</h2>
      {text ? <p className="mt-5 text-base leading-8 text-[var(--muted)] sm:text-lg">{text}</p> : null}
    </Reveal>
  );
}
