import console from 'node:console'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { env } from 'node:process'
import { pipeline } from 'node:stream/promises'
import { setTimeout } from 'node:timers/promises'
import { URL } from 'node:url'

const markdownFile = new URL('./public/sample-response.md', import.meta.url)
const port = Number(env.PORT ?? 3000)
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-File-Name',
}

const server = createServer(async (request, response) => {
  if (request.method === 'OPTIONS') {
    response.writeHead(200, corsHeaders).end()
    return
  }

  if (request.method !== 'GET' || !request.url?.startsWith('/')) {
    response.writeHead(404, corsHeaders).end('Not Found')
    return
  }

  const url = new URL(`http://localhost${request.url}`)
  if (url.pathname !== '/api/stream-markdown') {
    response.writeHead(404, corsHeaders).end('Not Found')
    return
  }

  let markdown
  try {
    markdown = await readFile(markdownFile, 'utf8')
  } catch {
    response.writeHead(404, corsHeaders).end('File not found')
    return
  }

  if (response.destroyed) return

  const delay = Number.parseInt(url.searchParams.get('delay') || '300', 10)
  const controller = new globalThis.AbortController()
  const { signal } = controller
  response.once('close', () => controller.abort())
  response.writeHead(200, {
    ...corsHeaders,
    'Content-Type': 'text/plain; charset=utf-8',
    'Transfer-Encoding': 'chunked',
    'Cache-Control': 'no-cache',
  })

  const characters = Array.from(markdown)
  async function* chunks() {
    for (let offset = 0; offset < characters.length; offset += 100) {
      yield characters.slice(offset, offset + 100).join('')
      await setTimeout(delay, undefined, { signal })
    }
  }

  try {
    await pipeline(chunks(), response, { signal })
  } catch (error) {
    if (!signal.aborted) console.error(error)
  }
})

server.listen(port, () => {
  console.log(`Server running at http://localhost:${server.address().port}`)
})
