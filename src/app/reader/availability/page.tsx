import Protected from '@/components/Protected'

export default function AvailabilityPage() {
  return (
    <Protected roles={["READER", "ADMIN"]}>
      {(
        <>
          <h1 className="text-2xl font-semibold mb-2">Availability</h1>
          <p className="text-neutral-300">Stub: editor for reader availability JSON.</p>
        </>
      )}
    </Protected>
  )
}
