# AGENTS.md

Parla vs other i18n libraries on the same 200 messages: size, speed, type-check time, heap.

## Rules

- **Parla comes from `.packs/`**, refreshed by `pnpm parla:update`; CI packs `main`, or a manual run's `ref`, from `.parla/`.
- **Each library is a workspace**, `libraries/<id>/`: its dependencies, `library.js` (compile step, size and types entries) and `adapter.js` (`formatter`, `calls`). The harness is `src/`; the root holds configs, `README.md` and `results/`.
- **A library counts only once `formatting.spec.js` passes for it.**
- **A new library is a folder and a line** in `libraryIds` (`src/versions.js`), and its syntax in `src/fixtures.js` unless it is ICU. `benchmark` in its `package.json` names the package whose version it shows.
- **Compile steps are `setup` in `library.js`** and write to `libraries/<id>/.tmp/`.
- **`adapter.js` imports no compiler and not `library.js`**, or memory.js counts them.
- **Each library loads its own data**, so memory.js charges it there.
- **Vitest 5 has no global `bench()`**: `test(name, async ({ bench }) => bench.compare(bench('parla', fn), …))`.

## Commands

```sh
pnpm parla:update   # repack ../parla
pnpm test           # same output everywhere
pnpm bench          # size, types, memory, perf; archives the last run, writes results/latest.json
pnpm render         # README tables and results/overview.svg, from results/latest.json
pnpm delta a b      # what changed between two runs' JSON
pnpm lint           # oxlint, type-aware (`lint:fix`)
pnpm format         # oxfmt (`format:check` in CI)
```

## Conventions

- **Plain `.js` ESM**, never `.mjs`.
- **pnpm 12, exact versions**; install scripts go in `allowBuilds`.
- **Comments: one line, the reason.**
- **Each oxlint override carries its reason in `oxlint.config.ts`**; an inline disable, after `--`.
- **Commits: one-line conventional subject**, no body, no co-author.
- **Keep `bench.yml` green.** `results/latest.json` changes only through `pnpm bench`, which moves the old run to `results/<UTC date>_<Parla version>.md`: the commit until Parla is published. The README and the overview are drawn from it; the pre-commit hook and CI keep them in step. Other versions go in the page: as a filename they'd pass the 255-byte limit.
- **Parla's commit is in `.packs/commit`**, since every pack is 0.0.0.
