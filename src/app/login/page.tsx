import type { Metadata } from 'next'
import { Lock } from 'lucide-react'
import LoginForm from '@/components/LoginForm'
import { firm } from '@/lib/content'
import { isPortalConfigured } from '@/lib/auth/config'

export const metadata: Metadata = {
  title: 'Client Login | ANKG & Associates',
  description: 'Secure client portal for existing clients of ANKG & Associates.',
  robots: { index: false, follow: false },
}

export default function LoginPage() {
  return (
    <section className="min-h-[75vh] bg-ink relative flex items-center py-20">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gold/15 flex items-center justify-center text-gold mx-auto mb-5">
            <Lock size={24} />
          </div>
          <div className="section-eyebrow text-gold">Client Portal</div>
          <h1 className="font-serif text-3xl font-bold text-white mt-1 mb-3">Sign in to your documents</h1>
          <p className="text-sm text-white/50 leading-relaxed">
            Access the documents we have prepared for you, any time — no more searching through email.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <LoginForm portalEnabled={isPortalConfigured()} />
        </div>
        <p className="text-center text-xs text-white/35 mt-6 leading-relaxed">
          This portal is for existing clients of {firm.name}. Need help? Call {firm.phone}.
        </p>
      </div>
    </section>
  )
}
