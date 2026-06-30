import Link from 'next/link'
import { Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-panel">
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-panel/30 to-ink" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(102,252,241,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(168,85,247,0.25), transparent 40%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-24 text-center md:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-4 py-1.5 text-sm font-medium text-neon">
          <Zap className="h-4 w-4" /> Next-Gen Gaming Deals
        </span>
        <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
          Level Up Your <span className="text-neon">Library</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-300">
          Discover trending titles at unbeatable prices. From open-world epics to
          competitive shooters — your next adventure starts here.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/shop" className="neon-btn text-base">
            Explore Games
          </Link>
          <a href="tel:9142917100" className="ghost-btn text-base">
            Contact Us: 914-291-7100
          </a>
        </div>
      </div>
    </section>
  )
}