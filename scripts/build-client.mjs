import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const template = await readFile(resolve(root, 'client.template.js'), 'utf8')
const manifest = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
const dictionaries = JSON.parse(await readFile(resolve(root, 'i18n/ar.json'), 'utf8'))
const placeholder = '/*__DSH_AR_DICTIONARY__*/ null'
if (!template.includes(placeholder)) {
  throw new Error(`client.template.js is missing ${placeholder}`)
}
const moduleId = `id: '${manifest.name}'`
if (!template.includes(moduleId)) {
  throw new Error(`client.template.js must declare ${moduleId}`)
}
const dictionary = JSON.stringify(dictionaries)
const output = template.split(placeholder).join(dictionary)
await writeFile(resolve(root, 'client.js'), output)
console.log(`Built client.js with ${Object.keys(dictionaries).length} namespaces and ${dictionary.length} dictionary bytes.`)
