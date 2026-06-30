'use client'

import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { Game } from '@/types'
import { getMetafieldValue, getDisplayPrice } from '@/lib/cosmic'
import { useCart } from '@/lib/cart-context'
import PlatformTags from '@/components/PlatformTags'

export default function GameCard({ game }: { game: Game }) {
  const { addItem } = useCart()
  const { current, original, hasDiscount } = getDisplayPrice(game)
  const title = getMetafieldValue(game.metadata?.title) || game.title
  const posterUrl = game.metadata?.poster?.imgix_url

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: game.id,
      slug: game.slug,
      title,
      price: current,
      posterUrl: posterUrl ? `${posterUrl}?w=200&h=280&fit=crop&auto=format,compress` : '',
    })
  }

  return (
    <div className="group overflow-hidden rounded-xl border border-panel bg-panel/40 transition-all duration-300 hover:border-neon/50 hover:shadow-neon animate-fade-up">
      <Link href={`/games/${game.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-ink">
          {posterUrl ? (
            <img
              src={`${posterUrl}?w=600&h=800&fit=crop&auto=format,compress`}
              alt={title}
              width={300}
              height={400}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-600">
              No Image
            </div>
          )}
          {hasDiscount && (
            <span className="absolute left-3 top-3 rounded-full bg-cyber px-3 py-1 text-xs font-bold text-white">
              SALE
            </span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/games/${game.slug}`}>
          <h3 className="truncate font-semibold text-white transition-colors group-hover:text-neon">
            {title}
          </h3>
        </Link>
        <div className="mt-2">
          <PlatformTags platforms={game.metadata?.platforms} />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-neon">${current.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through">${original.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            className="rounded-lg bg-neon/10 p-2 text-neon transition-colors hover:bg-neon hover:text-ink"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}