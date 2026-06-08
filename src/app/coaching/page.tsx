'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const programs = [
  {
    id: 'foundation',
    name: 'Foundation',
    tagline: 'For athletes building their base',
    who: 'New to triathlon, returning after a break, or preparing for your first sprint or Olympic distance event.',
    description: 'A structured 12-week custom plan built around your specific race, schedule, and current fitness. Includes swim, bike, run, and strength components so you arrive at race day prepared — not just survived.',
    features: [
      'Custom 12-week training plan',
      'Swim, bike & run sessions all included',
      'Strength & mobility components',
      'Race-day pacing & strategy guide',
      'Email support throughout the plan',
      'One plan revision mid-cycle',
      'Post-race debrief document',
    ],
    notIncluded: ['Weekly coach check-in calls', 'Ongoing plan adjustments', 'Private technique sessions'],
    price: 'Starting at $299',
    priceNote: 'One-time payment',
    cta: 'Get Your Plan',
    featured: false,
  },
  {
    id: 'performance',
    name: 'Performance',
    tagline: 'For athletes chasing a time goal',
    who: 'Athletes training for 70.3, full Ironman, or targeting a significant PR at any distance.',
    description: 'Ongoing monthly coaching with weekly plan adjustments, direct access to Wendy, and comprehensive race preparation from training block through taper. This is how serious triathletes train.',
    features: [
      'Fully individualized monthly training plan',
      'Weekly plan adjustments based on your logs',
      'Training log analysis & feedback',
      'Pacing, nutrition & race strategy',
      'Unlimited direct messaging with Wendy',
      'Monthly video or phone check-in',
      'Pre-race consultation (race week)',
      'Post-race debrief & next-cycle planning',
    ],
    notIncluded: ['Private in-person technique sessions', 'Race-day remote coaching'],
    price: 'Starting at $199/mo',
    priceNote: 'Monthly, cancel anytime',
    cta: 'Apply Now',
    featured: true,
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'For athletes at the sharp end',
    who: 'Competitive age groupers pursuing podium finishes, Kona qualification, or peak performance in any triathlon or multisport event.',
    description: 'Everything in Performance, plus monthly private technique sessions, video analysis, and priority access to Wendy. This is the full coaching relationship — for athletes committed to getting every edge.',
    features: [
      'Everything in Performance',
      'Monthly private lesson (swim, bike, or run)',
      'Video analysis with technique drills',
      'Priority response time from Wendy',
      'Race-day remote coaching (selected races)',
      'Annual periodization & season planning',
      'Strength & conditioning integration',
      'Lifestyle & recovery consulting',
    ],
    notIncluded: [],
    price: 'Starting at $349/mo',
    priceNote: 'Monthly, cancel anytime',
    cta: 'Apply Now',
    featured: false,
  },
]

const included = [
  { label: 'Personalized Plan', body: 'Built for you, not for a generic athlete profile.' },
  { label: 'Training Log Analysis', body: 'Wendy reads your logs and adjusts accordingly.' },
  { label: 'Race Strategy', body: 'Pacing, nutrition, and effort targets for your specific course.' },
  { label: 'Direct Coach Access', body: 'You message Wendy — not a bot, not a team member.' },
  { label: 'Plan Flexibility', body: 'Life happens. Your plan adjusts when it does.' },
  { label: 'Progress Tracking', body: 'Clear metrics so you can see improvement week over week.' },
]

