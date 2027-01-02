export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const start = Date.now()
  try {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set')
    await db.$queryRaw`SELECT 1`
    const latencyMs = Date.now() - start
    return NextResponse.json({
      status: 'healthy',
      database: 'connected',
      latencyMs,
      timestamp: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error('[health/database]', error?.message)
    return NextResponse.json(
      {
        status: 'unhealthy',
        database: 'disconnected',
        error: 'Database query failed',
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    )
  }
}
