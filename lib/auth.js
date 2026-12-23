import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createHmac, timingSafeEqual } from 'crypto'

const sign = (v) => createHmac('sha256', process.env.SESSION_SECRET).update(v).digest('hex')

export async function createSession(name) {
  const value = Buffer.from(JSON.stringify({ name, exp: Date.now() + 8 * 3600e3 })).toString('base64url')
  ;(await cookies()).set('staff', `${value}.${sign(value)}`, { httpOnly: true, sameSite: 'lax', maxAge: 8 * 3600 })
}

export async function getStaff() {
  const [value, mac] = (await cookies()).get('staff')?.value.split('.') ?? []
  if (!value || !mac || mac.length !== 64 || !timingSafeEqual(Buffer.from(mac), Buffer.from(sign(value)))) return null
  const data = JSON.parse(Buffer.from(value, 'base64url'))
  return data.exp > Date.now() ? data : null
}

export async function requireStaff() {
  return (await getStaff()) ?? redirect('/staff/login')
}