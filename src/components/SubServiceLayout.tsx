import Link from 'next/link'
import { ArrowRight, CheckCircle2, Phone, FileText } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'
import { firm, credentialsShort } from '@/lib/content'
import type { ServiceCategory, SubService } from '@/lib/services'

export default function SubServiceLayout({ category, sub }: { category: ServiceCategory; sub: SubService }) {
  const siblings = (category.subServices || []).filter((s) => s.slug !== sub.slug)

  return (
    <>
      <PageHero
        eyebrow={category.title}
        title={sub.title}
        subtitle={sub.subtitle}
        image={category.heroImage}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: category.title, href: `/services/${category.slug}` },
          { label: sub.title },
        ]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <AnimateOnScroll>
                <div className="section-eyebrow">Our Offerings</div>
                <h2 className="font-serif text-3xl font-bold text-ink mb-10">
                  What We <span className="text-sage">Cover</span>
                </h2>
              </AnimateOnScroll>
              <div className="space-y-0">
                {sub.offerings.map((o, i) => (
                  <AnimateOnScroll key={o.title} delay={i * 60}>
                    <div className="flex gap-5 py-6 border-b border-gray-100 last:border-0 group hover:bg-gold-pale/30 -mx-4 px-4 rounded-xl transition-colors">
                      <div className="w-2 h-2 rounded-full bg-gold mt-2.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-base text-ink mb-2">{o.title}</h3>
                        <p className="text-sm text-ink-soft leading-relaxed">{o.desc}</p>
                      </div>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>

              {sub.documents && sub.documents.length > 0 && (
                <AnimateOnScroll delay={200} className="mt-10">
                  <div className="bg-white border border-gray-100 rounded-2xl p-7">
                    <div className="flex items-center gap-2 mb-5">
                      <FileText size={18} className="text-gold" />
                      <h3 className="font-serif text-lg font-bold text-ink">Documents Typically Required</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      {sub.documents.map((d) => (
                        <div key={d} className="flex items-start gap-2 text-sm text-ink-soft py-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 flex-shrink-0" />
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <AnimateOnScroll direction="right">
                <div className="bg-ink rounded-2xl p-8">
                  <h3 className="font-serif text-xl font-bold text-white mb-6">Why Choose ANKG</h3>
                  <div className="space-y-4">
                    {sub.whyUs.map((w) => (
                      <div key={w} className="flex gap-3">
                        <CheckCircle2 size={16} className="text-gold flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-white/65 leading-relaxed">{w}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                    <Link href="/contact" className="btn-primary w-full justify-center text-center block">
                      {sub.ctaLabel || 'Get in Touch'} <ArrowRight size={14} />
                    </Link>
                    <a href={firm.phoneHref} className="flex items-center justify-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
                      <Phone size={14} /> {firm.phone}
                    </a>
                  </div>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll direction="right" delay={100}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">Our Credentials</h4>
                  {credentialsShort.map((c) => (
                    <div key={c} className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span className="text-sm text-ink-soft">{c}</span>
                    </div>
                  ))}
                </div>
              </AnimateOnScroll>

              {siblings.length > 0 && (
                <AnimateOnScroll direction="right" delay={200}>
                  <div className="bg-white border border-gray-100 rounded-2xl p-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
                      More in {category.title}
                    </h4>
                    <div className="space-y-2">
                      {siblings.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${category.slug}/${s.slug}`}
                          className="flex items-center justify-between py-2 text-sm text-ink-soft hover:text-gold border-b border-gray-50 last:border-0 transition-colors"
                        >
                          {s.title}
                          <ArrowRight size={12} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-ink">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto">Schedule a consultation with our team and let us understand your specific requirements.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-primary px-8 py-3.5">
              Schedule Consultation <ArrowRight size={16} />
            </Link>
            <a href={firm.phoneHref} className="btn-outline-light px-8 py-3.5">
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
