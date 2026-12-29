# Sphinx source guide

## Portable catalog

[Source keys](references/sources.json) identify the material that informed each independently written scenario. Some expectations combine several sources or extend an example. A key gives context, not a claim that upstream enforces the same policy. The original tenets are to test observable behavior, parameterize fixture choices and ask for product decisions where behavior varies.

## Discovery inventory

The [manifest](references/upstream.json) pins file revisions. Each [index](references/index/) contains source locations for follow-up. Search using `node scripts/explore.mjs SOURCE [terms...]`. Terms match substrings of the file key and row metadata. Multiple terms must all match. Ordinals start at one and exclude headers.

| Source | Files | Records | Row layout |
| --- | ---: | ---: | --- |
| [zag](references/index/zag.json) | 75 | 1,249 | Source line and title of literal test declarations in top-level component E2E files. Excludes commented, skip and fixme declarations. |
| [aria-at](references/index/aria-at.json) | 40 | 577 | APG plan row, test ID and mode if supplied. Read the plan for assertions and platform commands. |
| [uswds](references/index/uswds.json) | 44 | 503 | Accessibility checklist item, test type and summary |
| [niche](references/index/niche.json) | 41 | 188 | Eval position, ID and inferred topic. These are prompts for diagnosis and include non-component work. |
| [playwright](references/index/playwright.json) | 1 | 22 | Section in the example TodoMVC plan used by the agent workflow |
| [webuiproof](references/index/webuiproof.json) | 149 | 2,328 | Category, position inside category, ID and inferred topic. Includes 1,360 functional, 698 data and 270 design cases. |

The inventory covers these paths at the pinned revisions. It excludes internal test suites for the tools themselves. The explorer groups identical titles within a Zag file and identical summaries of the same type within a USWDS file, preserving every location. Topic inference is a keyword hint and can misclassify records. The portable catalog is a curated synthesis. No one-to-one conversion or semantic deduplication of every external record is implied.

The Zag titles carry the [upstream MIT notice](references/index/ZAG-LICENSE). USWDS checklist summaries are from the [public domain dedication](https://github.com/uswds/uswds-site/blob/af13d80f071c3d897bee422f51954d9d7d156474/LICENSE.md). Other external inventories contain identifiers, counts or classification metadata only. Sphinx does not distribute the WebUIProof task descriptions, procedures or expected answers. Links to third-party material do not change its license.

To rebuild the discovery index, run `uv run scripts/index.py /path/to/empty-cache` from the checkout. This downloads the pinned files into the supplied directory. Use a fresh directory for an independent rebuild. Only the maintainer script requires Python and PyYAML.

## Werewolf mapping

Each portable entry with `variants` points to `references/werewolf/<suite>-scenarios.json` and one-based positions in its scenarios array. The five files are frozen so row numbers stay meaningful. Each original row has one primary destination. A group merges common outcomes while retaining input paths. The 131 destinations include 111 checks and 20 decisions. Some destinations already existed in the first catalog.

| Suite | Source rows | Portable destinations |
| --- | ---: | ---: |
| combobox | 104 | 48 |
| number-input | 20 | 8 |
| number-input-editing | 42 | 20 |
| number-input-scrubbing | 69 | 23 |
| sortable-list | 92 | 32 |

[Five JSON files](references/werewolf/) are verbatim snapshots of [the upstream fixtures](https://github.com/joeynguyen1412/werewolf-ui/tree/a9dbeeed4493a018961aba098d4c5c5635eaa40d/apps/docs/test) under the included [MIT notice](LICENSE). The 327 scripts cover 104 combobox, 131 number input and 92 sortable list cases. They require the upstream [step interpreter and fixture conventions](https://github.com/joeynguyen1412/werewolf-ui/blob/a9dbeeed4493a018961aba098d4c5c5635eaa40d/.claude/skills/verify/interaction-scenarios.md).

Use them to explore more detailed interactions. Translate names, props, selectors, timing and acceptance policy to the target project before implementing any check. A 450 ms hold threshold or a particular announcement string belongs to the fixture. The portable catalog intentionally omits those constants.
