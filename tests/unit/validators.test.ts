import { bookingCreateSchema, checkoutSchema } from '@/lib/validators'

describe('validators', () => {
  it('validates booking create', () => {
    const res = bookingCreateSchema.safeParse({
      readerId: 'r1',
      startISO: new Date().toISOString(),
      endISO: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      duration: 30
    })
    expect(res.success).toBe(true)
  })
  it('validates checkout', () => {
    const res = checkoutSchema.safeParse({ bookingId: 'b1', priceId: 'price_123' })
    expect(res.success).toBe(true)
  })
})
