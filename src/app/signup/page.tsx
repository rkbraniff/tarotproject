"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [website, setWebsite] = useState('') // honeypot
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/auth/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, password, website })
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Signup failed')
      }
      // redirect to sign in to complete login
      window.location.href = '/api/auth/signin'
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <header className="text-center space-y-2">
        <h1 className="font-display text-3xl">Create your account</h1>
        <p className="text-moon/80">Sign up to book readings and manage your sessions.</p>
      </header>

      <div className="rounded-2xl border border-moon/20 bg-white/5 p-6 shadow-altar">
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
          />
          {/* Honeypot field for bots */}
          <div className="hidden">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" value={website} onChange={(e)=>setWebsite(e.target.value)} />
          </div>
          <input
            className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none"
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
          />
          {error ? <p className="text-rose text-sm">{error}</p> : null}
          <Button disabled={loading} className="w-full rounded-full bg-coin text-ink hover:brightness-110">
            {loading ? 'Creating account…' : 'Create account'}
          </Button>
        </form>

        <div className="mt-6 space-y-3">
          <a href="/api/auth/signin" className="block">
            <Button className="w-full rounded-full bg-white text-ink hover:brightness-95">
              Continue with Google
            </Button>
          </a>
        </div>
        <p className="mt-4 text-sm text-moon/70">
          By continuing you agree to our <a className="underline decoration-coin/60 underline-offset-4" href="/terms">Terms</a> and <a className="underline decoration-coin/60 underline-offset-4" href="/privacy">Privacy Policy</a>.
        </p>
      </div>

      <p className="text-center text-sm text-moon/80">
        Already have an account? <a href="/api/auth/signin" className="underline decoration-coin/60 underline-offset-4">Sign in</a>
      </p>
    </div>
  )
}
