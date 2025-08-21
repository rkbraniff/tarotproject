export function getCSP({ nonce }: { nonce?: string } = {}) {
  const n = nonce ? `'nonce-${nonce}'` : ''
  const self = "'self'"
  const unsafeInline = "'unsafe-inline'"
  const connect = [
    self,
    'https://api.stripe.com',
    'https://*.livekit.cloud',
    'https://*.upstash.io',
    process.env.NEXT_PUBLIC_SIGNALING_URL || ''
  ]
    .filter(Boolean)
    .join(' ')
  return [
    `default-src ${self}`,
    `script-src ${self} ${unsafeInline} ${n}`,
    `style-src ${self} ${unsafeInline}`,
    `img-src ${self} data:`,
    `connect-src ${connect}`,
    `frame-src https://js.stripe.com`,
    `base-uri ${self}`,
    `form-action ${self}`
  ].join('; ')
}
