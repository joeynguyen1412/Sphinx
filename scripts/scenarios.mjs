import { readFileSync, readdirSync } from 'node:fs'

const root = new URL('../references/catalog/', import.meta.url)
const components = readdirSync(root).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort()
const KINDS = new Set(['check', 'decision'])
const VERIFIES = ['dom', 'browser', 'ime', 'screen-reader', 'touch', 'policy']
const VERIFY_SET = new Set(VERIFIES)

const usage =
  'Usage: scenarios.mjs [topics...] [--kind check|decision] [--verify dom,browser,ime,screen-reader,touch,policy] [--summary] [--json]'

function fail(message) {
  console.error(message)
  console.error(usage)
  process.exitCode = 1
}

function parseArgs(argv) {
  const names = []
  let json = false
  let summary = false
  let kind = null
  let verify = null

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--json') {
      json = true
    } else if (arg === '--summary') {
      summary = true
    } else if (arg === '--kind' || arg.startsWith('--kind=')) {
      const val = arg === '--kind' ? argv[++i] : arg.slice('--kind='.length)
      if (!val || !KINDS.has(val)) {
        return { error: `Invalid --kind value "${val ?? ''}". Expected check or decision.` }
      }
      kind = val
    } else if (arg === '--verify' || arg.startsWith('--verify=')) {
      const val = arg === '--verify' ? argv[++i] : arg.slice('--verify='.length)
      if (!val) {
        return { error: 'Missing value for --verify.' }
      }
      const list = val.split(',')
      if (list.some(v => !VERIFY_SET.has(v))) {
        return { error: `Invalid --verify value "${val}". Expected comma-separated values from: ${VERIFIES.join(', ')}.` }
      }
      verify = new Set(list)
    } else if (arg.startsWith('-')) {
      return { error: `Unknown flag "${arg}".` }
    } else {
      names.push(arg)
    }
  }
  return { names, json, summary, kind, verify }
}

const args = process.argv.slice(2)
if (!args.length) {
  console.log(components.join('\n'))
} else {
  const parsed = parseArgs(args)
  if (parsed.error) {
    fail(parsed.error)
  } else {
    const { names, json, summary, kind, verify } = parsed
    const hasFilter = Boolean(summary || kind || verify)
    if ((!names.length && !hasFilter) || names.some(name => !components.includes(name))) {
      fail('Use one or more listed component names and optional flags. Run without arguments to list.')
    } else {
      const selectedTopics = names.length ? [...new Set(names)] : components
      const filterRow = row =>
        (!kind || row.kind === kind) &&
        (!verify || verify.has(row.verify))

      if (summary) {
        const totals = {
          topics: 0,
          total: 0,
          checks: 0,
          decisions: 0,
          verify: Object.fromEntries(VERIFIES.map(v => [v, 0])),
        }
        const topicRows = []
        for (const topic of selectedTopics) {
          const rows = JSON.parse(readFileSync(new URL(topic + '.json', root), 'utf8')).filter(filterRow)
          if (!names.length && (kind || verify) && !rows.length) continue
          const counts = {
            topic,
            total: rows.length,
            checks: 0,
            decisions: 0,
            verify: Object.fromEntries(VERIFIES.map(v => [v, 0])),
          }
          for (const row of rows) {
            if (row.kind === 'decision') counts.decisions++
            else counts.checks++
            counts.verify[row.verify]++
          }
          topicRows.push(counts)
          totals.topics++
          totals.total += counts.total
          totals.checks += counts.checks
          totals.decisions += counts.decisions
          for (const v of VERIFIES) totals.verify[v] += counts.verify[v]
        }

        if (json) {
          console.log(JSON.stringify({ topics: topicRows, totals }, null, 2))
        } else {
          console.log('| Topic | Total | Checks | Decisions | ' + VERIFIES.join(' | ') + ' |')
          console.log('| --- | ---: | ---: | ---: | ' + VERIFIES.map(() => '---:').join(' | ') + ' |')
          for (const row of topicRows) {
            console.log(
              `| ${row.topic} | ${row.total} | ${row.checks} | ${row.decisions} | ` +
              VERIFIES.map(v => row.verify[v]).join(' | ') + ' |'
            )
          }
          console.log(
            `| **Total (${totals.topics})** | **${totals.total}** | **${totals.checks}** | **${totals.decisions}** | ` +
            VERIFIES.map(v => `**${totals.verify[v]}**`).join(' | ') + ' |'
          )
        }
      } else {
        const rows = selectedTopics
          .flatMap(name => JSON.parse(readFileSync(new URL(name + '.json', root), 'utf8')))
          .filter(filterRow)

        if (json) {
          console.log(JSON.stringify(rows, null, 2))
        } else {
          for (const groupKind of ['decision', 'check']) {
            const group = rows.filter(row => row.kind === groupKind)
            if (!group.length) continue
            console.log(groupKind === 'check' ? '## Checks' : '## Decisions to resolve')
            for (const row of group) {
              const prefix = groupKind === 'check' ? '- [ ] ' : '- '
              const tag = groupKind === 'check' ? ' `[' + row.verify + ']`' : ''
              console.log(prefix + '**' + row.id + '**' + tag + ' — ' + row.given + ' → ' + row.when + ' → ' + row.then)
            }
            console.log()
          }
        }
      }
    }
  }
}
