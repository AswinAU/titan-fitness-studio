import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, BadgeCheck, Star } from 'lucide-react';
import CTAButton from '../components/CTAButton.jsx';
import ExperienceSelector from '../components/ExperienceSelector.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import StatCounter from '../components/StatCounter.jsx';
import TestimonialCarousel from '../components/TestimonialCarousel.jsx';
import { featureBadges, highlights, imageUrls, plans, stats, studioMoments, whyChoose } from '../data/siteData.js';
import useCountUp from '../hooks/useCountUp.js';

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

const updatePointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
  event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
};

function HeroStat({ value, suffix, label, index }) {
  const ref = useRef(null);
  const count = useCountUp(ref, value, 1350 + index * 120);

  return (
    <motion.div
      ref={ref}
      variants={heroItem}
      onPointerMove={updatePointer}
      className="interactive-spotlight rounded-lg border border-white/20 bg-black/30 p-4 backdrop-blur-xl transition duration-500 hover:border-[var(--accent)] hover:bg-black/40 sm:p-5"
    >
      <p className="display-font text-3xl font-bold leading-none text-white sm:text-4xl">
        {count}
        {suffix}
      </p>
      <p className="mt-2 break-words text-[0.68rem] font-black uppercase leading-5 text-white/60 sm:text-xs">{label}</p>
    </motion.div>
  );
}

