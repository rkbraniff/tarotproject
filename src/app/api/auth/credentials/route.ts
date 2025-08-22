import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { signupSchema } from '@/lib/validators'
import { rateLimit } from '@/lib/ratelimit'
import bcrypt from 'bcrypt'
import { sendEmail } from '@/lib/email'
import crypto from 'crypto'

export async function POST(req: Request) {
  try {
  const rl = await rateLimit('signup', req as any)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    const body = await req.json()
    if (body?.website) {
      return NextResponse.json({ ok: true })
    }
    const parsed = signupSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input', details: parsed.error.flatten() }, { status: 400 })
    }
    const { name, email, password } = parsed.data

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 })
    }
    const passwordHash = await bcrypt.hash(password, 12)
    // Note: after adding passwordHash to Prisma schema, run `pnpm db:migrate` then `pnpm db:generate`.
    const user = await prisma.user.create({
      data: { name, email, passwordHash, role: 'CLIENT', clientProfile: { create: {} } } as any
    })
    // fire-and-forget verification email
    try {
      const token = crypto.randomBytes(32).toString('hex')
      const expires = new Date(Date.now() + 1000 * 60 * 60 * 24)
      await prisma.verificationToken.create({ data: { identifier: email, token, expires } })
      const base = process.env.NEXTAUTH_URL || 'http://localhost:3000'
      const url = `${base}/verify/${token}?email=${encodeURIComponent(email)}`
      await sendEmail({ to: email, subject: 'Verify your email', html: `<p>Verify your email: <a href="${url}">${url}</a></p>` })
    } catch {}
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
