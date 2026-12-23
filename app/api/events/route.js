import { Client } from 'pg'

export const dynamic = 'force-dynamic'

// All browser tabs share ONE Postgres listener
const tabs = globalThis.tabs ?? (globalThis.tabs = new Set())

function listen() {
  globalThis.listener ??= (async () => {
    const client = new Client({ connectionString: process.env.DATABASE_URL })
    client.on('notification', () => tabs.forEach((send) => send('data: changed\n\n')))
    client.on('error', () => { globalThis.listener = null })
    await client.connect()
    await client.query('LISTEN changes')
  })().catch((e) => { globalThis.listener = null; throw e })
  return globalThis.listener
}

export async function GET(request) {
  await listen()
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    start(controller) {
      const send = (text) => { try { controller.enqueue(encoder.encode(text)) } catch {} }
      tabs.add(send)
      send(': connected\n\n')
      const timer = setInterval(async () => { await listen().catch(() => {}); send(': ping\n\n') }, 25000)
      request.signal.addEventListener('abort', () => { clearInterval(timer); tabs.delete(send) }, { once: true })
    },
  })
  return new Response(stream, {
    headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' },
  })
}