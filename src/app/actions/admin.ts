'use server'
import { prisma } from '@/lib/prisma'
import { getServerAuthSession } from '@/lib/auth'

export async function setUserRole(userId: string, role: 'ADMIN' | 'READER' | 'CLIENT') {
  const session = await getServerAuthSession()
  if (!session?.user || session.user.role !== 'ADMIN') throw new Error('Forbidden')
  await prisma.user.update({ where: { id: userId }, data: { role } })
}
