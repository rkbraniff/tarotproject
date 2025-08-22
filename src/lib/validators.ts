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

export const signupSchema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(100)
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100)
})

export type SignupInput = z.infer<typeof signupSchema>
export type LoginInput = z.infer<typeof loginSchema>

export const resetPasswordConfirmSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8).max(100)
})

export type ResetPasswordConfirmInput = z.infer<typeof resetPasswordConfirmSchema>
