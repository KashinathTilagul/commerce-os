import { APP_ORIGIN, MARKETING_ORIGIN } from './host-routing'
import { CONTACT_EMAIL, GITHUB_URL, PRODUCT_SUMMARY, integrations, modules, tiers } from './marketing-content'

export const MCP_SERVER_INFO = { name: 'commerce-os-public', title: 'Commerce OS (public information)', version: '1.0.0' }
const LATEST_PROTOCOL = '2025-06-18'
const PROTOCOLS = [LATEST_PROTOCOL, '2025-03-26', '2024-11-05']

type Id = string | number | null
export type RpcResponse =
  | { jsonrpc: '2.0'; id: Id; result: unknown }
  | { jsonrpc: '2.0'; id: Id; error: { code: number; message: string } }

const input = { type: 'object', properties: {}, additionalProperties: false }
const annotations = { readOnlyHint: true, openWorldHint: false }

// Read-only answers built from the same data the public pages render.
const answers: Record<string, { description: string; run: () => unknown }> = {
  get_product_overview: {
    description: 'What Commerce OS is, who makes it, and its current status.',
    run: () => ({ summary: PRODUCT_SUMMARY, status: 'private beta', license: 'MIT', maker: 'ABATA AI Private Limited, Bangalore, India', website: MARKETING_ORIGIN }),
  },
  list_modules: {
    description: 'The modules the Commerce OS desktop opens, and the services it can connect to.',
    run: () => ({ modules: modules.map(([name, description]) => ({ name, description })), integrations }),
  },
  get_pricing: {
    description: 'Indicative pricing tiers. Nothing is billed in the product today.',
    run: () => ({ billed: false, tiers: tiers.map(({ name, price, body, points }) => ({ name, price, description: body, includes: points })) }),
  },
  get_contact: {
    description: 'How to reach the team, request a demo, or sign up for the private beta.',
    run: () => ({ email: CONTACT_EMAIL, demo: `${MARKETING_ORIGIN}/demo`, signup: `${APP_ORIGIN}/signup`, source: GITHUB_URL, about: `${MARKETING_ORIGIN}/about`, contact: `${MARKETING_ORIGIN}/contact` }),
  },
}

const toolList = Object.entries(answers).map(([name, { description }]) => ({ name, description, inputSchema: input, annotations }))

const ok = (id: Id, result: unknown): RpcResponse => ({ jsonrpc: '2.0', id, result })
const fail = (id: Id, code: number, message: string): RpcResponse => ({ jsonrpc: '2.0', id, error: { code, message } })

// Returns null for notifications, which get no JSON-RPC response.
export function handleMcpMessage(message: unknown): RpcResponse | null {
  if (!message || typeof message !== 'object' || Array.isArray(message)) return fail(null, -32600, 'Invalid Request')
  const { id, method, params } = message as { id?: Id; method?: unknown; params?: Record<string, unknown> }
  if (typeof method !== 'string') return fail(id ?? null, -32600, 'Invalid Request')
  if (id === undefined) return null

  switch (method) {
    case 'initialize': {
      const asked = typeof params?.protocolVersion === 'string' ? params.protocolVersion : ''
      return ok(id, {
        protocolVersion: PROTOCOLS.includes(asked) ? asked : LATEST_PROTOCOL,
        capabilities: { tools: { listChanged: false } },
        serverInfo: MCP_SERVER_INFO,
      })
    }
    case 'ping':
      return ok(id, {})
    case 'tools/list':
      return ok(id, { tools: toolList })
    case 'tools/call': {
      const name = typeof params?.name === 'string' ? params.name : ''
      const tool = Object.hasOwn(answers, name) ? answers[name] : undefined
      if (!tool) return fail(id, -32602, `Unknown tool: ${name}`)
      return ok(id, { content: [{ type: 'text', text: JSON.stringify(tool.run(), null, 2) }] })
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`)
  }
}
