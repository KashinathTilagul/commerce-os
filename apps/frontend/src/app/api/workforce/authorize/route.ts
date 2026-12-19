import { NextResponse } from 'next/server'

import { requireOrganization, sharedServicesAllowed } from '@/lib/auth-guard'

/** Internal Nginx auth_request target for the embedded Workforce runtime. */
export async function GET() {
  const auth = await requireOrganization()
  if (!auth.success) return auth.response
  if (!sharedServicesAllowed(auth.organizationId)) return new NextResponse(null, { status: 403 })

  return new NextResponse(null, { status: 204 })
}
