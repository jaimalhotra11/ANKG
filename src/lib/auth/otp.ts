import 'server-only'
import { randomInt, createHmac, timingSafeEqual } from 'crypto'
import { getDb } from '@/lib/mongodb'

const CODE_TTL_MS = 10 * 60 * 1000
const RESEND_COOLDOWN_MS = 45 * 1000
const MAX_ATTEMPTS = 5

interface OtpRecord {
  email: string
  codeHash: string
  attempts: number
  createdAt: Date
  expiresAt: Date
}

function hashCode(email: string, code: string): string {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error('AUTH_SECRET is not configured')
  return createHmac('sha256', secret).update(`${email}:${code}`).digest('hex')
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB)
}

export async function requestOtp(
  email: string
): Promise<{ ok: true; code: string } | { ok: false; error: string }> {
  const db = await getDb()
  const col = db.collection<OtpRecord>('otp_codes')

  const existing = await col.findOne({ email })
  if (existing && Date.now() - existing.createdAt.getTime() < RESEND_COOLDOWN_MS) {
    return { ok: false, error: 'Please wait a moment before requesting another code.' }
  }

  const code = randomInt(100000, 1000000).toString()
  const now = new Date()
  await col.updateOne(
    { email },
    {
      $set: {
        email,
        codeHash: hashCode(email, code),
        attempts: 0,
        createdAt: now,
        expiresAt: new Date(now.getTime() + CODE_TTL_MS),
      },
    },
    { upsert: true }
  )

  return { ok: true, code }
}

export async function verifyOtp(email: string, code: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const db = await getDb()
  const col = db.collection<OtpRecord>('otp_codes')
  const record = await col.findOne({ email })

  if (!record) {
    return { ok: false, error: 'Enter the code we emailed you, or request a new one.' }
  }
  if (record.expiresAt.getTime() < Date.now()) {
    await col.deleteOne({ email })
    return { ok: false, error: 'That code has expired. Please request a new one.' }
  }
  if (record.attempts >= MAX_ATTEMPTS) {
    await col.deleteOne({ email })
    return { ok: false, error: 'Too many incorrect attempts. Please request a new code.' }
  }
  if (!safeEqual(hashCode(email, code), record.codeHash)) {
    await col.updateOne({ email }, { $inc: { attempts: 1 } })
    return { ok: false, error: 'That code is incorrect or has expired. Please try again or request a new code.' }
  }

  await col.deleteOne({ email })
  return { ok: true }
}
