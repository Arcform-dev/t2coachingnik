'use client'

import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const heroStats = [
  { value: '25+', label: 'Years Coaching' },
  { value: '520+', label: 'Athletes Coached' },
  { value: '21×', label: 'Ironman Finisher' },
  { value: '4.9★', label: 'Athlete Rating' },
]

const problems = [
  {
    num: '01',
    headline: 'Training a lot but not improving',
    body: 'More hours without structure leads to plateau, not progress.',
  },
  {
    num: '02',
    headline: 'No clear swim, bike, run balance',
    body: 'Without a unified plan, you strengthen your strengths and ignore your limiters.',
  },
  {
    num: '03',
    headline: 'Arriving at race day exhausted',
    body: 'Overtrained and undercoached is the most common way to ruin a goal race.',
  },
]

const differentiators = [
  { num: '01', title: 'Fully Individualized Plans', body: 'Built around your goals, race calendar, work schedule, and physiology — never a template.' },
  { num: '02', title: 'Real-Time Adjustments', body: 'Life changes. Your plan changes with it. We adapt week by week based on your training logs.' },
  { num: '03', title: 'Data-Driven Race Strategy', body: 'Pacing, nutrition, and effort targets built from your actual fitness — not generic guidelines.' },
  { num: '04', title: 'Direct Coach Access', body: 'You message Wendy. Wendy responds. No forums, no app-generated advice, no middlemen.' },
]

const testimonials = [
  {
    name: 'Payson L.',
    badge: 'Ironman Finisher',
    badgeClass: 'bg-brand-mist text-brand-primary',
    quote: "I met Wendy 12 years ago and she completely changed how I train. I've finished three Ironmans since we started working together. The difference is having someone who actually knows you.",
    initials: 'PL',
  },
  {
    name: 'Tahsin K.',
    badge: '2024 Kona Qualifier',
    badgeClass: 'bg-green-50 text-endurance',
    quote: "Qualifying for Kona was a dream I'd had for years. Wendy built the plan that made it a reality. She understands both the science and the mental side of racing at this level.",
    initials: 'TK',
  },
  {
    name: 'Olivia B.',
    badge: 'Olympic Distance',
    badgeClass: 'bg-amber-50 text-accent',
    quote: "As a nurse working 12-hour shifts, I needed a coach who understood my schedule wasn't predictable. Wendy built a plan around my life, not the other way around.",
    initials: 'OB',
  },
]

const programs = [
  {
    id: 'foundation',
    name: 'Foundation',
    tagline: 'For athletes building their base',
    description: 'A structured 12-week custom plan to build race-ready fitness with technique and strength included.',
    features: [
      'Custom 12-week training plan',
      'Swim, bike & run technique focus',
      'Strength training components',
      'Race-day strategy guide',
      'Email support',
      'One plan revision included',
    ],
    price: 'Starting at $299',
    priceNote: 'One-time payment',
    cta: 'Get Started',
    href: '/coaching#foundation',
    featured: false,
  },
  {
    id: 'performance',
    name: 'Performance',
    tagline: 'For athletes ready to level up',
    description: 'Ongoing personalized coaching with weekly adjustments, direct access, and full race preparation.',
    features: [
      'Fully individualized training plan',
      'Weekly plan adjustments',
      'Training log analysis',
      'Pacing & nutrition strategy',
      'Unlimited messaging with Wendy',
      'Pre-race consultation',
      'Post-race debrief',
    ],
    price: 'Starting at $199/mo',
    priceNote: 'Monthly, cancel anytime',
    cta: 'Apply Now',
    href: '/coaching#performance',
    featured: true,
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'For athletes chasing peak performance',
    description: 'Everything in Performance plus private technique sessions and priority coach availability.',
    features: [
      'Everything in Performance',
      'Monthly private lesson (swim/bike/run)',
      'Video analysis & technique drills',
      'Priority response time',
      'Race-day remote coaching',
      'Annual periodization planning',
    ],
    price: 'Starting at $349/mo',
    priceNote: 'Monthly, cancel anytime',
    cta: 'Apply Now',
    href: '/coaching#elite',
    featured: false,
  },
]

