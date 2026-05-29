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

export default function Membership() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg)]">
        <div className="absolute inset-0 image-vignette">
          <img src={imageUrls.strength} alt="Membership training session" className="h-full w-full object-cover" />
        </div>
        <div className="container-page relative z-10 flex min-h-[520px] items-end py-16">
          <Reveal className="max-w-4xl">
            <p className="mb-4 text-sm font-black uppercase text-[var(--accent)]">Membership plans</p>
            <h1 className="text-4xl font-bold uppercase leading-none text-white sm:text-7xl">Choose your training lane.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Start with open gym access, step into unlimited classes, or go all-in with personal coaching and recovery
              support.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Simple pricing"
            title="Plans for every level of commitment."
            text="All plans include a clean premium facility, coach support, and a training environment built for consistency."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <Reveal key={plan.name}>
                <PlanCard plan={plan} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <SectionHeader
            eyebrow="Membership perks"
            title="Premium details are standard here."
            text="Titan is designed to remove the friction around training so you can show up, work hard, recover well, and come back ready."
          />
          <Reveal className="glass-panel rounded-lg p-6 sm:p-8">
            <div className="grid gap-4">
              {membershipPerks.map((perk) => (
                <div key={perk} className="flex gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4">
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
