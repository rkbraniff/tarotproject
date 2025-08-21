import Protected from '@/components/Protected'

export default function PayoutsPage() {
  return (
    <Protected roles={["READER", "ADMIN"]}>
      {(
        <>
          <h1 className="text-2xl font-semibold mb-4">Payouts</h1>
          <p className="text-neutral-300">Stub: payouts overview for readers.</p>
        </>
      )}
    </Protected>
  )
}
