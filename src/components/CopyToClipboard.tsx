'use client'
import { useState } from 'react'

export default function CopyToClipboard({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      className="text-sm underline"
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}
