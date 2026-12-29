import { readFileSync } from 'node:fs'
const read = name => JSON.parse(readFileSync(new URL('../references/'+name+'.json', import.meta.url)))
const manifest = read('upstream')
const [source, ...words] = process.argv.slice(2)
if (!Object.hasOwn(manifest, source)) {
  console.error('Usage: node scripts/explore.mjs <'+Object.keys(manifest).join('|')+'> [search terms]')
  process.exitCode = 1
} else {
  const groups = new Map()
  for (const [file, rows] of Object.entries(read('index/'+source))) {
    const url = manifest[source][file]
    for (const row of rows) {
      const description = row.slice(1).join(' ')
      const text = [file,...row].join(' ').toLowerCase()
      if (!words.every(word => text.includes(word.toLowerCase()))) continue
      const ref = source === 'zag' ? url+'#L'+row[0] : url
      const key = ['zag','uswds'].includes(source) ? file+' '+description : JSON.stringify([file,row])
      if (!groups.has(key)) groups.set(key, { file, rows: [], url: ref })
      groups.get(key).rows.push(row)
    }
  }
  console.log(JSON.stringify([...groups.values()], null, 2))
}
