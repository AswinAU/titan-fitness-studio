import { Facebook, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

const updatePointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
  event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
};

export default function TrainerCard({ trainer }) {
  return (
    <motion.article
      onPointerMove={updatePointer}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      className="luxury-surface interactive-spotlight group rounded-lg"
    >
      <div className="media-sheen relative aspect-[4/5] overflow-hidden">
        <img
          src={trainer.image}
          alt={trainer.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/14 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex translate-y-2 gap-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={`${trainer.name} on ${social.label}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm font-black uppercase text-[var(--accent)]">{trainer.specialty}</p>
        <h3 className="mt-2 text-2xl font-black text-[var(--text)]">{trainer.name}</h3>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{trainer.bio}</p>
      </div>
    </motion.article>
  );
}
