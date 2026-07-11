import type { Metadata } from 'next'
import Image from 'next/image'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'
import { partners } from '@/lib/content'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Our Partners | ANKG & Associates — CA Naresh Gupta & CA Asha Sharma',
  description:
    'Meet CA Naresh Kumar Gupta (32 years, RBI auditor, NBFC specialist) and CA Asha K. Sharma (DISA, GST specialist, MEC STBA Delhi). Partners at ANKG & Associates, Gurugram.',
  keywords:
    'CA Naresh Kumar Gupta, CA Asha Sharma, ANKG partners, chartered accountant gurugram partners, NBFC specialist CA india',
  alternates: { canonical: 'https://ankgassociates.com/about/partners' },
  openGraph: {
    title: 'Our Partners | ANKG & Associates',
    description: `${partners[0].name} (${partners[0].experience}) and ${partners[1].name} (${partners[1].experience}) — the expertise behind ANKG & Associates, Chartered Accountants, Gurugram.`,
    images: [{ url: partners[0].photo, alt: partners[0].name }],
  },
}

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Partners"
        title="The Expertise Behind ANKG"
        subtitle="Two chartered accountants with complementary expertise in audit, taxation, financial advisory, and professional institution leadership."
        image={images.handshake}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about/firm' }, { label: 'Our Partners' }]}
      />

      {/* Partners */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {partners.map((p, i) => {
            const photoBg = i % 2 === 0 ? 'bg-ink' : 'bg-sage'
            const ring = i % 2 === 0 ? 'ring-gold/30' : 'ring-white/30'
            const badgeText = i % 2 === 0 ? 'text-gold bg-gold/10 border-gold/20' : 'text-white bg-white/10 border-white/20'
            const qualsText = i % 2 === 0 ? 'text-gold' : 'text-white/80'

            return (
              <AnimateOnScroll key={p.slug}>
                <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="grid grid-cols-1 lg:grid-cols-3">
                    {/* Photo col */}
                    <div className={`${photoBg} flex flex-col items-center justify-start pt-12 px-10 pb-10`}>
                      <div className={`relative w-44 h-52 rounded-2xl overflow-hidden mb-6 ring-4 ${ring}`}>
                        <Image
                          src={p.photo}
                          alt={p.name}
                          fill
                          className="object-cover object-top"
                          unoptimized
                          priority={i === 0}
                        />
                      </div>
                      <h2 className="font-serif text-xl font-bold text-white text-center mb-1">{p.name}</h2>
                      <p className={`text-sm font-semibold text-center mb-1 ${qualsText}`}>{p.quals}</p>
                      <p className="text-white/50 text-sm text-center mb-6">{p.role} · {p.experience} Experience</p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {p.badges.map((b) => (
                          <span key={b} className={`text-xs font-medium px-2.5 py-1 rounded-full text-center border ${badgeText}`}>{b}</span>
                        ))}
                      </div>
                    </div>
                    {/* Content col */}
                    <div className="lg:col-span-2 p-10">
                      <div className="section-eyebrow">Profile</div>
                      <h3 className="font-serif text-2xl font-bold text-ink mb-6">Expertise & Background</h3>
                      <div className="space-y-4 text-sm text-ink-soft leading-relaxed">
                        {p.bio.map((paragraph, j) => (
                          <p key={j}>{paragraph}</p>
                        ))}
                      </div>
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="text-xs font-bold text-gold uppercase tracking-widest mb-4">Areas of Specialisation</div>
                        <div className="grid grid-cols-2 gap-2">
                          {p.specializations.map((s) => (
                            <div key={s} className="flex items-center gap-2 text-xs text-ink-soft py-1.5">
                              <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                              {s}
                            </div>
                          ))}
                        </div>
                      </div>
                      {p.recognitions && (
                        <div className="mt-6 pt-5 border-t border-gray-100">
                          <div className="text-xs font-bold text-gold uppercase tracking-widest mb-4">Leadership & Recognition</div>
                          <div className="space-y-2">
                            {p.recognitions.map((r) => (
                              <div key={r} className="flex items-start gap-2 text-xs text-ink-soft py-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-sage mt-1.5 flex-shrink-0" />
                                {r}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            )
          })}
        </div>
      </section>
    </>
  )
}
