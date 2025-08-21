import BookingForm from '@/components/BookingForm'

export default function ReaderPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Book a Reading</h1>
      <p className="text-neutral-300 max-w-2xl">
        Choose a duration and time that fits your schedule. Payments are processed securely via
        Stripe.
      </p>
      <BookingForm />
    </div>
  )
}
