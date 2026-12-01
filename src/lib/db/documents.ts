import 'server-only'
import { ObjectId } from 'mongodb'
import { getDb } from '@/lib/mongodb'

export interface DocumentRecord {
  _id: ObjectId
  clientEmail: string
  title: string
  category: string
  financialYear: string | null
  fileId: ObjectId
  fileName: string
  fileSize: number
  createdAt: Date
}

async function collection() {
  const db = await getDb()
  return db.collection<DocumentRecord>('documents')
}

export async function listDocumentsForClient(email: string): Promise<DocumentRecord[]> {
  const col = await collection()
  return col.find({ clientEmail: email }).sort({ createdAt: -1 }).toArray()
}

export async function listAllDocuments(limit = 100): Promise<DocumentRecord[]> {
  const col = await collection()
  return col.find({}).sort({ createdAt: -1 }).limit(limit).toArray()
}

export async function getDocumentById(id: string): Promise<DocumentRecord | null> {
  if (!ObjectId.isValid(id)) return null
  const col = await collection()
  return col.findOne({ _id: new ObjectId(id) })
}

export async function insertDocument(doc: Omit<DocumentRecord, '_id'>): Promise<ObjectId> {
  const col = await collection()
  const result = await col.insertOne(doc as DocumentRecord)
  return result.insertedId
}

export async function deleteDocumentRecord(id: string): Promise<void> {
  const col = await collection()
  await col.deleteOne({ _id: new ObjectId(id) })
}
