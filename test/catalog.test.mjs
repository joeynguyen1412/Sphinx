import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const read = path => JSON.parse(readFileSync(new URL('../references/'+path, import.meta.url)))
const sources = read('sources.json')
const dir = new URL('../references/catalog/', import.meta.url)
const names = readdirSync(dir).map(f => f.replace(/\.json$/, '')).sort()
const run = (...args) => spawnSync(process.execPath,[fileURLToPath(new URL('../scripts/scenarios.mjs',import.meta.url)), ...args],{encoding:'utf8', cwd:fileURLToPath(dir)})
test('stable unique IDs, complete scenarios, pinned sources', () => {
  const ids = new Set(), cases = new Set()
  for (const name of names) {
    const rows = read('catalog/'+name+'.json')
    assert.ok(rows.length)
    for (const row of rows) {
      assert.ok(row.id.startsWith(name+'.') && /^[a-z-]+\.[a-z0-9-]+$/.test(row.id))
      assert.ok(!ids.has(row.id))
      ids.add(row.id)
      assert.ok(['decision','check'].includes(row.kind))
      const parts = [row.given,row.when,row.then]
      assert.ok(parts.every(v => typeof v === 'string' && v.trim()))
      assert.ok(!cases.has(JSON.stringify(parts)))
      cases.add(JSON.stringify(parts))
      if (row.source !== 'original') assert.match(sources[row.source], /\/(blob|tree)\/[a-f0-9]{40}\//)
    }
  }
})
test('list and JSON work outside repo root', () => {
  assert.deepEqual(run().stdout.trim().split('\n'), names)
  assert.deepEqual(JSON.parse(run(...names,'--json').stdout), names.flatMap(n => read('catalog/'+n+'.json')))
})
test('decisions never appear as checkboxes', () => {
  const output = run('combobox','combobox').stdout
  assert.match(output, /^- \*\*combobox.accent/m)
  assert.doesNotMatch(output, /\[ \] \*\*combobox.accent/)
  assert.equal(output.split('combobox.ime').length,2)
})
test('unknown component fails without a partial plan', () => {
  const result = run('tabs','../sources')
  assert.equal(result.status,1)
  assert.equal(result.stdout,'')
})
test('reference snapshot contains five intact suites', () => {
  const counts = {'combobox':104,'number-input':20,'number-input-editing':42,'number-input-scrubbing':69,'sortable-list':92}
  for (const [name,count] of Object.entries(counts)) {
    const {scenarios} = read('werewolf/'+name+'-scenarios.json')
    assert.equal(scenarios.length,count)
    assert.ok(scenarios.every(s => s.name && s.steps.length))
  }
})

test('each original row maps to exactly one portable scenario', () => {
  const suites = new Map()
  for (const file of readdirSync(new URL('../references/werewolf/', import.meta.url))) {
    const n = read('werewolf/'+file).scenarios.length
    suites.set(file.replace(/-scenarios\.json$/, ''), Array(n).fill(0))
  }
  let count = 0
  for (const name of names) for (const row of read('catalog/'+name+'.json')) {
    if (!row.variants) continue
    const { suite, rows } = row.variants
    assert.ok(suite === name || suite.startsWith(name+'-'))
    const hits = suites.get(suite)
    assert.ok(hits && rows.length)
    for (const n of rows) {
      assert.ok(Number.isInteger(n) && n > 0 && n <= hits.length)
      assert.equal(++hits[n-1], 1, suite+' #'+n)
      count++
    }
  }
  for (const [suite,hits] of suites) assert.ok(hits.every(n => n === 1), suite)
  assert.equal(count,327)
})

test('case, punctuation and whitespace do not create new checks', () => {
  const signatures = new Map()
  for (const name of names) for (const row of read('catalog/'+name+'.json')) {
    const signature = [row.given,row.when,row.then].map(s => s.normalize('NFC').toLowerCase().replace(/[\p{P}\s]+/gu,' ')).join('|')
    assert.ok(!signatures.has(signature), row.id+' duplicates '+signatures.get(signature))
    signatures.set(signature,row.id)
  }
})

test('source inventories resolve to pinned files and unique upstream locations', () => {
  const manifest = read('upstream.json')
  const expected = {zag:1249,'aria-at':577,uswds:503,niche:188,playwright:22,webuiproof:2328}
  for (const [source,total] of Object.entries(expected)) {
    const index = read('index/'+source+'.json')
    assert.deepEqual(Object.keys(index), Object.keys(manifest[source]))
    assert.equal(Object.values(index).flat().length, total)
    for (const [file,rows] of Object.entries(index)) {
      assert.match(manifest[source][file], /\/blob\/[a-f0-9]{40}\//)
      assert.equal(new Set(rows.map(row => JSON.stringify(row.slice(0,source === 'webuiproof'?2:1)))).size, rows.length)
    }
  }
})

test('explorer returns composition evidence outside the checkout', () => {
  const path = fileURLToPath(new URL('../scripts/explore.mjs',import.meta.url))
  const result = spawnSync(process.execPath,[path,'zag','combobox','composition'],{cwd:fileURLToPath(dir),encoding:'utf8'})
  const hits = JSON.parse(result.stdout)
  assert.ok(hits.length)
  assert.ok(hits.every(hit => hit.file === 'combobox' && hit.url.endsWith('#L'+hit.rows[0][0])))
})

test('catalog counts and README agree', () => {
  const doc = readFileSync(new URL('../README.md',import.meta.url),'utf8')
  const rows = names.flatMap(name => {
    const entries = read('catalog/'+name+'.json')
    const decisions = entries.filter(x => x.kind==='decision').length
    assert.ok(doc.includes(`| [${name}](references/catalog/${name}.json) | ${entries.length} | ${decisions} |`))
    return entries
  })
  assert.ok(doc.includes(`${rows.filter(x=>x.kind==='check').length} checks and ${rows.filter(x=>x.kind==='decision').length} product decisions across ${names.length} catalog topics`))
})
