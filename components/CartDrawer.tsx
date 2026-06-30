'use client'

import Link from 'next/link'
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart-context'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/60 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-panel bg-ink transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-panel p-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <ShoppingBag className="h-5 w-5 text-neon" /> Your Cart
          </h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white" aria-label="Close cart">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-gray-400">
              <ShoppingBag className="mb-3 h-12 w-12 text-panel-light" />
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 rounded-lg border border-panel bg-panel/40 p-3">
                  {item.posterUrl ? (
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      width={56}
                      height={80}
                      className="h-20 w-14 rounded object-cover"
                    />
                  ) : (
                    <div className="h-20 w-14 rounded bg-panel-light" />
                  )}
                  <div className="flex flex-1 flex-col">
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-neon">${item.price.toFixed(2)}</p>
                    <div className="mt-auto flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="rounded bg-panel-light p-1 text-gray-300 hover:text-white"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center text-sm text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded bg-panel-light p-1 text-gray-300 hover:text-white"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-gray-500 hover:text-red-400"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-panel p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-gray-300">Total</span>
              <span className="text-xl font-bold text-neon">${totalPrice.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="neon-btn w-full"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}