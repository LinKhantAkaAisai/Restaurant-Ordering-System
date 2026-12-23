'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from './CartProvider'

export default function Navbar() {
  const { count, table } = useCart()
  const onCart = usePathname() === '/cart'
  return (
    <header className="nav">
      <div className="container nav__row">
        <Link href="/" className="nav__brand">
          <span className="nav__brand-mark">TC</span>
          <span className="nav__brand-text">The Counter<span className="nav__table">Table {table}</span></span>
        </Link>
        {onCart
          ? <Link href="/" className="nav__cart nav__cart--ghost">← Back to menu</Link>
          : <Link href="/cart" className="nav__cart"><span>Cart</span><span className="nav__cart-count">{count}</span></Link>}
      </div>
    </header>
  )
}