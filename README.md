# Sphinx

Review UI behavior before changing code. Each scenario describes a starting condition, a user action and an observable result. Designers and engineers can review the same checklist that a coding agent uses to write tests.

**358 checks and 25 product decisions across 77 catalog topics.** The catalog includes 131 portable scenarios distilled from all 327 Werewolf examples. The [source inventory](SOURCES.md) separately indexes 4,867 records in 350 files from six projects. Those records include variants, diagnostic prompts and application tasks. They do not count toward the 383 catalog entries.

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
```

The explorer returns upstream locations for review. For portable checks, use `scenarios.mjs`. Add the shared `accessibility` topic to a plan when relevant. Expand each applicable variant into a separate test, including different combinations of input method, direction and parent response. For example, `number-input.reject` covers repeated clicks, holds and keyboard steps against refusing and capped parents. All six source rows are linked in JSON.

## Catalog

| Topic | Entries | Decisions included |
| --- | ---: | ---: |
| [accessibility](references/catalog/accessibility.json) | 10 | 0 |
| [accordion](references/catalog/accordion.json) | 9 | 0 |
| [alert](references/catalog/alert.json) | 1 | 0 |
| [angle-slider](references/catalog/angle-slider.json) | 1 | 0 |
| [autoresize](references/catalog/autoresize.json) | 1 | 0 |
| [avatar](references/catalog/avatar.json) | 1 | 0 |
| [breadcrumb](references/catalog/breadcrumb.json) | 1 | 0 |
| [button](references/catalog/button.json) | 2 | 0 |
| [card](references/catalog/card.json) | 1 | 0 |
| [carousel](references/catalog/carousel.json) | 3 | 0 |
| [cascade-select](references/catalog/cascade-select.json) | 2 | 0 |
| [character-count](references/catalog/character-count.json) | 1 | 0 |
| [chart](references/catalog/chart.json) | 4 | 0 |
| [checkbox](references/catalog/checkbox.json) | 6 | 0 |
| [clipboard](references/catalog/clipboard.json) | 1 | 0 |
| [collapsible](references/catalog/collapsible.json) | 1 | 0 |
| [color-picker](references/catalog/color-picker.json) | 2 | 0 |
| [combobox](references/catalog/combobox.json) | 54 | 7 |
| [context-menu](references/catalog/context-menu.json) | 2 | 0 |
| [data-table](references/catalog/data-table.json) | 9 | 0 |
| [date-input](references/catalog/date-input.json) | 2 | 0 |
| [date-picker](references/catalog/date-picker.json) | 9 | 0 |
| [date-range-picker](references/catalog/date-range-picker.json) | 1 | 0 |
| [dialog](references/catalog/dialog.json) | 15 | 0 |
| [disclosure](references/catalog/disclosure.json) | 1 | 0 |
| [download](references/catalog/download.json) | 1 | 0 |
| [drawer](references/catalog/drawer.json) | 4 | 0 |
| [editable-list](references/catalog/editable-list.json) | 14 | 4 |
| [editable](references/catalog/editable.json) | 1 | 0 |
| [feed](references/catalog/feed.json) | 1 | 0 |
| [file-upload](references/catalog/file-upload.json) | 9 | 0 |
| [floating-panel](references/catalog/floating-panel.json) | 2 | 0 |
| [form](references/catalog/form.json) | 5 | 0 |
| [hover-card](references/catalog/hover-card.json) | 2 | 0 |
| [icon](references/catalog/icon.json) | 1 | 0 |
| [image-cropper](references/catalog/image-cropper.json) | 2 | 0 |
| [image](references/catalog/image.json) | 1 | 0 |
| [input-mask](references/catalog/input-mask.json) | 1 | 0 |
| [landmark](references/catalog/landmark.json) | 1 | 0 |
| [language-selector](references/catalog/language-selector.json) | 1 | 0 |
| [layout](references/catalog/layout.json) | 3 | 0 |
| [link](references/catalog/link.json) | 1 | 0 |
| [listbox](references/catalog/listbox.json) | 1 | 0 |
| [media-picker](references/catalog/media-picker.json) | 2 | 0 |
| [menu](references/catalog/menu.json) | 12 | 0 |
| [meter](references/catalog/meter.json) | 1 | 0 |
| [navigation-menu](references/catalog/navigation-menu.json) | 1 | 0 |
| [navigation](references/catalog/navigation.json) | 4 | 0 |
| [number-input](references/catalog/number-input.json) | 60 | 9 |
| [pagination](references/catalog/pagination.json) | 5 | 0 |
| [password-input](references/catalog/password-input.json) | 2 | 0 |
| [pin-input](references/catalog/pin-input.json) | 2 | 0 |
| [popover](references/catalog/popover.json) | 3 | 0 |
| [presence](references/catalog/presence.json) | 1 | 0 |
| [radio-group](references/catalog/radio-group.json) | 5 | 0 |
| [rating-group](references/catalog/rating-group.json) | 2 | 0 |
| [rich-text](references/catalog/rich-text.json) | 2 | 0 |
| [scroll-area](references/catalog/scroll-area.json) | 1 | 0 |
| [scroll-lock](references/catalog/scroll-lock.json) | 1 | 0 |
| [search](references/catalog/search.json) | 2 | 0 |
| [select](references/catalog/select.json) | 5 | 0 |
| [slider](references/catalog/slider.json) | 7 | 0 |
| [sortable-list](references/catalog/sortable-list.json) | 36 | 5 |
| [splitter](references/catalog/splitter.json) | 1 | 0 |
| [steps](references/catalog/steps.json) | 2 | 0 |
| [switch](references/catalog/switch.json) | 5 | 0 |
| [tabs](references/catalog/tabs.json) | 9 | 0 |
| [tags-input](references/catalog/tags-input.json) | 1 | 0 |
| [text-input](references/catalog/text-input.json) | 5 | 0 |
| [time-picker](references/catalog/time-picker.json) | 1 | 0 |
| [toast](references/catalog/toast.json) | 2 | 0 |
| [toc](references/catalog/toc.json) | 1 | 0 |
| [toggle-button](references/catalog/toggle-button.json) | 1 | 0 |
| [toggle-group](references/catalog/toggle-group.json) | 1 | 0 |
| [tooltip](references/catalog/tooltip.json) | 7 | 0 |
| [tour](references/catalog/tour.json) | 1 | 0 |
| [tree-view](references/catalog/tree-view.json) | 1 | 0 |

## Contribute a case

Add an object to the corresponding JSON array. Use a stable component.slug ID, kind (check or decision), given, when, then and source. Keep a single observable interaction per case. State optional features in given. For a decision, put the alternatives in then. Preserve IDs when editing wording. Include a failing example when available and avoid customer data.

Use original for a new case or add a pinned URL to [sources.json](references/sources.json) for the behavior that prompted it. Write your own fixtures and descriptions. Run `node --test` from the root and update the table above. See [source notes](SOURCES.md) and [MIT license](LICENSE).
