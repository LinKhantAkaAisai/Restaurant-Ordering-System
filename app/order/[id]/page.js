import Link from 'next/link'
import { notFound } from 'next/navigation'
import LiveRefresh from '@/components/LiveRefresh'
import { findOrder } from '@/lib/orders'
import { STATUS_FLOW, STATUS_LABEL, timeAgo } from '@/lib/format'

export default async function OrderPage({ params }) {
  const order = await findOrder((await params).id)
  if (!order) notFound()
  const step = STATUS_FLOW.indexOf(order.status)
  return (
    <div className="status-page container">
      <LiveRefresh />
      <span className="chip">#{order.id}</span>
      <h1 className="status-page__title">Table {order.table_no}&apos;s order</h1>
      <p className="status-page__sub">Sent {timeAgo(order.created_at)}</p>
      <div className="status-track">
        {STATUS_FLOW.map((s, i) => (
          <div key={s} className={`status-step ${i <= step ? 'status-step--done' : ''}`}>
            <span className="status-step__dot" /><span className="status-step__label">{STATUS_LABEL[s]}</span>
          </div>
        ))}
      </div>
      <ul className="status-items">
        {order.items.map((it, i) => <li key={i}>{it.qty}× {it.name}</li>)}
      </ul>
      <Link href="/" className="btn btn-ghost">Order more</Link>
    </div>
  )
}