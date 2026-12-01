'use client'
import { useState, useRef, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react'
import { documentCategories } from '@/lib/content'

export default function AdminUploadForm() {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: new FormData(e.currentTarget) })
      const json = await res.json()
      if (!res.ok) {
        setMessage({ type: 'error', text: json.error || 'Upload failed.' })
      } else {
        setMessage({
          type: 'ok',
          text: json.emailed
            ? 'Uploaded. The client has been emailed.'
            : `Uploaded, but the notification email was not sent (${json.emailNote ?? 'unknown reason'}).`,
        })
        formRef.current?.reset()
        router.refresh()
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error. Please try again.' })
    }
    setBusy(false)
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="form-label">Client email *</label>
          <input required name="clientEmail" type="email" className="form-input" placeholder="client@gmail.com" />
        </div>
        <div>
          <label className="form-label">Document title *</label>
          <input required name="title" maxLength={150} className="form-input" placeholder="e.g. ITR Acknowledgement AY 2026-27" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="form-label">Category *</label>
          <select required name="category" className="form-input" defaultValue="">
            <option value="" disabled>Select category</option>
            {documentCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Financial year</label>
          <input name="financialYear" pattern="\d{4}-\d{2}" className="form-input" placeholder="2025-26" />
        </div>
      </div>
      <div>
        <label className="form-label">File * (max 10 MB — PDF, Word, Excel, images, ZIP)</label>
        <input required name="file" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.zip" className="form-input" />
      </div>
      <button type="submit" disabled={busy} className="btn-primary justify-center py-3.5 disabled:opacity-60">
        {busy ? 'Uploading…' : 'Upload & notify client'} <Upload size={16} />
      </button>
      {message && (
        <p className={`flex items-start gap-2 text-sm ${message.type === 'ok' ? 'text-sage' : 'text-red-600'}`}>
          {message.type === 'ok' ? <CheckCircle2 size={16} className="mt-0.5" /> : <AlertCircle size={16} className="mt-0.5" />}
          {message.text}
        </p>
      )}
    </form>
  )
}