export default function Home() {
  const featuredPlan = plans.find((plan) => plan.recommended);
  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 700], [0, 80]);
  const heroImageScale = useTransform(scrollY, [0, 700], [1.04, 1.13]);

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-[#050505]">
        <motion.div className="absolute inset-0 will-change-transform" style={{ y: heroImageY, scale: heroImageScale }}>
          <motion.img
            src={imageUrls.hero}
            alt="Athlete training at Titan Fitness Studio"
            className="h-full w-full object-cover object-[62%_center] opacity-90 sm:object-center"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.02 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.62)_42%,rgba(0,0,0,0.22)_70%,rgba(0,0,0,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.34)_0%,rgba(0,0,0,0.08)_35%,rgba(0,0,0,0.84)_100%)]" />
        <div className="absolute inset-0 bg-steel-grid bg-[length:70px_70px] opacity-[0.14]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,240,198,0.12),transparent)]" />
        <motion.div
          aria-hidden="true"
          className="absolute left-0 top-28 h-px w-2/3 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40"
          animate={{ x: [-80, 80, -80], opacity: [0.18, 0.46, 0.18] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute bottom-24 right-0 h-px w-1/2 bg-gradient-to-l from-transparent via-[var(--accent-3)] to-transparent opacity-35"
          animate={{ x: [70, -60, 70], opacity: [0.16, 0.42, 0.16] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container-page relative z-10 flex min-h-[calc(100svh-5rem)] items-center py-10 sm:py-14 lg:py-20">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="grid w-full min-w-0 gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(340px,0.42fr)] lg:items-end"
          >
            <div className="min-w-0">
              <motion.div variants={heroItem} className="mb-5 flex flex-wrap gap-2">
                {featureBadges.slice(0, 4).map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-2 text-[0.68rem] font-black uppercase text-white/80 backdrop-blur-md sm:px-4 sm:text-xs"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>
              <motion.p variants={heroItem} className="premium-kicker mb-4">
                Luxury performance club
              </motion.p>
              <motion.h1
                variants={heroItem}
                className="max-w-5xl text-5xl font-bold uppercase leading-[0.9] text-white sm:text-7xl lg:text-8xl xl:text-9xl"
              >
                <span className="block">Titan</span>
                <span className="block">Fitness</span>
                <span className="block text-white/90">Studio</span>
              </motion.h1>
              <motion.p
                variants={heroItem}
                className="mt-6 max-w-full text-base font-semibold leading-8 text-white/75 sm:max-w-[34rem] sm:text-xl"
              >
                Elite coaching, immersive training floors, and recovery-minded programming for members who expect more
                from every session.
              </motion.p>
              <motion.div variants={heroItem} className="mt-8 flex max-w-full flex-col gap-3 sm:max-w-none sm:flex-row">
                <CTAButton to="/contact" className="w-full sm:w-auto">
                  Join Now
                </CTAButton>
                <CTAButton to="/membership" variant="secondary" className="w-full sm:w-auto">
                  View Plans
                </CTAButton>
              </motion.div>
              <div className="mt-9 grid max-w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3 sm:max-w-3xl sm:grid-cols-[repeat(4,minmax(0,1fr))]">
                {stats.map((stat, index) => (
                  <HeroStat key={stat.label} {...stat} index={index} />
                ))}
              </div>
            </div>

            <motion.div
              variants={heroItem}
              onPointerMove={updatePointer}
              className="luxury-surface interactive-spotlight hidden rounded-lg p-5 text-white lg:block"
            >
              <div className="media-sheen overflow-hidden rounded-lg border border-white/20">
                <motion.img
                  src={imageUrls.strength}
                  alt="Titan strength training session"
                  className="aspect-[4/3] w-full object-cover"
                  animate={{ scale: [1.02, 1.08, 1.02] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase text-[var(--accent)]">Now training</p>
                  <p className="mt-1 text-xl font-black uppercase">Strength Lab</p>
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-black uppercase text-white/70">
                  05:30 AM
                </span>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] via-white to-[var(--accent-3)]"
                  initial={{ width: '18%' }}
                  animate={{ width: ['18%', '82%', '18%'] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
        <motion.a
          href="#highlights"
          aria-label="Scroll to highlights"
          className="absolute bottom-5 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:border-[var(--accent)] sm:flex"
          animate={{ y: [0, 8, 0], opacity: [0.68, 1, 0.68] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} />
        </motion.a>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page">
          <SectionHeader
            eyebrow="Signature experiences"
            title="A club that reacts to your training mood."
            text="Premium fitness is more than nicer finishes. It is the feeling that every session has been shaped for your goals, your pace, and your recovery."
          />
          <div className="mt-12">
            <ExperienceSelector />
          </div>
        </div>
      </section>

      <section id="highlights" className="section-pad bg-[var(--bg)]">
        <div className="container-page">
          <SectionHeader
            eyebrow="Inside Titan"
            title="Training spaces built for intensity."
            text="Every zone is designed for focused work, fluid movement, and the kind of atmosphere that makes consistency easier."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                  className="luxury-surface interactive-spotlight group rounded-lg p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--accent)] text-black transition duration-500 group-hover:scale-105">
                    <Icon size={28} />
                  </div>
                  <h3 className="mt-7 text-2xl font-black text-[var(--text)]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal className="group relative overflow-hidden rounded-lg">
            <div className="media-sheen">
              <img src={imageUrls.trainingFloor} alt="Titan training floor" className="aspect-[4/5] h-full w-full object-cover lg:aspect-[5/6]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/20 bg-black/40 p-5 text-white backdrop-blur-md">
              <div className="flex items-center gap-3">
                <BadgeCheck className="text-[var(--accent)]" size={24} />
                <p className="font-black">Coach-led assessments every month</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeader
              eyebrow="Why choose us"
              title="Premium coaching without the ego."
              text="Titan gives you the structure of private coaching, the energy of a class, and the flexibility of a modern studio."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {whyChoose.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.07}
                    className="luxury-surface interactive-spotlight rounded-lg p-5"
                  >
                    <Icon className="text-[var(--accent)]" size={28} />
                    <h3 className="mt-5 text-xl font-black text-[var(--text)]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Premium rituals"
            title="Every detail has a job."
            text="The experience is designed around momentum: arrive smoothly, train with clarity, recover with intent, and leave already booked for the next win."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {studioMoments.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.08}
                  className="luxury-surface interactive-spotlight rounded-lg p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--accent)]">
                      <Icon size={24} />
                    </div>
                    <div className="text-right">
                      <p className="display-font text-4xl font-bold text-[var(--text)]">{item.metric}</p>
                      <p className="mt-1 text-xs font-black uppercase text-[var(--muted)]">{item.label}</p>
                    </div>
                  </div>
                  <h3 className="mt-7 text-2xl font-black text-[var(--text)]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page">
          <div className="grid gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <SectionHeader
            eyebrow="Member stories"
            title="Real progress, visible momentum."
            text="The studio is built for people who want demanding sessions, sharper habits, and coaching that respects the rest of their life."
          />
          <Reveal>
            <TestimonialCarousel />
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page">
          <Reveal className="luxury-surface rounded-lg">
            <div className="grid lg:grid-cols-[1fr_0.9fr]">
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex items-center gap-3">
                  <Star className="text-[var(--accent)]" size={24} fill="currentColor" />
                  <p className="text-sm font-black uppercase text-[var(--accent)]">Featured membership</p>
                </div>
                <h2 className="mt-5 text-4xl font-bold uppercase text-[var(--text)] sm:text-5xl">{featuredPlan.name} Plan</h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">{featuredPlan.description}</p>
                <div className="mt-7 flex items-end gap-2">
                  <span className="display-font text-7xl font-bold text-[var(--text)]">{featuredPlan.price}</span>
                  <span className="pb-3 font-bold text-[var(--muted)]">{featuredPlan.cadence}</span>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <CTAButton to="/membership">Compare Plans</CTAButton>
                  <CTAButton to="/contact" variant="secondary">
                    Talk to a Coach
                  </CTAButton>
                </div>
              </div>
              <div className="min-h-80">
                <img src={imageUrls.strength} alt="Athlete lifting weights" className="h-full w-full object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
