'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Coaching', href: '/coaching' },
  { label: 'Results', href: '/results' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isDark = isHome && !scrolled
  const lifted = scrolled || !isHome

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          lifted
            ? 'bg-white/96 backdrop-blur-md border-b border-rule/80'
            : 'bg-transparent'
        }`}
      >
        <div className="container-xl py-4 md:py-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group" onClick={() => setMenuOpen(false)}>
            <span
              className={`font-display font-bold leading-none transition-colors duration-300 ${
                isDark ? 'text-white' : 'text-midnight'
              }`}
              style={{ fontSize: '1.625rem', letterSpacing: '-0.04em' }}
            >
              T2
            </span>
            <span
              className={`hidden sm:block transition-colors duration-300 select-none ${
                isDark ? 'text-white/20' : 'text-[#E2EBF0]'
              }`}
              aria-hidden="true"
            >
              |
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span
                className={`font-heading font-semibold text-sm leading-none transition-colors duration-300 ${
                  isDark ? 'text-white/80' : 'text-midnight'
                }`}
              >
                Coaching
              </span>
              <span
                className={`text-[10px] font-body uppercase tracking-widest mt-0.5 transition-colors duration-300 ${
                  isDark ? 'text-white/30' : 'text-slate-text/50'
                }`}
              >
                by Wendy Mader
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" role="navigation">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-heading font-semibold tracking-wide rounded-full transition-colors duration-200 ${
                    active
                      ? 'text-brand-primary'
                      : isDark
                        ? 'text-white/65 hover:text-white'
                        : 'text-slate-text hover:text-midnight hover:bg-chalk'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-primary" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/book"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 ${
                isDark
                  ? 'bg-brand-primary text-white hover:bg-brand-dark shadow-cta'
                  : 'bg-midnight text-white hover:bg-brand-dark'
              }`}
            >
              Book a Free Call
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className={`md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] rounded-lg transition-colors ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-chalk'
            }`}
          >
            <span
              className={`block h-px transition-all duration-300 origin-center ${
                isDark ? 'bg-white' : 'bg-midnight'
              } ${menuOpen ? 'w-5 rotate-45 translate-y-[6px]' : 'w-5'}`}
            />
            <span
              className={`block h-px w-4 transition-all duration-300 ${
                isDark ? 'bg-white' : 'bg-midnight'
              } ${menuOpen ? 'opacity-0 w-0' : ''}`}
            />
            <span
              className={`block h-px transition-all duration-300 origin-center ${
                isDark ? 'bg-white' : 'bg-midnight'
              } ${menuOpen ? 'w-5 -rotate-45 -translate-y-[6px]' : 'w-5'}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-midnight/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-white flex flex-col shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer header */}
          <div className="px-6 pt-5 pb-4 border-b border-rule flex items-center justify-between">
            <span className="font-display font-bold text-midnight tracking-tight" style={{ fontSize: '1.25rem', letterSpacing: '-0.03em' }}>
              T2 Coaching
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="w-8 h-8 rounded-full hover:bg-chalk flex items-center justify-center text-slate-text transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col px-3 pt-3 gap-0.5 flex-1" role="navigation">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center py-3 px-3 rounded-xl font-heading font-semibold text-base transition-colors ${
                pathname === '/' ? 'bg-brand-mist text-brand-primary' : 'text-midnight hover:bg-chalk'
              }`}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center py-3 px-3 rounded-xl font-heading font-semibold text-base transition-colors ${
                    active ? 'bg-brand-mist text-brand-primary' : 'text-midnight hover:bg-chalk'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Drawer CTA */}
          <div className="p-6 border-t border-rule">
            <Link
              href="/book"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full justify-center"
            >
              Book a Free Call
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <p className="text-center text-slate-text/50 text-xs mt-3">Free 30-min call. No commitment.</p>
          </div>
        </div>
      </div>
    </>
  )
}
