import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable in your environment (MONGODB_URI)')
}

const cached: { conn: typeof mongoose | null } = { conn: null }

export async function connectToDatabase() {
  if (cached.conn) return cached.conn

  await mongoose.connect(MONGODB_URI as string)
  cached.conn = mongoose
  return mongoose
}

export default mongoose


