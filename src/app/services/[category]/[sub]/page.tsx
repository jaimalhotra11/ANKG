import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SubServiceLayout from '@/components/SubServiceLayout'
import { serviceCategories, getSubService } from '@/lib/services'
import { firm } from '@/lib/content'

export function generateStaticParams() {
  return serviceCategories.flatMap((c) =>
    (c.subServices || []).map((s) => ({ category: c.slug, sub: s.slug }))
  )
}

export function generateMetadata({ params }: { params: { category: string; sub: string } }): Metadata {
  const result = getSubService(params.category, params.sub)
  if (!result) return {}
  const { category, sub } = result
  return {
    title: `${sub.title} | ANKG & Associates, Chartered Accountants`,
    description: `${sub.subtitle} ANKG & Associates, Gurugram.`,
    alternates: { canonical: `${firm.website}/services/${category.slug}/${sub.slug}` },
    openGraph: {
      title: `${sub.title} | ANKG & Associates`,
      description: sub.subtitle,
    },
  }
}

export default function SubServicePage({ params }: { params: { category: string; sub: string } }) {
  const result = getSubService(params.category, params.sub)
  if (!result) notFound()
  return <SubServiceLayout category={result.category} sub={result.sub} />
}
