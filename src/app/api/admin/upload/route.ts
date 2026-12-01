import { NextResponse } from 'next/server'
import { getStaffEmail } from '@/lib/staff'
import { uploadFile, deleteFile } from '@/lib/db/files'
import { insertDocument } from '@/lib/db/documents'
import { sendNewDocumentEmail } from '@/lib/mailer'
import { documentCategories } from '@/lib/content'

export const dynamic = 'force-dynamic'

const MAX_BYTES = 10 * 1024 * 1024
const ALLOWED_EXT = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'jpg', 'jpeg', 'png', 'zip']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  if (!(await getStaffEmail())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const form = await request.formData()
  const clientEmail = String(form.get('clientEmail') ?? '').trim().toLowerCase()
  const title = String(form.get('title') ?? '').trim()
  const category = String(form.get('category') ?? '')
  const financialYear = String(form.get('financialYear') ?? '').trim()
  const file = form.get('file')

  if (!EMAIL_RE.test(clientEmail)) return NextResponse.json({ error: 'Enter a valid client email.' }, { status: 400 })
  if (!title || title.length > 150) return NextResponse.json({ error: 'Enter a document title (max 150 characters).' }, { status: 400 })
  if (!documentCategories.includes(category)) return NextResponse.json({ error: 'Choose a valid category.' }, { status: 400 })
  if (financialYear && !/^\d{4}-\d{2}$/.test(financialYear)) return NextResponse.json({ error: 'Financial year must look like 2025-26.' }, { status: 400 })
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: 'Choose a file to upload.' }, { status: 400 })
  if (file.size > MAX_BYTES) return NextResponse.json({ error: 'File is larger than 10 MB.' }, { status: 400 })

  const ext = (file.name.split('.').pop() ?? '').toLowerCase()
  if (!ALLOWED_EXT.includes(ext)) return NextResponse.json({ error: `File type .${ext} is not allowed.` }, { status: 400 })

  const buffer = Buffer.from(await file.arrayBuffer())
  const fileId = await uploadFile(buffer, file.name, file.type || undefined)

  try {
    await insertDocument({
      clientEmail,
      title,
      category,
      financialYear: financialYear || null,
      fileId,
      fileName: file.name,
      fileSize: file.size,
      createdAt: new Date(),
    })
  } catch {
    await deleteFile(fileId)
    return NextResponse.json({ error: 'Could not save the document record.' }, { status: 500 })
  }

  const email = await sendNewDocumentEmail(clientEmail)
  return NextResponse.json({ ok: true, emailed: email.sent, emailNote: email.reason ?? null })
}
