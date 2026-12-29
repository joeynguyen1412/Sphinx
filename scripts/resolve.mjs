import { manifest, read, scenario } from './mapping.mjs'

function resolve(args) {
  const [first, file, position] = args
  const byId = args.length === 1 && scenario(first)
  if (!byId && (args.length < 2 || args.length > 3 ||
    !Object.hasOwn(manifest, first) || !Object.hasOwn(manifest[first], file))) return

  const cases = new Map()
  if (byId) cases.set(first, { scenario: byId, origins: [] })
  for (const source of byId ? Object.keys(manifest) : [first]) {
    const map = read('mapping/'+source)
    for (const key of byId ? Object.keys(map) : [file]) {
      for (const [at,id] of Object.entries(map[key])) {
        if (byId ? id !== first : position !== undefined && at !== position) continue
        if (!cases.has(id)) cases.set(id, { scenario: scenario(id), origins: [] })
        const url = manifest[source][key] + (source === 'zag' ? '#L'+at : '')
        cases.get(id).origins.push({ source, file: key, at, url })
      }
    }
  }
  if (cases.size) return [...cases.values()]
}

const results = resolve(process.argv.slice(2))
if (!results) {
  console.error('Use a scenario ID or SOURCE FILE [LOCATION]. See SOURCES.md for location formats.')
  process.exitCode = 1
} else {
  console.log(JSON.stringify(results, null, 2))
}
