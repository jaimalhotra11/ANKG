import { NextResponse } from 'next/server'
import { Readable } from 'stream'
import { ObjectId } from 'mongodb'
import { getSessionEmail } from '@/lib/auth/server'
import { getDocumentById } from '@/lib/db/documents'
import { openDownloadStream } from '@/lib/db/files'

export const dynamic = 'force-dynamic'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const loginUrl = new URL('/login', request.url)
  if (!ObjectId.isValid(params.id)) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const email = await getSessionEmail()
  if (!email) return NextResponse.redirect(loginUrl)

  // Ownership check: a client may only download their own documents.
  const doc = await getDocumentById(params.id)
  if (!doc || doc.clientEmail !== email) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const nodeStream = await openDownloadStream(doc.fileId)
  const webStream = Readable.toWeb(nodeStream) as ReadableStream

  return new NextResponse(webStream, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${encodeURIComponent(doc.fileName)}"`,
      'Content-Length': String(doc.fileSize),
      'Cache-Control': 'no-store',
    },
  })
}
