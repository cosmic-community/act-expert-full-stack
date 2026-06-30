import { createBucketClient } from '@cosmicjs/sdk'
import { Game, Genre, Order } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getGames(): Promise<Game[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'games' })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
      .depth(1)
    return response.objects as Game[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch games')
  }
}

export async function getTrendingGames(): Promise<Game[]> {
  const games = await getGames()
  return games.filter((g) => g.metadata?.trending === true)
}

export async function getGameBySlug(slug: string): Promise<Game | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'games', slug })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
      .depth(1)
    return response.object as Game
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch game')
  }
}

export async function getGenres(): Promise<Genre[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'genres' })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
    return response.objects as Genre[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch genres')
  }
}

export async function getOrders(): Promise<Order[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'orders' })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
    const orders = response.objects as Order[]
    return orders.sort((a, b) => {
      const dateA = new Date(a.metadata?.order_date || a.created_at).getTime()
      const dateB = new Date(b.metadata?.order_date || b.created_at).getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch orders')
  }
}

export function getDisplayPrice(game: Game): { current: number; original: number; hasDiscount: boolean } {
  const price = game.metadata?.price ?? 0
  const discount = game.metadata?.discount_price
  if (discount !== undefined && discount !== null && discount > 0 && discount < price) {
    return { current: discount, original: price, hasDiscount: true }
  }
  return { current: price, original: price, hasDiscount: false }
}