import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <section className="relative isolate bg-gradient-night rounded-2xl overflow-hidden">
      <div className="absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_30%,black,transparent)]">
        <div className="h-full w-full bg-[url('/textures/stars.png')] opacity-40 mix-blend-screen" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 text-center">
        <h1 className="font-display text-5xl md:text-6xl text-lily">See the pattern. Choose your path.</h1>
        <p className="mt-4 font-serif text-lg text-moon/90 max-w-2xl mx-auto">
          Modern Tarot readings with timeless symbols.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="/reader">
            <Button className="rounded-full bg-coin px-6 py-3 text-ink shadow-candle hover:brightness-110">Book a Reading</Button>
          </a>
          <a href="/style-guide">
            <Button variant="outline" className="rounded-full border border-moon/30 px-6 py-3 text-lily hover:bg-white/5">Style Guide</Button>
          </a>
        </div>
      </div>
    </section>
  )
}
