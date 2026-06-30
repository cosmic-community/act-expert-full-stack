'use client'

import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart-context'

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-extrabold text-white">Your Cart</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-panel bg-panel/40 py-20 text-center">
          <ShoppingBag className="mb-4 h-14 w-14 text-panel-light" />
          <p className="mb-4 text-gray-400">Your cart is empty.</p>
          <Link href="/shop" className="neon-btn">
            Browse Games
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-xl border border-panel bg-panel/40 p-4">
                {item.posterUrl ? (
                  <img
                    src={item.posterUrl}
                    alt={item.title}
                    width={70}
                    height={100}
                    className="h-24 w-16 rounded object-cover"
                  />
                ) : (
                  <div className="h-24 w-16 rounded bg-panel-light" />
                )}
                <div className="flex flex-1 flex-col">
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-neon">${item.price.toFixed(2)}</p>
                  <div className="mt-auto flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded bg-panel-light p-1.5 text-gray-300 hover:text-white"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded bg-panel-light p-1.5 text-gray-300 hover:text-white"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto text-gray-500 hover:text-red-400"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-xl border border-panel bg-panel/40 p-6">
            <h2 className="mb-4 text-lg font-bold text-white">Order Summary</h2>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>$0.00</span>
              </div>
            </div>
            <div className="my-4 border-t border-panel" />
            <div className="mb-5 flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span className="text-neon">${totalPrice.toFixed(2)}</span>
            </div>
            <Link href="/checkout" className="neon-btn w-full">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}