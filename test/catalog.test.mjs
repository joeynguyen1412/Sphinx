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
