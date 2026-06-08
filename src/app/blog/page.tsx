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

type Category = 'all' | 'training' | 'nutrition' | 'race-strategy' | 'recovery' | 'gear'

const posts = [
  { slug: 'triathlon-training-plan-busy-schedule', title: 'How to Build a Triathlon Training Plan Around a Busy Schedule', excerpt: "Most triathlon training plans assume you have 15+ hours a week. Most athletes don't. Here's how to train effectively in 8–10 hours without sacrificing race-day performance.", category: 'training' as Category, categoryLabel: 'Training', readTime: '7 min read', date: 'May 12, 2026', featured: true },
  { slug: 't2-transition-tips', title: 'T2 Transition Tips: How to Not Lose Your Race Between Bike and Run', excerpt: 'T2 is called the "fourth discipline" for a reason. Most age groupers lose 3–5 minutes in transition that they spent months training to gain on the course.', category: 'race-strategy' as Category, categoryLabel: 'Race Strategy', readTime: '5 min read', date: 'May 5, 2026', featured: false },
  { slug: 'ironman-703-training-what-16-weeks-looks-like', title: 'Ironman 70.3 Training: What 16 Weeks Actually Looks Like', excerpt: 'The 16-week 70.3 training cycle broken down week by week — base, build, peak, and taper. What the numbers really mean and how to adjust them for your life.', category: 'training' as Category, categoryLabel: 'Training', readTime: '9 min read', date: 'Apr 28, 2026', featured: false },
  { slug: 'heart-rate-vs-power-triathlon-beginners', title: 'Heart Rate vs. Power: Which Should Triathlon Beginners Track?', excerpt: "Two metrics, one answer — and it's not the one most beginner guides give you. Here's the honest breakdown of what actually helps you improve in your first two years.", category: 'training' as Category, categoryLabel: 'Training', readTime: '6 min read', date: 'Apr 14, 2026', featured: false },
  { slug: 'off-season-mistakes-triathletes', title: 'The Biggest Mistake Triathletes Make in the Off-Season', excerpt: "It's not doing too little. It's doing exactly what they did in-season, just with less structure. Here's how Wendy builds off-season blocks that actually prepare you for next year.", category: 'training' as Category, categoryLabel: 'Training', readTime: '5 min read', date: 'Apr 1, 2026', featured: false },
  { slug: 'triathlon-nutrition-race-day-guide', title: "Race Day Nutrition: What to Eat, When, and Why It Matters More Than You Think", excerpt: "The most common DNF and blow-up cause isn't fitness — it's nutrition. Here's a simple framework for fueling Sprint through Ironman.", category: 'nutrition' as Category, categoryLabel: 'Nutrition', readTime: '8 min read', date: 'Mar 22, 2026', featured: false },
  { slug: 'triathlon-recovery-protocol', title: "The T2 Recovery Protocol: What Wendy Actually Prescribes After Key Sessions", excerpt: "Recovery isn't passive. It's a skill. Here's the exact recovery framework Wendy uses with Performance and Elite athletes — and why most athletes are leaving fitness on the table.", category: 'recovery' as Category, categoryLabel: 'Recovery', readTime: '6 min read', date: 'Mar 10, 2026', featured: false },
  { slug: 'triathlon-wetsuit-guide', title: 'How to Pick the Right Triathlon Wetsuit (Without Overspending)', excerpt: "The wetsuit market is confusing on purpose. Here's what actually matters for age groupers — and what you can safely skip when you're not Kona-bound.", category: 'gear' as Category, categoryLabel: 'Gear', readTime: '5 min read', date: 'Feb 28, 2026', featured: false },
]

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'All Posts' },
  { key: 'training', label: 'Training' },
  { key: 'nutrition', label: 'Nutrition' },
  { key: 'race-strategy', label: 'Race Strategy' },
  { key: 'recovery', label: 'Recovery' },
  { key: 'gear', label: 'Gear' },
]

const categoryColors: Record<Category, string> = {
  all: 'bg-brand-mist text-brand-primary',
  training: 'bg-brand-mist text-brand-primary',
  nutrition: 'bg-green-50 text-endurance',
  'race-strategy': 'bg-amber-50 text-accent',
  recovery: 'bg-purple-50 text-purple-600',
  gear: 'bg-slate-100 text-slate-600',
}

