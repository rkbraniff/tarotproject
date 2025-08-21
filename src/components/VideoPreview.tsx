'use client'
import { useEffect, useRef } from 'react'

export default function VideoPreview() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    let stream: MediaStream
    ;(async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        if (ref.current) ref.current.srcObject = stream
      } catch (e) {
        console.error(e)
      }
    })()
    return () => stream?.getTracks().forEach((t) => t.stop())
  }, [])
  return <video ref={ref} autoPlay playsInline className="rounded-xl border border-neutral-800" />
}
