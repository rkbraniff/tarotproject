// Keep strict local types for seeds without importing Prisma types,
// so generation glitches on Windows don’t break typechecking here.

export type TarotSeed = {
  name: string
  arcana: 'MAJOR' | 'MINOR'
  suit?: 'WANDS' | 'CUPS' | 'SWORDS' | 'PENTACLES'
  number?: number | null
  rank?: string | null
  keywords: string[]
}

const major: TarotSeed[] = [
  { name: 'The Fool', arcana: 'MAJOR', number: 0, rank: null, keywords: ['beginnings','innocence','leap of faith'] },
  { name: 'The Magician', arcana: 'MAJOR', number: 1, rank: null, keywords: ['willpower','manifest','skill'] },
  { name: 'The High Priestess', arcana: 'MAJOR', number: 2, rank: null, keywords: ['intuition','mystery','inner voice'] },
  { name: 'The Empress', arcana: 'MAJOR', number: 3, rank: null, keywords: ['nurture','abundance','creation'] },
  { name: 'The Emperor', arcana: 'MAJOR', number: 4, rank: null, keywords: ['structure','authority','stability'] },
  { name: 'The Hierophant', arcana: 'MAJOR', number: 5, rank: null, keywords: ['tradition','teaching','beliefs'] },
  { name: 'The Lovers', arcana: 'MAJOR', number: 6, rank: null, keywords: ['union','choices','alignment'] },
  { name: 'The Chariot', arcana: 'MAJOR', number: 7, rank: null, keywords: ['drive','victory','direction'] },
  { name: 'Strength', arcana: 'MAJOR', number: 8, rank: null, keywords: ['courage','patience','compassion'] },
  { name: 'The Hermit', arcana: 'MAJOR', number: 9, rank: null, keywords: ['solitude','search','wisdom'] },
  { name: 'Wheel of Fortune', arcana: 'MAJOR', number: 10, rank: null, keywords: ['cycles','change','destiny'] },
  { name: 'Justice', arcana: 'MAJOR', number: 11, rank: null, keywords: ['truth','fairness','cause and effect'] },
  { name: 'The Hanged Man', arcana: 'MAJOR', number: 12, rank: null, keywords: ['surrender','pause','new view'] },
  { name: 'Death', arcana: 'MAJOR', number: 13, rank: null, keywords: ['ending','transition','rebirth'] },
  { name: 'Temperance', arcana: 'MAJOR', number: 14, rank: null, keywords: ['balance','blend','moderation'] },
  { name: 'The Devil', arcana: 'MAJOR', number: 15, rank: null, keywords: ['bondage','shadow','attachment'] },
  { name: 'The Tower', arcana: 'MAJOR', number: 16, rank: null, keywords: ['upheaval','revelation','release'] },
  { name: 'The Star', arcana: 'MAJOR', number: 17, rank: null, keywords: ['hope','healing','guidance'] },
  { name: 'The Moon', arcana: 'MAJOR', number: 18, rank: null, keywords: ['uncertainty','dreams','intuition'] },
  { name: 'The Sun', arcana: 'MAJOR', number: 19, rank: null, keywords: ['vitality','joy','clarity'] },
  { name: 'Judgement', arcana: 'MAJOR', number: 20, rank: null, keywords: ['awakening','calling','renewal'] },
  { name: 'The World', arcana: 'MAJOR', number: 21, rank: null, keywords: ['completion','wholeness','integration'] }
]

const ranks = [null,'Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'] as const
const courts = ['Page','Knight','Queen','King'] as const

function prettySuit(suit: NonNullable<TarotSeed['suit']>) {
  // Convert e.g. 'PENTACLES' -> 'Pentacles'
  return suit.charAt(0) + suit.slice(1).toLowerCase()
}

function suitKeywords(suit: TarotSeed['suit']): string[] {
  switch (suit) {
    case 'WANDS': return ['inspiration','action','growth']
    case 'CUPS': return ['emotion','relationships','intuition']
    case 'SWORDS': return ['thought','conflict','clarity']
    case 'PENTACLES': return ['material','work','stability']
    default: return []
  }
}

function pipKeywords(n: number, suit: NonNullable<TarotSeed['suit']>): string[] {
  const base = suitKeywords(suit)
  const numSense = ['seed','duality','initial progress','foundation','challenge','harmony','assessment','movement','fruition','culmination'][n-1] || 'essence'
  return [numSense, ...base]
}

function courtKeywords(rank: string, suit: NonNullable<TarotSeed['suit']>): string[] {
  const base = suitKeywords(suit)
  const map: Record<string,string> = {
    Page: 'study', Knight: 'pursuit', Queen: 'maturity', King: 'mastery'
  }
  return [map[rank] || 'role', ...base]
}

function buildMinor(): TarotSeed[] {
  const suits: NonNullable<TarotSeed['suit']>[] = ['WANDS','CUPS','SWORDS','PENTACLES']
  const out: TarotSeed[] = []
  for (const s of suits) {
    // Ace..10
    for (let n = 1; n <= 10; n++) {
      const name = `${(ranks[n] as string)} of ${prettySuit(s)}`
      out.push({ name, arcana: 'MINOR', suit: s, number: n, rank: n === 1 ? 'Ace' : null, keywords: pipKeywords(n, s) })
    }
    // Courts
    for (const r of courts) {
      const name = `${r} of ${prettySuit(s)}`
      out.push({ name, arcana: 'MINOR', suit: s, number: null, rank: r, keywords: courtKeywords(r, s) })
    }
  }
  return out
}

export const rwsCards: TarotSeed[] = [...major, ...buildMinor()]
