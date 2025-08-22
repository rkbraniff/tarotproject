"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { signIn } from 'next-auth/react'

export default function SigninPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await signIn('credentials', { email, password, callbackUrl: '/' , redirect: false })
    setLoading(false)
    if (res?.error) {
      setError('Invalid email, password, or unverified email')
    } else {
      window.location.href = '/'
    }
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl">Sign in</h1>
        <p className="text-moon/80">Welcome back.</p>
      </header>
      <div className="rounded-2xl border border-moon/20 bg-white/5 p-6 shadow-altar">
        <form onSubmit={onSubmit} className="space-y-3">
          <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="you@example.com" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          {error ? <p className="text-rose text-sm">{error}</p> : null}
          <Button disabled={loading} className="w-full rounded-full bg-coin text-ink hover:brightness-110">{loading ? 'Signing in…' : 'Sign in'}</Button>
        </form>
        <div className="mt-6 space-y-3">
          <a href="/api/auth/signin" className="block">
            <Button className="w-full rounded-full bg-white text-ink hover:brightness-95">Continue with Google</Button>
          </a>
          <a href="/reset-password" className="block text-center text-sm text-moon/80 hover:text-lily">Forgot your password?</a>
        </div>
      </div>
      <p className="text-center text-sm text-moon/80">No account? <a href="/signup" className="underline decoration-coin/60 underline-offset-4">Sign up</a></p>
    </div>
  )
}
