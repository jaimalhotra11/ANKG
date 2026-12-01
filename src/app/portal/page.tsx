import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Download, FileText, CalendarClock, ShieldCheck } from 'lucide-react'
import SignOutButton from '@/components/SignOutButton'
import { getSessionEmail } from '@/lib/auth/server'
import { isAdminEmail } from '@/lib/auth/config'
import { listDocumentsForClient } from '@/lib/db/documents'
import { getUpcomingDeadlines } from '@/lib/deadlines'
import { firm, documentCategories } from '@/lib/content'

export const metadata: Metadata = {
  title: 'My Documents | ANKG & Associates Client Portal',
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'

const categoryColor: Record<string, string> = {
  GST: 'bg-emerald-50 text-emerald-700',
  'TDS': 'bg-amber-50 text-amber-700',
  'Income Tax': 'bg-blue-50 text-blue-700',
  'ROC / MCA': 'bg-purple-50 text-purple-700',
}

function fmtSize(bytes: number | null) {
  if (!bytes) return ''
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
function fmtDate(date: Date) {
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default async function PortalPage() {
  const email = await getSessionEmail()
  if (!email) redirect('/login')
  if (isAdminEmail(email)) redirect('/admin')

  const docs = await listDocumentsForClient(email)

  const grouped = new Map<string, typeof docs>()
  for (const d of docs) grouped.set(d.category, [...(grouped.get(d.category) ?? []), d])
  const orderedCategories = [
    ...documentCategories.filter((c) => grouped.has(c)),
    ...Array.from(grouped.keys()).filter((c) => !documentCategories.includes(c)),
  ]

  const deadlines = getUpcomingDeadlines()

  return (
    <>
      <section className="bg-ink pt-14 pb-12 relative">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="section-eyebrow text-gold">Client Portal</div>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white">My Documents</h1>
            <p className="text-sm text-white/50 mt-2">Signed in as {email}</p>
          </div>
          <SignOutButton />
        </div>
      </section>

      <section className="py-14 bg-cream min-h-[50vh]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {docs.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
                <FileText size={32} className="text-gold mx-auto mb-4" />
                <h2 className="font-serif text-xl font-bold text-ink mb-2">No documents yet</h2>
                <p className="text-sm text-ink-soft leading-relaxed max-w-md mx-auto">
                  Documents our team prepares for you will appear here, and we will email you when something new is added.
                  If you are expecting a document, please confirm we have <strong>{email}</strong> on file — or call {firm.phone}.
                </p>
              </div>
            ) : (
              orderedCategories.map((cat) => (
                <div key={cat} className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="font-serif text-lg font-bold text-ink">{cat}</h2>
                    <span className="text-xs text-ink-mute">{grouped.get(cat)!.length} file(s)</span>
                  </div>
                  <ul>
                    {grouped.get(cat)!.map((d) => (
                      <li key={d._id.toString()} className="flex items-center justify-between gap-4 px-6 py-4 border-b border-gray-50 last:border-0">
                        <div className="min-w-0">
                          <div className="font-medium text-sm text-ink truncate">{d.title}</div>
                          <div className="text-xs text-ink-mute mt-1 flex flex-wrap gap-x-3 gap-y-1">
                            {d.financialYear && <span>FY {d.financialYear}</span>}
                            <span>Added {fmtDate(d.createdAt)}</span>
                            {d.fileSize ? <span>{fmtSize(d.fileSize)}</span> : null}
                          </div>
                        </div>
                        <a
                          href={`/portal/download/${d._id.toString()}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-ink bg-gold hover:bg-gold-dark rounded-lg px-4 py-2 transition-colors flex-shrink-0"
                        >
                          <Download size={14} /> Download
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <CalendarClock size={18} className="text-gold" />
                <h2 className="font-serif text-lg font-bold text-ink">Upcoming Deadlines</h2>
              </div>
              <ul className="space-y-4">
                {deadlines.map((d) => (
                  <li key={d.label + d.date.toISOString()} className="flex gap-3">
                    <div className="w-12 text-center flex-shrink-0">
                      <div className="text-lg font-bold text-ink leading-none">{d.date.getDate()}</div>
                      <div className="text-[10px] uppercase tracking-wider text-ink-mute mt-1">
                        {d.date.toLocaleDateString('en-IN', { month: 'short' })}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-ink-mid leading-snug">{d.label}</div>
                      <span className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${categoryColor[d.category] ?? 'bg-gray-100 text-gray-600'}`}>
                        {d.category}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-ink-mute leading-relaxed mt-5">
                Standard statutory dates, subject to government extension. Please confirm with our team for your specific case.
              </p>
            </div>

            <div className="bg-ink rounded-2xl p-6">
              <ShieldCheck size={20} className="text-gold mb-3" />
              <h3 className="font-semibold text-white text-sm mb-2">Private & confidential</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                Only you can see the documents linked to your email. Questions? Call {firm.phone}.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
