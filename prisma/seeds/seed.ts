/*
  Minimal seed creating an admin and a reader with availability JSON.
  Note: For credentials auth, you'd store password hashes separately; this is a stub.
*/
import { PrismaClient } from '@prisma/client'
import { rwsCards } from './rws'

const prisma = new PrismaClient()

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', name: 'Admin', role: 'ADMIN' }
  })

  const reader = await prisma.user.upsert({
    where: { email: 'reader@example.com' },
    update: {},
    create: { email: 'reader@example.com', name: 'Reader One', role: 'READER' }
  })

  await prisma.readerProfile.upsert({
    where: { userId: reader.id },
    update: {},
    create: {
      userId: reader.id,
      bio: 'Experienced tarot reader.',
      availability: {
        blocks: [
          { day: 'Mon', start: '10:00', end: '14:00' },
          { day: 'Wed', start: '12:00', end: '16:00' }
        ]
      } as any
    }
  })

  console.log({ admin, reader })

  // Seed Tarot Cards if empty (skip if model doesn't exist in schema)
  const clientAny = prisma as any
  if (clientAny.tarotCard) {
    const count = await clientAny.tarotCard.count()
    if (count === 0) {
        await clientAny.tarotCard.createMany({
          data: rwsCards.map(c => ({
            name: c.name,
            arcana: c.arcana, // 'MAJOR' | 'MINOR'
            suit: c.suit, // 'WANDS' | 'CUPS' | 'SWORDS' | 'PENTACLES' | undefined
            number: c.number ?? null,
            rank: c.rank ?? null,
            keywords: c.keywords,
            // image paths can be added later into public/cards/*
          })),
          skipDuplicates: true
        })
      console.log(`Seeded ${rwsCards.length} tarot cards`)
    }
  } else {
    console.warn('TarotCard model not found in Prisma schema; skipping tarot card seed.')
  }
}

main().finally(() => prisma.$disconnect())
