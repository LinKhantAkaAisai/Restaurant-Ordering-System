import Link from 'next/link'
import { requireStaff } from '@/lib/auth'
import { query } from '@/lib/db'
import { toggleItem } from '../../actions'

export default async function MenuAdmin() {
  await requireStaff()
  const menu = await query('SELECT id, name, available FROM menu_items ORDER BY id')
  return (
    <div className="status-page container">
      <h1>Menu availability</h1>
      {menu.map((m) => (
        <form action={toggleItem} key={m.id}>
          <input type="hidden" name="id" value={m.id} />
          {m.name}{' '}
          <button className={`btn ${m.available ? 'btn-ghost' : 'btn-primary'}`}>{m.available ? 'Mark sold out' : 'Put back on menu'}</button>
        </form>
      ))}
      <Link href="/counter">← Back to orders</Link>
    </div>
  )
}