import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import BlogFilterGrid from '@/components/BlogFilterGrid'
import { posts, categories } from '@/lib/blog'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Tax & Compliance Updates | ANKG & Associates Blog',
  description:
    'Practical, factual guidance on GST, income tax, ROC compliance, startup benefits, TDS, NBFC regulation and succession planning from ANKG & Associates, Chartered Accountants, Gurugram.',
  keywords:
    'tax updates india, GST guidance gurugram, income tax articles, compliance blog india, CA blog gurugram',
  alternates: { canonical: 'https://ankgassociates.com/blog' },
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & Updates"
        title="Tax & Compliance Updates"
        subtitle="Practical, factual guidance on regulatory and compliance topics for businesses and individuals in India."
        image={images.professionalSuit}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <BlogFilterGrid posts={posts} categories={categories} />
        </div>
      </section>
    </>
  )
}
