// True when the client ranks text/markdown at least as high as HTML. Browsers never list it, so they keep getting HTML.
export function prefersMarkdown(accept: string | null): boolean {
  if (!accept) return false
  let markdown = 0
  let html = 0
  for (const part of accept.toLowerCase().split(',')) {
    const [type, ...params] = part.trim().split(';')
    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith('q='))
    const parsed = qParam ? Number(qParam.slice(2)) : 1
    const q = Number.isFinite(parsed) ? parsed : 1
    if (type === 'text/markdown') markdown = Math.max(markdown, q)
    else if (type === 'text/html' || type === 'application/xhtml+xml') html = Math.max(html, q)
  }
  return markdown > 0 && markdown >= html
}
