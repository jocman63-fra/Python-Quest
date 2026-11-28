import { copyFile, mkdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const packageEntry = require.resolve('pyodide')
const packageDirectory = path.dirname(packageEntry)
const targetDirectory = path.resolve('public/pyodide')
const runtimeFiles = [
  'pyodide.mjs',
  'pyodide.asm.mjs',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
]

await mkdir(targetDirectory, { recursive: true })

for (const file of runtimeFiles) {
  await copyFile(
    path.join(packageDirectory, file),
    path.join(targetDirectory, file),
  )
}

console.log(`Copied ${runtimeFiles.length} Pyodide runtime files to public/pyodide.`)
