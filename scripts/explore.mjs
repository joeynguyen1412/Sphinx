import { read, manifest, locator } from './mapping.mjs'
const [source, ...words] = process.argv.slice(2)
if (!Object.hasOwn(manifest, source)) {
  console.error('Usage: node scripts/explore.mjs <'+Object.keys(manifest).join('|')+'> [search terms]')
  process.exitCode = 1
} else {
  const mapping = read('mapping/'+source)
  const groups = new Map()
  for (const [file, rows] of Object.entries(read('index/'+source))) {
    const url = manifest[source][file]
    for (const row of rows) {
      const id = mapping[file][locator(source,row)]
      const text = [id,file,...row].join(' ').toLowerCase()
      if (!words.every(word => text.includes(word.toLowerCase()))) continue
      const ref = source === 'zag' ? url+'#L'+row[0] : url
      const key = file+' '+id
      if (!groups.has(key)) groups.set(key, { file, id, rows: [], url: ref })
      groups.get(key).rows.push(row)
    }
  }
  console.log(JSON.stringify([...groups.values()], null, 2))
}
