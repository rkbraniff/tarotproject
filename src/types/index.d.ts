/* eslint-disable */
export {}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      DATABASE_URL: string
      NEXTAUTH_URL: string
      NEXTAUTH_SECRET: string
      GOOGLE_CLIENT_ID?: string
      GOOGLE_CLIENT_SECRET?: string
      STRIPE_SECRET_KEY: string
      STRIPE_WEBHOOK_SECRET: string
      STRIPE_PRICE_ID_30MIN?: string
      STRIPE_PRICE_ID_60MIN?: string
      UPSTASH_REDIS_REST_URL?: string
      UPSTASH_REDIS_REST_TOKEN?: string
      ICE_SERVERS?: string
      LIVEKIT_URL?: string
      LIVEKIT_API_KEY?: string
      LIVEKIT_API_SECRET?: string
      NEXT_PUBLIC_SIGNALING_URL?: string
      NEXT_PUBLIC_VIDEO_PROVIDER?: 'livekit' | 'p2p'
    }
  }
}
