# Sphinx

Review UI behavior before changing code. Each scenario describes a starting condition, a user action and an observable result. Designers and engineers can review the same checklist that a coding agent uses to write tests.

**898 checks and 26 product decisions across 85 catalog topics.** The catalog includes 133 scenarios covering all 327 Werewolf examples. Each of the 4,867 records from six other projects has a [primary mapping](SOURCES.md) to one of 778 portable scenarios. A row-by-row review split merged outcomes into 153 new entries and retired 16 overlapping ones. Retired IDs [resolve to their replacements](references/retired.json).

## Use from another project

Clone or unpack this repository anywhere. Set the path to that checkout. Node.js 20+ is sufficient for the optional CLI.

```sh
SPHINX="$HOME/Documents/GitHub/Sphinx"
node "$SPHINX/scripts/scenarios.mjs"
node "$SPHINX/scripts/scenarios.mjs" combobox dialog
node "$SPHINX/scripts/scenarios.mjs" number-input --json
```

The agent skill is named `sphinx`. For agents with file access, point them at [SKILL.md](SKILL.md) in the checkout. For skill discovery, copy the checkout into a folder named `sphinx` in a supported skills directory. Keep references and scripts beside SKILL.md. Agents without Node can read JSON directly.

Try this prompt after attaching the folder or giving the agent its path.

> Read Sphinx/SKILL.md. Review our city picker inside the checkout dialog. Select applicable cases from combobox, text-input and dialog. Show unresolved product choices. Add tests using our existing harness and run against current code before editing the component. Report the before and after results by ID and identify any manual checks.

Example: when a person confirms a syllable with Enter, does the highlighted suggestion get selected too? Check **combobox.ime** with a real input method. Whether typing da should find Đà Nẵng is **combobox.accent**, a decision for the product team.

The CLI produces a plan. Execution belongs in the target project's test suite. A passing catalog validation says nothing about the behavior of a target app.

## Look up related cases

```sh
node "$SPHINX/scripts/explore.mjs" zag combobox composition
node "$SPHINX/scripts/explore.mjs" aria-at slider
node "$SPHINX/scripts/explore.mjs" uswds tooltip
node "$SPHINX/scripts/explore.mjs" webuiproof chart
node "$SPHINX/scripts/resolve.mjs" slider.swap
node "$SPHINX/scripts/resolve.mjs" zag slider
node "$SPHINX/scripts/resolve.mjs" playwright todo 3.2
```

Use `resolve.mjs` to retrieve a case with its origins, a deduplicated plan for one source file, or a case at one source location. For example, tests for both directions of thumb exchange share `slider.swap`. Choose `slider.cross` or `slider.push` for controls that stop at the neighboring thumb or push it along.

The explorer returns upstream locations for review. For portable checks, use `scenarios.mjs`. Add the shared `accessibility` topic to a plan when relevant. Expand each applicable variant into a separate test, including different combinations of input method, direction and parent response. For example, `number-input.reject` covers repeated clicks, holds and keyboard steps against refusing and capped parents. All six source rows are linked in JSON.

## Catalog

