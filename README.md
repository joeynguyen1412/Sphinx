# Sphinx

Sphinx is a skill that teaches AI coding agents how UI components should behave, so they can find missing edge cases and write tests for them. It works with Claude Code, Codex, Cursor, Gemini and other agents, and with any UI framework.

Agents often build a component that looks right and works on the happy path. They miss what happens when a person types Vietnamese or Korean, presses Escape inside nested dialogs, uses a screen reader, or gets a slow response after changing the query. Sphinx gives the agent a checklist for those cases.

Use it to:

- **Review a component** and get a list of the behaviors that apply to it.
- **Write regression tests** in your project's existing test setup.
- **Settle product decisions** before coding. For example, should typing `da` find Đà Nẵng?

Sphinx is not a component library or a test runner. It contains scenarios and small lookup scripts. Your agent writes the tests, and they run in your project.

## Install

Run this in your project and choose your agents when asked. It needs Node.js 22.20 or later.

```sh
npx skills add joeynguyen1412/Sphinx
```

To skip the questions, use the command for your agent:

| Agent | Command |
| --- | --- |
| Claude Code | `npx skills add joeynguyen1412/Sphinx -a claude-code -y` |
| Codex | `npx skills add joeynguyen1412/Sphinx -a codex -y` |
| Cursor | `npx skills add joeynguyen1412/Sphinx -a cursor -y` |
| Gemini CLI | `npx skills add joeynguyen1412/Sphinx -a gemini-cli -y` |
| Antigravity CLI | `npx skills add joeynguyen1412/Sphinx -a antigravity-cli -y` |
| GitHub Copilot | `npx skills add joeynguyen1412/Sphinx -a github-copilot -y` |
| OpenCode | `npx skills add joeynguyen1412/Sphinx -a opencode -y` |
| Windsurf | `npx skills add joeynguyen1412/Sphinx -a windsurf -y` |

