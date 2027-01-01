// 仅在本机提供编译后的示例，拒绝越界文件、目录列表及工作树源码。
import {createServer} from 'node:http'
import {readFile, realpath} from 'node:fs/promises'
import {extname, resolve, sep} from 'node:path'
import {pathToFileURL} from 'node:url'
import {once} from 'node:events'

const types = {
  '.js':'text/javascript', '.mjs':'text/javascript', '.html':'text/html; charset=utf-8',
  '.wasm':'application/wasm', '.json':'application/json', '.css':'text/css', '.png':'image/png'
}
export async function serve(folder, port) {
  const root = await realpath(folder)
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname)
      const file = await realpath(resolve(root, '.' + (path === '/' ? '/index.html' : path)))
      if (!file.startsWith(root + sep)) throw Error()
      const data = await readFile(file)
      const encoding = file.endsWith('.br') ? 'br' : file.endsWith('.gz') ? 'gzip' : null
      if (encoding) res.setHeader('Content-Encoding', encoding)
      res.setHeader('Content-Type', types[extname(file.replace(/\.(br|gz)$/, ''))] || 'application/octet-stream')
      res.setHeader('Cache-Control','no-store')
      res.end(data)
    } catch {
      res.writeHead(404).end()
    }
  })
  server.listen(port, '127.0.0.1')
  await once(server, 'listening')
  return server
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const outputs = [['Unity/build',8766],['FlutterWeb/build/web',8767]]
  let started = 0
  for (const [dir, port] of outputs) {
    const folder = resolve(import.meta.dirname, dir)
    try {
      await realpath(resolve(folder,'index.html'))
      await serve(folder, port)
      console.log(dir, 'http://127.0.0.1:' + port + '/')
      started++
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
      console.warn('未构建', dir)
    }
  }
  if (!started) process.exitCode = 1
}
