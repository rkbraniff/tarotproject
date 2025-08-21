'use client'
import { useState } from 'react'
import { z } from 'zod'
import { bookingCreateSchema } from '@/lib/validators'
import { Button } from '@/components/ui/button'

export default function BookingForm() {
  const [status, setStatus] = useState<string | null>(null)

  async function submit(formData: FormData) {
    setStatus(null)
    const data = {
      readerId: String(formData.get('readerId') || ''),
      duration: Number(formData.get('duration') || 30),
      startISO: String(formData.get('startISO') || ''),
      endISO: String(formData.get('endISO') || '')
    }
    const parsed = bookingCreateSchema.safeParse(data)
    if (!parsed.success) {
      setStatus('Invalid input')
      return
    }
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data)
    })
    if (!res.ok) {
      setStatus('Failed to create booking')
      return
    }
    const booking = await res.json()
    setStatus(`Created booking ${booking.id}. Proceed to payment on Dashboard.`)
  }

  const now = new Date()
  const start = new Date(now.getTime() + 60 * 60 * 1000)
  const end = new Date(start.getTime() + 30 * 60 * 1000)

  return (
    <form action={submit} className="space-y-4">
      <div className="grid gap-2">
        <label className="text-sm text-neutral-300">Reader ID</label>
        <input name="readerId" defaultValue="reader-1" className="rounded bg-neutral-900 p-2 border border-neutral-800" />
      </div>
      <div className="grid gap-2">
        <label className="text-sm text-neutral-300">Duration</label>
        <select name="duration" className="rounded bg-neutral-900 p-2 border border-neutral-800">
          <option value={30}>30 minutes</option>
          <option value={60}>60 minutes</option>
        </select>
      </div>
      <div className="grid gap-2">
        <label className="text-sm text-neutral-300">Start</label>
        <input name="startISO" defaultValue={start.toISOString()} className="rounded bg-neutral-900 p-2 border border-neutral-800" />
      </div>
      <div className="grid gap-2">
        <label className="text-sm text-neutral-300">End</label>
        <input name="endISO" defaultValue={end.toISOString()} className="rounded bg-neutral-900 p-2 border border-neutral-800" />
      </div>
      <Button type="submit">Create Booking</Button>
      {status && <p className="text-sm text-neutral-400">{status}</p>}
    </form>
  )
}
