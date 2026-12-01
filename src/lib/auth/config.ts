export const AUTH_COOKIE = 'ankg_session'

// Portal is "on" only once Mongo, the session secret, and Gmail sending are
// all configured — checked server-side so the login page can show a friendly
// notice instead of erroring when a var is missing.
export function isPortalConfigured(): boolean {
  return Boolean(
    process.env.MONGODB_URI &&
      process.env.AUTH_SECRET &&
      process.env.GMAIL_USER &&
      process.env.GMAIL_APP_PASSWORD
  )
}

// Staff allowlist — comma separated emails in ADMIN_EMAILS (server-side only).
export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false
  const list = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
  return list.includes(email.toLowerCase())
}
