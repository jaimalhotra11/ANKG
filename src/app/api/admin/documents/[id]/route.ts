import { NextResponse } from 'next/server'
import { ObjectId } from 'mongodb'
import { getStaffEmail } from '@/lib/staff'
import { getDocumentById, deleteDocumentRecord } from '@/lib/db/documents'
import { deleteFile } from '@/lib/db/files'

export const dynamic = 'force-dynamic'

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!(await getStaffEmail())) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  if (!ObjectId.isValid(params.id)) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const doc = await getDocumentById(params.id)
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  await deleteFile(doc.fileId)
  await deleteDocumentRecord(params.id)
  return NextResponse.json({ ok: true })
}
