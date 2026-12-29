# Sphinx source guide

## Portable catalog

[Source keys](references/sources.json) identify the material that informed each independently written scenario. Some expectations combine several sources or extend an example. A key gives context, not a claim that upstream enforces the same policy. The original tenets are to test observable behavior, parameterize fixture choices and ask for product decisions where behavior varies.

## Portable mappings

[Mappings](references/mapping/) assign each record to one primary scenario. They reach 778 of the 963 catalog entries. The other 185 come from Werewolf or were written independently. Destination counts overlap between sources.

| Source | Records | Distinct destinations |
| --- | ---: | ---: |
| [Zag](references/mapping/zag.json) | 1,249 | 458 |
| [ARIA-AT](references/mapping/aria-at.json) | 577 | 47 |
| [USWDS](references/mapping/uswds.json) | 503 | 72 |
| [Frontend Niche Skills](references/mapping/niche.json) | 188 | 109 |
| [Playwright example](references/mapping/playwright.json) | 22 | 15 |
| [WebUIProof](references/mapping/webuiproof.json) | 2,328 | 141 |

Use `node scripts/resolve.mjs SOURCE FILE [LOCATION]` or `node scripts/resolve.mjs SCENARIO_ID`. Location is the first index column. WebUIProof uses category and ordinal together, for example `functionality_testing/1`. Keep leading zeros in task numbers. The scenario's source field gives one example reference. Mapping files retain all linked origins. Werewolf uses separate variant links.

### How to read a merge

Compare preconditions, user intent and observable results. Substitute project fixtures for incidental names, IDs and sample values. Preserve differences in input methods, language, direction and assistive technology in test runs.

- Composite controls such as tabs, menus and radio groups separate reading from moving and leaving. Compare `tabs.read`, `tabs.announce` and `tabs.panel`. Single two-state controls keep one check for reading and toggling.
- A closed control and its open popup are separate checks. `select.closed-arrows` changes the value directly while `select.arrows` moves the highlight.
- An option disabled before selection differs from a saved option disabled later. Compare `select.locked` with `select.keep-disabled`.
- Keyboard reach, focus order, visible focus and freedom from traps follow the separate WCAG criteria recorded by USWDS.
- Three switch implementations share `switch.announce`. Test each supported implementation in both states.
- Slider collisions can stop, push or exchange thumbs. Select the policy supported by the project.
- Playwright section 3.2 reuses `editable-list.cancel`. Saving the edited title would fail that case.
- WebUIProof task 000045 has an incomplete second design criterion. `layout.appearance-policy` asks for the missing reference before grading.

Similar behavior in different component topics stays separate so a plan for one component is complete. Entries within a topic, or describing the same page region, are merged.

Mappings combine grouped review, ordinal assignments and topic rules. All 4,867 titles were read against their destinations. Full bodies or expected results were read where a title was unclear or a group looked mixed. Each captures the main portable behavior. Multi-step tasks, diagnostic prompts and mode-specific assertions may contain additional obligations. Consult the pinned record for exact reproduction. Tests verify coverage and selected merge boundaries. They cannot prove every grouping correct or rule out all semantic overlap.

When refreshing sources, review changes to file names, positions and content. Reuse an ID only when its expected outcome still applies. Add checks for distinct results and record unresolved choices as decisions. The index builder leaves the curated mappings unchanged.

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

The inventory excludes internal tests for the tools themselves. Search includes the destination ID. Matches sharing a file and ID are grouped with their original locators. The URL points to the first match. Inferred topics are search hints and can misclassify records.

The Zag titles carry the [upstream MIT notice](references/index/ZAG-LICENSE). USWDS checklist summaries are from the [public domain dedication](https://github.com/uswds/uswds-site/blob/af13d80f071c3d897bee422f51954d9d7d156474/LICENSE.md). Other external inventories contain identifiers, counts or classification metadata only. Sphinx does not distribute the WebUIProof task descriptions, procedures or expected answers. Links to third-party material do not change its license.

To rebuild the discovery index, run `uv run scripts/index.py /path/to/empty-cache` from the checkout. This downloads the pinned files into the supplied directory. Use a fresh directory for an independent rebuild. Only the maintainer script requires Python and PyYAML.

## Werewolf mapping

Each portable entry with `variants` points to `references/werewolf/<suite>-scenarios.json` and one-based positions in its scenarios array. The five files are frozen so row numbers stay meaningful. Each original row has one primary destination. A group merges common outcomes while retaining input paths. The 133 destinations include 113 checks and 20 decisions. Some destinations already existed in the first catalog.

| Suite | Source rows | Portable destinations |
| --- | ---: | ---: |
| combobox | 104 | 50 |
| number-input | 20 | 8 |
| number-input-editing | 42 | 20 |
| number-input-scrubbing | 69 | 23 |
| sortable-list | 92 | 32 |

[Five JSON files](references/werewolf/) are verbatim snapshots of [the upstream fixtures](https://github.com/joeynguyen1412/werewolf-ui/tree/a9dbeeed4493a018961aba098d4c5c5635eaa40d/apps/docs/test) under the included [MIT notice](LICENSE). The 327 scripts cover 104 combobox, 131 number input and 92 sortable list cases. They require the upstream [step interpreter and fixture conventions](https://github.com/joeynguyen1412/werewolf-ui/blob/a9dbeeed4493a018961aba098d4c5c5635eaa40d/.claude/skills/verify/interaction-scenarios.md).

Use them to explore more detailed interactions. Translate names, props, selectors, timing and acceptance policy to the target project before implementing any check. A 450 ms hold threshold or a particular announcement string belongs to the fixture. The portable catalog intentionally omits those constants.
