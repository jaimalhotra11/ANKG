import 'server-only'
import { GridFSBucket, ObjectId } from 'mongodb'
import { Readable } from 'stream'
import { getDb } from '@/lib/mongodb'

const BUCKET_NAME = 'uploads'

async function getBucket(): Promise<GridFSBucket> {
  const db = await getDb()
  return new GridFSBucket(db, { bucketName: BUCKET_NAME })
}

export async function uploadFile(buffer: Buffer, filename: string, contentType?: string): Promise<ObjectId> {
  const bucket = await getBucket()
  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, { metadata: contentType ? { contentType } : undefined })
    Readable.from(buffer)
      .pipe(uploadStream)
      .on('error', reject)
      .on('finish', () => resolve(uploadStream.id as ObjectId))
  })
}

export async function openDownloadStream(fileId: ObjectId) {
  const bucket = await getBucket()
  return bucket.openDownloadStream(fileId)
}

export async function deleteFile(fileId: ObjectId): Promise<void> {
  const bucket = await getBucket()
  await bucket.delete(fileId).catch(() => {})
}
