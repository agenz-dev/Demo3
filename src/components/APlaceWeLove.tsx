import { useScrollReveal } from '../hooks/useScrollReveal'

export function APlaceWeLove() {
  const quoteRef  = useScrollReveal<HTMLDivElement>(0.2)
  const proseRef  = useScrollReveal<HTMLDivElement>(0.2)

  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: '85vh' }}
    >
      {/* Full-bleed background photo */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=80&auto=format&fit=crop"
          alt="Turquoise ocean meeting white sand at golden hour"
          className="img-cover"
          style={{ filter: 'brightness(0.42) saturate(0.7)' }}
        />
      </div>

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(13,12,11,0.7) 0%, transparent 60%, rgba(13,12,11,0.5) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(13,12,11,0.3) 0%, transparent 30%, transparent 65%, rgba(13,12,11,0.9) 100%)',
        }}
      />

      {/* Section label — top left */}
      <div
        className="absolute top-12 left-8 md:left-16 z-20"
      >
        <p
          className="font-sans text-brand-rust text-xs tracking-widest uppercase"
          style={{ letterSpacing: '0.25em' }}
        >
          A Place We Love
        </p>
      </div>

      {/* Content container */}
      <div
        className="relative z-20 max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-end"
        style={{ minHeight: '85vh', paddingBottom: '6rem' }}
      >
        <div className="max-w-3xl">
          {/* Large overlapping pull quote */}
          <div ref={quoteRef} className="reveal reveal-delay-1 mb-8">
            <blockquote
              className="font-serif italic text-brand-text"
              style={{
                fontSize: 'clamp(1.6rem, 3.8vw, 3rem)',
                lineHeight: 1.25,
                letterSpacing: '0.01em',
              }}
            >
              "Zanzibar smells like cloves and salt and something older than both — 
              the particular sweetness of a place that has been meeting the sea
              for longer than memory."
            </blockquote>
            <div className="flex items-center gap-4 mt-5">
              <div className="w-10 h-px bg-brand-rust opacity-50" />
              <span className="font-serif italic text-brand-rust text-sm">
                Zanzibar Archipelago
              </span>
              <span className="text-brand-warm opacity-30 text-xs">·</span>
              <span className="font-sans text-brand-warm text-xs opacity-50 tracking-wide">
                Tanzania
              </span>
            </div>
          </div>

          {/* Prose paragraph */}
          <div ref={proseRef} className="reveal reveal-delay-3">
            <p
              className="font-sans text-brand-warm leading-relaxed opacity-80"
              style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)', maxWidth: '560px' }}
            >
              Stone Town does not perform for tourists. Its alleyways narrow into private 
              conversations. The dhow fishermen leave before dawn. There is a quality to
              the late afternoon light here — amber and thick as honey — that makes you
              want to stay past your visa.
            </p>

            <div className="flex items-center gap-6 mt-8">
              <a href="#" className="read-link">
                Read the full feature <span>→</span>
              </a>
              <span className="font-sans text-brand-warm text-xs opacity-40 tracking-wide">
                12 min read
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