const faqs = [
  {
    q: "I'm a beginner — is T2 Coaching right for me?",
    a: "Absolutely. Wendy has coached athletes completing their first sprint triathlon all the way to Kona qualifiers. The Foundation plan is specifically designed for athletes who are new to the sport or returning after time off.",
  },
  {
    q: 'What distances do you coach?',
    a: "All of them — Sprint, Olympic, 70.3, Ironman, and multisport events. If you're racing, Wendy can build a plan for it.",
  },
  {
    q: 'How do I get my training plan?',
    a: "Plans are delivered digitally and are compatible with TrainingPeaks, Final Surge, or a custom spreadsheet format if you prefer. You can sync directly to Garmin, Wahoo, and most smart devices.",
  },
  {
    q: 'What if my schedule changes mid-cycle?',
    a: "It's expected. On the Performance and Elite plans, Wendy adjusts your plan weekly based on your logs and life. On the Foundation plan, you're entitled to one formal revision.",
  },
  {
    q: 'Can I cancel my monthly coaching?',
    a: "Yes. Performance and Elite plans are month-to-month with no long-term commitment. We ask for 30 days notice to close out your coaching cycle cleanly.",
  },
  {
    q: 'Do I need special equipment or apps?',
    a: "A bike, running shoes, and pool access are the basics. A heart rate monitor is recommended. A power meter is helpful but not required. Wendy will work with the gear you have.",
  },
  {
    q: 'How much time does training require per week?',
    a: "Wendy builds plans around your available time — not the other way around. Most Performance athletes train 8–14 hours per week, but your plan will be sized to what you can sustainably do.",
  },
  {
    q: 'What makes this different from a training app?',
    a: "Apps give you data. Wendy gives you context. She reads your logs, listens to how you feel, and adjusts based on the full picture — not just numbers. That's coaching.",
  },
]

