'use client'
import { useState, FormEvent } from 'react'
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { firm } from '@/lib/content'

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_CAREER_ID

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function CareerForm() {
  const [status, setStatus] = useState<Status>('idle')

  if (!FORM_ID) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-amber-800 leading-relaxed">
        Applications cannot be submitted through this form yet. Please email your resume directly to{' '}
        <a href={`mailto:${firm.email}`} className="font-semibold underline">{firm.email}</a>.
      </div>
    )
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    const form = e.currentTarget
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-sage-light border border-sage/20 rounded-xl p-8 text-center">
        <CheckCircle2 size={32} className="text-sage mx-auto mb-4" />
        <h3 className="font-serif text-xl font-bold text-ink mb-2">Application Received</h3>
        <p className="text-sm text-ink-soft">Thank you for your interest. We will get back to you within 3 business days.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Full Name *</label>
          <input required name="name" type="text" className="form-input" placeholder="Your full name" />
        </div>
        <div>
          <label className="form-label">Email *</label>
          <input required name="email" type="email" className="form-input" placeholder="your@email.com" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Phone *</label>
          <input required name="phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" />
        </div>
        <div>
          <label className="form-label">Qualification *</label>
          <select required name="qualification" className="form-input">
            <option value="">Select</option>
            <option>CA Final (Appearing)</option>
            <option>CA (Qualified)</option>
            <option>CA Inter / IPCC</option>
            <option>B.Com / M.Com</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="form-label">Area of Interest</label>
        <select name="area" className="form-input">
          <option value="">Select area</option>
          <option>Audit & Assurance</option>
          <option>Income Tax</option>
          <option>GST</option>
          <option>Accounting & Bookkeeping</option>
          <option>NBFC & RBI Matters</option>
          <option>All / Open to assignment</option>
        </select>
      </div>
      <div>
        <label className="form-label">Experience</label>
        <input name="experience" type="text" className="form-input" placeholder="e.g. 2 years articleship at XYZ & Co." />
      </div>
      <div>
        <label className="form-label">Cover Note</label>
        <textarea
          name="message"
          className="form-input min-h-[100px] resize-y"
          placeholder="Tell us about yourself and why you want to join ANKG..."
        />
      </div>
      <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full justify-center py-3.5 disabled:opacity-60">
        {status === 'submitting' ? 'Submitting…' : 'Submit Application'} <ArrowRight size={16} />
      </button>
      {status === 'error' && (
        <p className="flex items-center gap-2 text-sm text-red-600">
          <AlertCircle size={14} /> Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  )
}
