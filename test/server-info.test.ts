import { describe, it, expect } from 'bun:test'
import { resolve } from 'node:path'

const ROOT = resolve(import.meta.dir, '..')

const initialize = {
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } },
}

describe('the server', () => {
  it('reports the package version to the client', async () => {
    const pkg = JSON.parse(await Bun.file(resolve(ROOT, 'package.json')).text()) as { version: string }
    const server = Bun.spawn([process.execPath, resolve(ROOT, 'src/index.ts')], {
      stdin: 'pipe',
      stdout: 'pipe',
      stderr: 'ignore',
      env: { ...process.env, RUNWARE_API_KEY: 'test' },
    })
    server.stdin.write(`${JSON.stringify(initialize)}\n`)
    await server.stdin.flush()

    const reader = server.stdout.getReader()
    let output = ''
    while (!output.includes('\n')) {
      const { value, done } = await reader.read()
      if (done) { break }
      output += new TextDecoder().decode(value)
    }
    server.kill()

    const reply = JSON.parse(output.split('\n')[0]!) as { result: { serverInfo: { version: string } } }
    expect(reply.result.serverInfo.version).toBe(pkg.version)
  }, 15_000)
})
