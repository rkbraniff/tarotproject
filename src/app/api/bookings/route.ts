import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { bookingCreateSchema } from '@/lib/validators'
import { getServerAuthSession } from '@/lib/auth'
import { rateLimit } from '@/lib/ratelimit'

export async function POST(req: NextRequest) {
  const rl = await rateLimit('bookings', req)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })

  const session = await getServerAuthSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const parsed = bookingCreateSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const { readerId, startISO, endISO } = parsed.data
  try {
    const booking = await prisma.booking.create({
      data: {
        clientId: session.user.id,
        readerId,
        start: new Date(startISO),
        end: new Date(endISO)
      }
    })
    return NextResponse.json(booking)
  } catch (e: any) {
    if (e.code === 'P2002') {
      return NextResponse.json({ error: 'Timeslot already booked' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Unknown error' }, { status: 500 })
  }
}
