export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { turnstileEnabled } from '@/lib/turnstile'

// Runtime config for the signup form, so the site key needs no rebuild
// (NEXT_PUBLIC_* values are otherwise frozen into the client bundle at build).
export async function GET() {
  const siteKey = process.env.TURNSTILE_SITE_KEY || process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''
  return NextResponse.json({ siteKey: turnstileEnabled() && siteKey ? siteKey : null })
}
