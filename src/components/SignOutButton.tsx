'use client'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

export default function SignOutButton() {
  const router = useRouter()
  async function signOut() {
    await fetch('/api/auth/signout', { method: 'POST' })
    router.replace('/login')
    router.refresh()
  }
  return (
    <button
      onClick={signOut}
      className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white border border-white/20 hover:border-white/40 rounded-lg px-4 py-2 transition-colors"
    >
      <LogOut size={14} /> Sign out
    </button>
  )
}
