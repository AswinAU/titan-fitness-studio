import CTAButton from '../components/CTAButton.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import TrainerCard from '../components/TrainerCard.jsx';
import { imageUrls, trainers } from '../data/siteData.js';

export default function Trainers() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg)]">
        <div className="absolute inset-0 image-vignette">
          <img src={imageUrls.boxing} alt="Titan coach leading boxing workout" className="h-full w-full object-cover" />
        </div>
        <div className="container-page relative z-10 flex min-h-[520px] items-end py-16">
          <Reveal className="max-w-4xl">
            <p className="mb-4 text-sm font-black uppercase text-[var(--accent)]">Coaching team</p>
            <h1 className="text-4xl font-bold uppercase leading-none text-white sm:text-7xl">Experts who raise the standard.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Our coaches bring strength science, conditioning strategy, movement quality, and real accountability to
              every session.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Meet the trainers"
            title="Personal attention, team energy."
            text="Each Titan coach has a distinct specialty, but every program shares the same goal: better performance you can feel."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer, index) => (
              <Reveal key={trainer.name} delay={index * 0.07}>
                <TrainerCard trainer={trainer} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page">
          <Reveal className="grid gap-8 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-[1fr_0.55fr] lg:items-center lg:p-10">
            <div>
              <p className="text-sm font-black uppercase text-[var(--accent)]">Coach matching</p>
              <h2 className="mt-3 text-4xl font-bold uppercase text-[var(--text)] sm:text-5xl">
                Find the coach that fits your goal.
              </h2>
              <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
                Book a free assessment and we will match you with the right training lane, class rhythm, and coach.
              </p>
            </div>
            <CTAButton to="/contact" className="w-full sm:w-auto lg:justify-self-end">
              Start Assessment
            </CTAButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
