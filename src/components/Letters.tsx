import { useScrollReveal } from '../hooks/useScrollReveal'

const letters = [
  {
    id: 1,
    text: "Passage changed how I plan — or rather, how I stopped planning. Last autumn I spent three weeks in Lisbon with no itinerary, just your guide to unscheduled mornings. It was the best trip of my adult life.",
    author: 'Ines R.',
    from: 'Montréal, Canada',
    rotate: '-rotate-1',
    stamp: 'LX',
  },
  {
    id: 2,
    text: "I read the Oaxaca dispatch on a delayed train somewhere in Andalusia. By the time I arrived, the delay felt like a gift. Passage has this quiet way of reframing things.",
    author: 'Thomas W.',
    from: 'Berlin, Germany',
    rotate: 'rotate-1',
    stamp: 'OA',
  },
  {
    id: 3,
    text: "I've subscribed to travel magazines for twenty years. Nothing has ever felt this personal. Like a letter from a friend who actually went somewhere and came back changed.",
    author: 'Amara O.',
    from: 'Lagos, Nigeria',
    rotate: '-rotate-2',
    stamp: 'PG',
  },
]

type Letter = (typeof letters)[0]

function PostCard({ letter, delayClass }: { letter: Letter; delayClass: string }) {
  const cardRef = useScrollReveal<HTMLDivElement>(0.1)

  return (
    <div
      ref={cardRef}
      className={`reveal ${delayClass} ${letter.rotate} postcard p-7 md:p-8`}
      style={{ borderRadius: '2px' }}
    >
      {/* Stamp */}
      <div className="flex justify-end mb-6">
        <div
          className="flex items-center justify-center font-serif italic text-brand-rust"
          style={{
            width: '2.8rem',
            height: '3.2rem',
            border: '1px solid rgba(184,92,56,0.4)',
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            background: 'rgba(184,92,56,0.05)',
          }}
        >
          {letter.stamp}
        </div>
      </div>

      {/* Ruled line */}
      <div
        className="w-full mb-5"
        style={{ borderBottom: '1px dashed rgba(42,36,32,0.3)' }}
      />

      {/* Body */}
      <p
        className="font-serif italic leading-relaxed mb-6"
        style={{ fontSize: 'clamp(0.92rem, 1.4vw, 1.05rem)', color: '#3a2e28' }}
      >
        "{letter.text}"
      </p>

      {/* Signature */}
      <div style={{ borderTop: '1px solid rgba(42,36,32,0.15)', paddingTop: '1rem' }}>
        <p className="font-serif italic" style={{ fontSize: '1rem', color: '#7a4028' }}>
          — {letter.author}
        </p>
        <p
          className="font-sans text-xs mt-1 opacity-50"
          style={{ color: '#5a4030', letterSpacing: '0.08em' }}
        >
          {letter.from}
        </p>
      </div>
    </div>
  )
}

export function Letters() {
  const headRef = useScrollReveal<HTMLDivElement>()
  const delays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3']

  return (
    <section
      className="bg-brand-dark"
      style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div ref={headRef} className="reveal text-center mb-16">
          <p
            className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-4"
            style={{ letterSpacing: '0.25em' }}
          >
            Letters from Readers
          </p>
          <h2
            className="font-serif text-brand-text font-light"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            What Travelers Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start">
          {letters.map((letter, i) => (
            <PostCard key={letter.id} letter={letter} delayClass={delays[i] ?? ''} />
          ))}
        </div>
      </div>
    </section>
  )
}
