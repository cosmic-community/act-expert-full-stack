import Link from 'next/link'
import { Gamepad2, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-panel bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-white">
              <Gamepad2 className="h-6 w-6 text-neon" />
              Neon<span className="text-neon">Vault</span>
            </Link>
            <p className="mt-3 text-sm text-gray-400">
              Your destination for the best games at the best prices.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/shop" className="hover:text-neon">Shop</Link></li>
              <li><Link href="/cart" className="hover:text-neon">Cart</Link></li>
              <li><Link href="/login" className="hover:text-neon">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Contact Us Now</h4>
            <a href="tel:9142917100" className="flex items-center gap-2 text-neon hover:brightness-110">
              <Phone className="h-4 w-4" /> 914-291-7100
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-panel pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} NeonVault Gaming Store. All rights reserved.
        </div>
      </div>
    </footer>
  )
}