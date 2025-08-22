"use client"
import { useEffect, useRef, useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export function SignInDropdown() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const router = useRouter()

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      const t = e.target as Node
      if (open && panelRef.current && !panelRef.current.contains(t) && btnRef.current && !btnRef.current.contains(t)) {
        setOpen(false)
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('signin_pref')
      if (saved) {
        const pref = JSON.parse(saved)
        if (typeof pref?.remember === 'boolean') setRemember(pref.remember)
        if (pref?.remember && typeof pref?.email === 'string') setEmail(pref.email)
      }
    } catch {}
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      localStorage.setItem('signin_pref', JSON.stringify({ remember, email: remember ? email : '' }))
    } catch {}
    const res = await signIn('credentials', { email, password, redirect: false, remember })
    setLoading(false)
    if (!res || res.error) {
      setError('Invalid email or password')
      return
    }
    setOpen(false)
    router.refresh()
  }

  return (
    <div className="relative">
      <button ref={btnRef} onClick={() => setOpen((v) => !v)} className="inline-flex items-center rounded-full border border-moon/30 px-4 py-2 text-lily hover:bg-white/5">
        Sign in
        <svg className="ml-2 h-4 w-4 opacity-70" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      {open && (
        <div ref={panelRef} className="absolute right-0 mt-2 w-80 rounded-2xl border border-moon/20 bg-ink/95 backdrop-blur p-4 shadow-altar z-50">
          <h3 className="font-display text-lg text-lily mb-2">Welcome back</h3>
          <form onSubmit={onSubmit} className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none"
              required
              minLength={8}
            />
            <label className="flex items-center gap-2 text-sm text-moon/80 select-none">
              <input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} className="accent-coin" />
              Remember me
            </label>
            {error ? <p className="text-rose text-sm">{error}</p> : null}
            <Button disabled={loading} className="w-full rounded-full bg-coin text-ink hover:brightness-110">
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
          <div className="my-3 flex items-center gap-2 text-xs text-moon/70">
            <div className="h-px flex-1 bg-moon/20" />
            <span>or</span>
            <div className="h-px flex-1 bg-moon/20" />
          </div>
          <button onClick={() => signIn('google')} className="w-full inline-flex items-center justify-center rounded-full border border-moon/30 px-4 py-2 text-lily hover:bg-white/5">
            Continue with Google
          </button>
          <div className="mt-3 flex justify-between text-sm">
            <a href="/reset-password" className="text-moon hover:text-lily">Forgot password?</a>
            <a href="/signup" className="text-moon hover:text-lily">Create account</a>
          </div>
        </div>
      )}
    </div>
  )
}
