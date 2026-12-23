import CartProvider from '@/components/CartProvider'
import './globals.css'
import '@/styles/Navbar.css'
import '@/styles/FoodCard.css'
import '@/styles/Input.css'
import '@/styles/MenuPage.css'
import '@/styles/CartPage.css'
import '@/styles/OrderStatusPage.css'
import '@/styles/StaffLogin.css'
import '@/styles/CounterDashboard.css'
import '@/styles/OrderTicket.css'

export const metadata = { title: 'Order — The Counter' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Work+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" />
      </head>
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  )
}