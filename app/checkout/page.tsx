'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { CreditCard, CheckCircle2 } from 'lucide-react'
import { useCart } from '@/lib/cart-context'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim()) {
      setError('Please fill in your name and email.')
      return
    }
    if (items.length === 0) {
      setError('Your cart is empty.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          customerEmail: email,
          contactPhone: phone,
          items: items.map((i) => ({ title: i.title, quantity: i.quantity, price: i.price })),
          total: totalPrice,
        }),
      })
      if (!res.ok) {
        throw new Error('Checkout failed')
      }
      clearCart()
      setSuccess(true)
    } catch (err) {
      setError('Something went wrong during checkout. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-neon" />
        <h1 className="text-2xl font-bold text-white">Order Confirmed!</h1>
        <p className="mt-3 text-gray-400">
          Thank you for your purchase. A confirmation has been recorded.
        </p>
        <Link href="/shop" className="neon-btn mt-6">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-extrabold text-white">Checkout</h1>

      {items.length === 0 ? (
        <div className="rounded-xl border border-panel bg-panel/40 py-16 text-center text-gray-400">
          Your cart is empty.{' '}
          <Link href="/shop" className="text-neon hover:brightness-110">
            Browse games
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-panel bg-panel/40 p-6">
            <h2 className="text-lg font-bold text-white">Customer Details</h2>
            {error && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
                {error}
              </div>
            )}
            <div>
              <label className="mb-1 block text-sm text-gray-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-300">Phone (optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
                placeholder="914-291-7100"
              />
            </div>
            <button type="submit" disabled={submitting} className="neon-btn w-full disabled:opacity-50">
              <CreditCard className="h-5 w-5" />
              {submitting ? 'Processing...' : `Pay $${totalPrice.toFixed(2)}`}
            </button>
            <p className="text-center text-xs text-gray-500">Mock payment — no real charge will be made.</p>
          </form>

          <div className="h-fit rounded-xl border border-panel bg-panel/40 p-6">
            <h2 className="mb-4 text-lg font-bold text-white">Order Summary</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-gray-300">
                  <span>
                    {item.title} <span className="text-gray-500">× {item.quantity}</span>
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="my-4 border-t border-panel" />
            <div className="flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span className="text-neon">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}