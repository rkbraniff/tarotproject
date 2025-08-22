import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import type { NextRequest } from 'next/server'

const hasUpstash = !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN
const redis = hasUpstash
  ? new Redis({ url: process.env.UPSTASH_REDIS_REST_URL!, token: process.env.UPSTASH_REDIS_REST_TOKEN! })
  : undefined

const limiter = redis ? new Ratelimit({ redis, limiter: Ratelimit.fixedWindow(10, '10 s') }) : null

export async function rateLimit(scope: string, req: NextRequest | Request) {
  if (!limiter) return { ok: true }
  const ip = (req as any).headers?.get?.('x-forwarded-for') ?? '127.0.0.1'
  const key = `${scope}:${ip}`
  const r = await limiter.limit(key)
  return { ok: r.success }
}