const steps = [
  { num: '1', title: 'Book a Free Discovery Call', body: '30 minutes with Wendy. Tell her your goals, your race schedule, your history.' },
  { num: '2', title: 'Complete Your Athletic Profile', body: 'A short assessment that captures your training history, limiters, and lifestyle constraints.' },
  { num: '3', title: 'Receive Your Custom Plan', body: 'Your personalized plan lands in your inbox within 5 days of your first call.' },
  { num: '4', title: 'Train, Adjust, Race', body: 'Ongoing coaching with plan updates every week. You show up; Wendy handles the strategy.' },
]

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5" aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" fill="#EBF5FB" stroke="#D6EEF8" strokeWidth="0.5" />
      <path d="M4.5 8l2.5 2.5 4-4" stroke="#3B9ECC" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function HomePage() {
  useScrollAnimation()

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden hero-gradient">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
          aria-hidden="true"
        />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div className="absolute right-[-15%] top-[-10%] w-[700px] h-[700px] rounded-full border border-brand-primary/10 hidden lg:block" aria-hidden="true" />
        <div className="absolute right-[-5%] top-[15%] w-[400px] h-[400px] rounded-full border border-brand-primary/6 hidden lg:block" aria-hidden="true" />

        <div className="container-xl relative z-10 pb-16 md:pb-24 pt-32">
          <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-end">
            <div>
              <div className="flex items-center gap-3 mb-8 scroll-animate">
                <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
                <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">
                  Triathlon Coaching by Wendy Mader
                </span>
              </div>

              <h1
                className="font-display font-bold text-white scroll-animate scroll-animate-delay-1"
                style={{ fontSize: 'clamp(4.5rem, 11vw, 9rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
              >
                T2 Is Where
                <br />
                <span className="text-brand-primary">Your Race</span>
                <br />
                Begins.
              </h1>

              <p className="mt-8 text-white/60 text-lg leading-relaxed max-w-lg scroll-animate scroll-animate-delay-2">
                Personalized triathlon coaching for athletes serious about finishing faster — and training smarter.
                Built around your life, your body, and your specific race goals.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-10 scroll-animate scroll-animate-delay-3">
                <Link href="/book" className="btn-primary text-base px-8 py-4">
                  Book a Free Discovery Call
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link href="/coaching" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-base font-heading font-semibold transition-colors group">
                  See Coaching Programs
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Stats column */}
            <div className="hidden lg:flex flex-col gap-6 pb-1 scroll-animate scroll-animate-delay-2">
              {heroStats.map((stat, i) => (
                <div key={stat.label} className="flex flex-col items-end">
                  <span className="font-display font-bold text-white leading-none" style={{ fontSize: '2.25rem', letterSpacing: '-0.04em' }}>
                    {stat.value}
                  </span>
                  <span className="text-white/35 text-xs uppercase tracking-widest mt-1">{stat.label}</span>
                  {i < heroStats.length - 1 && <span className="w-full h-px bg-white/8 mt-6 block" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile stats */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 mt-12 pt-10 border-t border-white/10 lg:hidden scroll-animate scroll-animate-delay-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display font-bold text-white text-2xl leading-none" style={{ letterSpacing: '-0.03em' }}>{stat.value}</span>
                <span className="text-white/40 text-xs mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-end mb-16 scroll-animate">
            <div>
              <span className="section-label">Sound Familiar?</span>
              <h2 className="section-title mt-3">Most triathletes<br />train hard.<br />Few train right.</h2>
            </div>
            <p className="section-subtitle lg:max-w-md lg:pb-1">
              If any of these feel too close to home, you don't have a fitness problem — you have a coaching problem.
            </p>
          </div>

          <div className="border-t border-rule scroll-animate">
            {problems.map((item) => (
              <div
                key={item.num}
                className="grid md:grid-cols-[72px_1fr] gap-6 md:gap-10 items-start py-10 border-b border-rule"
              >
                <span
                  className="font-display font-bold text-brand-primary/20 leading-none hidden md:block"
                  style={{ fontSize: '3.75rem', letterSpacing: '-0.04em' }}
                  aria-hidden="true"
                >
                  {item.num}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-midnight text-xl md:text-2xl mb-2 leading-snug">{item.headline}</h3>
                  <p className="text-slate-text">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 scroll-animate">
            <div className="inline-flex items-center gap-4 bg-brand-mist border border-brand-light rounded-2xl px-6 py-4">
              <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M7 1.5l1.7 3.4 3.8.6-2.75 2.68.65 3.77L7 10.1 3.6 11.95l.65-3.77L1.5 5.5l3.8-.6L7 1.5z" fill="white" />
                </svg>
              </div>
              <span className="font-heading font-semibold text-midnight text-base">
                That's not a fitness problem. It's a coaching problem.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[42%_58%] gap-16 items-start">
            <div className="lg:sticky lg:top-32">
              <span className="section-label scroll-animate">The T2 Approach</span>
              <h2 className="section-title mt-3 mb-6 scroll-animate scroll-animate-delay-1">
                A plan built for your race.<br />Your schedule.<br />Your body.
              </h2>
              <p className="section-subtitle mb-10 scroll-animate scroll-animate-delay-2">
                After 25 years and 520+ athletes coached, one thing is clear: generic plans produce generic results.
                T2 Coaching builds everything from the ground up — for you specifically.
              </p>
              <Link href="/coaching" className="btn-primary scroll-animate scroll-animate-delay-3">
                See What's Included
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <div className="flex flex-col gap-0 border-t border-rule scroll-animate scroll-animate-delay-1">
              {differentiators.map((item) => (
                <div
                  key={item.num}
                  className="flex gap-6 py-8 border-b border-rule group"
                >
                  <span
                    className="font-display font-bold text-brand-primary leading-none flex-shrink-0 w-10 pt-1"
                    style={{ fontSize: '1.375rem', letterSpacing: '-0.03em', opacity: 0.45 }}
                    aria-hidden="true"
                  >
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-midnight text-lg mb-2 group-hover:text-brand-primary transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-slate-text text-[15px] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COACH */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="container-xl">
          <div className="grid lg:grid-cols-[52%_48%] gap-16 items-center">
            <div className="scroll-animate relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
                <img
                  src="/images/training.png"
                  alt="Coach Wendy Mader stretching with athletes before a training session"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3 shadow-card">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="M9 1.5l2.16 4.38 4.84.7-3.5 3.42.83 4.84L9 12.44l-4.33 2.4.83-4.84-3.5-3.42 4.84-.7L9 1.5z" fill="white" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-heading font-bold text-midnight text-sm leading-none">2008 Kona Amateur Champion</p>
                      <p className="text-slate-text text-xs mt-0.5">10× World Championship Finisher</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-5 -right-2 lg:-right-6 bg-midnight rounded-2xl shadow-card px-5 py-4 hidden sm:block">
                <span className="block font-display font-bold text-brand-primary leading-none" style={{ fontSize: '2.5rem', letterSpacing: '-0.04em' }}>21×</span>
                <span className="text-white/50 text-xs uppercase tracking-widest mt-1 block">Ironman Finisher</span>
              </div>
            </div>

            <div>
              <span className="section-label scroll-animate">Meet Your Coach</span>
              <h2 className="section-title mt-3 mb-7 scroll-animate scroll-animate-delay-1">
                Coached by someone who's been on the start line.
              </h2>
              <p className="text-slate-text leading-relaxed mb-5">
                Wendy Mader is a D1 collegiate swimmer turned 21-time Ironman finisher. She's stood on the Kona start
                line 10 times and won the 2008 Amateur title. She's also overtraining herself to the point where she
                could barely walk — and that experience is exactly why she started T2 Coaching 25 years ago.
              </p>
              <p className="text-slate-text leading-relaxed mb-8">
                Her coaching philosophy is simple: train smart, race prepared, and build a life around the sport — not
                the other way around. With a Master's in Wellness Management and 520+ athletes coached, she brings
                both the science and the experience.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['21× Ironman Finisher', 'Ironman Certified', 'M.S. Wellness Mgmt', '25 Yrs Coaching'].map((tag) => (
                  <span key={tag} className="text-[11px] font-semibold uppercase tracking-wide text-brand-primary bg-brand-mist border border-brand-light px-4 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href="/about" className="btn-secondary">
                Wendy's Full Story
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-midnight py-16 md:py-20">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden scroll-animate">
            {[
              { value: '25+', label: 'Years of Coaching Experience' },
              { value: '520+', label: 'Triathletes Coached' },
              { value: '10×', label: 'Kona World Championship' },
              { value: '100%', label: 'Personalized Training Plans' },
            ].map((stat) => (
              <div key={stat.label} className="bg-midnight flex flex-col items-center justify-center px-8 py-12 text-center">
                <span className="font-display font-bold text-brand-primary leading-none mb-3" style={{ fontSize: 'clamp(2.75rem, 5vw, 4rem)', letterSpacing: '-0.035em' }}>
                  {stat.value}
                </span>
                <span className="text-white/40 text-xs uppercase tracking-widest leading-snug max-w-[100px]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-14 scroll-animate">
            <div>
              <span className="section-label">Athlete Stories</span>
              <h2 className="section-title mt-3">Real athletes.<br />Real results.</h2>
            </div>
            <Link href="/results" className="btn-secondary flex-shrink-0">
              Read More Stories
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Featured pull-quote */}
          <div className="scroll-animate mb-10">
            <div className="relative bg-midnight rounded-2xl p-10 md:p-14 lg:p-16">
              <div className="absolute top-8 left-10 md:left-14 lg:left-16 font-display font-bold text-brand-primary/20 leading-none select-none" style={{ fontSize: 'clamp(5rem, 10vw, 8rem)' }} aria-hidden="true">"</div>
              <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-10 items-end">
                <blockquote className="text-white/85 text-xl md:text-2xl leading-relaxed font-heading font-medium pt-12 lg:pt-8" style={{ letterSpacing: '-0.01em' }}>
                  {testimonials[0].quote}
                </blockquote>
                <div className="flex items-center gap-4 flex-shrink-0 lg:pb-1">
                  <div className="w-12 h-12 rounded-full bg-brand-primary/15 border border-brand-primary/30 flex items-center justify-center">
                    <span className="text-brand-primary font-display font-bold text-sm">{testimonials[0].initials}</span>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-white text-base">{testimonials[0].name}</p>
                    <span className="text-brand-primary text-sm font-semibold">{testimonials[0].badge}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting quotes — asymmetric 2-col */}
          <div className="scroll-animate grid md:grid-cols-[55%_45%] gap-5">
            {testimonials.slice(1).map((t) => (
              <div key={t.name} className="border-l-2 border-brand-primary/30 pl-7 py-4">
                <div className="flex items-center gap-1 mb-3" aria-label="5 stars">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} width="12" height="12" viewBox="0 0 14 14" fill="#E8A020" aria-hidden="true">
                      <path d="M7 1l1.65 3.35 3.7.54-2.68 2.6.63 3.7L7 9.35l-3.3 1.74.63-3.7L1.65 4.89l3.7-.54L7 1z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-slate-text leading-relaxed mb-5">{t.quote}</blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-light flex items-center justify-center flex-shrink-0">
                    <span className="text-brand-primary font-heading font-bold text-xs">{t.initials}</span>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-midnight text-sm">{t.name}</p>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${t.badgeClass}`}>{t.badge}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="text-center mb-14 scroll-animate">
            <span className="section-label">Coaching Programs</span>
            <h2 className="section-title mt-3 mb-4">Find the plan that fits<br />where you are.</h2>
            <p className="section-subtitle max-w-md mx-auto">
              Whether you're completing your first sprint or chasing a Kona qualifier, there's a T2 program for your next goal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 items-start scroll-animate">
            {programs.map((program) => (
              <div
                key={program.id}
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
                  <div className="h-[44px]" />
                )}
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <div className="mb-6">
                    <h3
                      className={`font-display font-bold leading-none mb-1 ${program.featured ? 'text-white' : 'text-midnight'}`}
                      style={{ fontSize: '2.25rem', letterSpacing: '-0.03em' }}
                    >
                      {program.name}
                    </h3>
                    <p className="text-brand-primary text-sm font-semibold">{program.tagline}</p>
                  </div>
                  <p className={`text-sm leading-relaxed mb-6 pb-6 border-b ${program.featured ? 'text-white/60 border-white/10' : 'text-slate-text border-rule'}`}>
                    {program.description}
                  </p>
                  <ul className="flex flex-col gap-3 flex-1 mb-8">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckIcon />
                        <span className={`text-sm ${program.featured ? 'text-white/75' : 'text-slate-text'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={`border-t pt-6 ${program.featured ? 'border-white/10' : 'border-rule'}`}>
                    <p className={`font-display font-bold leading-none mb-1 ${program.featured ? 'text-white' : 'text-midnight'}`} style={{ fontSize: '1.75rem', letterSpacing: '-0.03em' }}>
                      {program.price}
                    </p>
                    <p className={`text-xs mb-5 ${program.featured ? 'text-white/40' : 'text-slate-text/60'}`}>{program.priceNote}</p>
                    <Link href={program.href} className={`flex w-full justify-center ${program.featured ? 'btn-primary' : 'btn-secondary'}`}>
                      {program.cta}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-text text-sm mt-8 scroll-animate">
            Not sure which plan is right for you?{' '}
            <Link href="/book" className="text-brand-primary font-semibold hover:underline">
              Book a free call and we'll figure it out together.
            </Link>
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          <div className="grid md:grid-cols-[40%_60%] gap-16 items-start">
            <div>
              <span className="section-label scroll-animate">The Process</span>
              <h2 className="section-title mt-3 mb-6 scroll-animate scroll-animate-delay-1">From first call<br />to finish line.</h2>
              <Link href="/book" className="btn-primary scroll-animate scroll-animate-delay-2">
                Start With a Free Call
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
            <div className="flex flex-col gap-0 border-t border-rule scroll-animate scroll-animate-delay-1">
              {steps.map((step) => (
                <div key={step.num} className="flex gap-6 py-7 border-b border-rule group">
                  <span className="font-display font-bold text-brand-primary leading-none flex-shrink-0 w-8 pt-0.5" style={{ fontSize: '1.5rem', letterSpacing: '-0.03em', opacity: 0.4 }} aria-hidden="true">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-midnight text-base mb-1.5 group-hover:text-brand-primary transition-colors duration-200">{step.title}</h3>
                    <p className="text-slate-text text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-10 scroll-animate">
            <div>
              <span className="section-label">Photo Library</span>
              <h2 className="section-title mt-3">A glimpse into our<br />athletes' journey.</h2>
            </div>
            <Link href="/gallery" className="btn-secondary flex-shrink-0">
              View Full Gallery
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 scroll-animate">
            {[
              { src: '/images/gallery01.jpg', alt: 'Athletes running together' },
              { src: '/images/gallery03.jpg', alt: 'Open water swimmers in wetsuits' },
              { src: '/images/gallery06.jpg', alt: 'Triathlete racing on a time-trial bike' },
              { src: '/images/gallery05.jpg', alt: 'Cyclists high-fiving after a ride' },
            ].map((img) => (
              <Link key={img.src} href="/gallery" className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-midnight/0 group-hover:bg-midnight/20 transition-colors duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LOGOS STRIP */}
      <section className="border-t border-rule py-10 bg-white">
        <div className="container-xl">
          <p className="text-center text-slate-text/50 text-xs uppercase tracking-widest mb-6">As Featured In</p>
          <div className="flex items-center justify-center">
            <img
              src="/images/client-logos.jpg"
              alt="Featured in Ironman, Wall Street Journal, TrainingPeaks, and Endurance Hour"
              className="max-h-10 w-auto opacity-60"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-midnight py-28 md:py-36">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} aria-hidden="true" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(59,158,204,0.1) 0%, transparent 60%)' }} aria-hidden="true" />
        <div className="container-xl relative z-10 text-center">
          <span className="section-label text-brand-primary scroll-animate">Ready to Make Your Move?</span>
          <h2 className="font-display font-bold text-white mt-4 mb-6 scroll-animate scroll-animate-delay-1" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
            Your next PR starts<br />with one conversation.
          </h2>
          <p className="text-white/50 text-lg max-w-sm mx-auto mb-10 scroll-animate scroll-animate-delay-2">
            No commitment. No pressure. Just 30 minutes with Wendy to talk about your goals.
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
