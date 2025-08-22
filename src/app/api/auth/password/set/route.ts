import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcrypt'

export async function POST(req: Request) {
  const session = await getServerAuthSession()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { password } = await req.json().catch(()=>({}))
  if (!password || typeof password !== 'string' || password.length < 8) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 400 })
  }
  const hash = await bcrypt.hash(password, 12)
  await prisma.user.update({ where: { id: session.user.id }, data: { passwordHash: hash } as any })
  return NextResponse.json({ ok: true })
}
