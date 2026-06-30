'use client'

import { useRouter } from 'next/navigation'
import { ShoppingCart, Zap } from 'lucide-react'
import { useCart } from '@/lib/cart-context'

interface GameDetailActionsProps {
  id: string
  slug: string
  title: string
  price: number
  posterUrl: string
}

export default function GameDetailActions({ id, slug, title, price, posterUrl }: GameDetailActionsProps) {
  const { addItem, setIsOpen } = useCart()
  const router = useRouter()

  const handleAdd = () => {
    addItem({ id, slug, title, price, posterUrl })
  }

  const handleBuyNow = () => {
    addItem({ id, slug, title, price, posterUrl })
    setIsOpen(false)
    router.push('/checkout')
  }

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <button onClick={handleBuyNow} className="cyber-btn flex-1">
        <Zap className="h-5 w-5" /> Buy Now
      </button>
      <button onClick={handleAdd} className="neon-btn flex-1">
        <ShoppingCart className="h-5 w-5" /> Add to Cart
      </button>
    </div>
  )
}