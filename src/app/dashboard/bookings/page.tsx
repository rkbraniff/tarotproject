import Protected from '@/components/Protected'

export default function BookingsPage() {
  return (
    <Protected>
      {(
        <>
          <h1 className="text-2xl font-semibold mb-4">Your Bookings</h1>
          <p className="text-neutral-300">Stub: bookings list will render here after payment flow.</p>
        </>
      )}
    </Protected>
  )
}
