'use server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { pool, query } from '@/lib/db'
import { createSession, requireStaff } from '@/lib/auth'

// The browser sends only ids, quantities and notes. Prices come from the database.
export async function placeOrder(tableNo, items) {
  const table = Number(tableNo)
  if (!Number.isInteger(table) || table < 1 || table > 100 || !Array.isArray(items) || !items.length || items.length > 50)
    return { error: 'Your order or table number is not valid.' }
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const { rows: [order] } = await client.query('INSERT INTO orders (table_no) VALUES ($1) RETURNING id, public_id', [table])
    for (const { id, qty, note } of items) {
      if (!Number.isInteger(id) || !Number.isInteger(qty) || qty < 1 || qty > 20) throw new Error('bad item')
      const { rowCount } = await client.query(
        `INSERT INTO order_items (order_id, menu_item_id, qty, note, price_cents)
         SELECT $1, id, $3, $4, price_cents FROM menu_items WHERE id = $2 AND available`,
        [order.id, id, qty, String(note ?? '').slice(0, 200)])
      if (!rowCount) throw new Error('sold out')
    }
    await client.query('COMMIT')
    return { publicId: order.public_id }
  } catch {
    await client.query('ROLLBACK')
    return { error: 'Could not send the order. A dish may have just sold out.' }
  } finally {
    client.release()
  }
}

export async function login(_state, form) {
  if (form.get('pin') !== process.env.STAFF_PIN) return { error: 'Incorrect PIN.' }
  await createSession(String(form.get('name') || 'Counter Staff').slice(0, 40))
  redirect('/counter')
}

export async function logout() {
  ;(await cookies()).delete('staff')
  redirect('/staff/login')
}

export async function advanceOrder(form) {
  await requireStaff()
  // "AND status = $2" stops a double click from skipping a step
  await query(
    `UPDATE orders SET status = CASE status WHEN 'pending' THEN 'cooking' ELSE 'served' END
     WHERE id = $1 AND status = $2`, [Number(form.get('id')), form.get('from')])
  revalidatePath('/counter')
}

export async function toggleItem(form) {
  await requireStaff()
  await query('UPDATE menu_items SET available = NOT available WHERE id = $1', [Number(form.get('id'))])
  revalidatePath('/counter/menu')
}