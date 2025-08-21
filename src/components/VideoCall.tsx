'use client'
import { useEffect, useRef, useState } from 'react'

export default function VideoCall({ roomName }: { roomName: string }) {
  const localVideo = useRef<HTMLVideoElement>(null)
  const remoteVideo = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(false)
  const [camera, setCamera] = useState(true)

  useEffect(() => {
    let stream: MediaStream
    ;(async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        if (localVideo.current) localVideo.current.srcObject = stream
        // TODO: Wire LiveKit or simple-peer signaling here based on NEXT_PUBLIC_VIDEO_PROVIDER
      } catch (e) {
        console.error('Failed to get media', e)
      }
    })()
    return () => {
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [roomName])

  return (
    <div className="grid gap-4">
      <video ref={localVideo} autoPlay playsInline muted className="rounded-2xl shadow border border-neutral-800" />
      <video ref={remoteVideo} autoPlay playsInline className="rounded-2xl shadow border border-neutral-800" />
      <div className="flex gap-2">
        <button onClick={() => setMuted((m) => !m)} className="px-3 py-2 rounded bg-neutral-800 text-white">
          {muted ? 'Unmute' : 'Mute'}
        </button>
        <button onClick={() => setCamera((c) => !c)} className="px-3 py-2 rounded bg-neutral-800 text-white">
          {camera ? 'Camera Off' : 'Camera On'}
        </button>
      </div>
    </div>
  )
}
