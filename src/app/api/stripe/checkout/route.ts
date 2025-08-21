import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { checkoutSchema } from '@/lib/validators'
import { getServerAuthSession } from '@/lib/auth'
import { rateLimit } from '@/lib/ratelimit'

export async function POST(req: NextRequest) {
  const rl = await rateLimit('checkout', req)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })

  const session = await getServerAuthSession()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const json = await req.json()
  const parsed = checkoutSchema.safeParse(json)
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

  const { bookingId, priceId } = parsed.data
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } })
  if (!booking || booking.clientId !== session.user.id)
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const allowed = [process.env.STRIPE_PRICE_ID_30MIN, process.env.STRIPE_PRICE_ID_60MIN].filter(Boolean)
  if (!allowed.includes(priceId)) {
    return NextResponse.json({ error: 'Invalid price' }, { status: 400 })
  }

  const checkout = await stripe.checkout.sessions.create({
    mode: 'payment',
  line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXTAUTH_URL}/dashboard/bookings?status=success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/reader?status=cancelled`,
    metadata: { bookingId }
  })

  return NextResponse.json({ url: checkout.url })
}
