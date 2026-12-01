import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import AdminUploadForm from '@/components/AdminUploadForm'
import DeleteDocumentButton from '@/components/DeleteDocumentButton'
import SignOutButton from '@/components/SignOutButton'
import { getStaffEmail } from '@/lib/staff'
import { listAllDocuments } from '@/lib/db/documents'

export const metadata: Metadata = {
  title: 'Staff Area | ANKG & Associates',
  robots: { index: false, follow: false },
}
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const staff = await getStaffEmail()
  if (!staff) redirect('/portal')

  const rows = await listAllDocuments(100)

  return (
    <>
      <section className="bg-ink pt-14 pb-12 relative">
        <div className="absolute inset-0 bg-grid-pattern" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="section-eyebrow text-gold">Staff Area</div>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-white">Client Documents</h1>
            <p className="text-sm text-white/50 mt-2">Signed in as {staff}</p>
          </div>
          <SignOutButton />
        </div>
      </section>

      <section className="py-14 bg-cream">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="bg-white border border-gray-100 rounded-2xl p-8">
            <h2 className="font-serif text-xl font-bold text-ink mb-1">Upload a document</h2>
            <p className="text-sm text-ink-soft mb-6">
              The client sees it after signing in with the email address entered below, and is notified by email (no attachment, no document details).
            </p>
            <AdminUploadForm />
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-serif text-lg font-bold text-ink">Recent uploads</h2>
            </div>
            {rows.length === 0 ? (
              <p className="p-8 text-sm text-ink-soft text-center">Nothing uploaded yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-ink-mute bg-gray-50">
                      <th className="px-6 py-3">Client</th>
                      <th className="px-6 py-3">Document</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">FY</th>
                      <th className="px-6 py-3">Added</th>
                      <th className="px-6 py-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r._id.toString()} className="border-t border-gray-50">
                        <td className="px-6 py-3 text-ink-mid">{r.clientEmail}</td>
                        <td className="px-6 py-3 font-medium text-ink">{r.title}</td>
                        <td className="px-6 py-3 text-ink-soft">{r.category}</td>
                        <td className="px-6 py-3 text-ink-soft">{r.financialYear ?? '—'}</td>
                        <td className="px-6 py-3 text-ink-soft whitespace-nowrap">
                          {r.createdAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="px-6 py-3 text-right"><DeleteDocumentButton id={r._id.toString()} title={r.title} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
