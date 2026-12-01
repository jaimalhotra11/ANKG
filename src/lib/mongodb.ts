import { MongoClient, type Db } from 'mongodb'

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB || 'ankg'

export const mongoConfigured = Boolean(uri)

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

let clientPromise: Promise<MongoClient> | undefined

function getClientPromise(): Promise<MongoClient> {
  if (!uri) throw new Error('MONGODB_URI is not configured')

  // Reuse the connection across hot-reloads in dev and across invocations on
  // the same warm serverless instance — opening a new client per request
  // exhausts Atlas's connection limit within minutes.
  if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect()
    }
    return global._mongoClientPromise
  }

  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect()
  }
  return clientPromise
}

let indexesEnsured = false

async function ensureIndexes(db: Db) {
  if (indexesEnsured) return
  indexesEnsured = true
  await Promise.all([
    db.collection('documents').createIndex({ clientEmail: 1 }),
    db.collection('documents').createIndex({ createdAt: -1 }),
    db.collection('otp_codes').createIndex({ email: 1 }, { unique: true }),
    db.collection('otp_codes').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]).catch(() => {
    indexesEnsured = false
  })
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise()
  const db = client.db(dbName)
  await ensureIndexes(db)
  return db
}
