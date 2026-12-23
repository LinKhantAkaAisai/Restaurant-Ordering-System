import { query } from './db'

const SELECT = `
  SELECT o.id, o.public_id, o.table_no, o.status, o.created_at,
         json_agg(json_build_object('name', m.name, 'qty', i.qty, 'note', i.note) ORDER BY i.id) AS items
  FROM orders o
  JOIN order_items i ON i.order_id = o.id
  JOIN menu_items m ON m.id = i.menu_item_id`

export const listOrders = () => query(`${SELECT} GROUP BY o.id ORDER BY o.id DESC LIMIT 100`)

export async function findOrder(publicId) {
  if (!/^[0-9a-f-]{36}$/i.test(publicId)) return null
  const [order] = await query(`${SELECT} WHERE o.public_id = $1 GROUP BY o.id`, [publicId])
  return order ?? null
}