'use client'

import { Search } from 'lucide-react'
import { Genre } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface SearchFilterBarProps {
  genres: Genre[]
  search: string
  onSearchChange: (value: string) => void
  selectedGenre: string
  onGenreChange: (value: string) => void
  priceRange: string
  onPriceChange: (value: string) => void
}

export default function SearchFilterBar({
  genres,
  search,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  priceRange,
  onPriceChange,
}: SearchFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-panel bg-panel/40 p-4 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search games..."
          className="w-full rounded-lg border border-panel-light bg-ink py-2.5 pl-10 pr-4 text-white placeholder-gray-500 outline-none focus:border-neon"
        />
      </div>
      <select
        value={selectedGenre}
        onChange={(e) => onGenreChange(e.target.value)}
        className="rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
      >
        <option value="">All Genres</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {getMetafieldValue(genre.metadata?.name) || genre.title}
          </option>
        ))}
      </select>
      <select
        value={priceRange}
        onChange={(e) => onPriceChange(e.target.value)}
        className="rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
      >
        <option value="">All Prices</option>
        <option value="0-25">Under $25</option>
        <option value="25-40">$25 - $40</option>
        <option value="40-100">$40+</option>
      </select>
    </div>
  )
}