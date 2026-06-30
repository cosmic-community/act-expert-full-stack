import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getOrders, getMetafieldValue } from '@/lib/cosmic'
import { PaymentStatus } from '@/types'

export const revalidate = 0

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Paid: 'bg-neon/20 text-neon',
    Pending: 'bg-yellow-500/20 text-yellow-300',
    Failed: 'bg-red-500/20 text-red-300',
    Refunded: 'bg-gray-500/20 text-gray-300',
  }
  const cls = map[status] || 'bg-gray-500/20 text-gray-300'
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>{status || 'Unknown'}</span>
}

export default async function AdminOrdersPage() {
  const orders = await getOrders()

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/admin" className="mb-6 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-neon">
        <ArrowLeft className="h-4 w-4" /> Back to dashboard
      </Link>

      <h1 className="mb-6 text-3xl font-extrabold text-white">Order Management</h1>

      <div className="overflow-x-auto rounded-xl border border-panel">
        <table className="w-full text-left text-sm">
          <thead className="bg-panel text-gray-300">
            <tr>
              <th className="px-4 py-3 font-semibold">Order #</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Games</th>
              <th className="px-4 py-3 font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-500">
                  No orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const status = getMetafieldValue(order.metadata?.payment_status) as PaymentStatus
                return (
                  <tr key={order.id} className="border-t border-panel bg-panel/20 align-top">
                    <td className="px-4 py-3 font-medium text-white">
                      {getMetafieldValue(order.metadata?.order_number) || '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {getMetafieldValue(order.metadata?.customer_name) || '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-300">
                      {getMetafieldValue(order.metadata?.customer_email) || '—'}
                    </td>
                    <td className="px-4 py-3 max-w-xs text-gray-400">
                      {getMetafieldValue(order.metadata?.games_ordered) || '—'}
                    </td>
                    <td className="px-4 py-3 text-neon">
                      ${(order.metadata?.total_amount ?? 0).toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={status} />
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      {getMetafieldValue(order.metadata?.order_date) || '—'}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}