import { getGames, getGenres } from '@/lib/cosmic'
import ShopClient from '@/components/ShopClient'

export const revalidate = 60

export default async function ShopPage() {
  const [games, genres] = await Promise.all([getGames(), getGenres()])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-extrabold text-white">Game Collection</h1>
      <p className="mb-8 text-gray-400">Browse our full library and find your next obsession.</p>
      <ShopClient games={games} genres={genres} />
    </div>
  )
}