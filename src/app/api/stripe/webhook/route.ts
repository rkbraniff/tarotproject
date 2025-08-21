import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { rateLimit } from '@/lib/ratelimit'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const rl = await rateLimit('webhook', req)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  const sig = req.headers.get('stripe-signature')
  if (!sig) return NextResponse.json({ error: 'No signature' }, { status: 400 })

  const raw = await req.text()
  let event
  try {
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook signature verification failed: ${err.message}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any
    const bookingId = session.metadata?.bookingId as string | undefined
    if (bookingId) {
      await prisma.booking.update({
        where: { id: bookingId },
        data: { status: 'CONFIRMED', stripeSession: session.id }
      })
    }
  }

  return NextResponse.json({ received: true })
}
