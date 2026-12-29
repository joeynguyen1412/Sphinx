# Source notes

[Source keys](references/sources.json) link to the revisions reviewed. Each key identifies related material that informed a case. Cases are independently written and may extend that material. They are a selected synthesis, with no upstream test code or benchmark dataset included in the portable catalog.

| Key | Scope |
| --- | --- |
| zag.* | Keyboard, pointer, focus, controlled state and bounds from 15 component suites |
| aria-at.* | Screen reader checks informed by five test plans. These checks require listening on a named browser and assistive technology pair. |
| uswds.* | Manual checks for zoom, mobile use, labels and keyboard access |
| ime, overlay | Frontend Niche Skills diagnostic examples for composition, scroll locks and late loads |
| playwright | TodoMVC example plan adapted to editing, filtering and persistence |
| webuiproof | Original chart and table exercises inspired by the README categories for interaction, data and layout. No reuse of task data. |
| werewolf.* | Portable examples derived from the MIT interaction suites |
| original | Additional cases written for this catalog |

## Werewolf profile

[Five JSON files](references/werewolf/) are verbatim snapshots of [the upstream fixtures](https://github.com/joeynguyen1412/werewolf-ui/tree/a9dbeeed4493a018961aba098d4c5c5635eaa40d/apps/docs/test) under the included [MIT notice](LICENSE). The 327 scripts cover 104 combobox, 131 number input and 92 sortable list cases. They require the upstream [step interpreter and fixture conventions](https://github.com/joeynguyen1412/werewolf-ui/blob/a9dbeeed4493a018961aba098d4c5c5635eaa40d/.claude/skills/verify/interaction-scenarios.md).

Use them to explore more detailed interactions. Translate names, props, selectors, timing and acceptance policy to the target project before implementing any check. A 450 ms hold threshold or a particular announcement string belongs to the fixture. The portable catalog intentionally omits those constants.
