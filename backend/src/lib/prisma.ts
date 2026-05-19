import dotenv from 'dotenv'
dotenv.config()

import { PrismaClient } from '../generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000
})

const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({
  adapter,
  log: ['error', 'warn']
})

// Optional: Test connection
async function testConnection() {
  try {
    await prisma.$connect()
    console.log('✅ Connected to PostgreSQL!')
  } catch (error) {
    console.error('❌ Connection failed:', error)
  }
}

testConnection()