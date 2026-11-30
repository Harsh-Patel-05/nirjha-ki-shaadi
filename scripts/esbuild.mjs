import * as esbuild from 'esbuild'
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const isWatch = process.argv.includes('--watch')
const isServe = process.argv.includes('--serve')

function buildHtml(jsFile, cssFile) {
  const template = readFileSync(path.join(root, 'index.html'), 'utf8')
  return template.replace(
    '<script type="module" src="/src/main.tsx"></script>',
    `<link rel="stylesheet" href="./${cssFile}" />\n    <script type="module" src="./${jsFile}"></script>`,
  )
}

function writeArtifacts(metafile) {
  mkdirSync(dist, { recursive: true })
  cpSync(path.join(root, 'public'), dist, { recursive: true })

  const outputs = Object.keys(metafile?.outputs ?? {}).map((f) =>
    f.replace(/\\/g, '/'),
  )
  const jsAbs = outputs.find((f) => f.endsWith('.js') && f.includes('/assets/'))
  const cssAbs = outputs.find(
    (f) => f.endsWith('.css') && f.includes('/assets/'),
  )

  const toPublicPath = (abs) => {
    const marker = '/assets/'
    const idx = abs.lastIndexOf(marker)
    return abs.slice(idx + 1)
  }

  if (!jsAbs || !cssAbs) {
    throw new Error(
      `Build did not emit expected JS/CSS assets. Found: ${outputs.join(', ')}`,
    )
  }

  writeFileSync(
    path.join(dist, 'index.html'),
    buildHtml(toPublicPath(jsAbs), toPublicPath(cssAbs)),
  )
}

const htmlPlugin = {
  name: 'html-artifacts',
  setup(build) {
    build.onEnd((result) => {
      if (result.errors.length || !result.metafile) return
      try {
        writeArtifacts(result.metafile)
      } catch (error) {
        console.error(error)
      }
    })
  },
}

const options = {
  entryPoints: [path.join(root, 'src', 'main.tsx')],
  bundle: true,
  outdir: path.join(dist, 'assets'),
  entryNames: isWatch || isServe ? 'index' : 'index-[hash]',
  assetNames: 'assets/[name]-[hash]',
  format: 'esm',
  sourcemap: isWatch || isServe,
  minify: !(isWatch || isServe),
  jsx: 'automatic',
  target: ['es2020'],
  metafile: true,
  plugins: [htmlPlugin],
  loader: {
    '.css': 'css',
    '.svg': 'file',
    '.png': 'file',
    '.jpg': 'file',
    '.jpeg': 'file',
    '.webp': 'file',
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(
      isWatch || isServe ? 'development' : 'production',
    ),
  },
  logLevel: 'info',
}

async function run() {
  rmSync(dist, { recursive: true, force: true })
  mkdirSync(path.join(dist, 'assets'), { recursive: true })

  if (isWatch || isServe) {
    const ctx = await esbuild.context(options)
    await ctx.rebuild()

    if (isWatch) {
      await ctx.watch()
    }

    if (isServe) {
      const server = await ctx.serve({
        servedir: dist,
        port: 8766,
        host: '127.0.0.1',
      })
      const host = server.host || server.hosts?.[0] || '127.0.0.1'
      console.log(`\n  NirJha Ki Shaadi → http://${host}:${server.port}\n`)
    }

    return
  }

  await esbuild.build(options)
  console.log('Production build complete → dist/')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
