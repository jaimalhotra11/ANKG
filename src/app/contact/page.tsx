import type { Metadata } from 'next'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import ContactForm from '@/components/ContactForm'
import PageHero from '@/components/PageHero'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { firm } from '@/lib/content'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Contact ANKG & Associates | CA Firm Gurugram',
  description:
    'Contact ANKG & Associates, Chartered Accountants at IMT Manesar, Gurugram. Call +91 81300 76256 or email info@ankgassociates.com. Delhi office available by appointment.',
  keywords:
    'contact ANKG associates, CA firm contact gurugram, chartered accountant phone number manesar, CA office gurugram address',
  alternates: { canonical: 'https://ankgassociates.com/contact' },
}

export default function ContactPage() {
  // Uses Google's officially-sanctioned /maps/embed iframe format (no API key needed).
  // The simpler `/maps?q=...&output=embed` shortcut is blocked by a consent-page
  // redirect for visitors without existing Google cookies, so it's avoided here.
  const pb = `!1m18!1m12!1m3!1d3507.8!2d${firm.address.geo.longitude}!3d${firm.address.geo.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(firm.address.mapQuery)}!5e0!3m2!1sen!2sin!4v1`
  const mapSrc = `https://www.google.com/maps/embed?pb=${pb}`

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Talk About Your Business"
        subtitle="Whether you need a one-time consultation or an ongoing advisory relationship, we are here to help. We respond within one business day."
        image={images.consultation}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Contact info — 2 cols */}
            <div className="lg:col-span-2 space-y-6">
              <AnimateOnScroll direction="left">
                <div className="section-eyebrow">Our Offices</div>
                <h2 className="font-serif text-3xl font-bold text-ink mb-8">
                  Find <span className="text-sage">Us</span>
                </h2>
              </AnimateOnScroll>

              {[
                {
                  icon: <MapPin size={18} />,
                  label: `Main Office — ${firm.address.city}`,
                  value: `${firm.address.line1}\n${firm.address.line2}\n${firm.address.city} – ${firm.address.postalCode}, ${firm.address.state}`,
                },
                {
                  icon: <MapPin size={18} />,
                  label: 'Delhi Office',
                  value: 'Available for personal meetings\nby prior appointment.\nContact us to schedule.',
                },
                {
                  icon: <Phone size={18} />,
                  label: 'Phone',
                  value: firm.phone,
                  href: firm.phoneHref,
                },
                {
                  icon: <Mail size={18} />,
                  label: 'Email',
                  value: `${firm.email}\n${firm.emailSecondary}`,
                  href: `mailto:${firm.email}`,
                },
              ].map((item, i) => (
                <AnimateOnScroll key={item.label} delay={i * 60} direction="left">
                  <div className="flex gap-4">
                    <div className="w-11 h-11 min-w-11 rounded-xl bg-gold-pale border border-gold-light flex items-center justify-center text-gold">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-ink-mute uppercase tracking-wider mb-1">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-medium text-ink hover:text-gold transition-colors whitespace-pre-line">
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-sm text-ink-mid whitespace-pre-line">{item.value}</div>
                      )}
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}

              <AnimateOnScroll direction="left" delay={240}>
                <div className="bg-ink rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock size={18} className="text-gold" />
                    <h3 className="font-semibold text-white">Office Hours</h3>
                  </div>
                  <div className="space-y-2 text-sm text-white/50">
                    {firm.officeHours.map((h) => (
                      <div key={h.day} className="flex justify-between">
                        <span>{h.day}</span>
                        <span className={h.hours === 'Closed' ? 'text-white/40' : 'text-white/80'}>{h.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Form — 3 cols */}
            <AnimateOnScroll className="lg:col-span-3" direction="right">
              <div className="bg-white border border-gray-100 rounded-2xl p-10">
                <h3 className="font-serif text-2xl font-bold text-ink mb-2">Send Us a Message</h3>
                <p className="text-sm text-ink-soft mb-8">
                  Tell us about your requirements and we will get back to you within one business day.
                </p>
                <ContactForm />
              </div>
            </AnimateOnScroll>
          </div>

          {/* Map embed */}
          <AnimateOnScroll className="mt-10">
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden h-64 flex items-center justify-center">
              <iframe
                src={mapSrc}
                width="100%"
                height="256"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${firm.fullName} Office Location — ${firm.address.line2}, ${firm.address.city}`}
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