| Topic | Entries | Decisions included |
| --- | ---: | ---: |
| [accessibility](references/catalog/accessibility.json) | 18 | 0 |
| [accordion](references/catalog/accordion.json) | 11 | 0 |
| [alert](references/catalog/alert.json) | 1 | 0 |
| [angle-slider](references/catalog/angle-slider.json) | 4 | 0 |
| [autoresize](references/catalog/autoresize.json) | 5 | 0 |
| [avatar](references/catalog/avatar.json) | 1 | 0 |
| [breadcrumb](references/catalog/breadcrumb.json) | 1 | 0 |
| [button](references/catalog/button.json) | 11 | 0 |
| [calculator](references/catalog/calculator.json) | 3 | 0 |
| [canvas](references/catalog/canvas.json) | 12 | 0 |
| [card](references/catalog/card.json) | 9 | 0 |
| [carousel](references/catalog/carousel.json) | 19 | 0 |
| [cascade-select](references/catalog/cascade-select.json) | 24 | 0 |
| [character-count](references/catalog/character-count.json) | 2 | 0 |
| [chart](references/catalog/chart.json) | 9 | 0 |
| [checkbox](references/catalog/checkbox.json) | 9 | 0 |
| [clipboard](references/catalog/clipboard.json) | 2 | 0 |
| [collapsible](references/catalog/collapsible.json) | 2 | 0 |
| [color-picker](references/catalog/color-picker.json) | 13 | 0 |
| [combobox](references/catalog/combobox.json) | 79 | 7 |
| [component](references/catalog/component.json) | 1 | 0 |
| [context-menu](references/catalog/context-menu.json) | 6 | 0 |
| [data-table](references/catalog/data-table.json) | 21 | 0 |
| [date-input](references/catalog/date-input.json) | 25 | 0 |
| [date-picker](references/catalog/date-picker.json) | 28 | 0 |
| [date-range-picker](references/catalog/date-range-picker.json) | 1 | 0 |
| [diagnostics](references/catalog/diagnostics.json) | 3 | 0 |
| [dialog](references/catalog/dialog.json) | 25 | 0 |
| [disclosure](references/catalog/disclosure.json) | 2 | 0 |
| [download](references/catalog/download.json) | 4 | 0 |
| [drawer](references/catalog/drawer.json) | 13 | 0 |
| [editable](references/catalog/editable.json) | 6 | 0 |
| [editable-list](references/catalog/editable-list.json) | 14 | 4 |
| [editor](references/catalog/editor.json) | 5 | 0 |
| [feed](references/catalog/feed.json) | 7 | 0 |
| [file-upload](references/catalog/file-upload.json) | 15 | 0 |
| [floating-panel](references/catalog/floating-panel.json) | 12 | 0 |
| [form](references/catalog/form.json) | 32 | 0 |
| [hover-card](references/catalog/hover-card.json) | 5 | 0 |
| [icon](references/catalog/icon.json) | 2 | 0 |
| [image](references/catalog/image.json) | 4 | 0 |
| [image-cropper](references/catalog/image-cropper.json) | 16 | 0 |
| [input-mask](references/catalog/input-mask.json) | 1 | 0 |
| [integration](references/catalog/integration.json) | 13 | 0 |
| [landmark](references/catalog/landmark.json) | 2 | 0 |
| [language-selector](references/catalog/language-selector.json) | 1 | 0 |
| [layout](references/catalog/layout.json) | 23 | 1 |
| [link](references/catalog/link.json) | 2 | 0 |
| [listbox](references/catalog/listbox.json) | 10 | 0 |
| [media-picker](references/catalog/media-picker.json) | 9 | 0 |
| [menu](references/catalog/menu.json) | 27 | 0 |
| [meter](references/catalog/meter.json) | 1 | 0 |
| [navigation](references/catalog/navigation.json) | 17 | 0 |
| [navigation-menu](references/catalog/navigation-menu.json) | 10 | 0 |
| [number-input](references/catalog/number-input.json) | 67 | 9 |
| [pagination](references/catalog/pagination.json) | 5 | 0 |
| [password-input](references/catalog/password-input.json) | 9 | 0 |
| [pin-input](references/catalog/pin-input.json) | 14 | 0 |
| [popover](references/catalog/popover.json) | 9 | 0 |
| [presence](references/catalog/presence.json) | 3 | 0 |
| [progress](references/catalog/progress.json) | 2 | 0 |
| [radio-group](references/catalog/radio-group.json) | 9 | 0 |
| [rating-group](references/catalog/rating-group.json) | 8 | 0 |
| [rich-text](references/catalog/rich-text.json) | 5 | 0 |
| [scroll-area](references/catalog/scroll-area.json) | 2 | 0 |
| [scroll-lock](references/catalog/scroll-lock.json) | 2 | 0 |
| [search](references/catalog/search.json) | 6 | 0 |
| [select](references/catalog/select.json) | 19 | 0 |
| [slider](references/catalog/slider.json) | 25 | 0 |
| [sortable-list](references/catalog/sortable-list.json) | 36 | 5 |
| [splitter](references/catalog/splitter.json) | 7 | 0 |
| [steps](references/catalog/steps.json) | 3 | 0 |
| [storage](references/catalog/storage.json) | 8 | 0 |
| [switch](references/catalog/switch.json) | 5 | 0 |
| [tabs](references/catalog/tabs.json) | 18 | 0 |
| [tags-input](references/catalog/tags-input.json) | 11 | 0 |
| [text-input](references/catalog/text-input.json) | 6 | 0 |
| [time-picker](references/catalog/time-picker.json) | 1 | 0 |
| [toast](references/catalog/toast.json) | 10 | 0 |
| [toc](references/catalog/toc.json) | 4 | 0 |
| [toggle-button](references/catalog/toggle-button.json) | 1 | 0 |
| [toggle-group](references/catalog/toggle-group.json) | 2 | 0 |
| [tooltip](references/catalog/tooltip.json) | 13 | 0 |
| [tour](references/catalog/tour.json) | 5 | 0 |
| [tree-view](references/catalog/tree-view.json) | 11 | 0 |

## Contribute a case

Add an object to the corresponding JSON array. Use a stable component.slug ID, kind (check or decision), given, when, then and source. Keep a single observable interaction per case. State optional features in given. For a decision, put the alternatives in then. Preserve IDs when editing wording. When merging entries, remove the old one and list its replacements in [retired.json](references/retired.json). Include a failing example when available and avoid customer data.

Use original for a new case or add a pinned URL to [sources.json](references/sources.json) for the behavior that prompted it. Write your own fixtures and descriptions. Run `node --test` from the root and update the table above. See [source notes](SOURCES.md) and [MIT license](LICENSE).
