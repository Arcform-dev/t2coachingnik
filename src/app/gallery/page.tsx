'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

type Category = 'all' | 'swim' | 'bike' | 'run' | 'team'

const galleryImages = [
  { src: '/images/gallery01.jpg', alt: 'Athletes running together on an open road with mountains in the background', category: 'run' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/gallery02.jpg', alt: 'Triathlete running on a coastal road in race gear', category: 'run' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/gallery03.jpg', alt: 'Open water swimmers in wetsuits during a triathlon swim leg', category: 'swim' as Category, span: 'col-span-1 md:col-span-1 md:row-span-2' },
  { src: '/images/gallery04.jpg', alt: 'Swimmer training laps in a pool with focused technique', category: 'swim' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/gallery05.jpg', alt: 'Two cyclists high-fiving after a ride', category: 'bike' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/gallery06.jpg', alt: 'Triathlete racing on a time-trial bike at competition speed', category: 'bike' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/gallery07.jpg', alt: 'Swimmer powering through open water with a strong freestyle stroke', category: 'swim' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/gallery08.jpg', alt: 'Runner training on an open road under a blue sky', category: 'run' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/training.png', alt: 'Coach Wendy stretching with athletes before a training session', category: 'team' as Category, span: 'col-span-1 row-span-1' },
  { src: '/images/consultation.png', alt: 'Coach reviewing a training plan with athletes poolside', category: 'team' as Category, span: 'col-span-1 row-span-1' },
]

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'All Photos' },
  { key: 'swim', label: 'Swim' },
  { key: 'bike', label: 'Bike' },
  { key: 'run', label: 'Run' },
  { key: 'team', label: 'Team' },
]

export default function GalleryPage() {
  useScrollAnimation()
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const filtered = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  const openLightbox = (index: number) => setLightbox(index)
  const closeLightbox = () => setLightbox(null)
  const nextImage = () => {
    if (lightbox !== null) setLightbox((lightbox + 1) % filtered.length)
  }
  const prevImage = () => {
    if (lightbox !== null) setLightbox((lightbox - 1 + filtered.length) % filtered.length)
  }

  return (
    <>
      {/* HERO */}
      <section className="relative pt-36 pb-20 bg-midnight overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 20% 80%, rgba(59,158,204,0.12) 0%, transparent 55%), #0F1C2E' }} />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-brand-primary" aria-hidden="true" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '72px 72px' }} aria-hidden="true" />
        <div className="container-xl relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7 scroll-animate">
              <span className="block w-8 h-px bg-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-brand-primary text-xs font-semibold uppercase tracking-[0.14em]">Photo Library</span>
            </div>
            <h1
              className="font-display font-bold text-white scroll-animate scroll-animate-delay-1"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: '0.88', letterSpacing: '-0.035em' }}
            >
              A Glimpse Into Our<br /><span className="text-brand-primary">Athletes' Journey.</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed mt-8 max-w-xl scroll-animate scroll-animate-delay-2">
              From open water to the finish line — moments from the athletes, races, and training sessions that make T2 Coaching what it is.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section-padding bg-white">
        <div className="container-xl">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-10 scroll-animate">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-midnight text-white'
                    : 'bg-chalk border border-rule text-slate-text hover:border-brand-primary/50 hover:text-brand-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <span className="ml-auto text-slate-text/50 text-sm self-center">{filtered.length} photos</span>
          </div>

          {/* Masonry-style grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 scroll-animate">
            {filtered.map((img, i) => (
              <button
                key={img.src}
                onClick={() => openLightbox(i)}
                className="block w-full mb-4 break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-midnight/0 group-hover:bg-midnight/30 transition-colors duration-300 flex items-end justify-start p-5">
                  <span className="text-white text-xs font-semibold uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-midnight/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {img.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LOGOS STRIP */}
      <section className="border-t border-rule py-12 bg-chalk">
        <div className="container-xl">
          <p className="text-center text-slate-text/50 text-xs uppercase tracking-widest mb-8">As Featured In</p>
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

      {/* CTA */}
      <section className="section-padding-sm bg-white border-t border-rule">
        <div className="container-xl text-center scroll-animate">
          <h3 className="font-display font-bold text-midnight mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.025em' }}>
            Ready to write your own story?
          </h3>
          <p className="text-slate-text mb-8">
            Book a free 30-minute call with Wendy and take the first step.
          </p>
          <Link href="/book" className="btn-primary">
            Book a Free Discovery Call
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-midnight/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
            aria-label="Close lightbox"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prevImage() }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
            aria-label="Previous image"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M12 4l-6 6 6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); nextImage() }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
            aria-label="Next image"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M8 4l6 6-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="max-w-5xl max-h-[85vh] px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="max-h-[85vh] w-auto mx-auto rounded-lg object-contain"
            />
            <p className="text-white/50 text-sm text-center mt-4">
              {filtered[lightbox].alt}
              <span className="text-white/30 mx-2">·</span>
              <span className="text-white/30">{lightbox + 1} / {filtered.length}</span>
            </p>
          </div>
        </div>
      )}
    </>
  )
}
