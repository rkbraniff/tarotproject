import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerAuthSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getServerAuthSession()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  const booking = await prisma.booking.findUnique({ where: { id }, include: { client: true, reader: true } })
  if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const allowed = booking.clientId === session.user.id || booking.readerId === session.user.id
  if (!allowed && session.user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  return NextResponse.json({ roomName: booking.id })
}
