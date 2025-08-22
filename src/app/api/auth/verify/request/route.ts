import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { rateLimit } from '@/lib/ratelimit'
import crypto from 'crypto'
import { sendEmail } from '@/lib/email'

export async function POST(req: Request) {
  const rl = await rateLimit('verify-request', req as any)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  const { email } = await req.json().catch(()=>({}))
  if (!email || typeof email !== 'string') return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  const user = await prisma.user.findUnique({ where: { email } })
  if (user && !user.emailVerified) {
    const token = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 1000 * 60 * 60 * 24) // 24h
    await prisma.verificationToken.create({ data: { identifier: email, token, expires } })
    const base = process.env.NEXTAUTH_URL || 'http://localhost:3000'
    const url = `${base}/verify/${token}?email=${encodeURIComponent(email)}`
    await sendEmail({ to: email, subject: 'Verify your email', html: `<p>Verify your email: <a href="${url}">${url}</a></p>` })
  }
  return NextResponse.json({ ok: true })
}
