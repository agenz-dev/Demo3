import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Subscribe() {
  const [email, setEmail]     = useState('')
  const [sent, setSent]       = useState(false)
  const [focused, setFocused] = useState(false)

  const sectionRef = useScrollReveal<HTMLElement>()
  const contentRef = useScrollReveal<HTMLDivElement>(0.2)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSent(true)
    }
  }

  return (
    <section
      id="subscribe"
      ref={sectionRef}
      className="reveal bg-brand-muted"
      style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
    >
      <div className="max-w-2xl mx-auto px-6 md:px-12 text-center">
        <div ref={contentRef} className="reveal">
          {/* Ornament */}
          <div className="flex justify-center mb-8">
            <span className="text-brand-rust opacity-40 text-lg">✦</span>
          </div>

          <p
            className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-6"
            style={{ letterSpacing: '0.25em' }}
          >
            Subscribe
          </p>

          <h2
            className="font-serif text-brand-text font-light mb-5"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
          >
            Slow words for slow travelers.
          </h2>

          <p className="font-sans text-brand-warm opacity-70 mb-10 leading-relaxed text-sm">
            New dispatches, when the moment is right.
            <br />
            No algorithms. No rush. Just writing that earns your attention.
          </p>

          {!sent ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="your@address.com"
                className="flex-1 bg-transparent font-sans text-brand-text text-sm px-4 py-3 outline-none placeholder:text-brand-warm placeholder:opacity-30"
                style={{
                  border: '1px solid',
                  borderColor: focused
                    ? 'rgba(184,92,56,0.6)'
                    : 'rgba(232,223,200,0.15)',
                  borderRadius: '1px',
                  transition: 'border-color 0.3s ease',
                }}
              />
              <button
                type="submit"
                className="font-sans text-xs tracking-widest uppercase px-6 py-3 text-brand-cream transition-all duration-300"
                style={{
                  letterSpacing: '0.2em',
                  background: '#b85c38',
                  border: '1px solid #b85c38',
                  borderRadius: '1px',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => {
                  ;(e.target as HTMLButtonElement).style.background = 'transparent'
                  ;(e.target as HTMLButtonElement).style.color = '#b85c38'
                }}
                onMouseLeave={e => {
                  ;(e.target as HTMLButtonElement).style.background = '#b85c38'
                  ;(e.target as HTMLButtonElement).style.color = '#f5ede0'
                }}
              >
                Send it
              </button>
            </form>
          ) : (
            <p className="font-serif italic text-brand-rust text-lg">
              Welcome to the slow lane. Your first dispatch is on its way.
            </p>
          )}

          <p className="font-sans text-brand-warm opacity-30 text-xs mt-6 tracking-wide">
            Unsubscribe any time. We write when we have something worth saying.
          </p>
        </div>
      </div>
    </section>
  )
}
