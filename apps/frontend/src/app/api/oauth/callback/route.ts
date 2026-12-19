export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { finalizeOAuthConnection, getProviderConfig, normalizeShopifyShop, parseOAuthState } from '@/lib/oauth'
import { requireOrganization } from '@/lib/auth-guard'
import { logAuditEvent, AuditAction } from '@/lib/audit-logger'

export async function GET(req: NextRequest) {
  const url = req.nextUrl
  const code = url.searchParams.get('code')
  const stateStr = url.searchParams.get('state')
  const error = url.searchParams.get('error')

  if (error) {
    return NextResponse.redirect(new URL('/settings/integrations?error=oauth_failed', req.url))
  }

  if (!code || !stateStr) {
    return NextResponse.redirect(new URL('/settings/integrations?error=missing_params', req.url))
  }

  let state: { provider: string; organizationId: string; issuedAt: number }
  try {
    state = parseOAuthState(stateStr)
  } catch (e) {
    return NextResponse.redirect(new URL('/settings/integrations?error=invalid_state', req.url))
  }

  const { provider, organizationId } = state
  // The state is signed, but also bind it to the signed-in browser so a state
  // minted by one organization cannot be completed inside another session.
  const auth = await requireOrganization()
  if (!auth.success || auth.organizationId !== organizationId) {
    return NextResponse.redirect(new URL('/settings/integrations?error=invalid_state', req.url))
  }
  const config = getProviderConfig(provider)
  if (!config) {
    return NextResponse.redirect(new URL('/settings/integrations?error=unsupported_provider', req.url))
  }

  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/oauth/callback`

  let tokenUrl = config.tokenUrl as string
  let shopDomain: string | undefined
  if (provider === 'shopify') {
    const shop = normalizeShopifyShop(url.searchParams.get('shop'))
    if (!shop) {
      return NextResponse.redirect(new URL('/settings/integrations?error=missing_shop', req.url))
    }
    shopDomain = `${shop}.myshopify.com`
    tokenUrl = (config.tokenUrl as string).replace('{shop}', shop)
  }

  try {
    const response = await fetch(tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: process.env[`${provider.toUpperCase()}_CLIENT_ID`] || '',
        client_secret: process.env[`${provider.toUpperCase()}_CLIENT_SECRET`] || '',
        code,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to exchange code')
    }

    const data = await response.json()
    await finalizeOAuthConnection(organizationId, provider, data, shopDomain)
    await logAuditEvent({ organizationId, action: AuditAction.INTEGRATION_CONNECTED, actorName: auth.user.email || auth.user.id, targetType: 'OAUTH', targetId: provider, details: { userId: auth.user.id } })

    return NextResponse.redirect(new URL('/settings/integrations?success=1', req.url))
  } catch (err) {
    console.error('OAuth callback error:', err)
    return NextResponse.redirect(new URL('/settings/integrations?error=exchange_failed', req.url))
  }
}
