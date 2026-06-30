import Link from 'next/link'
import { ArrowRight, Flame } from 'lucide-react'
import { getTrendingGames, getGames } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import GameGrid from '@/components/GameGrid'

export const revalidate = 60

export default async function HomePage() {
  const [trending, allGames] = await Promise.all([getTrendingGames(), getGames()])
  const featured = allGames.slice(0, 10)

  return (
    <div>
      <Hero />

      {trending.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
              <Flame className="h-6 w-6 text-cyber" /> Trending Now
            </h2>
            <Link href="/shop" className="flex items-center gap-1 text-sm text-neon hover:brightness-110">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <GameGrid games={trending} />
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Featured Games</h2>
          <Link href="/shop" className="flex items-center gap-1 text-sm text-neon hover:brightness-110">
            Shop all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <GameGrid games={featured} />
      </section>
    </div>
  )
}