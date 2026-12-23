export async function GET(request: Request) {
  const origin = new URL(request.url).origin
  const parts = ['part-00', 'part-01', 'part-02', 'part-03', 'part-04']
  const buffers: Buffer[] = []
  for (const part of parts) {
    const res = await fetch(`${origin}/capability-statement/${part}`)
    if (!res.ok) return new Response('Not found', { status: 404 })
    buffers.push(Buffer.from(await res.arrayBuffer()))
  }
  return new Response(Buffer.concat(buffers), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="BrightLink-Capability-Statement.pdf"',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
