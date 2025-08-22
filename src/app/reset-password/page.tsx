"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res = await fetch('/api/auth/password/reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
    if (!res.ok) {
      const data = await res.json().catch(()=>({}))
      setError(data.error || 'Unable to send reset link')
      return
    }
    setSent(true)
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl">Reset your password</h1>
        <p className="text-moon/80">We’ll email you a reset link.</p>
      </header>
      <div className="rounded-2xl border border-moon/20 bg-white/5 p-6 shadow-altar">
        {sent ? (
          <p className="text-moon">If an account exists for {email}, a reset link has been sent.</p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="you@example.com" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
            {error ? <p className="text-rose text-sm">{error}</p> : null}
            <Button className="w-full rounded-full bg-coin text-ink hover:brightness-110">Send reset link</Button>
          </form>
        )}
      </div>
    </div>
  )
}
