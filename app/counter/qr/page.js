import QRCode from 'qrcode'
import { requireStaff } from '@/lib/auth'

export default async function QrPage() {
  await requireStaff()
  const base = process.env.APP_URL || 'http://localhost:3000'
  const codes = await Promise.all(
    Array.from({ length: 10 }, (_, i) => QRCode.toDataURL(`${base}/?table=${i + 1}`, { width: 220 })))
  return (
    <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 24, padding: 24 }}>
      {codes.map((src, i) => (
        <figure key={i} style={{ margin: 0, textAlign: 'center' }}>
          <img src={src} alt={`QR code for table ${i + 1}`} />
          <figcaption>Table {i + 1}</figcaption>
        </figure>
      ))}
    </div>
  )
}