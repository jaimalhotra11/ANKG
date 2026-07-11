import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'
import { firm, credentialsFull, servingEntities } from '@/lib/content'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'About the Firm | ANKG & Associates, Chartered Accountants',
  description:
    'ANKG & Associates — Established in 2005, RBI & C&AG empanelled Chartered Accountants in IMT Manesar, Gurugram. ICAI registered firm.',
  keywords: 'about ANKG associates, CA firm gurugram history, chartered accountant manesar, ICAI registered firm gurgaon',
  alternates: { canonical: 'https://ankgassociates.com/about/firm' },
}

const timeline = [
  { year: '2005', text: 'Founded and registered with ICAI. Established as a focused statutory audit and tax practice.' },
  { year: '2010', text: 'Expanded service offerings to include comprehensive GST advisory, financial planning and startup advisory.' },
  { year: '2015', text: 'Achieved RBI empanelment and C&AG empanelment, serving public sector undertakings and scheduled banks.' },
  { year: '2018', text: 'Opened Delhi meeting office. Expanded NBFC compliance and corporate advisory services.' },
  { year: '2023', text: 'CA Asha K. Sharma elected to STBA Delhi MEC. NIRC Certificate of Appreciation awarded for outstanding contribution.' },
  { year: '2025', text: 'Practice areas now span audit, taxation, GST, NBFC compliance, startup advisory, financial planning and succession planning.' },
]

const strengths = [
  { title: 'Client-Centric Service', text: 'We bring our services to our clients — accessible, convenient, and always ready to meet at your office or ours.' },
  { title: 'Quick Responsiveness', text: 'We act swiftly to provide timely solutions. In a dynamic regulatory environment, staying ahead of deadlines is fundamental.' },
  { title: 'Accurate Advisory', text: 'Our advice is precise, practical, and backed by deep technical knowledge combined with real-world applicability.' },
  { title: 'High Professional Standards', text: 'Every engagement is backed by ICAI standards, professional ethics, and our own uncompromising internal quality benchmarks.' },
]

export default function AboutFirmPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Firm"
        title="Two Decades of Trusted Practice"
        subtitle={`Established in ${firm.foundingYear}, ANKG & Associates has grown from a focused statutory audit and tax practice into a full-service chartered accountancy firm.`}
        image={images.professionalSuit}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About the Firm' }]}
      />

      {/* About content */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
            <AnimateOnScroll direction="left">
              <div className="section-eyebrow">Our Story</div>
              <h2 className="font-serif text-4xl font-bold text-ink mb-6">
                Established 2005.<br />
                <span className="text-sage">Still Growing.</span>
              </h2>
              <div className="space-y-5 text-base text-ink-soft leading-relaxed">
                <p>
                  ANKG & Associates was incorporated with the Institute of Chartered Accountants of India (ICAI) in 2005. What began as a focused statutory audit and tax practice has evolved over two decades into a full-service chartered accountancy firm with expertise spanning audit, taxation, financial planning, startup advisory, NBFC compliance, and more.
                </p>
                <p>
                  We have earned our position through a consistent commitment to professional standards, practical advisory, and genuine client partnership. Unlike firms that operate at arm&apos;s length, we work hand-in-hand with our clients — accessible, responsive, and invested in their outcomes.
                </p>
                <p>
                  Our head office is at IMT Manesar, Gurugram with a presence in Delhi, serving a wide range of clients from manufacturing companies and NBFCs to startups, NGOs, and individual professionals across India.
                </p>
                <p>
                  ANKG is empanelled with the Reserve Bank of India (RBI), the Comptroller and Auditor General of India (C&AG), and various other institutions, giving our clients access to a firm that is recognised at the highest levels of India&apos;s financial regulatory ecosystem.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/about/partners" className="btn-primary">
                  Meet Our Partners <ArrowRight size={16} />
                </Link>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="space-y-4">
                <div className="bg-gold-pale border border-gold-light rounded-2xl p-8">
                  <div className="font-serif text-6xl font-bold text-gold leading-none mb-3">2005</div>
                  <div className="font-semibold text-ink-mid text-lg mb-2">Year of Establishment</div>
                  <p className="text-sm text-ink-soft">Registered with the Institute of Chartered Accountants of India</p>
                </div>
                <div className="bg-ink rounded-2xl p-8">
                  <h3 className="font-serif text-lg font-bold text-white mb-5">Our Credentials</h3>
                  <div className="space-y-3">
                    {credentialsFull.slice(0, 6).map((c) => (
                      <div key={c} className="flex items-start gap-3 bg-white/5 rounded-lg px-3 py-2.5">
                        <CheckCircle2 size={14} className="text-gold flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-white/65">{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-sage-light border border-sage/15 rounded-2xl p-6">
                  <div className="text-xs font-bold text-sage uppercase tracking-widest mb-3">Serving</div>
                  <p className="text-sm text-ink-mid leading-relaxed">
                    {servingEntities}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Timeline */}
          <AnimateOnScroll>
            <div className="section-eyebrow text-center">Our Journey</div>
            <h2 className="font-serif text-3xl font-bold text-ink text-center mb-14">
              Two Decades of <span className="text-sage">Growth</span>
            </h2>
          </AnimateOnScroll>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px top-0 bottom-0 w-px bg-gray-200 hidden lg:block" />
            <div className="space-y-8">
              {timeline.map((t, i) => (
                <AnimateOnScroll key={t.year} delay={i * 80}>
                  <div className={`flex items-center gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                      <div className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-gold/20 transition-colors">
                        <div className="text-xs font-bold text-gold uppercase tracking-widest mb-2">{t.year}</div>
                        <p className="text-sm text-ink-soft leading-relaxed">{t.text}</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex w-10 h-10 rounded-full bg-ink border-4 border-gold items-center justify-center flex-shrink-0 z-10">
                      <span className="w-2 h-2 rounded-full bg-gold" />
                    </div>
                    <div className="flex-1 hidden lg:block" />
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-eyebrow">Our Strengths</div>
            <h2 className="section-title">
              What Makes Us <span className="text-sage">Different</span>
            </h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strengths.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 80}>
                <div className="bg-white border border-gray-100 rounded-2xl p-8 hover:border-gold/20 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-gold-pale border border-gold-light flex items-center justify-center mb-5">
                    <CheckCircle2 size={22} className="text-gold" />
                  </div>
                  <h3 className="font-semibold text-lg text-ink mb-3">{s.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{s.text}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
