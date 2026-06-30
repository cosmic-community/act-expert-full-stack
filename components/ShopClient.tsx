'use client'

import { useMemo, useState } from 'react'
import { Game, Genre } from '@/types'
import { getDisplayPrice } from '@/lib/cosmic'
import SearchFilterBar from '@/components/SearchFilterBar'
import GameGrid from '@/components/GameGrid'

export default function ShopClient({ games, genres }: { games: Game[]; genres: Genre[] }) {
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')
  const [priceRange, setPriceRange] = useState('')

  const filtered = useMemo(() => {
    return games.filter((game) => {
      const title = (game.metadata?.title || game.title || '').toLowerCase()
      if (search && !title.includes(search.toLowerCase())) {
        return false
      }

      if (selectedGenre) {
        const genreId = game.metadata?.genre?.id
        if (genreId !== selectedGenre) {
          return false
        }
      }

      if (priceRange) {
        const { current } = getDisplayPrice(game)
        const parts = priceRange.split('-')
        const min = Number(parts[0])
        const max = Number(parts[1])
        if (current < min || current > max) {
          return false
        }
      }

      return true
    })
  }, [games, search, selectedGenre, priceRange])

  return (
    <div className="space-y-6">
      <SearchFilterBar
        genres={genres}
        search={search}
        onSearchChange={setSearch}
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
        priceRange={priceRange}
        onPriceChange={setPriceRange}
      />
      <p className="text-sm text-gray-400">
        Showing {filtered.length} game{filtered.length !== 1 ? 's' : ''}
      </p>
      <GameGrid games={filtered} />
    </div>
  )
}