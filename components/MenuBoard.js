'use client'
import Link from 'next/link'
import { useState } from 'react'
import { useCart } from './CartProvider'
import { money } from '@/lib/format'

export default function MenuBoard({ menu }) {
  const [category, setCategory] = useState('All')
  const { items, add, decrement, count, total } = useCart()
  const categories = ['All', ...new Set(menu.map((m) => m.category))]
  const visible = menu.filter((m) => category === 'All' || m.category === category)

  return (
    <>
      <nav className="menu-tabs container scrollbar-thin" aria-label="Menu categories">
        {categories.map((c) => (
          <button key={c} className={`menu-tabs__btn ${category === c ? 'menu-tabs__btn--active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </nav>
      <main className="container menu-grid-wrap">
        <div className="menu-grid">
          {visible.map((item) => {
            const qty = items.find((i) => i.id === item.id)?.qty ?? 0
            return (
              <div key={item.id} className={`food-card ${item.available ? '' : 'food-card--soldout'}`}>
                <div className="food-card__top">
                  <h3 className="food-card__name">{item.name}</h3>
                  <span className="food-card__price">{money(item.price_cents)}</span>
                </div>
                <p className="food-card__desc">{item.description}</p>
                <div className="food-card__bottom">
                  {!item.available ? <span className="chip food-card__soldout-chip">Sold out today</span>
                    : qty > 0 ? (
                      <div className="food-card__stepper">
                        <button aria-label={`Remove one ${item.name}`} onClick={() => decrement(item.id)}>−</button>
                        <span>{qty}</span>
                        <button aria-label={`Add one more ${item.name}`} onClick={() => add(item)}>+</button>
                      </div>
                    ) : <button className="btn btn-primary food-card__add" onClick={() => add(item)}>Add to order</button>}
                </div>
              </div>
            )
          })}
        </div>
      </main>
      {count > 0 && (
        <div className="order-bar">
          <div className="container order-bar__row">
            <div className="order-bar__summary">
              <span className="order-bar__count">{count} item{count > 1 ? 's' : ''}</span>
              <span className="order-bar__total">{money(total)}</span>
            </div>
            <Link href="/cart" className="btn btn-primary order-bar__cta">View order →</Link>
          </div>
        </div>
      )}
    </>
  )
}