import { NextResponse, type NextRequest } from 'next/server'
import { AUTH_COOKIE, verifySessionToken } from '@/lib/auth/session'

// Bounces logged-out visitors from the private areas to /login. The session
// cookie is a self-contained signed JWT, so this check never hits the
// database — safe and fast on the Edge runtime. Real authorisation (which
// client, staff or not) is re-checked server-side in each page / route handler.
export async function middleware(request: NextRequest) {
  const loginUrl = new URL('/login', request.url)

  const token = request.cookies.get(AUTH_COOKIE)?.value
  const session = token ? await verifySessionToken(token) : null
  if (!session) return NextResponse.redirect(loginUrl)

  return NextResponse.next()
}

export const config = {
  matcher: ['/portal/:path*', '/admin/:path*'],
}
