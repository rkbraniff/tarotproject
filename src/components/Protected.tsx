import { getServerAuthSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'

export default async function Protected({ children, roles }: { children: ReactNode; roles?: Array<'ADMIN' | 'READER' | 'CLIENT'> }) {
  const session = await getServerAuthSession()
  if (!session?.user) redirect('/api/auth/signin')
  if (roles && !roles.includes(session.user.role)) redirect('/')
  return <>{children}</>
}
