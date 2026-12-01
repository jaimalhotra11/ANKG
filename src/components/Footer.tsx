import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail } from 'lucide-react'
import { firm, aboutLinks, credentialsShort } from '@/lib/content'
import { serviceCategories } from '@/lib/services'

const serviceLinks = serviceCategories.map((c) => ({ href: `/services/${c.slug}`, label: c.title }))

const company = [
  ...aboutLinks,
  { href: '/blog', label: 'Blog & Updates' },
  { href: '/compliance-calendar', label: 'Compliance Calendar' },
  { href: '/career', label: 'Career' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/login', label: 'Client Login' },
  { href: '/privacy', label: 'Privacy Policy' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="inline-block bg-white rounded-xl px-4 py-3 mb-5">
              <Image
                src={firm.logoUrl}
                alt={firm.fullName}
                width={140}
                height={38}
                className="h-10 w-auto object-contain"
                unoptimized
              />
            </div>
            <p className="text-sm text-white/45 leading-relaxed mb-6 max-w-xs">
              Established in {firm.foundingYear}. RBI & C&AG empanelled Chartered Accountants serving businesses, startups, NBFCs, and individuals across India.
            </p>
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold text-gold uppercase tracking-widest mb-1">Our Credentials</span>
              {credentialsShort.map((c) => (
                <div key={c} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                  <span className="text-xs text-white/55">{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-150"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Company</h3>
            <ul className="space-y-3">
              {company.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-150"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold mb-5">Contact</h3>
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-1">Main Office</div>
                  <div className="text-sm text-white/55 leading-relaxed">
                    {firm.address.line1}<br />
                    {firm.address.line2}<br />
                    {firm.address.city} – {firm.address.postalCode}, {firm.address.state}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-white/40 uppercase tracking-wide mb-1">Delhi Office</div>
                  <div className="text-sm text-white/55">By prior appointment</div>
                </div>
              </div>
              <a href={firm.phoneHref} className="flex items-center gap-3 group">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <span className="text-sm text-white/55 group-hover:text-white transition-colors">{firm.phone}</span>
              </a>
              <a href={`mailto:${firm.email}`} className="flex items-center gap-3 group">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <span className="text-sm text-white/55 group-hover:text-white transition-colors">{firm.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} {firm.fullName}. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {credentialsShort.slice(0, 3).map((c) => (
                <span key={c} className="text-xs font-semibold text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full">{c}</span>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-white/25 leading-relaxed text-center md:text-left">
            This website is intended to provide general information only, at the request of the visitor, and does not solicit any professional assignment.
          </p>
        </div>
      </div>
    </footer>
  )
}
