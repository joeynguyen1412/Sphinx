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
const VERIFIES = new Set(['dom','browser','ime','screen-reader','touch','policy'])
test('stable unique IDs, complete scenarios, valid verify metadata, pinned sources', () => {
  const ids = new Set(), cases = new Set()
  for (const name of names) {
    const rows = read('catalog/'+name+'.json')
    assert.ok(rows.length)
    for (const row of rows) {
      assert.ok(row.id.startsWith(name+'.') && /^[a-z-]+\.[a-z0-9-]+$/.test(row.id))
      assert.ok(!ids.has(row.id))
      ids.add(row.id)
      assert.ok(['decision','check'].includes(row.kind))
      assert.ok(VERIFIES.has(row.verify), row.id+' has invalid verify: '+row.verify)
      assert.equal(row.kind === 'decision', row.verify === 'policy', row.id+' decision/policy mismatch')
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
test('decisions never appear as checkboxes and checks include verify tags', () => {
  const output = run('combobox','combobox').stdout
  assert.match(output, /^- \*\*combobox.accent\*\* — /m)
  assert.doesNotMatch(output, /\[ \] \*\*combobox.accent/)
  assert.match(output, /^- \[ \] \*\*combobox.ime\*\* `\[ime\]` — /m)
  assert.equal(output.split('combobox.ime').length,2)
})
test('kind, verify and summary flags filter and summarize accurately', () => {
  const decisions = JSON.parse(run('combobox','--kind','decision','--json').stdout)
  assert.equal(decisions.length, 7)
  assert.ok(decisions.every(r => r.kind === 'decision' && r.verify === 'policy'))

  const expectedDecisions = names.flatMap(n => read('catalog/'+n+'.json')).filter(r => r.kind === 'decision').length
  const allDecisions = JSON.parse(run('--kind=decision','--json').stdout)
  assert.equal(allDecisions.length, expectedDecisions)
  assert.ok(allDecisions.every(r => r.kind === 'decision' && r.verify === 'policy'))

  const imeAndSr = JSON.parse(run('combobox','--verify','ime,screen-reader','--json').stdout)
  assert.ok(imeAndSr.length > 0)
  assert.ok(imeAndSr.every(r => r.verify === 'ime' || r.verify === 'screen-reader'))

  const allIme = JSON.parse(run('--verify=ime','--json').stdout)
  assert.ok(allIme.length > 0 && allIme.every(r => r.verify === 'ime'))

  const summaryJson = JSON.parse(run('--summary','--json').stdout)
  assert.equal(summaryJson.topics.length, names.length)
  assert.equal(summaryJson.totals.total, summaryJson.totals.checks + summaryJson.totals.decisions)
  assert.equal(summaryJson.totals.decisions, summaryJson.totals.verify.policy)
  const verifySum = Object.values(summaryJson.totals.verify).reduce((a,b) => a+b, 0)
  assert.equal(verifySum, summaryJson.totals.total)

  const topicSummary = run('combobox','dialog','--summary').stdout
  assert.match(topicSummary, /^\| combobox \| 79 \| 72 \| 7 \|/m)
  assert.match(topicSummary, /^\| dialog \| 25 \| 25 \| 0 \|/m)
  assert.match(topicSummary, /^\| \*\*Total \(2\)\*\* \| \*\*104\*\*/m)

  const filteredSummary = JSON.parse(run('--summary','--verify','ime','--json').stdout)
  assert.ok(filteredSummary.topics.every(t => t.verify.ime > 0 && t.total === t.verify.ime))
  assert.equal(filteredSummary.totals.total, allIme.length)
})
test('unknown component and invalid flags fail without a partial plan', () => {
  for (const args of [
    ['tabs','../sources'],
    ['--json'],
    ['combobox','--unknown'],
    ['combobox','--kind'],
    ['combobox','--kind','bogus'],
    ['combobox','--verify'],
    ['combobox','--verify','bogus'],
    ['combobox','--verify','dom,'],
  ]) {
    const result = run(...args)
    assert.equal(result.status,1, 'expected failure for: '+args.join(' '))
    assert.equal(result.stdout,'', 'expected empty stdout for: '+args.join(' '))
    assert.ok(result.stderr.trim().length > 0, 'expected error message for: '+args.join(' '))
  }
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
