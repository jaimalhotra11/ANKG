'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Calendar } from 'lucide-react'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import type { Post } from '@/lib/blog'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
}

export default function BlogFilterGrid({ posts, categories }: { posts: Post[]; categories: string[] }) {
  const [active, setActive] = useState('All')

  const filtered = useMemo(
    () => (active === 'All' ? posts : posts.filter((p) => p.category === active)),
    [active, posts]
  )

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-12 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              cat === active
                ? 'bg-ink text-white'
                : 'bg-white border border-gray-200 text-ink-soft hover:border-gold/30 hover:text-ink'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post, i) => (
          <AnimateOnScroll key={post.slug} delay={i * 60}>
            <Link href={`/blog/${post.slug}`} className="block h-full">
              <article className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-gold/20 hover:shadow-md transition-all duration-300 flex flex-col h-full">
                <div className="bg-ink h-44 flex items-center justify-center relative overflow-hidden">
                  <Image src={post.image} alt="" fill className="object-cover" unoptimized />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
                  <span className={`relative z-10 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${post.categoryColor}`}>
                    {post.category}
                  </span>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-ink-mute mb-3">
                    <Calendar size={12} />
                    {formatDate(post.date)} · {post.readingTime}
                  </div>
                  <h2 className="font-serif text-lg font-bold text-ink leading-snug mb-3 flex-1">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ink-soft leading-relaxed mb-5">{post.excerpt}</p>
                  <div className="flex items-center gap-1 text-gold font-semibold text-sm">
                    Read More <ArrowRight size={14} />
                  </div>
                </div>
              </article>
            </Link>
          </AnimateOnScroll>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-ink-soft py-16">No articles in this category yet.</p>
      )}
    </>
  )
}
