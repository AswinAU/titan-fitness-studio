import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import CTAButton from '../components/CTAButton.jsx';
import PlanCard from '../components/PlanCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { imageUrls, plans } from '../data/siteData.js';

const membershipPerks = [
  'Cancel or pause monthly with no long-term lock-in',
  'Complimentary onboarding movement screen',
  'Access to Titan member app and class booking',
  'Clean towels, lockers, and recovery essentials',
];

const pricingGrid = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const pricingItem = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Membership() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg)]">
        <div className="absolute inset-0 image-vignette">
          <img src={imageUrls.strength} alt="Membership training session" className="h-full w-full object-cover" />
        </div>
        <div className="container-page relative z-10 flex min-h-[520px] items-end py-16">
          <Reveal className="max-w-4xl">
            <p className="premium-kicker mb-4">Membership plans</p>
            <h1 className="text-4xl font-bold uppercase leading-none text-white sm:text-7xl">Choose your training lane.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Start with open gym access, step into unlimited classes, or go all-in with personal coaching and recovery
              support.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-[var(--bg)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40" />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-16 h-64 w-2/3 rotate-[-12deg] bg-[linear-gradient(90deg,transparent,rgba(231,255,70,0.08),transparent)] blur-2xl"
          animate={{ x: [40, -30, 40], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="container-page relative">
          <SectionHeader
            align="center"
            eyebrow="Simple pricing"
            title="Plans for every level of commitment."
            text="All plans include a clean premium facility, coach support, and a training environment built for consistency."
          />
          <motion.div
            variants={pricingGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.22 }}
            className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {plans.map((plan) => (
              <motion.div key={plan.name} variants={pricingItem} className={plan.recommended ? 'lg:-mt-5' : ''}>
                <PlanCard plan={plan} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <SectionHeader
            eyebrow="Membership perks"
            title="Premium details are standard here."
            text="Titan is designed to remove the friction around training so you can show up, work hard, recover well, and come back ready."
          />
          <Reveal className="luxury-surface rounded-lg p-6 sm:p-8">
            <div className="grid gap-4">
              {membershipPerks.map((perk) => (
                <div key={perk} className="flex gap-3 rounded-lg border border-[var(--line)] bg-white/[0.035] p-4 transition duration-300 hover:border-[var(--accent)]">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={21} />
                  <p className="text-sm font-bold leading-6 text-[var(--text)]">{perk}</p>
                </div>
              ))}
            </div>
            <CTAButton to="/contact" className="mt-8 w-full">
              Book a Studio Tour
            </CTAButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
