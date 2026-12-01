'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2 } from 'lucide-react'

export default function DeleteDocumentButton({ id, title }: { id: string; title: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  async function remove() {
    if (!window.confirm(`Delete "${title}"? The client will no longer be able to download it.`)) return
    setBusy(true)
    const res = await fetch(`/api/admin/documents/${id}`, { method: 'DELETE' })
    setBusy(false)
    if (res.ok) router.refresh()
    else window.alert('Could not delete this document.')
  }

  return (
    <button onClick={remove} disabled={busy} aria-label={`Delete ${title}`} className="text-ink-mute hover:text-red-600 disabled:opacity-50 transition-colors">
      <Trash2 size={16} />
    </button>
  )
}
