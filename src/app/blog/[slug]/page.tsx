import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowRight, Calendar, Clock, ArrowLeft } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import ArticleBody from '@/components/ArticleBody'
import { posts, getPostBySlug, getRelatedPosts } from '@/lib/blog'
import { firm } from '@/lib/content'

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} | ANKG & Associates Blog`,
    description: post.excerpt,
    alternates: { canonical: `${firm.website}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const related = getRelatedPosts(post)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { '@type': 'Organization', name: firm.fullName },
            publisher: { '@type': 'Organization', name: firm.fullName },
          }),
        }}
      />

      <section className="page-hero">
        <Image src={post.image} alt="" fill className="object-cover" unoptimized priority />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/85 to-ink" />
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <AnimateOnScroll>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-gold transition-colors mb-6">
              <ArrowLeft size={14} /> Back to Blog
            </Link>
            <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${post.categoryColor} mb-5`}>
              {post.category}
            </span>
            <h1 className="font-serif text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-5 text-sm text-white/45">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {formatDate(post.date)}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readingTime}</span>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <AnimateOnScroll>
            <article className="bg-white border border-gray-100 rounded-2xl p-8 md:p-12">
              <ArticleBody blocks={post.body} />
            </article>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="mt-8 bg-ink rounded-2xl p-8 md:p-10 text-center">
              <h2 className="font-serif text-2xl font-bold text-white mb-3">Have a Question on This Topic?</h2>
              <p className="text-white/50 mb-7 max-w-lg mx-auto text-sm leading-relaxed">
                This article is for general informational purposes and does not constitute professional advice. Speak with our team about how it applies to your specific situation.
              </p>
              <Link href="/contact" className="btn-primary">
                Talk to Our Team <ArrowRight size={16} />
              </Link>
            </div>
          </AnimateOnScroll>

          {related.length > 0 && (
            <AnimateOnScroll delay={150} className="mt-16">
              <h3 className="font-serif text-xl font-bold text-ink mb-6">Related Reading</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="block bg-white border border-gray-100 rounded-xl p-5 hover:border-gold/30 hover:shadow-md transition-all"
                  >
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${r.categoryColor} mb-3`}>
                      {r.category}
                    </span>
                    <h4 className="font-semibold text-sm text-ink leading-snug">{r.title}</h4>
                  </Link>
                ))}
              </div>
            </AnimateOnScroll>
          )}
        </div>
      </section>
    </>
  )
}
