import { MARKETING_ORIGIN } from '@/lib/host-routing'
import { CONTACT_EMAIL, GITHUB_URL, PRODUCT_SUMMARY, faqs, integrations, modules, steps, tiers } from '@/lib/marketing-content'

const markdown = `# Commerce OS — The operating system for commerce

${PRODUCT_SUMMARY}

Private beta · built by ABATA AI Private Limited (Bangalore, India) · open source under the MIT License.

## Modules

${modules.map(([name, body]) => `- **${name}**: ${body}`).join('\n')}

## How it works

${steps.map(([n, title, body]) => `${Number(n)}. **${title}**. ${body}`).join('\n')}

## Integrations

${integrations.join(', ')}. A listed service is connected only after your organisation configures it.

## Pricing (indicative, not a checkout)

${tiers.map((tier) => `### ${tier.name} (${tier.price})\n\n${tier.body}\n\n${tier.points.map((point) => `- ${point}`).join('\n')}`).join('\n\n')}

## FAQ

${faqs.map(([q, a]) => `**${q}**\n${a}`).join('\n\n')}

## Links

- [Start free](https://app.commerce.abata.tech/signup)
- [Book a demo](${MARKETING_ORIGIN}/demo)
- [Product](${MARKETING_ORIGIN}/product) · [Integrations](${MARKETING_ORIGIN}/integrations) · [Security](${MARKETING_ORIGIN}/security) · [Docs](${MARKETING_ORIGIN}/docs)
- [About](${MARKETING_ORIGIN}/about) · [Contact](${MARKETING_ORIGIN}/contact) · [Privacy](${MARKETING_ORIGIN}/privacy) · [Terms](${MARKETING_ORIGIN}/terms)
- [Source code](${GITHUB_URL}) · [llms.txt](${MARKETING_ORIGIN}/llms.txt)
- Email: ${CONTACT_EMAIL}
`

export function GET() {
  return new Response(markdown, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' },
  })
}
