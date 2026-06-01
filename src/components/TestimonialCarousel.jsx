import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';
import { testimonials } from '../data/siteData.js';

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  const goTo = (direction) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div className="luxury-surface rounded-lg p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-black">
          <Quote size={22} />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="mt-8 min-h-[260px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={testimonial.name}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x > 70) goTo(-1);
              if (info.offset.x < -70) goTo(1);
            }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="cursor-grab active:cursor-grabbing"
          >
            <p className="text-2xl font-extrabold leading-snug text-[var(--text)] sm:text-3xl">"{testimonial.quote}"</p>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-16 w-16 rounded-full object-cover"
                loading="lazy"
              />
              <div>
                <p className="font-black text-[var(--text)]">{testimonial.name}</p>
                <p className="text-sm text-[var(--muted)]">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex gap-2">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              active === index ? 'w-10 bg-[var(--accent)]' : 'w-2.5 bg-[var(--surface-strong)]'
            }`}
            aria-label={`Show testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
