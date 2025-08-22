import { prisma } from '@/lib/prisma'

type Card = {
  id: string
  name: string
  arcana: 'MAJOR' | 'MINOR'
  suit: 'WANDS' | 'CUPS' | 'SWORDS' | 'PENTACLES' | null
  number: number | null
  rank: string | null
  keywords: string[]
  upright: string | null
  reversed: string | null
  image: string | null
}

export const dynamic = 'force-dynamic'

export default async function DeckPage() {
  const cards = (await prisma.tarotCard.findMany({
    orderBy: [
      { arcana: 'asc' },
      { suit: 'asc' },
      { number: 'asc' },
      { name: 'asc' }
    ]
  })) as Card[]

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Tarot Deck Preview</h1>
      <p className="mt-2 text-muted-foreground">
        {cards.length > 0
          ? `${cards.length} cards loaded from the database.`
          : 'No cards found. Try running pnpm run db:seed.'}
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {cards.map((c: Card) => (
          <article
            key={c.id}
            className="rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow p-5"
          >
            <header className="mb-3">
              <h2 className="text-xl font-medium">{c.name}</h2>
              <p className="text-sm text-muted-foreground">
                {c.arcana}
                {c.suit ? ` • ${c.suit}` : ''}
                {typeof c.number === 'number' ? ` • ${c.number}` : c.rank ? ` • ${c.rank}` : ''}
              </p>
            </header>
            {Array.isArray(c.keywords) && c.keywords.length > 0 && (
              <p className="text-sm leading-relaxed">
                <span className="text-muted-foreground">Keywords:</span> {c.keywords.join(', ')}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
