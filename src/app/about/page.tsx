'use client'

import { useEffect } from 'react'
import Link from 'next/link'

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.scroll-animate').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const credentials = [
  {
    label: "Master's Degree",
    sub: 'Wellness Management',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L1 9l11 6 9-4.91V17M5 13.18v4L12 21l7-3.82v-4" stroke="#3B9ECC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Ironman Certified',
    sub: 'Head Coach',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#3B9ECC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'ACE Certified',
    sub: 'Personal Trainer',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M18 8h1a4 4 0 010 8h-1M6 8H5a4 4 0 000 8h1M8 6v12M16 6v12M8 12h8" stroke="#3B9ECC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'TRX & Insanity',
    sub: 'Certified Trainer',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 22V12M12 12L5 7M12 12l7-5M5 7V3M19 7V3M5 7l7 5M19 7l-7 5" stroke="#3B9ECC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const raceResume = [
  { stat: '21×', label: 'Ironman Finisher' },
  { stat: '10×', label: 'Kona World Championship' },
  { stat: '1st', label: '2008 Kona Amateur Champion' },
  { stat: '100mi', label: 'Run Rabbit Run Ultramarathon' },
]

const pillars = [
  {
    num: '01',
    title: 'Individualization over templates',
    body: 'Every athlete gets a plan built from scratch. Your body, your schedule, your race, your goals — none of it should come from a spreadsheet someone else made.',
  },
  {
    num: '02',
    title: 'Data-informed, athlete-led',
    body: "Numbers matter, but so does feel. Wendy reads your logs, your feedback, and your energy. Science guides the structure; you guide the direction.",
  },
  {
    num: '03',
    title: 'Sustainable progress, not burnout',
    body: "Wendy learned this the hard way. Overtraining nearly ended her career in the late 90s. Every plan she builds is designed to keep you healthy enough to race — and love it.",
  },
]

const timeline = [
  { year: '1997', event: 'Completed first Ironman' },
  { year: '2000', event: 'Founded T2 Coaching, LLC' },
  { year: '2001', event: 'Started T2 Indoor Triathlon Series' },
  { year: '2008', event: 'Won Kona World Championship (Amateur Overall)' },
  { year: '2009', event: 'Race Director, Pelican Fest Triathlon' },
  { year: '2011', event: 'Finished Run Rabbit Run 100-mile ultra' },
  { year: '2015', event: '10× Kona World Championship finisher' },
  { year: '2021', event: 'Georgia Death Race & multiple ultras' },
  { year: 'Today', event: '25+ years coaching, 520+ athletes coached' },
]

