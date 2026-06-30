import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

interface CheckoutItem {
  title: string
  quantity: number
  price: number
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customerName, customerEmail, contactPhone, items, total } = body as {
      customerName: string
      customerEmail: string
      contactPhone?: string
      items: CheckoutItem[]
      total: number
    }

    if (!customerName || !customerEmail || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const orderNumber = `NV-${Date.now().toString().slice(-8)}`
    const gamesOrdered = items
      .map((i) => `${i.title} x${i.quantity} ($${i.price.toFixed(2)})`)
      .join(', ')

    await cosmic.objects.insertOne({
      type: 'orders',
      title: `Order ${orderNumber}`,
      metadata: {
        order_number: orderNumber,
        customer_name: customerName,
        customer_email: customerEmail,
        games_ordered: gamesOrdered,
        total_amount: total,
        payment_status: 'Paid',
        contact_phone: contactPhone || '',
        order_date: new Date().toISOString().split('T')[0],
      },
    })

    return NextResponse.json({ success: true, orderNumber })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}