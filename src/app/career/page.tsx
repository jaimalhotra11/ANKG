import type { Metadata } from 'next'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import CareerForm from '@/components/CareerForm'
import PageHero from '@/components/PageHero'
import { Lightbulb, BookOpen, TrendingUp, Users } from 'lucide-react'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Career at ANKG & Associates | CA Jobs Gurugram',
  description:
    'Join ANKG & Associates, Chartered Accountants in IMT Manesar, Gurugram. Opportunities for CA article assistants, qualified CAs, audit associates and GST executives. Apply now.',
  keywords:
    'CA jobs gurugram, articleship CA firm gurgaon, chartered accountant career manesar, audit associate jobs gurugram, CA internship gurgaon',
  alternates: { canonical: 'https://ankgassociates.com/career' },
}

const culture = [
  { icon: <Lightbulb size={22} />, title: 'Diverse Exposure', text: 'Work across audit, tax, GST, startup advisory, NBFCs, financial planning and RBI matters — all in one firm.' },
  { icon: <BookOpen size={22} />, title: 'Direct Mentorship', text: 'Learn directly under two FCA partners with deep, complementary experience across banking, NBFC, GST and litigation.' },
  { icon: <TrendingUp size={22} />, title: 'Growth-Oriented Culture', text: 'We actively encourage ICAI certifications, CPE programs, and continuous professional development.' },
  { icon: <Users size={22} />, title: 'Professional Respect', text: 'A firm that treats every team member with professionalism and invests in long-term career development.' },
]

const openings = [
  { role: 'Article Assistant (CA Foundation / Intermediate)', type: 'Articleship', location: 'IMT Manesar, Gurugram' },
  { role: 'Audit Associate', type: 'Full-Time', location: 'IMT Manesar, Gurugram' },
  { role: 'GST & Tax Executive', type: 'Full-Time', location: 'IMT Manesar, Gurugram' },
  { role: 'Semi-Qualified Accountant', type: 'Full-Time', location: 'IMT Manesar, Gurugram' },
  { role: 'CA (Qualified) — Audit & Assurance', type: 'Full-Time', location: 'IMT Manesar, Gurugram' },
]

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Join Our Team"
        title="Build Your Career in Practice"
        subtitle="ANKG & Associates offers a learning-rich environment for CA students, article assistants, and qualified professionals who want to build a serious career in chartered accountancy."
        image={images.teamLaptops}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Career' }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left */}
            <div>
              <AnimateOnScroll>
                <div className="section-eyebrow">Life at ANKG</div>
                <h2 className="font-serif text-3xl font-bold text-ink mb-10">
                  Why Work <span className="text-sage">With Us</span>
                </h2>
              </AnimateOnScroll>
              <div className="space-y-6 mb-10">
                {culture.map((c, i) => (
                  <AnimateOnScroll key={c.title} delay={i * 80}>
                    <div className="flex gap-5">
                      <div className="w-12 h-12 min-w-12 rounded-xl bg-sage-light flex items-center justify-center text-sage">{c.icon}</div>
                      <div>
                        <h3 className="font-semibold text-base text-ink mb-1.5">{c.title}</h3>
                        <p className="text-sm text-ink-soft leading-relaxed">{c.text}</p>
                      </div>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>

              {/* Openings */}
              <AnimateOnScroll>
                <div className="bg-white border border-gray-100 rounded-2xl p-6">
                  <div className="text-xs font-bold text-gold uppercase tracking-widest mb-5">Current Openings</div>
                  <div className="space-y-3">
                    {openings.map((o) => (
                      <div key={o.role} className="flex items-start justify-between gap-3 py-3 border-b border-gray-50 last:border-0">
                        <div>
                          <div className="font-medium text-sm text-ink">{o.role}</div>
                          <div className="text-xs text-ink-soft mt-0.5">{o.location}</div>
                        </div>
                        <span className="text-xs font-semibold text-sage bg-sage-light px-2.5 py-1 rounded-full flex-shrink-0">{o.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Application form */}
            <AnimateOnScroll direction="right">
              <div className="bg-white border border-gray-100 rounded-2xl p-8">
                <h3 className="font-serif text-2xl font-bold text-ink mb-2">Apply Now</h3>
                <p className="text-sm text-ink-soft mb-8">Send us your details and we will get back to you within 3 business days.</p>
                <CareerForm />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  )
}
