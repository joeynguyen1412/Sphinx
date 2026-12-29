# Component Scenarios

Review UI behavior before changing code. Each scenario describes a starting condition, a user action and an observable result. Designers and engineers can review the same checklist that a coding agent uses to write tests.

**102 checks and 6 product decisions across 20 web component types.** Framework independent. No runtime dependencies. The separate Werewolf snapshot overlaps with the catalog and is excluded from these counts.

## Use from another project

Clone or unpack this repository anywhere. Set the path to that checkout. Node.js 20+ is sufficient for the optional CLI.

```sh
SCENARIOS="$HOME/Documents/GitHub/component-scenarios"
node "$SCENARIOS/scripts/scenarios.mjs"
node "$SCENARIOS/scripts/scenarios.mjs" combobox dialog
node "$SCENARIOS/scripts/scenarios.mjs" number-input --json
```

For agents with file access, point them at [SKILL.md](SKILL.md) in the checkout. For skill discovery, copy the whole folder into a supported skills directory. Keep references and scripts beside SKILL.md. Agents without Node can read JSON directly.

Try this prompt after attaching the folder or giving the agent its path.

> Read component-scenarios/SKILL.md. Review our city picker inside the checkout dialog. Select applicable cases from combobox, text-input and dialog. Show unresolved product choices. Add tests using our existing harness and run against current code before editing the component. Report the before and after results by ID and identify any manual checks.

Example: when a person confirms a syllable with Enter, does the highlighted suggestion get selected too? Check **combobox.ime** with a real input method. Whether typing da should find Đà Nẵng is **combobox.accent**, a decision for the product team.

The CLI produces a plan. Execution belongs in the target project's test suite. A passing catalog validation says nothing about the behavior of a target app.

## Catalog

| Component | Entries | Decisions included |
| --- | ---: | ---: |
| [accordion](references/catalog/accordion.json) | 6 | 0 |
| [chart](references/catalog/chart.json) | 3 | 0 |
| [checkbox](references/catalog/checkbox.json) | 4 | 0 |
| [combobox](references/catalog/combobox.json) | 10 | 2 |
| [data-table](references/catalog/data-table.json) | 4 | 0 |
| [date-picker](references/catalog/date-picker.json) | 6 | 0 |
| [dialog](references/catalog/dialog.json) | 8 | 0 |
| [editable-list](references/catalog/editable-list.json) | 6 | 2 |
| [file-upload](references/catalog/file-upload.json) | 6 | 0 |
| [menu](references/catalog/menu.json) | 5 | 0 |
| [number-input](references/catalog/number-input.json) | 10 | 1 |
| [pagination](references/catalog/pagination.json) | 4 | 0 |
| [radio-group](references/catalog/radio-group.json) | 4 | 0 |
| [select](references/catalog/select.json) | 4 | 0 |
| [slider](references/catalog/slider.json) | 5 | 0 |
| [sortable-list](references/catalog/sortable-list.json) | 6 | 1 |
| [switch](references/catalog/switch.json) | 4 | 0 |
| [tabs](references/catalog/tabs.json) | 5 | 0 |
| [text-input](references/catalog/text-input.json) | 4 | 0 |
| [tooltip](references/catalog/tooltip.json) | 4 | 0 |

## Contribute a case

Add an object to the corresponding JSON array. Use a stable component.slug ID, kind (check or decision), given, when, then and source. Keep a single observable interaction per case. State optional features in given. For a decision, put the alternatives in then. Preserve IDs when editing wording. Include a failing example when available and avoid customer data.

Use original for a new case or add a pinned URL to [sources.json](references/sources.json) for the behavior that prompted it. Write your own fixtures and descriptions. Run `node --test` from the root and update the table above. See [source notes](SOURCES.md) and [MIT license](LICENSE).
