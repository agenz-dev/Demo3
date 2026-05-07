import { useScrollReveal } from '../hooks/useScrollReveal'

const articles = [
  {
    id: 1,
    category: 'Field Notes',
    title: 'The Markets of Oaxaca and the Language of Colour',
    teaser:
      'Every mole is a sentence. Every mercado a paragraph. Learning to read a city through what it sells.',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80&auto=format&fit=crop',
    alt: 'Colourful market stalls with textiles',
    span: 'col-span-1 md:col-span-2',
    imageH: 'h-56 md:h-72',
  },
  {
    id: 2,
    category: 'Solitude',
    title: 'Three Days in a Mountain Village with No Wi-Fi',
    teaser: 'What happens when silence is the only conversation available.',
    image:
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=700&q=80&auto=format&fit=crop',
    alt: 'Lone tent in a misty mountain valley',
    span: 'col-span-1',
    imageH: 'h-52',
  },
  {
    id: 3,
    category: 'Ceremony',
    title: 'Watching the Tea Ceremony at Dusk, Kyoto',
    teaser:
      'A ritual so unhurried it resets your relationship with time itself.',
    image:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&q=80&auto=format&fit=crop',
    alt: 'Japanese tea ceremony objects at dusk',
    span: 'col-span-1',
    imageH: 'h-52',
  },
  {
    id: 4,
    category: 'Road',
    title: 'The Atlantic Coast Highway: Portugal to Morocco',
    teaser: "One coastline, two worlds, and the strange feeling that the ocean knows something you don't.",
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=700&q=80&auto=format&fit=crop',
    alt: 'Empty coastal road with ocean view',
    span: 'col-span-1 md:col-span-2',
    imageH: 'h-56 md:h-64',
  },
]

function ArticleCard({
  article,
  delayClass,
}: {
  article: (typeof articles)[0]
  delayClass: string
}) {
  const ref = useScrollReveal<HTMLDivElement>(0.1)

  return (
    <div
      ref={ref}
      className={`reveal ${delayClass} ${article.span} group cursor-pointer`}
    >
      <div
        className="overflow-hidden mb-4"
        style={{ borderRadius: '1px' }}
      >
        <img
          src={article.image}
          alt={article.alt}
          className={`w-full ${article.imageH} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
        />
      </div>
      <span className="stamp-tag mb-3 inline-block">{article.category}</span>
      <h3
        className="font-serif text-brand-text mb-3 leading-tight group-hover:text-brand-cream transition-colors duration-300"
        style={{ fontSize: 'clamp(1.1rem, 2vw, 1.45rem)' }}
      >
        {article.title}
      </h3>
      <p className="font-sans text-brand-warm text-sm leading-relaxed mb-4 opacity-70">
        {article.teaser}
      </p>
      <a href="#" className="read-link">
        Read <span>→</span>
      </a>
    </div>
  )
}

export function FromTheJournal() {
  const headRef = useScrollReveal<HTMLDivElement>()

  return (
    <section
      id="journal"
      className="bg-brand-dark"
      style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div ref={headRef} className="reveal flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <p
              className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-3"
              style={{ letterSpacing: '0.25em' }}
            >
              From the Journal
            </p>
            <h2
              className="font-serif text-brand-text font-light"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
            >
              Recent Dispatches
            </h2>
          </div>
          <a href="#" className="read-link self-end">
            View all issues <span>→</span>
          </a>
        </div>

        {/* Asymmetric editorial grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
          style={{ alignItems: 'start' }}
        >
          {articles.map((article, i) => {
            const delays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-4']
            return (
              <ArticleCard key={article.id} article={article} delayClass={delays[i] ?? ''} />
            )
          })}
        </div>
      </div>
    </section>
  )
}
