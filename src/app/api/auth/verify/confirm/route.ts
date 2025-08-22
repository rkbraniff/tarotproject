import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  const { token, email } = await req.json().catch(()=>({}))
  if (!token || !email) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  const vt = await prisma.verificationToken.findUnique({ where: { token } })
  if (!vt || vt.identifier !== email || vt.expires < new Date()) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })
  }
  await prisma.$transaction([
    prisma.user.update({ where: { email }, data: { emailVerified: new Date() } }),
    prisma.verificationToken.delete({ where: { token } })
  ])
  return NextResponse.json({ ok: true })
}
