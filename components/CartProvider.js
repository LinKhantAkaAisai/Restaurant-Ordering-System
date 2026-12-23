'use client'
import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)

export default function CartProvider({ children }) {
  const [cart, setCart] = useState({ table: 1, items: [] })
  const [ready, setReady] = useState(false)

  // Keep the table number and cart across page loads
  useEffect(() => {
    let saved = {}
    try { saved = JSON.parse(localStorage.getItem('cart')) ?? {} } catch {}
    const table = Number(new URLSearchParams(window.location.search).get('table'))
    setCart({ table: table || saved.table || 1, items: saved.items ?? [] })
    setReady(true)
  }, [])
  useEffect(() => { if (ready) localStorage.setItem('cart', JSON.stringify(cart)) }, [cart, ready])

  const update = (fn) => setCart((c) => ({ ...c, items: fn(c.items).filter((i) => i.qty > 0) }))
  const change = (id, delta) => update((items) => items.map((i) => (i.id === id ? { ...i, qty: Math.min(20, i.qty + delta) } : i)))
  const value = {
    ...cart,
    add: (m) => update((items) => items.some((i) => i.id === m.id)
      ? items.map((i) => (i.id === m.id ? { ...i, qty: Math.min(20, i.qty + 1) } : i))
      : [...items, { id: m.id, name: m.name, price_cents: m.price_cents, qty: 1, note: '' }]),
    decrement: (id) => change(id, -1),
    remove: (id) => update((items) => items.filter((i) => i.id !== id)),
    setNote: (id, note) => update((items) => items.map((i) => (i.id === id ? { ...i, note } : i))),
    clear: () => update(() => []),
    count: cart.items.reduce((n, i) => n + i.qty, 0),
    total: cart.items.reduce((n, i) => n + i.qty * i.price_cents, 0),
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}