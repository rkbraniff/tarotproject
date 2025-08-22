import { NextResponse } from 'next/server'
import { rateLimit } from '@/lib/ratelimit'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'
import { sendEmail } from '@/lib/email'

export async function POST(req: Request) {
  const rl = await rateLimit('reset', req as any)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  const { email } = await req.json().catch(()=>({}))
  if (!email || typeof email !== 'string') return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  const user = await prisma.user.findUnique({ where: { email } })
  if (user) {
    const token = crypto.randomBytes(32).toString('hex')
    const expires = new Date(Date.now() + 1000 * 60 * 30) // 30 minutes
  await (prisma as any).passwordResetToken.create({ data: { token, userId: user.id, expires } })
    const base = process.env.NEXTAUTH_URL || 'http://localhost:3000'
    const url = `${base}/reset-password/${token}`
    await sendEmail({ to: email, subject: 'Reset your password', html: `<p>Reset your password: <a href="${url}">${url}</a></p>` })
  }
  return NextResponse.json({ ok: true })
}
