import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { AUTH_COOKIE } from './config'

const ALG = 'HS256'
const SESSION_DAYS = 30
export const SESSION_MAX_AGE = 60 * 60 * 24 * SESSION_DAYS

export interface SessionPayload {
  email: string
}

function getSecretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error('AUTH_SECRET is not configured')
  return new TextEncoder().encode(secret)
}

export async function createSessionToken(email: string): Promise<string> {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(getSecretKey())
}

// Verifies the signature only — safe to call from the Edge runtime (middleware)
// with no database round-trip. Returns null on any invalid/expired/malformed token.
export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey())
    if (typeof payload.email !== 'string') return null
    return { email: payload.email }
  } catch {
    return null
  }
}

export { AUTH_COOKIE }
