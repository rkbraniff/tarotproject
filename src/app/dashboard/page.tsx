import Protected from '@/components/Protected'

export default function DashboardPage() {
  return (
    <Protected>
      {(
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <div className="grid gap-4 md:grid-cols-3">
            <a href="/dashboard/bookings" className="block rounded-lg border border-neutral-800 p-4">Bookings</a>
            <a href="/dashboard/payouts" className="block rounded-lg border border-neutral-800 p-4">Payouts</a>
            <a href="/reader/availability" className="block rounded-lg border border-neutral-800 p-4">Reader Availability</a>
          </div>
        </div>
      )}
    </Protected>
  )
}
