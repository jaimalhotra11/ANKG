import type { Metadata } from 'next'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import PageHero from '@/components/PageHero'
import { AlertTriangle } from 'lucide-react'
import { calendar } from '@/lib/complianceCalendar'
import { images } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Compliance Calendar — Jul–Sep 2026 | ANKG & Associates',
  description:
    'Quarterly compliance calendar with GST, TDS, Income Tax, and ROC due dates for July, August and September 2026. Maintained by ANKG & Associates, Chartered Accountants, Gurugram.',
  keywords:
    'compliance calendar india 2026, GST due dates, income tax calendar, TDS due dates, ROC filing dates india',
  alternates: { canonical: 'https://ankgassociates.com/compliance-calendar' },
}

export default function ComplianceCalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance Calendar"
        title="Key Due Dates — Jul–Sep 2026"
        subtitle="A quarterly view of GST, Income Tax, TDS, and ROC filing obligations to help you plan ahead."
        image={images.analyticsDashboard}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Compliance Calendar' }]}
      />

      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {calendar.map((month, mi) => (
            <div key={month.month}>
              <AnimateOnScroll className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-ink">{month.month}</h2>
              </AnimateOnScroll>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {month.categories.map((cat, i) => (
                  <AnimateOnScroll key={cat.label} delay={i * 60}>
                    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow h-full">
                      <div className={`${cat.headerBg} px-6 py-4 flex items-center justify-between`}>
                        <span className="text-sm font-bold text-white uppercase tracking-widest">{cat.label}</span>
                        <span className="text-xs text-white/60 font-medium">{month.month}</span>
                      </div>
                      <div>
                        {cat.items.map((item, j) => (
                          <div
                            key={item.label}
                            className={`flex items-center justify-between px-6 py-3.5 text-sm border-b border-gray-50 last:border-0 ${j % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                          >
                            <span className="text-ink-mid font-medium pr-4">{item.label}</span>
                            <span className="text-xs font-bold text-ink bg-gray-100 px-2.5 py-1 rounded-lg flex-shrink-0 whitespace-nowrap">{item.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>
            </div>
          ))}

          {/* Disclaimer */}
          <AnimateOnScroll>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
              <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-amber-800 text-sm mb-2">Important Disclaimer</div>
                <p className="text-sm text-amber-700 leading-relaxed">
                  Due dates are subject to extension or modification by the relevant government authority. Always verify with the official government portal or consult your Chartered Accountant before acting on these dates. ANKG & Associates is not liable for actions taken solely on the basis of this calendar.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
