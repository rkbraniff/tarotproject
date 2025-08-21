// Optional edge route placeholder for signaling in Option B. In production use a dedicated server.
export const runtime = 'edge'
export async function GET() {
  return new Response('Signaling route placeholder', { status: 200 })
}
