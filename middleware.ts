import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { getCSP } from '@/lib/csp'

export function middleware(req: NextRequest) {
  const res = NextResponse.next()
  res.headers.set('Content-Security-Policy', getCSP())
  return res
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] }
