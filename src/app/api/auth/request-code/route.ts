import { NextResponse } from 'next/server'
import { requestOtp } from '@/lib/auth/otp'
import { sendOtpEmail, mailConfigured } from '@/lib/mailer'
import { mongoConfigured } from '@/lib/mongodb'

export const dynamic = 'force-dynamic'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  if (!mongoConfigured || !mailConfigured) {
    return NextResponse.json({ error: 'The client portal is not switched on yet.' }, { status: 503 })
  }

  const body = await request.json().catch(() => null)
  const email = String(body?.email ?? '').trim().toLowerCase()
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
  }

  const result = await requestOtp(email)
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 429 })
  }

  const emailResult = await sendOtpEmail(email, result.code)
  if (!emailResult.sent) {
    return NextResponse.json(
      { error: 'We could not send the code. Please check the email address and try again in a minute.' },
      { status: 502 }
    )
  }

  return NextResponse.json({ ok: true })
}
