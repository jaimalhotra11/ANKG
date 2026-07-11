import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import { serviceCategories } from '@/lib/services'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Our Services | ANKG & Associates, Chartered Accountants',
  description: 'A full spectrum of chartered accountancy services — business setup, registrations, tax litigation and consultancy, auditing, financial planning, and more.',
  alternates: { canonical: 'https://ankgassociates.com/services' },
}

export default function ServicesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="A Full Spectrum of Professional Services"
        subtitle="From business setup to tax litigation, auditing to succession planning — explore each service area in depth."
        image={images.cityTowers}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((c, i) => (
              <AnimateOnScroll key={c.slug} delay={i * 40}>
                <Link
                  href={`/services/${c.slug}`}
                  className="group block bg-white border border-gray-100 rounded-2xl p-7 h-full hover:border-gold/30 hover:shadow-md transition-all duration-300"
                >
                  <h2 className="font-serif text-lg font-bold text-ink mb-3 leading-snug">{c.title}</h2>
                  <p className="text-sm text-ink-soft leading-relaxed mb-5">{c.shortDesc}</p>
                  {c.subServices && (
                    <p className="text-xs font-semibold text-sage uppercase tracking-wide mb-3">
                      {c.subServices.length} sub-services
                    </p>
                  )}
                  <div className="text-gold font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <ArrowRight size={14} />
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
