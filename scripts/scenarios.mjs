import { readFileSync, readdirSync } from 'node:fs'
const root = new URL('../references/catalog/', import.meta.url)
const components = readdirSync(root).filter(f => f.endsWith('.json')).map(f => f.slice(0,-5)).sort()
const args = process.argv.slice(2)
const names = args.filter(arg => arg !== '--json')
if (!args.length) {
  console.log(components.join('\n'))
} else if (!names.length || names.some(name => !components.includes(name))) {
  console.error('Use one or more listed component names and optionally --json. Run without arguments to list.')
  process.exitCode = 1
} else {
  const rows = [...new Set(names)].flatMap(name => JSON.parse(readFileSync(new URL(name+'.json', root))))
  if (args.includes('--json')) console.log(JSON.stringify(rows, null, 2))
  else for (const kind of ['decision','check']) {
    const group = rows.filter(row => row.kind === kind)
    if (!group.length) continue
    console.log(kind === 'check' ? '## Checks' : '## Decisions to resolve')
    for (const row of group) {
      console.log((kind === 'check' ? '- [ ] ' : '- ') + '**' + row.id + '** — ' + row.given + ' → ' + row.when + ' → ' + row.then)
    }
    console.log()
  }
}
