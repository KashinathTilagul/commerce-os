'use client'

import { useEffect } from 'react'
import { PRODUCT_SUMMARY, modules } from '@/lib/marketing-content'

type ToolResult = { content: { type: 'text'; text: string }[] }

interface WebMcpTool {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: Record<string, unknown>
  execute: () => Promise<ToolResult>
}

interface ModelContext {
  registerTool: (tool: WebMcpTool, options?: { signal?: AbortSignal }) => unknown
  unregisterTool?: (name: string) => unknown
}

const noInput = { type: 'object', properties: {}, additionalProperties: false }
const reply = (text: string): ToolResult => ({ content: [{ type: 'text', text }] })

export function WebMcpTools({ signupUrl, demoUrl }: { signupUrl: string; demoUrl: string }) {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext
    if (!modelContext || typeof modelContext.registerTool !== 'function') return

    const tools: WebMcpTool[] = [
      {
        name: 'get_product_overview',
        description: 'Read what Commerce OS is and which modules its desktop opens. Read-only.',
        inputSchema: noInput,
        annotations: { readOnlyHint: true },
        execute: async () => reply(`${PRODUCT_SUMMARY}\nModules: ${modules.map(([name]) => name).join(', ')}.`),
      },
      {
        name: 'start_free_signup',
        description: 'Open the Commerce OS private beta signup form in this tab. The visitor fills in and submits the form themselves.',
        inputSchema: noInput,
        execute: async () => {
          window.location.assign(signupUrl)
          return reply('Opened the signup form. The visitor must complete and submit it.')
        },
      },
      {
        name: 'book_demo',
        description: 'Open the Commerce OS demo request form in this tab. The visitor fills in and sends it themselves.',
        inputSchema: noInput,
        execute: async () => {
          window.location.assign(demoUrl)
          return reply('Opened the demo request form. The visitor must complete and send it.')
        },
      },
    ]

    const controller = new AbortController()
    const registered: string[] = []
    for (const tool of tools) {
      try {
        modelContext.registerTool(tool, { signal: controller.signal })
        registered.push(tool.name)
      } catch {
        // Already registered by an earlier mount, or the browser rejected the shape.
      }
    }

    return () => {
      controller.abort()
      for (const name of registered) {
        try {
          modelContext.unregisterTool?.(name)
        } catch {
          // Already removed by the abort signal.
        }
      }
    }
  }, [signupUrl, demoUrl])

  return null
}
