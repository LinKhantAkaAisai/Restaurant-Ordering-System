'use client'
import Link from 'next/link'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { useCart } from '@/components/CartProvider'
import { money } from '@/lib/format'
import { placeOrder } from '../actions'

export default function CartPage() {
  const { table, items, add, decrement, remove, setNote, clear, total } = useCart()
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  const submit = () => startTransition(async () => {
    const result = await placeOrder(table, items.map(({ id, qty, note }) => ({ id, qty, note })))
    if (result.error) return setError(result.error)
    clear()
    router.push(`/order/${result.publicId}`)
  })

  return (
    <div className="cart-page">
      <Navbar />
      <div className="container cart-page__head"><h1>Your order</h1><span className="chip">Table {table}</span></div>
      {error && <p className="container staff-login__error" role="alert">{error}</p>}
      {!items.length ? (
        <div className="container cart-empty">
          <p>Your order is empty.</p>
          <Link href="/" className="btn btn-ghost">Browse the menu</Link>
        </div>
      ) : (
        <>
          <div className="container cart-list">
            {items.map((item) => (
              <div className="cart-row" key={item.id}>
                <div className="cart-row__main">
                  <div className="cart-row__top">
                    <span className="cart-row__name">{item.name}</span>
                    <span className="cart-row__price">{money(item.price_cents * item.qty)}</span>
                  </div>
                  <input className="cart-row__note" placeholder="Add a note (e.g. no onions)" maxLength={200}
                    value={item.note} onChange={(e) => setNote(item.id, e.target.value)} />
                </div>
                <div className="cart-row__controls">
                  <div className="cart-row__stepper">
                    <button onClick={() => decrement(item.id)} aria-label={`Remove one ${item.name}`}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => add(item)} aria-label={`Add one more ${item.name}`}>+</button>
                  </div>
                  <button className="cart-row__remove" onClick={() => remove(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="container cart-summary">
            <div className="cart-summary__row"><span>Subtotal</span><span>{money(total)}</span></div>
            <p className="cart-summary__note">Tax and service charge added at the counter.</p>
            <button className="btn btn-primary cart-summary__submit" onClick={submit} disabled={pending}>
              {pending ? 'Sending…' : 'Send order to kitchen'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}