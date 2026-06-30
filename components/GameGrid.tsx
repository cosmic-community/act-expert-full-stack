import { Game } from '@/types'
import GameCard from '@/components/GameCard'

export default function GameGrid({ games }: { games: Game[] }) {
  if (!games || games.length === 0) {
    return (
      <div className="rounded-xl border border-panel bg-panel/40 py-16 text-center text-gray-400">
        No games found.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  )
}