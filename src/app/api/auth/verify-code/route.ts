import { NextResponse } from 'next/server'
import { verifyOtp } from '@/lib/auth/otp'
import { createSessionToken, AUTH_COOKIE, SESSION_MAX_AGE } from '@/lib/auth/session'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = String(body?.email ?? '').trim().toLowerCase()
  const code = String(body?.code ?? '').trim()
  if (!email || !code) {
    return NextResponse.json({ error: 'Missing email or code.' }, { status: 400 })
  }

  const result = await verifyOtp(email, code)
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 })
  }

  const token = await createSessionToken(email)
  const response = NextResponse.json({ ok: true })
  response.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
  return response
}
