# NeonVault Gaming Store

![App Preview](https://imgix.cosmicjs.com/a2fdc050-745f-11f1-a87f-d72293b1048a-autopilot-photo-1556742049-0cfed4f6a45d-1782808952981.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A sleek, dark-themed gaming e-commerce storefront built with Next.js 16 and Cosmic. Browse trending games, filter by genre and price, add titles to your cart, and complete a mock checkout flow — all wrapped in a vibrant neon aesthetic.

## Features

- 🎮 **Game Catalog** — Browse all games with poster images, pricing, and platform tags
- 🔥 **Trending Section** — Highlights high-demand titles on the homepage
- 🔍 **Search & Filter** — Search by title and filter by genre or price range
- 🛒 **Cart & Checkout** — Add to cart, adjust quantities, and complete a mock checkout that creates real Orders in Cosmic
- 📄 **Game Detail Pages** — Large posters, screenshots, descriptions, and system requirements
- 🛠️ **Admin Panel** — Dashboard overview, game management table, and order viewer
- 🌌 **Neon Dark Theme** — Deep blacks, dark grays, and electric neon accents with smooth animations
- 📱 **Fully Responsive** — Flawless across mobile, tablet, and desktop

> 📞 Contact us now: **914-291-7100**

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a438113eef00fdac9d0dac5&clone_repository=6a438279eef00fdac9d0db12)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Act as an expert full-stack web developer and software architect. Build a fully functional, modern, and high-performance Gaming E-commerce Website using Cosmic CMS as the headless backend, integrated with a robust frontend framework (React.js / Next.js) and Tailwind CSS for styling. The website must be production-ready, featuring a sleek, dark-themed gaming aesthetic, a customer-facing storefront, and a comprehensive Admin Panel. [Full gaming e-commerce specification including Home Page, Shop Page, Game Detail Page, Authentication Pages, Cart & Checkout, Admin Panel, Cosmic CMS Integration with Games and Orders object types, seed data for GTA V, RDR 2, Elden Ring, Resident Evil Village, and Cyberpunk 2077, and a dark neon design system.]"

### Code Generation Prompt

> "Build a Next.js application for a website called 'Act expert full-stack'. Build a fully functional, modern, and high-performance Gaming E-commerce Website using Cosmic CMS as the headless backend with a sleek dark-themed gaming aesthetic, customer-facing storefront, and comprehensive Admin Panel. Include a homepage with hero and trending sections, shop page with grid layout, game detail pages, cart & checkout flow, and an admin dashboard. Design improvements: 9142917100 contact us now."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)
- [Lucide React](https://lucide.dev) for icons

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account and bucket with `genres`, `games`, and `orders` object types

### Installation

```bash
bun install
```

Set the following environment variables (provided automatically in the Cosmic dashboard):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all games with their genre relationships resolved
const { objects: games } = await cosmic.objects
  .find({ type: 'games' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Create an order at checkout
await cosmic.objects.insertOne({
  type: 'orders',
  title: `Order ${orderNumber}`,
  metadata: {
    order_number: orderNumber,
    customer_name: customerName,
    customer_email: customerEmail,
    total_amount: total,
    payment_status: 'Paid',
  },
})
```

## Cosmic CMS Integration

This app uses three object types:

- **genres** — game categories (name, description)
- **games** — products (title, poster, screenshots, description, price, discount_price, platforms, genre, system_requirements, trending)
- **orders** — checkout records (order_number, customer_name, customer_email, games_ordered, total_amount, payment_status, contact_phone, order_date)

All data fetching happens in server components, and write operations (order creation, game management) run through secure API routes. Read more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Import the repo, set environment variables, and deploy
- **Netlify** — Connect the repo and configure the same environment variables

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's dashboard.

<!-- README_END -->