import 'server-only'
import { cookies } from 'next/headers'
import { AUTH_COOKIE, verifySessionToken } from './session'

// Session reader for Server Components / Route Handlers.
export async function getSessionEmail(): Promise<string | null> {
  const token = cookies().get(AUTH_COOKIE)?.value
  if (!token) return null
  const session = await verifySessionToken(token)
  return session?.email ?? null
}
