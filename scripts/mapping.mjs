import { readFileSync } from 'node:fs'

export const read = name => JSON.parse(readFileSync(new URL('../references/'+name+'.json', import.meta.url)))
export const manifest = read('upstream')
export const locator = (source, row) =>
  source === 'webuiproof' ? row[0]+'/'+row[1] : String(row[0])

export function scenario(id) {
  if (!/^[a-z-]+\.[a-z0-9-]+$/.test(id)) return
  const [topic] = id.split('.')
  try {
    return read('catalog/'+topic).find(row => row.id === id)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}