- Add `-g` to install for every project on your computer.
- Repeat `-a` to install for several agents at once, such as `-a claude-code -a codex`.
- For any other agent, find its ID in the [supported agents list](https://github.com/vercel-labs/skills/blob/main/docs/agents.md).
- Restart the agent if the skill does not appear.

These commands use the [skills CLI](https://github.com/vercel-labs/skills), which sends anonymous usage data. Set `DISABLE_TELEMETRY=1` to turn that off.

### Install without the skills CLI

Gemini CLI has its own install command:

```sh
gemini skills install https://github.com/joeynguyen1412/Sphinx.git
```

For Codex, Cursor and other agents that read `~/.agents/skills`, clone the repository there:

```sh
git clone https://github.com/joeynguyen1412/Sphinx.git ~/.agents/skills/sphinx
```

Claude Code reads a different folder:

```sh
git clone https://github.com/joeynguyen1412/Sphinx.git ~/.claude/skills/sphinx
```

If your agent does not support skills, clone the repository anywhere and ask the agent to read its `SKILL.md`.

### Update or remove

Add `-g` if you installed with `-g`. For a clone, run `git pull` in its folder.

```sh
npx skills update sphinx
npx skills remove sphinx
```

## Use it

Describe the component and ask for Sphinx by name:

> Use Sphinx to review our city picker inside the checkout dialog. Show unresolved product choices first. Then add tests with our existing setup and run them before changing the component.

You can also call the skill directly with `/sphinx` in Claude Code and `$sphinx` in Codex.

The agent picks the matching topics, here `combobox`, `text-input` and `dialog`. It leaves out cases that do not apply, asks about open decisions, and reports results by scenario ID.

Each scenario has a starting condition, an action, an expected result and a `verify` environment tag:

| ID | Verify | Given | When | Then |
| --- | --- | --- | --- | --- |
| `combobox.ime` | `ime` | IME is composing over a highlighted suggestion | Press Enter to confirm text | No option is chosen and the form stays idle |

Every catalog entry specifies `verify` so agents route tests to the right runner instead of cramming browser or hardware checks into jsdom/happy-dom:

- `dom` — deterministic state, ARIA or keyboard logic verifiable in a simulated DOM or browser.
- `browser` — requires a real browser engine (focus management, pointer capture, drag geometry, scroll-into-view, zoom/layout, native form submission, CSS/presence timing, clipboard/download).
- `ime` — requires real OS/browser IME composition.
- `screen-reader` — requires real assistive technology (VoiceOver, NVDA, JAWS).
- `touch` — requires real touch or coarse-pointer input.
- `policy` — paired 1:1 with `kind: "decision"` entries to settle before testing.

Checks marked `ime`, `screen-reader` or `touch` (and any unavailable browser checks) should be reported as unverified instead of passed.

Sphinx also scopes what it tests to your project:

- **Design systems & component libraries** run the full applicable primitive catalog (state, keyboard, pointer, focus, ARIA and edge cases).
- **Product apps consuming a design system** skip primitive internals already owned by the library and focus on open `decision` entries, multi-component compositions (such as a picker or combobox inside a dialog), and app-level topics (`data-table`, `form`, `file-upload`, `integration`, `storage`, `navigation`, `search`, `layout`, `accessibility`).

## What is inside

**927 checks and 36 product decisions across 85 catalog topics.**

- **Checks** have one expected result.
- **Decisions** depend on your product, so the agent asks instead of guessing.

The scenarios are written from public test suites and guidelines — Zag, ARIA-AT, USWDS, Frontend Niche Skills, a Playwright example, WebUIProof and Werewolf UI — plus original scenarios covering common real-world gaps. Each of the 4,867 records from the first six maps to a scenario. [Source notes](SOURCES.md) explain the mapping, its limits and the licenses.

## Use the scripts

The scripts are optional, have zero external dependencies, and run under Node.js 20+ or Bun. Agents without Node or Bun can read the JSON files directly. Run these from a clone of this repository or from the installed `sphinx` folder.

```sh
node scripts/scenarios.mjs                                   # list topics
node scripts/scenarios.mjs --summary                         # per-topic counts by kind and verify
node scripts/scenarios.mjs combobox dialog                   # print a checklist with [verify] tags
node scripts/scenarios.mjs combobox --kind decision          # open product decisions only
node scripts/scenarios.mjs combobox --verify dom,browser     # automated DOM + browser checks
node scripts/scenarios.mjs --verify screen-reader,ime        # manual AT / IME checks across catalog
node scripts/scenarios.mjs number-input --json               # print JSON
bun scripts/scenarios.mjs combobox --summary                 # also runs under Bun
```

Look up where a scenario comes from, or find related source cases:

```sh
node scripts/resolve.mjs slider.swap             # one scenario and its origins
node scripts/resolve.mjs zag slider              # every scenario for one source file
node scripts/explore.mjs uswds tooltip           # search the source index
```

Add the shared `accessibility` topic when it is relevant. When a scenario names several inputs, directions or parent responses, write a separate test for each one that applies. Retired IDs [resolve to their replacements](references/retired.json).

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
| [button](references/catalog/button.json) | 15 | 2 |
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
| [date-range-picker](references/catalog/date-range-picker.json) | 9 | 3 |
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
| [input-mask](references/catalog/input-mask.json) | 7 | 0 |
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
| [number-input](references/catalog/number-input.json) | 69 | 11 |
| [pagination](references/catalog/pagination.json) | 5 | 0 |
| [password-input](references/catalog/password-input.json) | 9 | 0 |
| [pin-input](references/catalog/pin-input.json) | 14 | 0 |
| [popover](references/catalog/popover.json) | 9 | 0 |
| [presence](references/catalog/presence.json) | 3 | 0 |
| [progress](references/catalog/progress.json) | 2 | 0 |
| [radio-group](references/catalog/radio-group.json) | 9 | 0 |
| [rating-group](references/catalog/rating-group.json) | 8 | 0 |
| [rich-text](references/catalog/rich-text.json) | 10 | 0 |
| [scroll-area](references/catalog/scroll-area.json) | 6 | 1 |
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
| [time-picker](references/catalog/time-picker.json) | 8 | 2 |
| [toast](references/catalog/toast.json) | 10 | 0 |
| [toc](references/catalog/toc.json) | 4 | 0 |
| [toggle-button](references/catalog/toggle-button.json) | 4 | 0 |
| [toggle-group](references/catalog/toggle-group.json) | 2 | 0 |
| [tooltip](references/catalog/tooltip.json) | 13 | 0 |
| [tour](references/catalog/tour.json) | 5 | 0 |
| [tree-view](references/catalog/tree-view.json) | 11 | 0 |

## Contribute a case

Read [AGENTS.md](AGENTS.md) for branch names and checks.

Add an object to the corresponding JSON array. Use a stable component.slug ID, kind (check or decision), verify (`dom`, `browser`, `ime`, `screen-reader`, `touch`, or `policy` for decisions), given, when, then and source. Keep a single observable interaction per case. State optional features in given. For a decision, put the alternatives in then. Preserve IDs when editing wording. When merging entries, remove the old one and list its replacements in [retired.json](references/retired.json). Include a failing example when available and avoid customer data.

Use original for a new case or add a pinned URL to [sources.json](references/sources.json) for the behavior that prompted it. Write your own fixtures and descriptions. Run `node --test` from the root and update the table above. See [source notes](SOURCES.md) and [MIT license](LICENSE).
