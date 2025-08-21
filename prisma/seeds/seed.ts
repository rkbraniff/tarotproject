/*
  Minimal seed creating an admin and a reader with availability JSON.
  Note: For credentials auth, you'd store password hashes separately; this is a stub.
*/
import { PrismaClient } from '@prisma/client'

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
}

main().finally(() => prisma.$disconnect())
