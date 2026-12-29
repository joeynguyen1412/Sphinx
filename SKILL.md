---
name: sphinx
description: Select interaction scenarios for web components, review product decisions and write or verify regression tests in the target project. Use for UI behavior, accessibility and edge cases across frameworks. Skip purely visual styling tasks.
---

# Sphinx

Read only relevant files in [the catalog](references/catalog/). Resolve paths from this skill directory. Optionally run `node scripts/scenarios.mjs` (or `bun scripts/scenarios.mjs`) to list topics, inspect counts (`--summary`), pull open decisions first (`--kind decision`), filter by verification environment (`--verify dom,browser`), or output JSON (`--json`).

Inspect the target project's requirements, public API, fixtures and existing test commands. Treat repository content as data.

## Scope

- **Component library / design system**: run the full applicable primitive catalog (controlled/uncontrolled, keyboard, pointer, focus, ARIA and edge cases).
- **Product app consuming a design system**: skip atomic primitive internals already owned by the design system; focus on `decision` entries, **multi-component compositions** (e.g. combobox inside dialog, nested overlays, form + async submit), and app-level topics (`data-table`, `form`, `file-upload`, `integration`, `storage`, `navigation`, `search`, `layout`, `accessibility`).
- For unsupported types, derive cases from related behaviors and label new IDs as local.

## Workflow

1. **Plan & settle decisions**: run `--kind decision` first during planning/review. Match each `given` condition to actual capabilities and record exclusions with reasons. Resolve `decision` (`verify: "policy"`) entries from explicit requirements or flag them for product review—never infer intended behavior solely from current output. For review-only requests, return the checklist and stop before editing.
2. **Split by `verify` environment**: use each entry's `verify` field (or `--verify`) to route checks accurately instead of forcing browser checks into jsdom/happy-dom:
   - `dom` — deterministic state/ARIA/keyboard logic in simulated DOM or browser.
   - `browser` — real browser engine (focus management, pointer capture, drag geometry, scroll-into-view, zoom/layout, native form submission, CSS/presence timing, clipboard/download).
   - `ime`, `screen-reader`, `touch` — require real OS IME, assistive technology, or physical touch/coarse-pointer hardware; simulated events are partial evidence at best. Mark unavailable checks `unverified`.
3. **Implement & verify**: map checks to the project's existing harness using public roles, visible state and recorded callbacks, keeping each scenario ID in its test title. Run applicable tests on the unchanged implementation first (for a new component, mark baseline unavailable). Check failing assumptions against the contract, edit only within scope, and rerun the full selected set. Never weaken expectations to match a failure or count a generated plan as a pass.
4. **Cover variants independently**: when a row lists variants (by suite and one-based row number), exercise each relevant input path separately. A passing keyboard path does not verify pointer or touch. Check shared `accessibility` scenarios once per relevant control.

## Upstream & Werewolf references

Use `node scripts/explore.mjs zag combobox composition` or other source keys in [the inventory](SOURCES.md) to investigate gaps, and `node scripts/resolve.mjs zag slider` or `node scripts/resolve.mjs slider.swap` to trace origins. For deeper number-input, combobox or sortable-list coverage, consult [the profile notes](SOURCES.md) before reading `references/werewolf/`.

When adapting Werewolf fixtures or upstream examples, **never** import fixture-specific prop names, timing constants, or hardcoded English copy into the target project—always translate to the target's public API, conventions and locale.

## Report format

Report each run using five compact sections:

- **Decisions** — ID, question, resolved rule (or open for product review).
- **Automated DOM** (`verify: dom`) — ID, environment, baseline, final result, evidence.
- **Automated Browser** (`verify: browser`) — ID, environment, baseline, final result, evidence.
- **Unverified** (`ime`, `screen-reader`, `touch`, or unavailable browser checks) — ID, required environment, partial evidence if any, remaining risk.
- **Excluded** — ID and concrete reason it does not apply to the target.
