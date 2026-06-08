import Link from 'next/link'

const footerNav = [
  {
    title: 'Coaching',
    links: [
      { label: 'All Programs', href: '/coaching' },
      { label: 'Foundation Plan', href: '/coaching#foundation' },
      { label: 'Performance Plan', href: '/coaching#performance' },
      { label: 'Elite Plan', href: '/coaching#elite' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Wendy', href: '/about' },
      { label: 'Athlete Results', href: '/results' },
      { label: 'Blog', href: '/blog' },
      { label: 'Book a Call', href: '/book' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Training Tips', href: '/blog' },
      { label: 'Race Strategy', href: '/blog' },
      { label: 'Nutrition Guide', href: '/blog' },
      { label: 'Contact', href: '/book' },
    ],
  },
]

const certifications = [
  'Ironman Certified Coach',
  'M.S. Wellness Management',
  'ACE Certified Personal Trainer',
  'TRX Certified',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-midnight text-white">
      {/* CTA Banner */}
      <div className="relative overflow-hidden bg-brand-primary">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        />
        <div className="container-xl py-14 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-lg">
              <p className="font-display font-bold text-white leading-none mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', letterSpacing: '-0.025em' }}>
                Your next PR starts with<br />one conversation.
              </p>
              <p className="text-white/75 text-base">
                Free 30-minute discovery call. No commitment, no pressure.
              </p>
            </div>
            <Link href="/book" className="btn-ghost flex-shrink-0">
              Book Your Free Call
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer body */}
      <div className="container-xl py-16">
        {/* Large watermark */}
        <div className="flex items-start justify-between mb-14 pb-14 border-b border-white/8">
          <div className="flex-1">
            {/* Brand */}
            <Link href="/" className="inline-flex flex-col mb-6">
              <span
                className="font-display font-bold text-white leading-none"
                style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', letterSpacing: '-0.04em', opacity: 0.95 }}
              >
                T2
              </span>
              <span className="font-heading font-semibold text-white/50 text-sm uppercase tracking-widest -mt-1">
                Coaching by Wendy Mader
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              T2 is where your race begins. Personalized triathlon coaching for athletes serious about swimming, biking, and running their best.
            </p>

            {/* Social */}
            <div className="flex items-center gap-2.5 mt-7">
              <a
                href="https://instagram.com/t2coachwendy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="T2 Coaching on Instagram"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-brand-primary hover:bg-brand-primary/10 flex items-center justify-center transition-all duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="white" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="T2 Coaching on Facebook"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-brand-primary hover:bg-brand-primary/10 flex items-center justify-center transition-all duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav columns */}
          <nav className="hidden lg:grid grid-cols-3 gap-x-16 gap-y-2" aria-label="Footer navigation">
            {footerNav.map((col) => (
              <div key={col.title}>
                <p className="text-white/30 text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">{col.title}</p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/60 text-sm hover:text-white transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Certifications strip */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-10 lg:mb-0">
          {certifications.map((cert) => (
            <div key={cert} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-white/40 text-xs">{cert}</span>
            </div>
          ))}
        </div>

        {/* Mobile nav */}
        <nav className="lg:hidden grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-white/8" aria-label="Footer navigation mobile">
          {footerNav.map((col) => (
            <div key={col.title}>
              <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest mb-4">{col.title}</p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/55 text-xs hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {year} T2 Coaching, LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/30 text-xs hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
