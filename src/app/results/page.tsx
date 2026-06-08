'use client'

import { useEffect, useState } from 'react'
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

type FilterKey = 'all' | 'sprint' | 'olympic' | '70.3' | 'ironman'

const testimonials = [
  { name: 'Payson L.', location: 'Colorado', distance: 'ironman', distanceLabel: 'Ironman', initials: 'PL', years: '12 years with Wendy', result: '3 Ironman finishes', quote: "I met Wendy 12 years ago when my husband found her for me as I was struggling with my training. She completely changed how I approach the sport. Three Ironman finishes later, I still can't imagine training without her. She knows when to push and when to pull back — and that balance is everything.", featured: true },
  { name: 'Tahsin K.', location: 'Georgia', distance: 'ironman', distanceLabel: 'Ironman 70.3', initials: 'TK', years: '2 years with Wendy', result: '2024 Kona Qualifier', quote: "Qualifying for Kona was a dream I had since I started triathlons. Wendy built the plan that made it a reality — not just in training volume but in race-day strategy. I knew exactly where to push and where to conserve. That's coaching.", featured: true },
  { name: 'Jay M.', location: 'Tennessee', distance: '70.3', distanceLabel: 'Half Ironman', initials: 'JM', years: '3 years with Wendy', result: 'PR by 41 minutes', quote: "I found Wendy through a Google search for 'Ironman Certified Coach' and it was the best search I ever made. My 70.3 PR dropped by 41 minutes in a single season. The weekly adjustments she makes based on my logs are what makes the difference.", featured: false },
  { name: 'Olivia B.', location: 'Ohio', distance: 'olympic', distanceLabel: 'Olympic Distance', initials: 'OB', years: '18 months with Wendy', result: 'First podium finish', quote: "I'm a nurse working 12-hour shifts, so my schedule is anything but predictable. Wendy built a plan that worked around my life — not the other way around. First podium finish at an Olympic distance this spring. I cried at the finish line.", featured: false },
  { name: 'Daniel B.', location: 'North Carolina', distance: 'sprint', distanceLabel: 'Sprint Triathlon', initials: 'DB', years: '8 months with Wendy', result: 'First triathlon complete', quote: "I came to Wendy as a runner who had never swum laps or ridden a road bike competitively. She built a foundation plan that had me doing my first sprint triathlon 8 months later. The progression was patient and it worked.", featured: false },
  { name: 'Rachel S.', location: 'Florida', distance: '70.3', distanceLabel: 'Half Ironman', initials: 'RS', years: '2 years with Wendy', result: 'Finished 70.3 after injury setback', quote: "I had a stress fracture eight weeks before my A-race. Most coaches would have told me to withdraw. Wendy restructured everything — worked on swim and bike while I recovered — and got me to the start line. I finished. That's Wendy.", featured: false },
  { name: 'Marcus T.', location: 'Texas', distance: 'ironman', distanceLabel: 'Full Ironman', initials: 'MT', years: '4 years with Wendy', result: 'Sub-11 hour Ironman', quote: "Breaking 11 hours was my white whale for two seasons. Wendy identified that my run was the limiter — not what I expected — and restructured my training to address it. Sub-11 at IMTX. Done.", featured: false },
  { name: 'Joanne F.', location: 'Georgia', distance: 'olympic', distanceLabel: 'Olympic Distance', initials: 'JF', years: '1 year with Wendy', result: 'Dropped 18 min off 10K split', quote: "Wendy helped me not just with training but with understanding the data from my watch. I had all this data and no idea what to do with it. Now I race with intention and my run split dropped 18 minutes. Night and day.", featured: false },
  { name: 'Chris P.', location: 'California', distance: 'sprint', distanceLabel: 'Sprint → Olympic', initials: 'CP', years: '1.5 years with Wendy', result: 'Progressed from sprint to Olympic', quote: "I started with the Foundation plan for a sprint and fell in love with the sport. Wendy's coaching gave me the confidence to step up to Olympic distance the following year. She scales the relationship as your ambitions grow.", featured: false },
]

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Athletes' },
  { key: 'sprint', label: 'Sprint' },
  { key: 'olympic', label: 'Olympic' },
  { key: '70.3', label: '70.3' },
  { key: 'ironman', label: 'Ironman' },
]

