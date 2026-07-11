import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

interface Crumb {
  label: string
  href?: string
}

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  subtitle?: string
  image?: string
  breadcrumb?: Crumb[]
  wide?: boolean
}

export default function PageHero({ eyebrow, title, subtitle, image, breadcrumb, wide }: PageHeroProps) {
  return (
    <section className="page-hero">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            className="object-cover"
            unoptimized
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/85 to-ink" />
        </>
      )}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className={`relative z-10 mx-auto px-6 text-center ${wide ? 'max-w-5xl' : 'max-w-4xl'}`}>
        <AnimateOnScroll>
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="flex items-center justify-center flex-wrap gap-1.5 text-xs text-white/40 mb-5">
              {breadcrumb.map((c, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight size={12} />}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gold transition-colors">{c.label}</Link>
                  ) : (
                    <span className="text-white/60">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <div className="section-eyebrow text-gold">{eyebrow}</div>
          <h1 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-bold text-white mt-2 mb-5 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-white/55 leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
          )}
        </AnimateOnScroll>
      </div>
    </section>
  )
}
