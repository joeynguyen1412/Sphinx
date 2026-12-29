# Contributing to Sphinx

These rules are for people and agents changing this repository. To use the catalog in another project, read [SKILL.md](SKILL.md). To add a scenario, read [Contribute a case](README.md#contribute-a-case).

## Branches

1. Never commit on `main` or push to it. Start each change from the latest `origin/main`.
2. Branch names are `<type>/<topic>` only.
   - The type describes the main change: `feat`, `fix`, `docs` or `chore`.
   - The topic is a few kebab-case words that say what changes: `feat/chart-comparison`, `fix/slider-mapping`, `docs/branch-rules`.
3. Never use a tool prefix, a random two-word name, a session ID or a hash. `claude/sweet-knuth-c25e67`, `codex/05bd` and `feat/upbeat-ramanujan` are all wrong.
4. If a tool created the branch or worktree, stay there and rename the branch before the first commit:

   ```sh
   git branch -m <type>/<topic>
   ```

## Checks

These workflows run on every pull request and push to `main`. Wait for both before merging.

| Workflow | What it checks | Run it locally |
| --- | --- | --- |
| [Test](.github/workflows/test.yml) | Catalog, mappings and scripts on Node 20 and the current LTS | `node --test` |
| [Gitleaks](.github/workflows/gitleaks.yml) | Secrets in the commit history and working tree | `gitleaks git .` then `gitleaks dir .` |
