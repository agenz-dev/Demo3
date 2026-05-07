import { useEffect, useRef, useState } from 'react'
import { ShaderAnimation } from './ShaderAnimation'

export function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(t)
  }, [])

  const handleScroll = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
  }

  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Subtle text parallax on hero
    const onScroll = () => {
      if (!titleRef.current) return
      const y = window.scrollY
      titleRef.current.style.transform = `translateY(${y * 0.18}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Shader background */}
      <div className="absolute inset-0 z-0">
        <ShaderAnimation />
      </div>

      {/* Dark vignette overlays */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(13,12,11,0.55) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(13,12,11,0.3) 0%, transparent 25%, transparent 65%, rgba(13,12,11,0.85) 100%)',
        }}
      />

      {/* Top navigation bar */}
      <nav
        className="absolute top-0 left-0 right-0 z-30 flex justify-between items-center px-8 md:px-16 py-7"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 1.2s ease 0.3s',
        }}
      >
        <span
          className="font-serif text-brand-text tracking-widest text-xs uppercase"
          style={{ letterSpacing: '0.28em' }}
        >
          Est. 2024
        </span>
        <div className="flex gap-8 font-sans text-brand-text text-xs tracking-widest uppercase"
             style={{ letterSpacing: '0.2em' }}>
          <a href="#journal" className="hover:text-brand-rust transition-colors duration-300">Journal</a>
          <a href="#map"     className="hover:text-brand-rust transition-colors duration-300">Map</a>
          <a href="#subscribe" className="hover:text-brand-rust transition-colors duration-300">Subscribe</a>
        </div>
      </nav>

      {/* Hero content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1.4s ease 0.5s, transform 1.4s ease 0.5s',
          }}
        >
          {/* Eyebrow */}
          <p
            className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-6 fade-pulse"
            style={{ letterSpacing: '0.3em' }}
          >
            A Travel Journal
          </p>

          {/* Brand name */}
          <h1
            ref={titleRef}
            className="font-serif text-brand-text font-light"
            style={{
              fontSize: 'clamp(5rem, 18vw, 16rem)',
              lineHeight: 0.88,
              letterSpacing: '-0.01em',
            }}
          >
            Passage
          </h1>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 my-8">
            <div className="w-16 h-px bg-brand-rust opacity-40" />
            <span className="text-brand-rust opacity-60 text-xs">✦</span>
            <div className="w-16 h-px bg-brand-rust opacity-40" />
          </div>

          {/* Tagline */}
          <p
            className="font-serif italic text-brand-warm"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', letterSpacing: '0.02em' }}
          >
            For those who travel at the speed of feeling.
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={handleScroll}
        aria-label="Scroll down"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 cursor-pointer bg-transparent border-0 outline-none group"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 1.4s ease 1.8s',
        }}
      >
        <span
          className="font-sans text-brand-warm fade-pulse"
          style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}
        >
          Scroll
        </span>
        <div className="w-px h-10 bg-brand-warm overflow-hidden relative">
          <div className="absolute inset-0 bg-brand-rust scroll-line" />
        </div>
      </button>
    </section>
  )
}