const caseStudies = [
  {
    athlete: 'Tahsin K.',
    goal: 'Qualify for Kona World Championship',
    challenge: 'Strong swimmer, struggling on the run. Inconsistent training due to work travel.',
    approach: 'Wendy built a travel-adaptive plan that maximized hotel gym sessions and shifted long runs to weekends. Race strategy focused on conservative bike pacing to save legs for a strong run.',
    outcome: 'Qualified for 2024 Kona in his age group. Run split improved by 26 minutes over the prior year.',
    time: '2 seasons',
    initials: 'TK',
  },
  {
    athlete: 'Rachel S.',
    goal: 'Complete her first 70.3',
    challenge: 'Stress fracture in the right foot 8 weeks before race day.',
    approach: 'Immediate pivot to swim-heavy training with stationary bike to maintain fitness. Injury-specific run return protocol in weeks 5–8. Conservative race day pacing plan built for completion.',
    outcome: 'Crossed the finish line. First 70.3 complete despite an 8-week injury setback.',
    time: '16-week cycle',
    initials: 'RS',
  },
]

const distanceBadgeColors: Record<string, string> = {
  sprint: 'bg-green-50 text-endurance',
  olympic: 'bg-amber-50 text-accent',
  '70.3': 'bg-brand-mist text-brand-primary',
  ironman: 'bg-midnight text-white',
}

