// Build a single offline edition from the same component and stylesheet as the site.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve, dirname } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'
import assert from 'node:assert/strict'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (path) => readFile(resolve(root, path), 'utf8').then(t=>t.replaceAll('\r\n','\n'))
const target = resolve(root, 'dist/edition')
await mkdir(target, { recursive:true })
const output = ts.transpileModule(await read('app/page.tsx'),{
  fileName: 'page.tsx',reportDiagnostics:true,
  compilerOptions:{ jsx:ts.JsxEmit.ReactJSX, module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2020 },
})
assert.equal(output.diagnostics.length, 0)
const page = resolve(target,'page.mjs')
await writeFile(page, output.outputText)
const { default: FieldGuide } = await import(pathToFileURL(page).href)
const body = renderToStaticMarkup(createElement(FieldGuide))
const diagram = Buffer.from(await read('public/plate.svg')).toString('base64')
const css = (await read('app/globals.css')).replace('url("/plate.svg")','url("data:image/svg+xml;base64,'+diagram+'")')
assert.ok(css.includes(diagram))
const html = [
  '<!doctype html><html lang="en"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1">',
  '<meta name="referrer" content="no-referrer">',
  `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">`,
  '<title>Change one thing · Nexum Corpus</title><style>',css,'</style></head><body>',body,'</body></html>',
].join('')
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
assert.equal(ids.length,new Set(ids).size)
assert.equal(html.match(/<fieldset>/g)?.length, 6)
assert.equal(html.match(/type="radio"/g)?.length, 16)
assert.equal(html.match(/checked=""/g)?.length, 6)
assert.doesNotMatch(html, /<script\b|<iframe\b|<object\b|src="https?:/i)
for(const [,address] of html.matchAll(/href="([^"]+)"/g)){
  if(address.startsWith('#')) assert.ok(ids.includes(address.slice(1)),address)
  else assert.ok(/^https:\/\/github\.com\/NexumCorpus(?:\/|\?|$)/.test(address), address)
}
const product=resolve(root,'nexum.html')
if(process.argv.includes('--check')){
  if(html!==await read(product)) throw new Error('Offline edition changed. Run npm run edition.')
}else{
  await writeFile(product,html)
}
console.log('nexum.html · six cases · 16 choices · all internal references present · '+Buffer.byteLength(html)+' bytes')
