'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LiveRefresh({ badge = false }) {
  const router = useRouter()
  const [live, setLive] = useState(false)
  useEffect(() => {
    const events = new EventSource('/api/events')
    events.onopen = () => { setLive(true); router.refresh() }
    events.onerror = () => setLive(false)
    events.onmessage = () => router.refresh()
    return () => events.close()
  }, [router])
  if (!badge) return null
  return (
    <span className="chip dash__live-chip">
      <span className={`dash__dot ${live ? 'dash__dot--on' : ''}`} />{live ? 'Live' : 'Offline'}
    </span>
  )
}