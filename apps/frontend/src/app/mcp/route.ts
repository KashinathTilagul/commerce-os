import { handleMcpMessage } from '@/lib/mcp-public'

const MAX_BODY = 64 * 1024
const rpcError = (status: number, code: number, message: string) =>
  Response.json({ jsonrpc: '2.0', id: null, error: { code, message } }, { status })

export async function POST(req: Request) {
  const raw = await req.text()
  if (raw.length > MAX_BODY) return rpcError(413, -32600, 'Request too large')
  let message: unknown
  try {
    message = JSON.parse(raw)
  } catch {
    return rpcError(400, -32700, 'Parse error')
  }
  const response = handleMcpMessage(message)
  if (response === null) return new Response(null, { status: 202 })
  return Response.json(response, { headers: { 'Cache-Control': 'no-store' } })
}

export function GET() {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } })
}
