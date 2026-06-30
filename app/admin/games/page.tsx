import Link from 'next/link'
import { ArrowLeft, Pencil } from 'lucide-react'
import { getGames, getMetafieldValue, getDisplayPrice } from '@/lib/cosmic'

export const revalidate = 0

export default async function AdminGamesPage() {
  const games = await getGames()

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/admin" className="mb-6 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-neon">
        <ArrowLeft className="h-4 w-4" /> Back to dashboard
      </Link>

      <h1 className="mb-6 text-3xl font-extrabold text-white">Game Management</h1>

      <div className="overflow-hidden rounded-xl border border-panel">
        <table className="w-full text-left text-sm">
          <thead className="bg-panel text-gray-300">
            <tr>
              <th className="px-4 py-3 font-semibold">Game</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Sale</th>
              <th className="px-4 py-3 font-semibold">Platforms</th>
              <th className="px-4 py-3 font-semibold">Trending</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {games.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                  No games found.
                </td>
              </tr>
            ) : (
              games.map((game) => {
                const { current, original, hasDiscount } = getDisplayPrice(game)
                const title = getMetafieldValue(game.metadata?.title) || game.title
                const poster = game.metadata?.poster?.imgix_url
                return (
                  <tr key={game.id} className="border-t border-panel bg-panel/20">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {poster ? (
                          <img
                            src={`${poster}?w=80&h=110&fit=crop&auto=format,compress`}
                            alt={title}
                            width={40}
                            height={55}
                            className="h-12 w-9 rounded object-cover"
                          />
                        ) : (
                          <div className="h-12 w-9 rounded bg-panel-light" />
                        )}
                        <span className="font-medium text-white">{title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-300">${original.toFixed(2)}</td>
                    <td className="px-4 py-3 text-gray-300">
                      {hasDiscount ? `$${current.toFixed(2)}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {(game.metadata?.platforms || []).join(', ') || '—'}
                    </td>
                    <td className="px-4 py-3">
                      {game.metadata?.trending ? (
                        <span className="rounded-full bg-cyber/20 px-2 py-0.5 text-xs text-cyber">Yes</span>
                      ) : (
                        <span className="text-gray-500">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/games/${game.slug}`}
                        className="inline-flex items-center gap-1 text-neon hover:brightness-110"
                      >
                        <Pencil className="h-4 w-4" /> View
                      </Link>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-gray-500">
        To add or edit games, manage them in your Cosmic dashboard. Changes appear here automatically.
      </p>
    </div>
  )
}