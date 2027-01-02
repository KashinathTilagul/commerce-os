export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { requireOrgAdmin } from '@/lib/auth-guard'
import { db } from '@/lib/db'
import { logAuditEvent, AuditAction } from '@/lib/audit-logger'

export async function POST() {
  const auth = await requireOrgAdmin()
  if (!auth.success) return auth.response

  try {
    await db.systemSetting.upsert({
      where: { organizationId: auth.organizationId },
      update: {
        primaryApiKey: '',
      },
      create: {
        organizationId: auth.organizationId,
        primaryApiKey: '',
      },
    })

    await logAuditEvent({ organizationId: auth.organizationId, action: AuditAction.INTEGRATION_DISCONNECTED, actorName: auth.user.email || auth.user.id, targetType: 'OMNIROUTE', targetId: 'disconnect', details: { userId: auth.user.id } })
    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
