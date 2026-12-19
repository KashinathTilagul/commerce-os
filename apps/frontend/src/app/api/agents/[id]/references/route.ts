export const dynamic = 'force-dynamic'
import { NextRequest, NextResponse } from 'next/server'
import { requireOrganization } from '@/lib/auth-guard'
import { db } from '@/lib/db'
import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads')

async function ensureUploadDir() {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true })
  } catch {}
}

// The extension is derived from the allowed MIME type, never from the
// client's file name, so an upload cannot land on disk as .html/.svg/.js.
const ALLOWED_TYPES: Record<string, string> = {
  'application/pdf': '.pdf',
  'text/plain': '.txt',
  'text/markdown': '.md',
  'text/csv': '.csv',
  'application/json': '.json',
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
}

// The browser-supplied MIME type is just a claim; check the leading bytes of
// the binary formats so e.g. an HTML file cannot be stored as image/png.
function contentMatchesType(type: string, head: Buffer): boolean {
  const starts = (...bytes: number[]) => bytes.every((b, i) => head[i] === b)
  switch (type) {
    case 'application/pdf': return head.subarray(0, 5).toString('latin1') === '%PDF-'
    case 'image/png': return starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
    case 'image/jpeg': return starts(0xff, 0xd8, 0xff)
    case 'image/gif': return head.subarray(0, 4).toString('latin1') === 'GIF8'
    case 'image/webp': return head.subarray(0, 4).toString('latin1') === 'RIFF' && head.subarray(8, 12).toString('latin1') === 'WEBP'
    case 'application/msword': return starts(0xd0, 0xcf, 0x11, 0xe0)
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': return starts(0x50, 0x4b, 0x03, 0x04)
    default: return !head.includes(0) // text formats: reject binary payloads
  }
}

const MAX_SIZE = 25 * 1024 * 1024 // 25MB

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireOrganization()
  if (!auth.success) return auth.response

  try {
    const { id: agentId } = await params

    const formData = await req.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Verify agent exists and belongs to org
    const agent = await db.agent.findFirst({
      where: { id: agentId, organizationId: auth.organizationId },
    })
    if (!agent) {
      return NextResponse.json({ error: 'Agent not found' }, { status: 404 })
    }

    // Validate file type
    if (!Object.prototype.hasOwnProperty.call(ALLOWED_TYPES, file.type)) {
      return NextResponse.json({ error: `File type ${file.type} not allowed` }, { status: 400 })
    }

    // Validate file size
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File too large (max 25MB)' }, { status: 400 })
    }

    await ensureUploadDir()

    const buffer = Buffer.from(await file.arrayBuffer())
    if (!contentMatchesType(file.type, buffer.subarray(0, 512))) {
      return NextResponse.json({ error: 'File content does not match its type' }, { status: 400 })
    }

    // Save file to disk
    const filename = `${randomUUID()}${ALLOWED_TYPES[file.type]}`
    const filepath = path.join(UPLOAD_DIR, filename)
    await fs.writeFile(filepath, buffer)

    // Create artifact record linked to this agent
    const artifact = await db.artifact.create({
      data: {
        organizationId: auth.organizationId,
        title: file.name.slice(0, 200),
        type: file.type.startsWith('image/') ? 'PNG' : file.type === 'application/pdf' ? 'PDF' : 'FILE',
        mimeType: file.type,
        storageLocation: filepath,
        status: 'READY',
        generatedBy: agent.code,
      },
    })

    return NextResponse.json({
      artifact: {
        id: artifact.id,
        title: artifact.title,
        type: artifact.type,
        mimeType: artifact.mimeType,
        size: file.size,
        createdAt: artifact.createdAt,
      },
    })
  } catch (error: any) {
    console.error('[Agent Reference Upload] Error:', error)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireOrganization()
  if (!auth.success) return auth.response

  const { id: agentId } = await params

  // Get agent to find its code
  const agent = await db.agent.findFirst({
    where: { id: agentId, organizationId: auth.organizationId },
  })

  if (!agent) {
    return NextResponse.json({ error: 'Agent not found' }, { status: 404 })
  }

  // Get artifacts generated by or linked to this agent
  const artifacts = await db.artifact.findMany({
    where: {
      organizationId: auth.organizationId,
      generatedBy: agent.code,
    },
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json({ artifacts })
}