export default function AboutPage() {
  useScrollAnimation()

  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-24 bg-midnight overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 0% 100%, rgba(59,158,204,0.12) 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 100% 0%, rgba(26,107,153,0.16) 0%, transparent 55%), #0F1C2E' }} />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }}
          aria-hidden="true"
        />
        <div className="container-xl relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7 scroll-animate">
              <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">About Wendy Mader</span>
            </div>
            <h1
              className="font-display font-bold text-white scroll-animate scroll-animate-delay-1"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
            >
              Athlete.<br />
              Coach.<br />
              <span className="text-brand-primary">Strategist.</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed mt-8 max-w-xl scroll-animate scroll-animate-delay-2">
              21-time Ironman finisher. 2008 Kona Amateur Champion. 25 years coaching triathletes to their best races.
              The person on the other end of your training plan has been exactly where you are.
            </p>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[45%_55%] gap-16 items-start">
            {/* Photo + race resume */}
            <div className="scroll-animate">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-brand-dark to-midnight max-w-sm mx-auto lg:mx-0">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/15">
                  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                    <circle cx="28" cy="21" r="10" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 49c0-11.046 8.954-20 20-20s20 8.954 20 20" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span className="text-xs font-body">wendy-race.jpg</span>
                </div>
              </div>

              {/* Race resume */}
              <div className="grid grid-cols-2 gap-3 mt-5">
                {raceResume.map((item) => (
                  <div key={item.label} className="card p-5 text-center">
                    <div
                      className="font-display font-bold text-brand-primary leading-none mb-1.5"
                      style={{ fontSize: '2rem', letterSpacing: '-0.03em' }}
                    >
                      {item.stat}
                    </div>
                    <div className="text-slate-text text-xs leading-snug uppercase tracking-wide font-semibold">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div>
              <span className="section-label scroll-animate">Wendy's Story</span>
              <h2 className="section-title mt-3 mb-8 scroll-animate scroll-animate-delay-1">
                Why I Started T2 Coaching
              </h2>

              <div className="space-y-5 text-slate-text leading-relaxed scroll-animate scroll-animate-delay-2">
                <p>
                  I grew up as a competitive swimmer in Colorado — the kind of athlete who thrives in structured,
                  demanding environments. When a relay partner dropped out of a local triathlon in the early 90s,
                  I decided on a whim that I could do the whole thing myself. I was right. I was also hooked.
                </p>
                <p>
                  In 1997 I completed my first Ironman. I was obsessed. Training became consuming. Within a year,
                  I was barely able to walk without losing my breath. Classic overtraining syndrome — and the kind of
                  mistake that ends careers. It almost ended mine.
                </p>
                <p>
                  Recovery took longer than I want to admit. But it taught me something no textbook can: what it
                  actually feels like to destroy your body chasing a goal, and how to rebuild intelligently. I applied
                  that knowledge to my own training, made it back to the start line, and in 2008 won the Overall Amateur
                  title at the Kona World Championship.
                </p>
                <p>
                  That win wasn't about my genetics. It was about finally training with structure, intention, and a
                  genuine understanding of recovery. I started T2 Coaching because I didn't want another athlete to
                  learn those lessons the hard way.
                </p>
                <p>
                  Twenty-five years later, I've coached more than 520 athletes across Sprint, Olympic, 70.3, and full
                  Ironman distances. I still race — ultras, triathlons, whatever challenges me — because I believe a
                  great coach never stops being an athlete.
                </p>
              </div>

              <blockquote className="border-l-2 border-brand-primary pl-7 my-10 scroll-animate scroll-animate-delay-3">
                <p className="font-display font-bold text-midnight text-2xl leading-tight" style={{ letterSpacing: '-0.02em' }}>
                  "I don't coach athletes to finish races. I coach them to become the athlete they know they can be."
                </p>
                <footer className="text-slate-text text-sm mt-3">— Wendy Mader</footer>
              </blockquote>

              <Link href="/book" className="btn-primary scroll-animate scroll-animate-delay-4">
                Work with Wendy
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="grid md:grid-cols-[40%_60%] gap-12 items-center">
            <div className="scroll-animate">
              <span className="section-label">Qualifications</span>
              <h2 className="section-title mt-3">The credentials<br />behind the coaching</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {credentials.map((cred, i) => (
                <div key={cred.label} className={`scroll-animate scroll-animate-delay-${i + 1} card p-6 flex items-start gap-4`}>
                  <div className="w-11 h-11 rounded-xl bg-brand-mist flex items-center justify-center flex-shrink-0">
                    {cred.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-midnight text-base mb-0.5">{cred.label}</h3>
                    <p className="text-slate-text text-sm">{cred.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COACHING PHILOSOPHY */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="text-center mb-14 scroll-animate">
            <span className="section-label">How I Coach</span>
            <h2 className="section-title mt-3">Three principles.<br />Zero compromise.</h2>
          </div>

          <div className="max-w-3xl mx-auto border-t border-[#E2EBF0]">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.num}
                className={`scroll-animate scroll-animate-delay-${i + 1} flex gap-8 py-10 border-b border-[#E2EBF0] group`}
              >
                <span
                  className="font-display font-bold text-brand-primary leading-none flex-shrink-0 w-12 pt-1"
                  style={{ fontSize: '2rem', letterSpacing: '-0.03em', opacity: 0.35 }}
                  aria-hidden="true"
                >
                  {pillar.num}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-midnight text-xl mb-3 group-hover:text-brand-primary transition-colors duration-200">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-text leading-relaxed">{pillar.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER TIMELINE */}
      <section className="section-padding bg-midnight">
        <div className="container-xl">
          <div className="grid md:grid-cols-[40%_60%] gap-16 items-start">
            <div className="md:sticky md:top-32">
              <span className="section-label scroll-animate">Career Timeline</span>
              <h2 className="section-title-white mt-3 scroll-animate scroll-animate-delay-1">
                25 years on the road, in the water, on the course.
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-[52px] top-0 bottom-0 w-px bg-white/10" aria-hidden="true" />
              <div className="flex flex-col">
                {timeline.map((item, i) => (
                  <div
                    key={item.year}
                    className={`scroll-animate scroll-animate-delay-${Math.min(i + 1, 4)} flex gap-5 items-start pb-8`}
                  >
                    <div className="flex-shrink-0 w-12 text-right pt-0.5">
                      <span className="font-heading font-bold text-brand-primary text-xs uppercase tracking-wide">{item.year}</span>
                    </div>
                    <div className="relative flex-shrink-0 flex items-start justify-center w-3 pt-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-primary relative z-10" style={{ boxShadow: '0 0 0 3px rgba(59,158,204,0.2)' }} />
                    </div>
                    <p className="text-white/70 font-heading font-medium text-sm leading-snug pt-0.5">{item.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="section-title mb-4 scroll-animate">
              Ready to train with someone<br />who's been there?
            </h2>
            <p className="section-subtitle mb-10 scroll-animate scroll-animate-delay-1">
              Book a free 30-minute call with Wendy. No pitch, no pressure — just an honest conversation about your goals.
            </p>
            <Link href="/book" className="btn-primary text-base px-10 py-4 scroll-animate scroll-animate-delay-2">
              Book Your Free Discovery Call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
