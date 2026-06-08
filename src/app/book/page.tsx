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
      { threshold: 0.08 }
    )
    document.querySelectorAll('.scroll-animate').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const callExpectations = [
  {
    num: '01',
    label: '30 minutes, completely free',
    body: 'No credit card, no obligation. Just a conversation.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="#3B9ECC" strokeWidth="1.4" />
        <path d="M10 6.5v4l2.5 1.25" stroke="#3B9ECC" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '02',
    label: 'Goals, history, schedule',
    body: "We'll cover where you are, where you want to go, and what's in the way.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2l1.95 3.97 4.38.63-3.17 3.09.75 4.35L10 11.9l-3.91 2.04.75-4.35-3.17-3.09 4.38-.63L10 2z" stroke="#3B9ECC" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '03',
    label: 'You leave with clarity',
    body: "Whether you work with us or not, you'll leave the call knowing your next step.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3.5 10h13M11 5.5l4.5 4.5-4.5 4.5" stroke="#3B9ECC" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const faqs = [
  { q: 'Is this really free?', a: 'Yes. No strings attached. The discovery call exists to make sure T2 Coaching is the right fit for you.' },
  { q: 'What happens after the call?', a: "If it's a good fit, Wendy will outline the recommended coaching plan and you'll decide from there. No pressure, no pitch." },
  { q: "What if I'm a beginner?", a: "Beginners are welcome. Wendy has coached first-time sprint triathletes and Kona qualifiers. Come as you are." },
  { q: 'How soon can I start?', a: 'If you decide to move forward, most athletes have their custom plan within 5 days of the discovery call.' },
]

export default function BookPage() {
  useScrollAnimation()

  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-16 bg-midnight overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 80% 50%, rgba(59,158,204,0.1) 0%, transparent 55%), #0F1C2E' }} />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }} aria-hidden="true" />
        <div className="container-xl relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7 scroll-animate">
              <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">Free Discovery Call</span>
            </div>
            <h1
              className="font-display font-bold text-white scroll-animate scroll-animate-delay-1"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
            >
              Let's Talk About<br /><span className="text-brand-primary">Your Goals.</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed mt-8 max-w-xl scroll-animate scroll-animate-delay-2">
              This is a free 30-minute conversation — no pitch, no pressure. Just Wendy, you, and an honest look at where you are and where you want to go.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="section-padding bg-chalk">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-10">
              {/* What to expect */}
              <div>
                <span className="section-label scroll-animate">What to Expect</span>
                <div className="flex flex-col gap-0 mt-6 border-t border-[#E2EBF0]">
                  {callExpectations.map((item, i) => (
                    <div key={item.label} className={`scroll-animate scroll-animate-delay-${i + 1} flex gap-5 py-6 border-b border-[#E2EBF0] group`}>
                      <div className="w-10 h-10 rounded-xl bg-brand-mist border border-brand-light flex items-center justify-center flex-shrink-0 mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-midnight text-base mb-1">{item.label}</h3>
                        <p className="text-slate-text text-sm leading-relaxed">{item.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coach card */}
              <div className="scroll-animate card p-6">
                <div className="flex gap-4 items-start mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 border border-brand-light flex items-center justify-center flex-shrink-0">
                    <span className="text-brand-primary font-display font-bold text-xl">WM</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-midnight text-lg leading-none">Wendy Mader</h3>
                    <p className="text-brand-primary text-sm font-semibold mt-0.5">Head Coach, T2 Coaching</p>
                    <p className="text-slate-text text-sm leading-relaxed mt-2">
                      21× Ironman finisher. 2008 Kona Amateur Champion. 25 years helping athletes train smarter and race better.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#E2EBF0]">
                  {['Ironman Certified', 'M.S. Wellness Mgmt', 'ACE Certified'].map((tag) => (
                    <span key={tag} className="text-[11px] font-semibold uppercase tracking-wide text-brand-primary bg-brand-mist border border-brand-light px-3 py-1.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick FAQs */}
              <div className="scroll-animate">
                <span className="section-label">Quick Questions</span>
                <div className="flex flex-col gap-3 mt-5">
                  {faqs.map((faq, i) => (
                    <div key={i} className="card p-5">
                      <h4 className="font-heading font-bold text-midnight text-sm mb-1.5">{faq.q}</h4>
                      <p className="text-slate-text text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendar embed */}
            <div className="lg:col-span-3 scroll-animate scroll-animate-delay-1">
              <div className="bg-white rounded-2xl border border-[#E2EBF0] overflow-hidden shadow-card">
                {/* Header */}
                <div className="px-8 py-6 border-b border-[#E2EBF0] bg-chalk">
                  <h2 className="font-display font-bold text-midnight text-xl" style={{ letterSpacing: '-0.025em' }}>
                    Book Your Free 30-Minute Call
                  </h2>
                  <p className="text-slate-text text-sm mt-1">Select a time that works for you below.</p>
                </div>

                {/*
                  DEVELOPER NOTE: Replace this placeholder with Wendy's booking embed.

                  Option A — Calendly inline:
                    1. npm install react-calendly
                    2. import { InlineWidget } from 'react-calendly'
                    3. <InlineWidget url="https://calendly.com/t2coaching/discovery-call" styles={{ height: '700px' }} />

                  Option B — Cal.com (white-label):
                    1. npm install @calcom/embed-react
                    2. import Cal from '@calcom/embed-react'
                    3. <Cal calLink="wendymader/discovery" />
                */}
                <div
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/t2coaching/discovery-call"
                  style={{ minWidth: '320px', height: '700px' }}
                >
                  <div className="flex flex-col items-center justify-center h-full gap-7 py-16 px-10 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-brand-mist flex items-center justify-center">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                        <rect x="3" y="4" width="22" height="20" rx="3" stroke="#3B9ECC" strokeWidth="1.4" />
                        <path d="M9 2v4M19 2v4M3 10h22" stroke="#3B9ECC" strokeWidth="1.4" strokeLinecap="round" />
                        <rect x="8" y="14" width="4" height="4" rx="1" fill="#3B9ECC" opacity="0.4" />
                        <rect x="16" y="14" width="4" height="4" rx="1" fill="#3B9ECC" opacity="0.4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-midnight text-xl mb-2">Calendar Embed Goes Here</h3>
                      <p className="text-slate-text text-sm leading-relaxed max-w-xs">
                        Connect your Calendly or Cal.com account. See developer note in source code for setup instructions.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 w-full max-w-xs">
                      <a
                        href="https://calendly.com/t2coaching"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary justify-center"
                      >
                        Open Booking Page
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                      <a href="mailto:hello@t2coaching.com" className="btn-secondary justify-center">
                        Email Wendy Instead
                      </a>
                    </div>
                    <p className="text-slate-text/40 text-xs">
                      Or call/text: <a href="tel:+1" className="text-brand-primary hover:underline">Contact via site</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurance strip */}
      <section className="border-t border-[#E2EBF0] py-14 bg-white">
        <div className="container-xl">
          <div className="grid sm:grid-cols-3 gap-8 md:gap-16">
            {[
              { label: 'Zero commitment', body: 'The call is just a conversation. You decide afterward.' },
              { label: 'Fast turnaround', body: 'Custom plans delivered within 5 days of your first call.' },
              { label: '25 years of expertise', body: "You're talking to Wendy — not a junior coach or sales rep." },
            ].map((item, i) => (
              <div key={item.label} className={`scroll-animate scroll-animate-delay-${i + 1} text-center`}>
                <div className="w-1 h-6 bg-brand-primary rounded-full mx-auto mb-5" aria-hidden="true" />
                <h3 className="font-heading font-bold text-midnight text-base mb-1.5">{item.label}</h3>
                <p className="text-slate-text text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
