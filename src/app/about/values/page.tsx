import type { Metadata } from 'next'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'
import { Shield, Lock, Star, Users, Home, Zap, BookOpen, Building2 } from 'lucide-react'
import { firm } from '@/lib/content'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Values & Strength | ANKG & Associates',
  description: 'The values and strengths that define ANKG & Associates — Excellence, Integrity, Confidentiality, Commitment, and client-centric service since 2005.',
  alternates: { canonical: 'https://ankgassociates.com/about/values' },
}

const values = [
  { icon: <Star size={26} />, title: 'Excellence', text: 'We strive to go beyond expectations in everything we deliver. Average is not an option when clients trust us with their business, their finances, and their future.' },
  { icon: <Lock size={26} />, title: 'Confidentiality', text: 'Client data and business interests are protected with the utmost discretion. Confidentiality is not just a professional obligation — it is a personal commitment.' },
  { icon: <Shield size={26} />, title: 'Integrity & Honesty', text: 'Transparency and trust are the foundation of every client relationship. We tell clients what they need to hear, not just what they want to hear.' },
  { icon: <Users size={26} />, title: 'Commitment', text: 'We stand by our clients through every business challenge as long-term partners. A problem our client faces is a problem we take on as our own.' },
]

const strengths = [
  { icon: <Home size={26} />, title: 'Client-Centric Service', text: 'We bring our services to our clients — accessible, convenient, and always ready to visit your office or meet at ours. Financial expertise that comes to you.' },
  { icon: <Zap size={26} />, title: 'Quick Responsiveness', text: 'We act swiftly to provide timely solutions. In a dynamic regulatory environment, staying ahead of deadlines is a fundamental part of our service.' },
  { icon: <BookOpen size={26} />, title: 'Accurate Advisory', text: 'Our advice is precise, practical, and backed by deep technical knowledge. We combine legal accuracy with real-world applicability in every recommendation.' },
  { icon: <Building2 size={26} />, title: 'High Professional Standards', text: 'Every solution is backed by rigorous adherence to ICAI standards, professional ethics, and our own uncompromising internal quality benchmarks.' },
]

export default function ValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="Values & Strength"
        title="What We Stand For"
        subtitle="Our values are not just words. They are the foundation of every client relationship, every engagement, and every piece of advice we offer."
        image={images.cityTowers}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about/firm' }, { label: 'Values & Strength' }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateOnScroll className="text-center mb-14">
            <div className="section-eyebrow">Core Values</div>
            <h2 className="section-title">The Principles That<br /><span className="text-sage">Guide Every Decision</span></h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 80}>
                <div className="bg-white border border-gray-100 rounded-2xl p-8 hover:border-gold/20 hover:shadow-md transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-gold-pale border border-gold-light flex items-center justify-center text-gold mb-5">{v.icon}</div>
                  <h3 className="font-semibold text-lg text-ink mb-3">{v.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{v.text}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mb-14">
            <div className="section-eyebrow">Our Strengths</div>
            <h2 className="section-title">What Makes Us <span className="text-sage">Different</span></h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strengths.map((s, i) => (
              <AnimateOnScroll key={s.title} delay={i * 80}>
                <div className="bg-white border border-gray-100 rounded-2xl p-8 hover:border-sage/20 hover:shadow-md transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-sage-light flex items-center justify-center text-sage mb-5">{s.icon}</div>
                  <h3 className="font-semibold text-lg text-ink mb-3">{s.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{s.text}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="mt-16">
            <div className="bg-ink rounded-3xl p-10 text-center">
              <p className="font-serif text-2xl text-white mb-2">&ldquo;ANKG Associates — Where Expertise Meets Integrity&rdquo;</p>
              <p className="text-white/40 text-sm">Serving clients since {firm.foundingYear}</p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
