import Protected from '@/components/Protected'
import VideoCall from '@/components/VideoCall'

export default function ReaderSessionPage({ params }: { params: { id: string } }) {
  return (
    <Protected roles={["READER", "ADMIN"]}>
      {(
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">Reader Session</h1>
          <VideoCall roomName={params.id} />
        </div>
      )}
    </Protected>
  )
}
