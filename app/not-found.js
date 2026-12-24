import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="status-page container">
      <span className="chip">404</span>
      <h1>We can&apos;t find that page</h1>
      <Link href="/" className="btn btn-primary">Back to menu</Link>
    </div>
  )
}
