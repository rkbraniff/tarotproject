import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { rateLimit } from '@/lib/ratelimit'
import { resetPasswordConfirmSchema } from '@/lib/validators'
import bcrypt from 'bcrypt'

export async function POST(req: Request) {
  const rl = await rateLimit('reset-confirm', req as any)
  if (!rl.ok) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })

  const json = await req.json().catch(() => ({}))
  const parse = resetPasswordConfirmSchema.safeParse(json)
  if (!parse.success) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  const { token, password } = parse.data

  // cast prisma to any to avoid stale Prisma client types during migration churn
  const record = await (prisma as any).passwordResetToken.findUnique({ where: { token } })
  if (!record || record.expires < new Date()) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })
  }
  const hash = await bcrypt.hash(password, 10)
  await prisma.$transaction([
    prisma.user.update({ where: { id: record.userId }, data: { passwordHash: hash } as any }),
    (prisma as any).passwordResetToken.delete({ where: { token } })
  ])
  return NextResponse.json({ ok: true })
}
