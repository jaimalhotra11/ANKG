import Link from 'next/link'
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'
import { firm, credentialsShort } from '@/lib/content'
import type { ServiceCategory } from '@/lib/services'

export default function CategoryServiceLayout({ category }: { category: ServiceCategory }) {
  const hasSubs = !!category.subServices?.length

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={category.title}
        subtitle={category.subtitle}
        image={category.heroImage}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: category.title }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              {hasSubs ? (
                <>
                  <AnimateOnScroll>
                    <div className="section-eyebrow">What&apos;s Covered</div>
                    <h2 className="font-serif text-3xl font-bold text-ink mb-10">
                      Choose a <span className="text-sage">Sub-Service</span>
                    </h2>
                  </AnimateOnScroll>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {category.subServices!.map((sub, i) => (
                      <AnimateOnScroll key={sub.slug} delay={i * 60}>
                        <Link
                          href={`/services/${category.slug}/${sub.slug}`}
                          className="group block bg-white border border-gray-100 rounded-2xl p-6 h-full hover:border-gold/30 hover:shadow-md transition-all duration-300"
                        >
                          <h3 className="font-semibold text-base text-ink mb-2 leading-snug">{sub.title}</h3>
                          <p className="text-sm text-ink-soft leading-relaxed mb-4">{sub.subtitle}</p>
                          <div className="text-gold font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            Learn more <ArrowRight size={14} />
                          </div>
                        </Link>
                      </AnimateOnScroll>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <AnimateOnScroll>
                    <div className="section-eyebrow">Our Offerings</div>
                    <h2 className="font-serif text-3xl font-bold text-ink mb-10">
                      What We <span className="text-sage">Cover</span>
                    </h2>
                  </AnimateOnScroll>
                  <div className="space-y-0">
                    {category.offerings!.map((o, i) => (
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
                </>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <AnimateOnScroll direction="right">
                <div className="bg-ink rounded-2xl p-8">
                  {category.whyUs && (
                    <>
                      <h3 className="font-serif text-xl font-bold text-white mb-6">Why Choose ANKG</h3>
                      <div className="space-y-4 mb-2">
                        {category.whyUs.map((w) => (
                          <div key={w} className="flex gap-3">
                            <CheckCircle2 size={16} className="text-gold flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-white/65 leading-relaxed">{w}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  <div className={`${category.whyUs ? 'mt-8 pt-6 border-t border-white/10' : ''} space-y-3`}>
                    <Link href="/contact" className="btn-primary w-full justify-center text-center block">
                      {category.ctaLabel || 'Get in Touch'} <ArrowRight size={14} />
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
