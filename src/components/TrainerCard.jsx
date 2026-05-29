import { Facebook, Instagram, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
];

export default function TrainerCard({ trainer }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      className="group overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={trainer.image}
          alt={trainer.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/12 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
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