export default function ResultsPage() {
  useScrollAnimation()
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const filtered = activeFilter === 'all' ? testimonials : testimonials.filter((t) => t.distance === activeFilter)

  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-24 bg-midnight overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 100%, rgba(59,158,204,0.12) 0%, transparent 55%), #0F1C2E' }} />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }} aria-hidden="true" />
        <div className="container-xl relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-7 scroll-animate">
              <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">Athlete Results</span>
            </div>
            <h1
              className="font-display font-bold text-white scroll-animate scroll-animate-delay-1"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
            >
              Athletes Who Did<br />the Work.{' '}
              <span className="text-brand-primary">Results<br />That Show It.</span>
            </h1>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden mt-14 scroll-animate scroll-animate-delay-2">
            {[
              { value: '520+', label: 'Athletes Coached' },
              { value: '25+', label: 'Years Coaching' },
              { value: '4.9★', label: 'Average Rating' },
              { value: '100%', label: 'Custom Plans' },
            ].map((stat) => (
              <div key={stat.label} className="bg-midnight/80 px-8 py-8 text-center">
                <div className="font-display font-bold text-brand-primary leading-none mb-2" style={{ fontSize: '2rem', letterSpacing: '-0.035em' }}>{stat.value}</div>
                <div className="text-white/40 text-xs uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="grid md:grid-cols-[35%_65%] gap-12 items-end mb-14 scroll-animate">
            <div>
              <span className="section-label">Featured Case Studies</span>
              <h2 className="section-title mt-3">The full story<br />behind the result.</h2>
            </div>
            <p className="section-subtitle">
              Not just what happened at the finish line — but why, and how we got there.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {caseStudies.map((cs, i) => (
              <div key={cs.athlete} className={`scroll-animate scroll-animate-delay-${i + 1} grid lg:grid-cols-5 rounded-2xl overflow-hidden border border-[#E2EBF0]`}>
                {/* Dark sidebar */}
                <div className="lg:col-span-2 bg-midnight p-8 flex flex-col justify-between">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-brand-primary/15 border border-brand-primary/30 flex items-center justify-center mb-6">
                      <span className="text-brand-primary font-display font-bold text-xl">{cs.initials}</span>
                    </div>
                    <h3 className="font-display font-bold text-white mb-1" style={{ fontSize: '1.75rem', letterSpacing: '-0.03em' }}>{cs.athlete}</h3>
                    <p className="text-brand-primary font-semibold text-sm mb-6">{cs.goal}</p>
                    <div className="inline-flex items-center gap-2 bg-white/8 rounded-full px-4 py-2">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <circle cx="7" cy="7" r="5.5" stroke="#3B9ECC" strokeWidth="1.3" />
                        <path d="M7 4.5v3l2 1" stroke="#3B9ECC" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                      <span className="text-white/60 text-xs">{cs.time}</span>
                    </div>
                  </div>
                  <div className="mt-8 pt-8 border-t border-white/10">
                    <p className="text-white/35 text-[10px] font-bold uppercase tracking-[0.14em] mb-2">Outcome</p>
                    <p className="text-white font-heading font-semibold leading-snug">{cs.outcome}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-3 p-8 bg-white border-l border-[#E2EBF0]">
                  <div className="flex flex-col gap-7">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-text/60 mb-2">The Challenge</p>
                      <p className="text-midnight leading-relaxed">{cs.challenge}</p>
                    </div>
                    <div className="h-px bg-[#E2EBF0]" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-primary mb-2">The T2 Approach</p>
                      <p className="text-midnight leading-relaxed">{cs.approach}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10 scroll-animate">
            <div>
              <span className="section-label">Athlete Stories</span>
              <h2 className="section-title mt-3">Hear it from them.</h2>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10 scroll-animate">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeFilter === f.key
                    ? 'bg-midnight text-white'
                    : 'bg-white border border-[#E2EBF0] text-slate-text hover:border-brand-primary/50 hover:text-brand-primary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((t, i) => (
              <div key={t.name} className={`scroll-animate scroll-animate-delay-${Math.min(i + 1, 4)} card p-7 flex flex-col`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1" aria-label="5 stars">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} width="12" height="12" viewBox="0 0 14 14" fill="#E8A020" aria-hidden="true">
                        <path d="M7 1l1.67 3.4L12.5 5l-2.75 2.68.65 3.77L7 9.77l-3.4 1.68.65-3.77L1.5 5l3.83-.6L7 1z" />
                      </svg>
                    ))}
                  </div>
                  {t.result && (
                    <span className="text-endurance text-xs font-bold uppercase tracking-wide">{t.result}</span>
                  )}
                </div>

                <div className="font-display font-bold text-brand-primary/15 leading-none mb-1 select-none" style={{ fontSize: '3.5rem', lineHeight: '1', fontFamily: 'Georgia, serif' }} aria-hidden="true">"</div>
                <blockquote className="text-slate-text leading-relaxed flex-1 mb-6 text-sm -mt-4">{t.quote}</blockquote>

                <div className="flex items-center justify-between pt-4 border-t border-[#E2EBF0]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-light flex items-center justify-center flex-shrink-0">
                      <span className="text-brand-primary font-bold text-xs">{t.initials}</span>
                    </div>
                    <div>
                      <p className="font-heading font-bold text-midnight text-sm leading-none">{t.name}</p>
                      <p className="text-slate-text/60 text-xs mt-0.5">{t.location} · {t.years}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${distanceBadgeColors[t.distance]}`}>
                    {t.distanceLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-midnight py-28 md:py-36">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(59,158,204,0.1) 0%, transparent 60%)' }} aria-hidden="true" />
        <div className="container-xl relative z-10 text-center">
          <h2 className="font-display font-bold text-white mt-4 mb-6 scroll-animate" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
            Join the athletes who<br />made their transition.
          </h2>
          <p className="text-white/50 text-lg max-w-sm mx-auto mb-10 scroll-animate scroll-animate-delay-1">
            Book a free discovery call. Find out what T2 Coaching can do for your specific goals.
          </p>
          <Link href="/book" className="btn-ghost text-base px-10 py-4 scroll-animate scroll-animate-delay-2">
            Book Your Free Call
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
