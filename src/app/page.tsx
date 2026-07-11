import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  Shield, TrendingUp, BookOpen, Building2, FileText,
  Users, Heart, ArrowRight, CheckCircle2, Scale, Landmark,
  Award, MapPin, Phone
} from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import HeroSlider from '@/components/HeroSlider'
import { firm, partners, credentialsFull, clientSectors } from '@/lib/content'
import { serviceCategories } from '@/lib/services'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'ANKG & Associates | Chartered Accountants in Gurugram, India',
  description:
    'ANKG & Associates — RBI & C&AG empanelled Chartered Accountants in IMT Manesar, Gurugram. Audit, GST, income tax, NBFC, startup advisory & financial planning since 2005. Call +91 81300 76256.',
  alternates: { canonical: 'https://ankgassociates.com' },
}

const serviceIcons: Record<string, React.ReactNode> = {
  'business-setup': <Building2 size={24} />,
  startup: <TrendingUp size={24} />,
  succession: <Heart size={24} />,
  registrations: <FileText size={24} />,
  'tax-litigation': <Scale size={24} />,
  'corporate-advisory': <Users size={24} />,
  'tax-consultancy': <Landmark size={24} />,
  audit: <Shield size={24} />,
  'financial-planning': <TrendingUp size={24} />,
  accounting: <BookOpen size={24} />,
}