export default function BlogPage() {
  useScrollAnimation()
  const [activeCategory, setActiveCategory] = useState<Category>('all')

  const featured = posts.find((p) => p.featured)
  const filtered = activeCategory === 'all'
    ? posts.filter((p) => !p.featured)
    : posts.filter((p) => p.category === activeCategory && !p.featured)

  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-24 bg-midnight overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 80% 0%, rgba(26,107,153,0.18) 0%, transparent 55%), #0F1C2E' }} />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }} aria-hidden="true" />
        <div className="container-xl relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7 scroll-animate">
              <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">Training Insights</span>
            </div>
            <h1
              className="font-display font-bold text-white scroll-animate scroll-animate-delay-1"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
            >
              Training Insights<br /><span className="text-brand-primary">from T2 Coaching</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed mt-8 max-w-xl scroll-animate scroll-animate-delay-2">
              Practical advice for triathletes who want to train smarter, race better, and stay healthy doing it.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-xl">
          {/* Featured post — wide horizontal */}
          {featured && (
            <div className="scroll-animate mb-16">
              <Link
                href={`/blog/${featured.slug}`}
                className="grid lg:grid-cols-[55%_45%] rounded-2xl border border-[#E2EBF0] overflow-hidden hover:shadow-card transition-all duration-300 group"
              >
                {/* Image */}
                <div className="aspect-[4/3] lg:aspect-auto bg-gradient-to-br from-brand-dark to-midnight relative flex items-center justify-center min-h-[280px]">
                  <div className="text-white/15 text-center">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto mb-3" aria-hidden="true">
                      <rect x="4" y="8" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M4 32l10-10 8 8 8-12 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className="text-xs">blog-hero.jpg</p>
                  </div>
                  <div className="absolute top-5 left-5">
                    <span className="bg-white/95 text-brand-primary text-[10px] font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-full">
                      Featured
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-10 flex flex-col justify-center">
                  <span className={`self-start text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full mb-5 ${categoryColors[featured.category]}`}>
                    {featured.categoryLabel}
                  </span>
                  <h2 className="font-display font-bold text-midnight mb-4 group-hover:text-brand-primary transition-colors leading-tight" style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.875rem)', letterSpacing: '-0.02em' }}>
                    {featured.title}
                  </h2>
                  <p className="text-slate-text leading-relaxed mb-7 text-[15px]">{featured.excerpt}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xs">WM</span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-midnight text-sm leading-none">Wendy Mader</p>
                      <p className="text-slate-text/60 text-xs mt-0.5">{featured.date} · {featured.readTime}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10 scroll-animate">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-midnight text-white'
                    : 'bg-chalk border border-[#E2EBF0] text-slate-text hover:border-brand-primary/50 hover:text-brand-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Post grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {filtered.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`scroll-animate scroll-animate-delay-${Math.min(i + 1, 3)} card flex flex-col overflow-hidden group`}
              >
                <div className="aspect-video bg-gradient-to-br from-brand-mist to-brand-light relative flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-brand-primary/25" aria-hidden="true">
                    <rect x="2" y="5" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M2 22l8-7 6 6 6-9 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <span className={`self-start text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full mb-3 ${categoryColors[post.category]}`}>
                    {post.categoryLabel}
                  </span>
                  <h3 className="font-heading font-bold text-midnight text-base mb-3 group-hover:text-brand-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-slate-text text-sm leading-relaxed flex-1 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-2.5 pt-4 border-t border-[#E2EBF0]">
                    <div className="w-7 h-7 rounded-full bg-brand-primary/10 border border-brand-light flex items-center justify-center flex-shrink-0">
                      <span className="text-brand-primary font-bold text-[10px]">WM</span>
                    </div>
                    <span className="text-slate-text/60 text-xs">{post.date} · {post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div className="scroll-animate rounded-2xl border border-brand-light bg-brand-mist p-10 md:p-14">
            <div className="max-w-xl mx-auto text-center">
              <span className="section-label">Free Training Tips</span>
              <h3 className="font-display font-bold text-midnight mt-3 mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.025em' }}>
                Get weekly insights from Wendy's training log.
              </h3>
              <p className="text-slate-text mb-8">
                Practical triathlon tips delivered to your inbox every Monday morning. No fluff, no spam — just what works.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-5 py-3.5 rounded-full border border-brand-light bg-white text-midnight placeholder:text-slate-text/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  required
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Subscribe Free
                </button>
              </form>
              <p className="text-slate-text/50 text-xs mt-4">No spam, unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog CTA */}
      <section className="section-padding-sm bg-chalk border-t border-[#E2EBF0]">
        <div className="container-xl text-center scroll-animate">
          <h3 className="font-display font-bold text-midnight mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.025em' }}>
            Want personalized advice instead of articles?
          </h3>
          <p className="text-slate-text mb-8">
            Book a free 30-minute call with Wendy and get answers specific to your goals.
          </p>
          <Link href="/book" className="btn-primary">
            Book a Free Discovery Call
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
