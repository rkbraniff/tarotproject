"use client"
import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

export default function VerifyPage({ params }: { params: { token: string } }) {
  const { token } = params
  const search = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<'pending'|'ok'|'error'>('pending')

  useEffect(()=>{
    const email = search.get('email')
    async function run(){
      const res = await fetch('/api/auth/verify/confirm', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ token, email }) })
      setStatus(res.ok ? 'ok' : 'error')
      if (res.ok) setTimeout(()=> router.push('/signin'), 1500)
    }
    if (email) run()
    else setStatus('error')
  }, [token, search, router])

  return (
    <div className="max-w-md mx-auto text-center space-y-3">
      {status === 'pending' && <p className="text-moon">Verifying…</p>}
      {status === 'ok' && <p className="text-moon">Email verified. Redirecting…</p>}
      {status === 'error' && <p className="text-rose">Verification failed.</p>}
    </div>
  )
}
