import type { Metadata } from 'next'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import { firm } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Privacy Policy | ANKG & Associates',
  description: 'How ANKG & Associates collects, uses, and protects information submitted through this website.',
  alternates: { canonical: 'https://ankgassociates.com/privacy' },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: '1. Information We Collect',
    body: [
      'We collect information you voluntarily submit through the forms on this website — for example, your name, phone number, email address, company name, and message content on the Contact page, or your name, contact details, qualification, and cover note on the Career page.',
      'We do not use tracking cookies for advertising purposes, and we do not sell or rent any information you provide to third parties.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    body: [
      'Information submitted through our forms is used solely to respond to your enquiry, evaluate a job application, or otherwise communicate with you about the request you made. We do not use form submissions for unsolicited marketing communication.',
    ],
  },
  {
    title: '3. Third-Party Form Processing',
    body: [
      'Contact and Career form submissions on this website are processed through Formspree, a third-party form-handling service, which delivers submitted form data to our email inbox. Formspree processes this data solely to relay it to us and is subject to its own privacy policy.',
    ],
  },
  {
    title: '3A. Client Portal',
    body: [
      'Existing clients may sign in to a secure client portal using their email address and a one-time code sent to that address. We store the email address used to sign in and the documents we upload for that client in our database. One-time codes and notification emails (which contain no document details or attachments) are sent from our office email account. Each client can only access documents linked to their own verified email address.',
    ],
  },
  {
    title: '4. Data Retention',
    body: [
      'We retain enquiry and application information only for as long as reasonably necessary to respond to your request or, in the case of job applications, to consider you for current or near-term openings, after which it is deleted or archived securely.',
    ],
  },
  {
    title: '5. Your Rights',
    body: [
      'You may request that we delete any information you have submitted to us, or ask what information we hold about you, by writing to us at the email address below. We will respond within a reasonable time.',
    ],
  },
  {
    title: '6. Professional Confidentiality',
    body: [
      'Separately from this website\'s data practices, any information shared with us in the course of an engaged professional assignment is governed by the confidentiality obligations applicable to Chartered Accountants under the ICAI Code of Ethics, which are more stringent than general website privacy practice.',
    ],
  },
  {
    title: '7. Contact',
    body: [
      `Questions about this policy or how your information is handled can be directed to ${firm.email} or ${firm.phone}.`,
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <AnimateOnScroll>
            <div className="section-eyebrow text-gold">Legal</div>
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white mt-2 mb-5">Privacy Policy</h1>
            <p className="text-white/50 text-sm">Last updated: July 2026</p>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <AnimateOnScroll>
            <div className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12 space-y-10">
              {sections.map((s) => (
                <div key={s.title}>
                  <h2 className="font-serif text-xl font-bold text-ink mb-3">{s.title}</h2>
                  {s.body.map((p, i) => (
                    <p key={i} className="text-sm text-ink-soft leading-relaxed mb-2 last:mb-0">{p}</p>
                  ))}
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
