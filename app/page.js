import Navbar from '@/components/Navbar'
import MenuBoard from '@/components/MenuBoard'
import LiveRefresh from '@/components/LiveRefresh'
import { query } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function MenuPage() {
  const menu = await query('SELECT * FROM menu_items ORDER BY id')
  return (
    <div className="menu-page">
      <LiveRefresh />
      <Navbar />
      <section className="menu-hero container">
        <span className="chip menu-hero__eyebrow">Today&apos;s board</span>
        <h1 className="menu-hero__title">What sounds good tonight?</h1>
        <p className="menu-hero__sub">Tap a dish to add it to your order.</p>
      </section>
      <MenuBoard menu={menu} />
    </div>
  )
}