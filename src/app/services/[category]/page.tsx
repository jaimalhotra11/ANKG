import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CategoryServiceLayout from '@/components/CategoryServiceLayout'
import { serviceCategories, getCategory } from '@/lib/services'
import { firm } from '@/lib/content'

export function generateStaticParams() {
  return serviceCategories.map((c) => ({ category: c.slug }))
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const category = getCategory(params.category)
  if (!category) return {}
  return {
    title: `${category.title} | ANKG & Associates, Chartered Accountants`,
    description: `${category.shortDesc} ANKG & Associates, Gurugram.`,
    alternates: { canonical: `${firm.website}/services/${category.slug}` },
    openGraph: {
      title: `${category.title} | ANKG & Associates`,
      description: category.shortDesc,
    },
  }
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = getCategory(params.category)
  if (!category) notFound()
  return <CategoryServiceLayout category={category} />
}
