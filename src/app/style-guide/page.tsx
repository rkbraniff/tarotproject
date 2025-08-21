export default function StyleGuide() {
  return (
    <div className="space-y-12 py-10">
      <section className="relative isolate rounded-2xl overflow-hidden bg-gradient-night">
        <div className="absolute inset-0 [mask-image:radial-gradient(60%_50%_at_50%_30%,black,transparent)]">
          <div className="h-full w-full bg-[url('/textures/stars.png')] opacity-40 mix-blend-screen" />
        </div>
        <div className="relative container py-16 text-center">
          <h1 className="font-display text-5xl text-lily">Tarot UI Style Guide</h1>
          <p className="mt-2 font-serif text-moon/90">Tokens preview for colors, type, buttons, cards, and form inputs.</p>
          <div className="mt-6 flex items-center justify-center gap-4">
            <a className="rounded-full bg-coin px-6 py-3 text-ink shadow-candle hover:brightness-110">Book a Reading</a>
            <a className="rounded-full border border-moon/30 px-6 py-3 text-lily hover:bg-white/5">Learn Tarot</a>
          </div>
        </div>
      </section>
      <section className="container">
        <h1 className="font-display text-4xl text-lily">Tarot UI Style Guide</h1>
        <p className="mt-2 text-moon/80">Tokens preview for colors, type, buttons, cards, and form inputs.</p>
      </section>

      <section className="container">
        <h2 className="font-serif text-2xl text-lily">Colors</h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[
            ['ink', 'bg-ink text-lily'],
            ['moon', 'bg-moon text-ink'],
            ['sun', 'bg-sun text-ink'],
            ['rose', 'bg-rose text-lily'],
            ['lily', 'bg-lily text-ink'],
            ['laurel', 'bg-laurel text-lily'],
            ['coin', 'bg-coin text-ink'],
            ['smoke', 'bg-smoke text-lily'],
            ['cups', 'bg-cups text-ink'],
            ['pentacles', 'bg-pentacles text-lily'],
            ['swords', 'bg-swords text-ink'],
            ['wands', 'bg-wands text-ink']
          ].map(([name, cls]) => (
            <div key={name as string} className={`rounded-xl p-4 shadow-altar ${cls}`}>
              <span className="font-mono">{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container">
        <h2 className="font-serif text-2xl text-lily">Typography</h2>
        <div className="mt-4 space-y-2">
          <p className="font-display text-3xl text-lily">Display: The Magician</p>
          <p className="font-serif text-2xl text-lily">Serif: The High Priestess</p>
          <p className="font-sans text-base text-moon">Sans: Practical UI copy and hints.</p>
          <p className="italic font-serif text-moon/80">Epigraph: “As above, so below.”</p>
        </div>
      </section>

      <section className="container">
        <h2 className="font-serif text-2xl text-lily">Buttons</h2>
        <div className="mt-4 flex flex-wrap gap-4">
          <button className="rounded-full bg-coin px-6 py-3 text-ink shadow-candle hover:brightness-110 transition-[filter] duration-300 ease-out">
            Book a Reading
          </button>
          <button className="rounded-full border border-moon/30 px-6 py-3 text-lily hover:bg-white/5 transition-colors duration-150 ease-out">
            Learn Tarot
          </button>
        </div>
      </section>

      <section className="container">
        <h2 className="font-serif text-2xl text-lily">Reading Cards</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[{name:'Cups', cls:'text-cups bg-cups/20', price:'$45'}, {name:'Pentacles', cls:'text-pentacles bg-pentacles/20', price:'$60'}, {name:'Swords', cls:'text-swords bg-swords/20', price:'$55'}, {name:'Wands', cls:'text-wands bg-wands/20', price:'$50'}].map((c) => (
            <article key={c.name} className="group rounded-[1.75rem] border border-coin/30 bg-white/5 p-6 shadow-altar hover:shadow-candle transition">
              <div className="flex items-center gap-3">
                <span className={`inline-flex size-10 items-center justify-center rounded-full ${c.cls}`}>★</span>
                <h3 className="font-serif text-xl text-lily">{c.name} Reading</h3>
              </div>
              <p className="mt-3 text-moon/80">Short description for {c.name.toLowerCase()} themes.</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-coin font-medium">{c.price}</span>
                <button className="rounded-full border border-coin/40 px-4 py-2 text-lily group-hover:bg-coin group-hover:text-ink transition">Begin</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container">
        <h2 className="font-serif text-2xl text-lily">Card</h2>
        <div className="mt-4 flex gap-6">
          <div className="relative aspect-[2/3] w-40 [perspective:1000px]">
            <button className="group h-full w-full [transform-style:preserve-3d] transition-transform duration-700 ease-linear hover:[transform:rotateY(180deg)] motion-reduce:transition-none motion-reduce:hover:transform-none">
              <div className="absolute inset-0 rounded-[1.75rem] bg-[url('/textures/card-back.png')] bg-cover shadow-arcana [backface-visibility:hidden]" />
              <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-parchment border border-coin/50 shadow-altar [transform:rotateY(180deg)] [backface-visibility:hidden] grid place-items-center">
                <span className="font-display text-rose text-xl">The Magician</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      <section className="container">
        <h2 className="font-serif text-2xl text-lily">Form</h2>
        <form className="mt-4 max-w-md space-y-3">
          <input className="w-full rounded-full bg-white/5 px-4 py-2 text-lily placeholder:text-moon/60 border border-moon/20 focus:border-coin focus:outline-none" placeholder="Your email" />
          <button className="rounded-full bg-coin px-4 py-2 text-ink hover:brightness-110 ring-coin ring-offset-ink ring-offset-2 focus:outline-none focus:ring-2">Join</button>
        </form>
      </section>
    </div>
  )
}
