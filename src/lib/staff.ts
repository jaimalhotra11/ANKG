import 'server-only'
import { getSessionEmail } from '@/lib/auth/server'
import { isAdminEmail } from '@/lib/auth/config'

// Server-side staff check used by the admin page and admin API routes.
// Returns the staff email, or null if the caller is not an allowlisted staff member.
export async function getStaffEmail(): Promise<string | null> {
  const email = await getSessionEmail()
  return email && isAdminEmail(email) ? email : null
}
