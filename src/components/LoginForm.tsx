'use client'
import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, AlertCircle, Mail, KeyRound } from 'lucide-react'
import { firm } from '@/lib/content'

type Step = 'email' | 'code'

async function postJson(url: string, body: unknown) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  return { ok: res.ok, data }
}

export default function LoginForm({ portalEnabled }: { portalEnabled: boolean }) {
  const router = useRouter()
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!portalEnabled) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-amber-800 leading-relaxed">
        The client portal is not switched on yet. Please contact us at{' '}
        <a href={`mailto:${firm.email}`} className="font-semibold underline">{firm.email}</a> or{' '}
        <a href={firm.phoneHref} className="font-semibold underline">{firm.phone}</a> to receive your documents in the meantime.
      </div>
    )
  }

  async function sendCode(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { ok, data } = await postJson('/api/auth/request-code', { email: email.trim().toLowerCase() })
    setBusy(false)
    if (!ok) {
      setError(data.error || 'We could not send the code. Please check the email address and try again in a minute.')
      return
    }
    setStep('code')
  }

  async function verifyCode(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { ok, data } = await postJson('/api/auth/verify-code', { email: email.trim().toLowerCase(), code: code.trim() })
    if (!ok) {
      setBusy(false)
      setError(data.error || 'That code is incorrect or has expired. Please try again or request a new code.')
      return
    }
    router.replace('/portal')
    router.refresh()
  }

  if (step === 'code') {
    return (
      <form onSubmit={verifyCode} className="space-y-5">
        <p className="text-sm text-ink-soft leading-relaxed">
          We emailed a one-time code to <strong className="text-ink">{email}</strong>. Enter it below. Check your spam folder if it does not arrive within a minute.
        </p>
        <div>
          <label className="form-label">One-time code</label>
          <input
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6,8}"
            maxLength={8}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            className="form-input text-center tracking-[0.5em] text-lg"
            placeholder="······"
          />
        </div>
        <button type="submit" disabled={busy} className="btn-primary w-full justify-center py-4 disabled:opacity-60">
          {busy ? 'Verifying…' : 'Verify & Sign In'} <KeyRound size={16} />
        </button>
        {error && (
          <p className="flex items-start gap-2 text-sm text-red-600"><AlertCircle size={14} className="mt-0.5 flex-shrink-0" /> {error}</p>
        )}
        <button
          type="button"
          onClick={() => { setStep('email'); setCode(''); setError('') }}
          className="block w-full text-center text-sm text-ink-mute hover:text-gold transition-colors"
        >
          Use a different email
        </button>
      </form>
    )
  }

  return (
    <form onSubmit={sendCode} className="space-y-5">
      <div>
        <label className="form-label">Your email address</label>
        <input
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-input"
          placeholder="you@gmail.com"
        />
      </div>
      <button type="submit" disabled={busy} className="btn-primary w-full justify-center py-4 disabled:opacity-60">
        {busy ? 'Sending code…' : 'Email me a sign-in code'} <ArrowRight size={16} />
      </button>
      {error && (
        <p className="flex items-start gap-2 text-sm text-red-600"><AlertCircle size={14} className="mt-0.5 flex-shrink-0" /> {error}</p>
      )}
      <p className="flex items-start gap-2 text-xs text-ink-mute leading-relaxed">
        <Mail size={14} className="mt-0.5 flex-shrink-0" />
        No password needed. Use the same email address you share with our office — documents are linked to that address.
      </p>
    </form>
  )
}