function CheckIcon({ dark = false }: { dark?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5" aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" fill={dark ? 'rgba(59,158,204,0.15)' : '#EBF5FB'} stroke={dark ? 'rgba(59,158,204,0.3)' : '#D6EEF8'} strokeWidth="0.5" />
      <path d="M4.5 8l2.5 2.5 4-4" stroke="#3B9ECC" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MinusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5" aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" fill="#F8FAFC" stroke="#E2EBF0" strokeWidth="0.5" />
      <path d="M5 8h6" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export default function CoachingPage() {
  useScrollAnimation()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-24 bg-chalk overflow-hidden border-b border-rule">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div className="container-xl relative z-10">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-7 scroll-animate">
                <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
                <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">Coaching Programs</span>
              </div>
              <h1
                className="font-display font-bold text-midnight scroll-animate scroll-animate-delay-1"
                style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
              >
                Coaching Built<br /><span className="text-brand-primary">Around You.</span>
              </h1>
              <p className="text-slate-text text-xl leading-relaxed mt-8 max-w-xl scroll-animate scroll-animate-delay-2">
                Every athlete is different. Every plan should be too. Choose the level of coaching that matches where you are — and where you're going.
              </p>
            </div>
            <div className="hidden lg:flex flex-col gap-3 pb-2 scroll-animate scroll-animate-delay-2">
              {['Foundation', 'Performance', 'Elite'].map((name) => (
                <a key={name} href={`#${name.toLowerCase()}`} className="flex items-center gap-3 px-5 py-3 rounded-xl hover:bg-brand-mist transition-colors group">
                  <span className="w-2 h-2 rounded-full bg-brand-primary/40 group-hover:bg-brand-primary transition-colors" aria-hidden="true" />
                  <span className="font-heading font-semibold text-midnight text-sm">{name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY COACHING WORKS */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label scroll-animate">Why Coaching Works</span>
              <h2 className="section-title mt-3 mb-6 scroll-animate scroll-animate-delay-1">
                Training plans are free.<br />Progress is not.
              </h2>
              <p className="section-subtitle mb-8 scroll-animate scroll-animate-delay-2">
                The internet is full of generic training plans. What it can't give you is someone who knows you — your limiters,
                your schedule, your history, your body. That's the difference between following a plan and being coached.
              </p>
              <Link href="/book" className="btn-primary scroll-animate scroll-animate-delay-3">
                Book a Free Call to Learn More
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <div className="scroll-animate scroll-animate-delay-2 overflow-hidden rounded-2xl border border-rule">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-chalk">
                    <th className="py-4 px-5 text-left font-heading font-semibold text-slate-text text-xs uppercase tracking-wide">Feature</th>
                    <th className="py-4 px-5 text-center font-heading font-bold text-brand-primary text-xs uppercase tracking-wide">T2 Coaching</th>
                    <th className="py-4 px-5 text-center font-heading font-semibold text-slate-text/60 text-xs uppercase tracking-wide">Generic App</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Personalized to you', true, false],
                    ['Adjusts to your life', true, false],
                    ['Real coach feedback', true, false],
                    ['Race-specific strategy', true, 'partial'],
                    ['Direct Q&A access', true, false],
                    ['Injury-aware planning', true, false],
                    ['Lifestyle integration', true, false],
                  ].map(([feature, t2, app]) => (
                    <tr key={String(feature)} className="border-t border-rule">
                      <td className="py-3.5 px-5 text-slate-text">{feature}</td>
                      <td className="py-3.5 px-5 text-center">
                        <CheckIcon />
                      </td>
                      <td className="py-3.5 px-5 text-center">
                        {app === true ? (
                          <CheckIcon />
                        ) : app === 'partial' ? (
                          <span className="text-accent font-semibold text-xs">Partial</span>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mx-auto" aria-label="No">
                            <circle cx="8" cy="8" r="7.5" fill="#FEF2F2" stroke="#FECACA" strokeWidth="0.5" />
                            <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="#EF4444" strokeWidth="1.4" strokeLinecap="round" />
                          </svg>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section-padding bg-chalk" id="plans">
        <div className="container-xl">
          <div className="text-center mb-14 scroll-animate">
            <span className="section-label">Choose Your Plan</span>
            <h2 className="section-title mt-3">Three levels. One goal.</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 items-start scroll-animate">
            {programs.map((program) => (
              <div
                key={program.id}
                id={program.id}
                className={`flex flex-col rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                  program.featured
                    ? 'border-brand-primary bg-midnight shadow-cta-lg'
                    : 'border-rule bg-white hover:border-brand-primary/40 hover:shadow-card'
                }`}
              >
                {program.featured ? (
                  <div className="bg-brand-primary text-white text-[10px] font-bold uppercase tracking-[0.14em] text-center py-2.5">
                    Most Popular
                  </div>
                ) : (
                  <div className="h-[40px]" />
                )}

                <div className="p-7 flex flex-col flex-1">
                  <h3
                    className={`font-display font-bold leading-none mb-1 ${program.featured ? 'text-white' : 'text-midnight'}`}
                    style={{ fontSize: '2.5rem', letterSpacing: '-0.03em' }}
                  >
                    {program.name}
                  </h3>
                  <p className="text-brand-primary font-semibold text-sm mb-4">{program.tagline}</p>

                  <div className={`rounded-xl px-4 py-3 mb-5 text-sm leading-relaxed ${program.featured ? 'bg-white/8' : 'bg-chalk'}`}>
                    <strong className={`font-semibold ${program.featured ? 'text-white/80' : 'text-midnight'}`}>Best for: </strong>
                    <span className={program.featured ? 'text-white/60' : 'text-slate-text'}>{program.who}</span>
                  </div>

                  <p className={`text-sm leading-relaxed mb-6 pb-6 border-b ${program.featured ? 'text-white/60 border-white/10' : 'text-slate-text border-rule'}`}>
                    {program.description}
                  </p>

                  <div className="mb-5">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-3 ${program.featured ? 'text-white/40' : 'text-slate-text/60'}`}>
                      What's Included
                    </p>
                    <ul className="flex flex-col gap-2.5">
                      {program.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckIcon dark={program.featured} />
                          <span className={`text-sm ${program.featured ? 'text-white/70' : 'text-slate-text'}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {program.notIncluded.length > 0 && (
                    <div className="mb-6">
                      <p className={`text-[10px] font-bold uppercase tracking-[0.14em] mb-3 ${program.featured ? 'text-white/30' : 'text-slate-text/50'}`}>
                        Not Included
                      </p>
                      <ul className="flex flex-col gap-2">
                        {program.notIncluded.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <MinusIcon />
                            <span className={`text-sm ${program.featured ? 'text-white/35' : 'text-slate-text/50'}`}>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className={`border-t pt-6 mt-auto ${program.featured ? 'border-white/10' : 'border-rule'}`}>
                    <p
                      className={`font-display font-bold leading-none mb-1 ${program.featured ? 'text-white' : 'text-midnight'}`}
                      style={{ fontSize: '2rem', letterSpacing: '-0.03em' }}
                    >
                      {program.price}
                    </p>
                    <p className={`text-xs mb-5 ${program.featured ? 'text-white/40' : 'text-slate-text/60'}`}>{program.priceNote}</p>
                    <Link
                      href="/book"
                      className={`flex w-full justify-center ${program.featured ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      {program.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-text text-sm mt-10 scroll-animate">
            Not sure which plan is right?{' '}
            <Link href="/book" className="text-brand-primary font-semibold hover:underline">
              Book a free 30-minute call and Wendy will recommend the right fit.
            </Link>
          </p>
        </div>
      </section>

      {/* ALWAYS INCLUDED */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="grid md:grid-cols-[40%_60%] gap-12 items-start">
            <div className="md:sticky md:top-32">
              <span className="section-label scroll-animate">Across Every Plan</span>
              <h2 className="section-title mt-3 scroll-animate scroll-animate-delay-1">Every T2 athlete<br />gets this.</h2>
            </div>
            <div className="border-t border-rule scroll-animate scroll-animate-delay-1">
              {included.map((item) => (
                <div key={item.label} className="flex gap-6 py-6 border-b border-rule">
                  <div className="w-1 rounded-full bg-brand-primary/40 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-heading font-bold text-midnight text-base mb-1">{item.label}</h3>
                    <p className="text-slate-text text-sm leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="grid md:grid-cols-[35%_65%] gap-16 items-start">
            <div className="md:sticky md:top-32">
              <span className="section-label scroll-animate">Questions</span>
              <h2 className="section-title mt-3 scroll-animate scroll-animate-delay-1">Common questions</h2>
              <p className="section-subtitle mt-4 scroll-animate scroll-animate-delay-2">
                Still have questions? Book a free call — Wendy will answer anything.
              </p>
            </div>
            <div className="flex flex-col gap-2 scroll-animate">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-rule overflow-hidden transition-all duration-200 hover:border-brand-primary/30">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left gap-4"
                    aria-expanded={openFaq === i}
                  >
                    <span className="font-heading font-semibold text-midnight text-base">{faq.q}</span>
                    <svg
                      width="18" height="18" viewBox="0 0 18 18" fill="none"
                      className={`flex-shrink-0 text-brand-primary transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    >
                      <path d="M4.5 6.75l4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-6 text-slate-text leading-relaxed text-sm border-t border-rule pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-midnight py-28 md:py-36">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(59,158,204,0.1) 0%, transparent 60%)' }} aria-hidden="true" />
        <div className="container-xl relative z-10 text-center">
          <span className="section-label text-brand-primary scroll-animate">Not sure which plan fits?</span>
          <h2 className="font-display font-bold text-white mt-4 mb-6 scroll-animate scroll-animate-delay-1" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
            Let's talk.
          </h2>
          <p className="text-white/50 text-lg max-w-md mx-auto mb-10 scroll-animate scroll-animate-delay-2">
            Book a free 30-minute call. Wendy will ask about your goals, your schedule, and your history — then recommend exactly what you need.
          </p>
          <Link href="/book" className="btn-ghost text-base px-10 py-4 scroll-animate scroll-animate-delay-3">
            Book Your Free Discovery Call
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
