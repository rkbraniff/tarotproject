import '@/styles/globals.css'
import { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/react'

export const metadata = {
  title: "Robert\'s Tarot",
  description: 'Tarot readings with secure booking, payments, and live video sessions.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-ink text-lily antialiased">
        <header className="fixed inset-x-0 top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/20">
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <a href="/" className="font-display text-2xl tracking-wide">Robert&apos;s Tarot</a>
            <nav className="hidden md:flex gap-8 text-sm text-moon">
              <a href="/reader" className="hover:text-lily underline decoration-coin/60 underline-offset-8">Readings</a>
              <a href="/dashboard" className="hover:text-lily">Dashboard</a>
              <a href="/style-guide" className="hover:text-lily">Style</a>
              <a href="/legal/privacy" className="hover:text-lily">Privacy</a>
              <a href="/legal/terms" className="hover:text-lily">Terms</a>
            </nav>
            <a href="/reader" className="inline-flex items-center rounded-full bg-coin px-4 py-2 text-ink shadow-candle hover:brightness-110">Book</a>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 pt-24 pb-12">{children}</main>
        <footer className="border-t border-coin/20 bg-ink">
          <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div><h4 className="font-display text-lily mb-3">Readings</h4><ul className="space-y-2 text-moon/80"><li>Love</li><li>Career</li><li>Year Ahead</li></ul></div>
            <div><h4 className="font-display text-lily mb-3">Learn</h4><ul className="space-y-2 text-moon/80"><li>Spreads</li><li>Journal</li><li>Workshops</li></ul></div>
            <div><h4 className="font-display text-lily mb-3">About</h4><ul className="space-y-2 text-moon/80"><li>Readers</li><li>Ethics</li><li>Contact</li></ul></div>
            <div>
              <h4 className="font-display text-lily mb-3">Newsletter</h4>
              <div className="flex gap-2">
                <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="Your email" />
                <button className="rounded-full bg-coin px-4 py-2 text-ink hover:brightness-110">Join</button>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-neutral-400">
            © {new Date().getFullYear()} Robert&apos;s Tarot • All rights reserved
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  )
}
