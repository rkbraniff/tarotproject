"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function SetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [ok, setOk] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) { setError('Passwords do not match'); return }
    const res = await fetch('/api/auth/password/set', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    })
    const data = await res.json().catch(()=>({}))
    if (!res.ok) { setError(data.error || 'Unable to set password'); return }
    setOk(true)
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl">Set a password</h1>
        <p className="text-moon/80">Add a password to your account for email sign-in.</p>
      </header>
      <div className="rounded-2xl border border-moon/20 bg-white/5 p-6 shadow-altar">
        {ok ? (
          <p className="text-moon">Password set. You can now sign in with email and password.</p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="New password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required minLength={8} />
            <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="Confirm password" type="password" value={confirm} onChange={(e)=>setConfirm(e.target.value)} required minLength={8} />
            {error ? <p className="text-rose text-sm">{error}</p> : null}
            <Button className="w-full rounded-full bg-coin text-ink hover:brightness-110">Set password</Button>
          </form>
        )}
      </div>
    </div>
  )
}
