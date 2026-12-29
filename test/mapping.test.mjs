import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { locator, manifest, read } from '../scripts/mapping.mjs'

const dir = new URL('../references/catalog/', import.meta.url)
const ids = new Set(readdirSync(dir).flatMap(file => read('catalog/'+file.slice(0,-5)).map(r => r.id)))
const run = (...args) => spawnSync(process.execPath,
  [fileURLToPath(new URL('../scripts/resolve.mjs', import.meta.url)), ...args],
  { cwd:fileURLToPath(dir), encoding:'utf8' })

test('every source location maps once to an existing scenario with no extra entries', () => {
  const unique = new Set()
  let count = 0
  for (const source of Object.keys(manifest)) {
    const map = read('mapping/'+source)
    const index = read('index/'+source)
    assert.deepEqual(Object.keys(map).sort(), Object.keys(index).sort())
    for (const [file, rows] of Object.entries(index)) {
      assert.deepEqual(Object.keys(map[file]).sort(),rows.map(row=>locator(source,row)).sort())
      for (const row of rows) {
        const at = locator(source,row)
        const id = map[file][at]
        assert.ok(ids.has(id),source+' '+file+' '+at+' points to '+id)
        unique.add(id)
        count++
      }
    }
  }
  assert.equal(count,4867)
  assert.equal(unique.size,650)
})

test('equivalent interactions converge across projects and implementations', () => {
  const plans = read('mapping/aria-at')
  const expected = new Set(['switch.announce'])
  for (const name of ['switch','switch-button','switch-checkbox']) {
    assert.deepEqual(new Set(Object.values(plans[name])),expected)
  }
  const matches = JSON.parse(run('slider.announce').stdout)[0]
  assert.ok(matches.origins.some(x=>x.source==='uswds'))
  assert.ok(matches.origins.some(x=>x.source==='aria-at'))
  assert.equal(matches.scenario.id,'slider.announce')
})

test('different collision policies remain separate and repeated examples share one check', () => {
  const results = JSON.parse(run('zag','slider').stdout)
  assert.equal(results.length,new Set(results.map(x=>x.scenario.id)).size)
  for (const key of ['cross','swap','push']) {
    const hit = results.find(x => x.scenario.id === 'slider.'+key)
    assert.ok(hit.origins.length >= 2)
    assert.ok(hit.origins.every(x=>x.url.endsWith('#L'+x.at)))
  }
})

test('unknown sources, files, IDs and locations fail without partial output', () => {
  for (const args of [['../index'],['zag','__proto__'],['zag','slider','0'],['slider.not-a-case']]) {
    const result = run(...args)
    assert.equal(result.status,1)
    assert.equal(result.stdout,'')
  }
})

test('incomplete upstream expectation remains a decision and section IDs are exact', () => {
  const [row] = JSON.parse(run('webuiproof','000045','design_validation_testing/2').stdout)
  assert.equal(row.scenario.kind,'decision')
  const [cancel] = JSON.parse(run('playwright','todo','3.2').stdout)
  assert.equal(cancel.scenario.id,'editable-list.cancel')
})
