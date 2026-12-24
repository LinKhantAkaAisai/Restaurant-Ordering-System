import Link from 'next/link'
import LiveRefresh from '@/components/LiveRefresh'
import { requireStaff } from '@/lib/auth'
import { listOrders } from '@/lib/orders'
import { STATUS_FLOW, STATUS_LABEL, timeAgo } from '@/lib/format'
import { advanceOrder, logout } from '../actions'

export default async function Counter({ searchParams }) {
  const staff = await requireStaff()
  const { filter = 'active' } = await searchParams
  const orders = await listOrders()
  const shown = orders.filter((o) => filter === 'all' || (filter === 'active' ? o.status !== 'served' : o.status === filter))

  return (
    <div className="dash">
      <header className="dash__header">
        <div className="container dash__header-row">
          <div><LiveRefresh badge /><h1 className="dash__title">Counter — order queue</h1></div>
          <div className="dash__header-right">
            <span className="dash__staff">Signed in as {staff.name}</span>
            <Link href="/counter/menu" className="btn btn-ghost dash__logout">Menu</Link>
            <Link href="/counter/qr" className="btn btn-ghost dash__logout">QR codes</Link>
            <form action={logout}><button className="btn btn-ghost dash__logout">Sign out</button></form>
          </div>
        </div>
      </header>
      <div className="container dash__stats">
        {STATUS_FLOW.map((s) => (
          <div className={`dash__stat dash__stat--${s}`} key={s}>
            <span className="dash__stat-num">{orders.filter((o) => o.status === s).length}</span>
            <span className="dash__stat-label">{STATUS_LABEL[s]}</span>
          </div>
        ))}
      </div>
      <div className="container dash__filters">
        {['active', ...STATUS_FLOW, 'all'].map((f) => (
          <Link key={f} href={`/counter?filter=${f}`} className={`dash__filter-btn ${filter === f ? 'dash__filter-btn--active' : ''}`}>
            {STATUS_LABEL[f] ?? (f === 'all' ? 'All' : 'Active')}
          </Link>
        ))}
      </div>
      <main className="container dash__grid">
        {!shown.length && <p className="dash__empty">No orders here right now.</p>}
        {shown.map((o) => {
          const next = STATUS_FLOW[STATUS_FLOW.indexOf(o.status) + 1]
          return (
            <div className={`ticket ticket--${o.status}`} key={o.id}>
              <div className="ticket__perf" aria-hidden="true" />
              <div className="ticket__body">
                <div className="ticket__head"><span className="ticket__id">#{o.id}</span><span className="ticket__table">TABLE {o.table_no}</span></div>
                <div className="ticket__rule" />
                <ul className="ticket__items">
                  {o.items.map((it, i) => (
                    <li key={i}>
                      <span className="ticket__qty">{it.qty}×</span><span className="ticket__item-name">{it.name}</span>
                      {it.note && <span className="ticket__note">— {it.note}</span>}
                    </li>
                  ))}
                </ul>
                <div className="ticket__rule" />
                <div className="ticket__foot">
                  <span className={`chip ticket__status ticket__status--${o.status}`}>{STATUS_LABEL[o.status]}</span>
                  <span className="ticket__time">{timeAgo(o.created_at)}</span>
                </div>
                {next && (
                  <form action={advanceOrder}>
                    <input type="hidden" name="id" value={o.id} />
                    <input type="hidden" name="from" value={o.status} />
                    <button className="btn btn-primary ticket__advance">Mark as {STATUS_LABEL[next]}</button>
                  </form>
                )}
              </div>
            </div>
          )
        })}
      </main>
    </div>
  )
}