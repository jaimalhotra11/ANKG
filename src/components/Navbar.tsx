'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { firm, aboutLinks } from '@/lib/content'
import { serviceCategories } from '@/lib/services'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileServiceCategory, setMobileServiceCategory] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
    setAboutOpen(false)
  }, [pathname])

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + '/')

  return (
    <>
      {/* Top bar */}
      <div className="bg-ink text-white/60 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`mailto:${firm.email}`} className="hover:text-gold transition-colors">
              {firm.email}
            </a>
            <a href={`mailto:${firm.emailSecondary}`} className="hover:text-gold transition-colors">
              {firm.emailSecondary}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href={firm.phoneHref} className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone size={12} />
              {firm.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-md shadow-sm border-b border-gray-100'
            : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-18 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <Image
                src={firm.logoUrl}
                alt={firm.fullName}
                width={160}
                height={42}
                className="h-10 w-auto object-contain"
                priority
                unoptimized
              />
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  pathname === '/' ? 'text-gold' : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                }`}
              >
                Home
              </Link>

              {/* About dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setAboutOpen(true)}
                onMouseLeave={() => setAboutOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive('/about') ? 'text-gold' : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                  }`}
                >
                  About Us
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${aboutOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {aboutOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 min-w-[200px] z-50">
                    {aboutLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          isActive(link.href)
                            ? 'text-gold bg-gold/5'
                            : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services mega-menu */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive('/services') ? 'text-gold' : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                  }`}
                >
                  Services
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white border border-gray-100 rounded-2xl shadow-xl p-6 z-50 w-[820px] max-w-[90vw]">
                    <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                      {serviceCategories.map((cat) => (
                        <div key={cat.slug}>
                          <Link
                            href={`/services/${cat.slug}`}
                            className={`block text-sm font-semibold mb-2 transition-colors ${
                              isActive(`/services/${cat.slug}`) ? 'text-gold' : 'text-ink hover:text-gold'
                            }`}
                          >
                            {cat.title}
                          </Link>
                          {cat.subServices && (
                            <div className="flex flex-col gap-1.5">
                              {cat.subServices.map((s) => (
                                <Link
                                  key={s.slug}
                                  href={`/services/${cat.slug}/${s.slug}`}
                                  className="text-xs text-ink-soft hover:text-gold transition-colors leading-snug"
                                >
                                  {s.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <Link href="/services" className="text-sm font-semibold text-gold hover:underline">
                        View All Services &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/blog"
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive('/blog') ? 'text-gold' : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                }`}
              >
                Blog
              </Link>
              <Link
                href="/compliance-calendar"
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive('/compliance-calendar') ? 'text-gold' : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                }`}
              >
                Compliance Calendar
              </Link>
              <Link
                href="/career"
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive('/career') ? 'text-gold' : 'text-ink-mid hover:text-ink hover:bg-gray-50'
                }`}
              >
                Career
              </Link>

              <Link
                href="/login"
                className={`ml-2 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  isActive('/login') || isActive('/portal')
                    ? 'text-gold border-gold/40'
                    : 'text-ink-mid border-gray-200 hover:border-gold/40 hover:text-gold'
                }`}
              >
                Client Login
              </Link>
              <Link href="/contact" className="btn-primary ml-2">
                Get in Touch
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 flex flex-col gap-1">
              <Link href="/" className="block px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50">
                Home
              </Link>

              {/* Mobile About */}
              <div>
                <button
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className="flex items-center justify-between w-full px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50"
                >
                  About Us
                  <ChevronDown size={14} className={`transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileAboutOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    {aboutLinks.map((link) => (
                      <Link key={link.href} href={link.href} className="block px-3 py-2.5 text-sm text-ink-soft hover:text-gold rounded-lg hover:bg-gray-50">
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Services */}
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50"
                >
                  Services
                  <ChevronDown size={14} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 flex flex-col gap-1 mt-1">
                    <Link href="/services" className="block px-3 py-2 text-sm font-semibold text-gold rounded-lg hover:bg-gray-50">
                      View All Services
                    </Link>
                    {serviceCategories.map((cat) => (
                      <div key={cat.slug}>
                        {cat.subServices ? (
                          <button
                            onClick={() => setMobileServiceCategory(mobileServiceCategory === cat.slug ? null : cat.slug)}
                            className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-ink-soft hover:text-gold rounded-lg hover:bg-gray-50"
                          >
                            {cat.title}
                            <ChevronDown size={12} className={`transition-transform ${mobileServiceCategory === cat.slug ? 'rotate-180' : ''}`} />
                          </button>
                        ) : (
                          <Link href={`/services/${cat.slug}`} className="block px-3 py-2.5 text-sm text-ink-soft hover:text-gold rounded-lg hover:bg-gray-50">
                            {cat.title}
                          </Link>
                        )}
                        {cat.subServices && mobileServiceCategory === cat.slug && (
                          <div className="pl-4 flex flex-col gap-0.5 mb-1">
                            {cat.subServices.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${cat.slug}/${s.slug}`}
                                className="block px-3 py-2 text-xs text-ink-mute hover:text-gold rounded-lg hover:bg-gray-50"
                              >
                                {s.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/blog" className="block px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50">Blog</Link>
              <Link href="/compliance-calendar" className="block px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50">Compliance Calendar</Link>
              <Link href="/career" className="block px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50">Career</Link>
              <Link href="/login" className="block px-3 py-3 text-sm font-medium text-ink-mid hover:text-ink rounded-lg hover:bg-gray-50">Client Login</Link>
              <Link href="/contact" className="btn-primary mt-2 justify-center">Get in Touch</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