const whyUs = [
  { num: '1', title: 'Client at the Centre', text: 'We bring our expertise to your doorstep — accessible, responsive, and invested in your outcomes from day one.' },
  { num: '2', title: 'Quick and Responsive', text: 'In a dynamic regulatory environment, we act swiftly. Our clients stay ahead because we respond before deadlines become problems.' },
  { num: '3', title: 'Uncompromising Standards', text: 'Every engagement is backed by the full weight of our professional ethics, ICAI standards, and the judgment built through sustained practice since 2005.' },
  { num: '4', title: 'Practical, Precise Advisory', text: 'Our advice is not just technically sound — it is practical, implementable, and always in your best legal interest.' },
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative bg-ink min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <div>
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6">
              Where Expertise<br />
              Meets{' '}
              <span className="text-gradient-gold">Integrity</span>
            </h1>
            <p className="text-lg text-white/55 leading-relaxed mb-10 max-w-lg">
              A chartered accountancy practice serving clients since {firm.foundingYear}. From audit and taxation to startup advisory and financial planning — your partners in every stage of business growth.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary text-base px-8 py-4">
                Schedule a Consultation <ArrowRight size={16} />
              </Link>
              <Link href="/about/firm" className="btn-outline-light text-base px-8 py-4">
                About the Firm
              </Link>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative mt-4 sm:mt-8 lg:mt-0">
            <div className="hidden sm:block absolute -top-6 -right-6 w-full h-full rounded-[2rem] border border-gold/20" />
            <div className="relative rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden ring-1 ring-white/10 shadow-2xl aspect-[4/5] sm:aspect-[4/5]">
              <HeroSlider
                slides={[
                  { src: images.deskChartsBinders, alt: 'Calculator, financial charts and binders at ANKG & Associates' },
                  { src: images.deskLedgerBook, alt: 'Ledger book entries maintained by ANKG & Associates' },
                  { src: images.signingDocument, alt: 'Signing an audit and advisory engagement with ANKG & Associates' },
                ]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/20" />

              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 inline-flex items-center gap-2 bg-ink/70 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 sm:px-4 sm:py-2">
                <Award size={14} className="text-gold flex-shrink-0" />
                <span className="text-[10px] sm:text-xs font-semibold text-white uppercase tracking-widest">RBI &amp; C&amp;AG Empanelled</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 grid grid-cols-2 gap-2 sm:gap-3">
                <div className="bg-ink/70 backdrop-blur-md border border-white/10 rounded-xl p-3 sm:p-4">
                  <Users size={16} className="text-gold mb-1.5 sm:mb-2" />
                  <div className="text-[11px] sm:text-xs font-semibold text-white mb-1">Two FCA Partners</div>
                  <div className="text-[10px] sm:text-[11px] text-white/50 leading-snug">Audit, tax, NBFC &amp; GST expertise</div>
                </div>
                <div className="bg-ink/70 backdrop-blur-md border border-white/10 rounded-xl p-3 sm:p-4">
                  <MapPin size={16} className="text-gold mb-1.5 sm:mb-2" />
                  <div className="text-[11px] sm:text-xs font-semibold text-white mb-1">Gurugram &amp; Delhi</div>
                  <div className="text-[10px] sm:text-[11px] text-white/50 leading-snug">Head office plus Delhi by appointment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ─── */}
      <div className="bg-gold py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {['RBI Empanelled', 'C&AG Empanelled', 'ICAI Registered Firm', `Est. ${firm.foundingYear}`, `${firm.address.line2}, ${firm.address.city}`, 'Peer Review Board ICAI'].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-ink/60" />
                <span className="text-sm font-semibold text-ink/80">{item}</span>
                {i < 5 && <span className="hidden md:block w-px h-4 bg-ink/15 ml-2" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── SERVICES ─── */}
      <section className="py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-16">
            <div className="section-eyebrow">What We Do</div>
            <h2 className="section-title mb-4">
              A Full Spectrum of<br />
              <span className="text-sage">Professional Services</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              From startup incorporation to complex audit engagements, our practice covers the full range of chartered accountancy services under one roof.
            </p>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-0 border border-gray-100 rounded-2xl overflow-hidden bg-gray-100">
            {serviceCategories.map((c, i) => (
              <AnimateOnScroll key={c.slug} delay={i * 40}>
                <Link href={`/services/${c.slug}`} className="group block bg-white p-8 h-full hover:bg-gold-pale border-r border-b border-gray-100 transition-all duration-300">
                  <div className="text-[10px] font-bold text-ink-mute tracking-widest mb-5">{String(i + 1).padStart(2, '0')}</div>
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center text-sage mb-5 group-hover:bg-sage group-hover:text-white transition-all duration-300">
                    {serviceIcons[c.slug]}
                  </div>
                  <h3 className="font-semibold text-base text-ink mb-3 leading-snug">{c.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{c.shortDesc}</p>
                  <div className="mt-4 text-gold font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight size={14} />
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <AnimateOnScroll direction="left">
              <div className="section-eyebrow">Why Choose ANKG</div>
              <h2 className="section-title mb-5">
                Built on a Foundation<br />
                of <span className="text-sage">Trusted Practice</span>
              </h2>
              <p className="section-subtitle mb-12">
                We do not just offer services. We build long-term partnerships that help businesses thrive, scale, and grow with confidence.
              </p>
              <div className="space-y-8">
                {whyUs.map((w) => (
                  <div key={w.num} className="flex gap-5">
                    <div className="w-10 h-10 min-w-10 rounded-xl bg-gold-pale border border-gold-light flex items-center justify-center font-serif font-bold text-gold text-sm">
                      {w.num}
                    </div>
                    <div>
                      <h3 className="font-semibold text-base text-ink mb-2">{w.title}</h3>
                      <p className="text-sm text-ink-soft leading-relaxed">{w.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="bg-ink rounded-3xl p-10">
                <h3 className="font-serif text-2xl font-bold text-white mb-8">Our Credentials</h3>
                <div className="space-y-3">
                  {credentialsFull.map((c) => (
                    <div key={c} className="flex items-start gap-3 bg-white/5 border border-white/8 rounded-xl px-4 py-3 hover:border-gold/25 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="text-sm text-white/65">{c}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs text-white/35 leading-relaxed">
                    Offices at {firm.address.line2} ({firm.address.city}) and Delhi. Serving clients across manufacturing, NBFCs, startups, hospitality, NGOs and more since {firm.foundingYear}.
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ─── CLIENTS ─── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-eyebrow">Our Clients</div>
            <h2 className="section-title">
              Serving Businesses <span className="text-sage">Across Sectors</span>
            </h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {clientSectors.map((c, i) => (
              <AnimateOnScroll key={c} delay={i * 30}>
                <div className="bg-white border border-gray-100 rounded-xl px-5 py-4 flex items-center gap-3 hover:border-gold/30 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-sm font-medium text-ink-mid">{c}</span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PARTNERS PREVIEW ─── */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-eyebrow">Meet Our Partners</div>
            <h2 className="section-title">
              The Expertise <span className="text-sage">Behind ANKG</span>
            </h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {partners.map((p) => (
              <AnimateOnScroll key={p.slug}>
                <div className="bg-white border border-gray-100 rounded-2xl p-8 hover:border-gold/20 hover:shadow-md transition-all duration-300">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0 bg-ink/10">
                      <Image
                        src={p.photo}
                        alt={p.name}
                        fill
                        className="object-cover object-top"
                        unoptimized
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-ink mb-1">{p.name}</h3>
                      <p className="text-xs font-semibold text-gold mb-1">{p.quals}</p>
                      <p className="text-sm text-ink-soft">{p.role} · {p.experience} experience</p>
                    </div>
                  </div>
                  <p className="text-sm text-ink-soft leading-relaxed mb-5">{p.shortSummary}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.badges.map((b) => (
                      <span key={b} className="text-xs font-medium text-sage bg-sage-light px-3 py-1 rounded-full">{b}</span>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/about/partners" className="btn-outline-dark">
              View Full Profiles <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-ink relative overflow-hidden">
        <Image src={images.consultation} alt="" fill className="object-cover" unoptimized />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <AnimateOnScroll>
            <div className="section-eyebrow text-gold">Ready to Get Started?</div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6 mt-2">
              Let&apos;s Talk About<br />Your Business
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              Whether you need a one-time consultation or an ongoing advisory relationship, we are here to help. Reach out and we will respond within one business day.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-base px-8 py-4">
                Schedule a Consultation <ArrowRight size={16} />
              </Link>
              <a href={firm.phoneHref} className="btn-outline-light text-base px-8 py-4">
                <Phone size={16} /> {firm.phone}
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
