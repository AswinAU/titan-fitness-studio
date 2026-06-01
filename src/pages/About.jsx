import { CheckCircle2 } from 'lucide-react';
import CTAButton from '../components/CTAButton.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { galleryImages, imageUrls, promisePoints, values } from '../data/siteData.js';

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg)]">
        <div className="absolute inset-0 image-vignette">
          <img src={imageUrls.about} alt="Titan Fitness Studio team training" className="h-full w-full object-cover" />
        </div>
        <div className="container-page relative z-10 flex min-h-[560px] items-end py-16">
          <Reveal className="max-w-4xl">
            <p className="premium-kicker mb-4">Our story</p>
            <h1 className="text-4xl font-bold uppercase leading-none text-white sm:text-7xl">Built for disciplined energy.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Titan Fitness Studio started as a coach-led strength room and grew into a performance community where
              training, recovery, and accountability work together.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeader
            eyebrow="The beginning"
            title="A studio with standards."
            text="We opened Titan for people who wanted more than rows of machines and random workouts. The first members came for coaching quality. They stayed because the environment made effort feel natural."
          />
          <Reveal className="grid gap-5 text-base leading-8 text-[var(--muted)]">
            <p>
              Our team blends strength training, athletic conditioning, mobility, and habit coaching into a studio
              experience that feels premium without feeling distant.
            </p>
            <p>
              Every program starts with a conversation. From there, we shape a routine that respects your schedule,
              fitness history, recovery needs, and ambition.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {promisePoints.map((point) => (
                <div key={point} className="flex items-center gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4 transition duration-300 hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]">
                  <CheckCircle2 className="shrink-0 text-[var(--accent)]" size={20} />
                  <span className="text-sm font-bold text-[var(--text)]">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page">
          <SectionHeader
            align="center"
            eyebrow="Mission and vision"
            title="Hard training, smarter recovery."
            text="We help members become stronger, more resilient, and more consistent through coaching that treats performance as a lifestyle."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.1} className="luxury-surface interactive-spotlight rounded-lg p-6 sm:p-8">
                  <Icon className="text-[var(--accent)]" size={32} />
                  <h3 className="mt-6 text-3xl font-black text-[var(--text)]">{item.title}</h3>
                  <p className="mt-4 leading-8 text-[var(--muted)]">{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg)]">
        <div className="container-page">
          <SectionHeader
            eyebrow="Atmosphere"
            title="Cinematic space. Practical flow."
            text="A focused training floor, open turf, boxing lanes, recovery areas, and a class schedule built for busy lives."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <Reveal
                key={image.alt}
                delay={index * 0.08}
                className={`group overflow-hidden rounded-lg border border-[var(--line)] ${index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="media-sheen">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-80 w-full object-cover transition duration-700 group-hover:scale-[1.015]"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--bg-2)]">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal className="group overflow-hidden rounded-lg">
            <div className="media-sheen">
              <img src={imageUrls.lifestyle} alt="Fitness lifestyle at Titan" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
            </div>
          </Reveal>
          <div>
            <SectionHeader
              eyebrow="Lifestyle"
              title="Results that carry outside the gym."
              text="The goal is not just a better workout. It is better energy, stronger habits, cleaner movement, and a body that can handle more of the life you want."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton to="/trainers">Meet Coaches</CTAButton>
              <CTAButton to="/contact" variant="secondary">
                Visit Studio
              </CTAButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
