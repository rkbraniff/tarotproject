import { z } from 'zod'

export const bookingCreateSchema = z.object({
  readerId: z.string().min(1),
  startISO: z.string().datetime(),
  endISO: z.string().datetime(),
  duration: z.number().int().min(15).max(180)
})

export const checkoutSchema = z.object({
  bookingId: z.string().min(1),
  priceId: z.string().min(1)
})

export type BookingCreateInput = z.infer<typeof bookingCreateSchema>
