import { MARKETING_ORIGIN } from '@/lib/host-routing'

// Next's robots.ts has no field for Content-Signal, so robots.txt is written out here.
const body = `User-Agent: *
Content-Signal: search=yes, ai-train=no
Allow: /
Disallow: /api/
Disallow: /app
Disallow: /onboarding

Host: ${MARKETING_ORIGIN}
Sitemap: ${MARKETING_ORIGIN}/sitemap.xml
`

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
