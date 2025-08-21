'use client'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export default function PaymentButton({ bookingId, priceId }: { bookingId: string; priceId: string }) {
  const [loading, setLoading] = useState(false)
  return (
    <Button
      disabled={loading}
      onClick={async () => {
        setLoading(true)
        const res = await fetch('/api/stripe/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookingId, priceId })
        })
        const data = await res.json()
        if (data.url) window.location.href = data.url
        setLoading(false)
      }}
    >
      {loading ? 'Redirecting…' : 'Pay with Stripe'}
    </Button>
  )
}
