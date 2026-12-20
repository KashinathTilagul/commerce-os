import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { MCP_SERVER_INFO, handleMcpMessage } from './mcp-public'

const result = (message: unknown) => (handleMcpMessage(message) as { result: any }).result

test('initialize echoes a supported protocol version and advertises tools', () => {
  const r = result({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } })
  assert.equal(r.protocolVersion, '2025-03-26')
  assert.deepEqual(r.serverInfo, MCP_SERVER_INFO)
  assert.ok(r.capabilities.tools)
  assert.equal(result({ jsonrpc: '2.0', id: 2, method: 'initialize', params: { protocolVersion: '1999' } }).protocolVersion, '2025-06-18')
})

test('notifications get no response', () => {
  assert.equal(handleMcpMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }), null)
})

test('every listed tool runs and returns text', () => {
  const { tools } = result({ jsonrpc: '2.0', id: 3, method: 'tools/list' })
  assert.deepEqual(tools.map((t: { name: string }) => t.name).sort(), ['get_contact', 'get_pricing', 'get_product_overview', 'list_modules'])
  for (const t of tools) {
    const r = result({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: t.name } })
    assert.ok(JSON.parse(r.content[0].text))
  }
})

test('unknown tools, methods and malformed messages are rejected', () => {
  assert.equal((handleMcpMessage({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'constructor' } }) as any).error.code, -32602)
  assert.equal((handleMcpMessage({ jsonrpc: '2.0', id: 6, method: 'nope' }) as any).error.code, -32601)
  assert.equal((handleMcpMessage([]) as any).error.code, -32600)
})

test('the published server card matches the server', () => {
  const card = JSON.parse(readFileSync('public/.well-known/mcp/server-card.json', 'utf8'))
  assert.deepEqual(card.serverInfo, MCP_SERVER_INFO)
  const listed = result({ jsonrpc: '2.0', id: 7, method: 'tools/list' }).tools.map((t: { name: string }) => t.name).sort()
  assert.deepEqual(card.tools.map((t: { name: string }) => t.name).sort(), listed)
})
