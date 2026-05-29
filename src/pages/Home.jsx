import { motion } from 'framer-motion';
import { ArrowDown, BadgeCheck, Play, Star } from 'lucide-react';
import CTAButton from '../components/CTAButton.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import StatCounter from '../components/StatCounter.jsx';
import TestimonialCarousel from '../components/TestimonialCarousel.jsx';
import { featureBadges, highlights, imageUrls, plans, stats, whyChoose } from '../data/siteData.js';

export default function Home() {
  const featuredPlan = plans.find((plan) => plan.recommended);

  return (
    <>
      <section className="relative min-h-[calc(100svh-6rem)] overflow-hidden">
        <div className="absolute inset-0 image-vignette">
          <img src={imageUrls.hero} alt="Athlete training at Titan Fitness Studio" className="h-full w-full object-cover" />
        </div>
        <div className="container-page relative z-10 flex min-h-[calc(100svh-6rem)] items-center py-14">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="min-w-0 flex-1 max-w-full sm:max-w-4xl"
          >
            <div className="mb-6 flex flex-wrap gap-2">
              {featureBadges.slice(0, 4).map((badge) => (
                <span key={badge} className="rounded-full border border-white/18 bg-black/30 px-4 py-2 text-xs font-black uppercase text-white backdrop-blur-md">
                  {badge}
                </span>
              ))}
            </div>
            <h1 className="max-w-full text-4xl font-bold uppercase leading-none text-white sm:text-7xl lg:text-8xl">
              <span className="block">Forge a body</span>
              <span className="block">that performs.</span>
            </h1>
            <p className="mt-6 max-w-[21rem] text-base font-semibold leading-8 text-white/80 sm:max-w-2xl sm:text-xl">
              Titan Fitness Studio blends elite coaching, immersive energy, and premium equipment for people ready to
              train with purpose.
            </p>
            <div className="mt-9 flex max-w-[22rem] flex-col gap-3 sm:max-w-none sm:flex-row">
              <CTAButton to="/membership" className="w-full sm:w-auto">
                Join Now
              </CTAButton>
              <CTAButton to="/about" variant="secondary" className="w-full sm:w-auto">
                <Play size={18} fill="currentColor" />
                Explore Studio
              </CTAButton>
            </div>
          </motion.div>
        </div>
        <a
          href="#highlights"
          aria-label="Scroll to highlights"
          className="absolute bottom-5 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:border-[var(--accent)] sm:flex"
        >
          <ArrowDown size={20} />
        </a>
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
                <Reveal key={item.title} delay={index * 0.08} className="glass-panel rounded-lg p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--accent)] text-black">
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
          <Reveal className="relative overflow-hidden rounded-lg">
            <img src={imageUrls.trainingFloor} alt="Titan training floor" className="aspect-[4/5] h-full w-full object-cover lg:aspect-[5/6]" />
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
                  <Reveal key={item.title} delay={index * 0.07} className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-5">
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
          <Reveal className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)]">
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
