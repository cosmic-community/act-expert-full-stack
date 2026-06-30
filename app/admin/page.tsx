import Link from 'next/link'
import { DollarSign, ShoppingBag, Gamepad2, Settings } from 'lucide-react'
import { getOrders, getGames } from '@/lib/cosmic'

export const revalidate = 0

export default async function AdminDashboard() {
  const [orders, games] = await Promise.all([getOrders(), getGames()])

  const totalRevenue = orders.reduce((sum, o) => sum + (o.metadata?.total_amount ?? 0), 0)

  const cards = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-neon',
    },
    {
      label: 'Total Orders',
      value: orders.length.toString(),
      icon: ShoppingBag,
      color: 'text-cyber',
    },
    {
      label: 'Games Listed',
      value: games.length.toString(),
      icon: Gamepad2,
      color: 'text-neon',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 flex items-center gap-2">
        <Settings className="h-7 w-7 text-neon" />
        <h1 className="text-3xl font-extrabold text-white">Admin Dashboard</h1>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.label} className="rounded-xl border border-panel bg-panel/40 p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{card.label}</span>
                <Icon className={`h-6 w-6 ${card.color}`} />
              </div>
              <p className="mt-3 text-3xl font-bold text-white">{card.value}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/games"
          className="rounded-xl border border-panel bg-panel/40 p-6 transition-colors hover:border-neon/50"
        >
          <Gamepad2 className="mb-3 h-7 w-7 text-neon" />
          <h2 className="text-lg font-bold text-white">Manage Games</h2>
          <p className="mt-1 text-sm text-gray-400">View, edit, and add games to the catalog.</p>
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-xl border border-panel bg-panel/40 p-6 transition-colors hover:border-neon/50"
        >
          <ShoppingBag className="mb-3 h-7 w-7 text-cyber" />
          <h2 className="text-lg font-bold text-white">Manage Orders</h2>
          <p className="mt-1 text-sm text-gray-400">Review customer purchases and payment status.</p>
        </Link>
      </div>
    </div>
  )
}