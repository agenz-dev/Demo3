import { useEffect, useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function LatestDispatch() {
  const sectionRef = useScrollReveal<HTMLElement>()
  const contentRef = useScrollReveal<HTMLDivElement>()
  const imgWrapRef = useRef<HTMLDivElement>(null)

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const el = imgWrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const windowH = window.innerHeight
      if (rect.bottom < 0 || rect.top > windowH) return
      const progress = (windowH - rect.top) / (windowH + rect.height)
      const shift = (progress - 0.5) * 80
      const img = el.querySelector('img')
      if (img) (img as HTMLImageElement).style.transform = `translateY(${shift}px) scale(1.12)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="reveal bg-brand-muted"
      style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <div className="ornament-rule mb-14">
          <span
            className="font-sans text-brand-rust text-xs tracking-widest uppercase whitespace-nowrap"
            style={{ letterSpacing: '0.25em' }}
          >
            Latest Dispatch
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-0 items-stretch min-h-[520px]">
          {/* Atmospheric photo */}
          <div
            ref={imgWrapRef}
            className="relative overflow-hidden"
            style={{ minHeight: '420px' }}
          >
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80&auto=format&fit=crop"
              alt="Train window looking out over misty mountains"
              className="img-cover"
              style={{ transition: 'transform 0.05s linear', transform: 'scale(1.12)' }}
            />
            {/* Image overlay */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, transparent 70%, #1a1714 100%)' }}
            />
          </div>

          {/* Essay details */}
          <div
            ref={contentRef}
            className="reveal reveal-delay-2 bg-brand-card flex flex-col justify-center px-10 md:px-14 py-14"
          >
            <span className="stamp-tag mb-6">Personal Essay</span>

            <h2
              className="font-serif text-brand-text mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', lineHeight: 1.1 }}
            >
              On Slowness, and What the Fog Knew Before I Did
            </h2>

            {/* Pull quote */}
            <blockquote
              className="font-serif italic text-brand-warm my-6 pl-5"
              style={{
                fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
                borderLeft: '2px solid rgba(184,92,56,0.4)',
                lineHeight: 1.5,
              }}
            >
              "There are mornings when the train slows and the world outside blurs into something
              almost abstract — and you realize the journey was never about arriving."
            </blockquote>

            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-brand-rust opacity-40" />
              <p
                className="font-serif italic text-brand-rust text-sm"
                style={{ fontSize: '0.9rem' }}
              >
                Mireille Fontaine
              </p>
              <span className="text-brand-warm opacity-30 text-xs">·</span>
              <p className="font-sans text-brand-warm opacity-50 text-xs tracking-wide">
                8 min read
              </p>
            </div>

            <p className="font-sans text-brand-warm text-sm leading-relaxed mb-8 opacity-80">
              Somewhere between Tbilisi and the Black Sea coast, I stopped checking my phone. The
              fog that morning had swallowed the fields whole, leaving only the rhythm of the
              tracks and a silence that felt almost instructive.
            </p>

            <a href="#" className="read-link self-start">
              Read this dispatch <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
