'use client'
import { useState, FormEvent } from 'react'
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { firm } from '@/lib/content'
import { serviceCategories } from '@/lib/services'

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  if (!FORM_ID) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-amber-800 leading-relaxed">
        This form is not yet connected to an email service. Please write to us directly at{' '}
        <a href={`mailto:${firm.email}`} className="font-semibold underline">{firm.email}</a>{' '}
        or call <a href={firm.phoneHref} className="font-semibold underline">{firm.phone}</a> in the meantime.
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
        <h3 className="font-serif text-xl font-bold text-ink mb-2">Message Sent</h3>
        <p className="text-sm text-ink-soft">Thank you for reaching out. We will get back to you within one business day.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Full Name *</label>
          <input required name="name" type="text" className="form-input" placeholder="Your name" />
        </div>
        <div>
          <label className="form-label">Phone *</label>
          <input required name="phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" />
        </div>
      </div>
      <div>
        <label className="form-label">Email *</label>
        <input required name="email" type="email" className="form-input" placeholder="your@email.com" />
      </div>
      <div>
        <label className="form-label">Company / Firm Name</label>
        <input name="company" type="text" className="form-input" placeholder="Optional" />
      </div>
      <div>
        <label className="form-label">Service You Need</label>
        <select name="service" className="form-input">
          <option value="">Select a service</option>
          {serviceCategories.map((c) => (
            <option key={c.slug}>{c.title}</option>
          ))}
          <option>General Enquiry</option>
        </select>
      </div>
      <div>
        <label className="form-label">Message *</label>
        <textarea
          required
          name="message"
          className="form-input min-h-[130px] resize-y"
          placeholder="Tell us about your business and what you need help with..."
        />
      </div>
      <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60">
        {status === 'submitting' ? 'Sending…' : 'Send Message'} <ArrowRight size={16} />
      </button>
      {status === 'error' && (
        <p className="flex items-center gap-2 text-sm text-red-600">
          <AlertCircle size={14} /> Something went wrong. Please try again or email us directly.
        </p>
      )}
      <p className="text-xs text-ink-mute text-center">
        Your information is confidential and will never be shared with third parties.
      </p>
    </form>
  )
}
