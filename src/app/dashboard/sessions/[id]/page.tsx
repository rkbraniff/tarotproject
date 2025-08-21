import Protected from '@/components/Protected'
import VideoCall from '@/components/VideoCall'

export default function SessionPage({ params }: { params: { id: string } }) {
  return (
    <Protected>
      {(
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">Session</h1>
          {/* TODO: authorize against booking id */}
          <VideoCall roomName={params.id} />
        </div>
      )}
    </Protected>
  )
}
