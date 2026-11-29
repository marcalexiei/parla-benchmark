# parla-benchmark

[Parla](https://github.com/marcalexiei/parla) vs i18next, i18next-icu, react-intl, Lingui and Paraglide: size, speed, type-check time, heap. Same 200 messages for all (`src/fixtures.js`), one workspace per library (`libraries/`).

```sh
pnpm parla:update   # pack ../parla into .packs/
pnpm test           # every library formats the same text
pnpm bench          # size, types, memory, perf; writes results/<date>_<Parla>/ and the results below
pnpm render         # the newest run's tables and image, and the results below (the pre-commit hook runs it)
pnpm delta a.json b.json   # what changed between two runs' data
```

CI runs it against Parla's `main` and writes the tables to the job summary. A manual run takes another `ref`: `gh workflow run bench.yml -f ref=<branch>`. Pull requests, and manual runs with a `ref`, also get a table of what changed against main.

## Setup

Each library as its docs say to ship it, bundled for production by Rolldown, Vite's bundler. Everything measured runs that build.

|             | Messages                                                       | Build                                                                                                                                            | Typing                                            |
| ----------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| parla       | compiled chunk                                                 |                                                                                                                                                  | generated                                         |
| i18next     | JSON                                                           | `keySeparator` and `nsSeparator` off: flat keys, one namespace                                                                                   | `as const` resources                              |
| i18next-icu | JSON, ICU parsed at run time: it takes no precompiled messages | as i18next                                                                                                                                       | `as const` resources, `parseInterpolation: 'icu'` |
| react-intl  | ASTs from `formatjs compile --ast`                             | parser aliased to `no-parser.js`; `createIntlCache`                                                                                              | `FormatjsIntl.MessageArguments`                   |
| lingui      | catalog from `lingui compile`                                  | production drops the message compiler                                                                                                            | `Register.messageIds`                             |
| paraglide   | message functions                                              | the [per-locale build](https://github.com/opral/paraglide-js/blob/main/docs/compiling-messages.md#experimental-per-locale-builds) (experimental) | generated                                         |

JSON chunks are `JSON.parse` strings, as Vite emits JSON over 10 kB. Paraglide's plugin loads from `node_modules`, not a CDN.

## Results

One folder per run in [`results/`](results/): its data, tables and overview. Below is the newest.

<!-- results -->

![Bar charts of each metric below, per library](results/2026-11-29_33942bd/overview.svg)

From [`results/2026-11-29_33942bd`](results/2026-11-29_33942bd/results.json). 2026-11-29 08:02 UTC, Apple M3, darwin-arm64. Ratios are against Parla.

Versions: @formatjs/cli 6.23.1, @inlang/paraglide-js 3.2.2, @inlang/plugin-message-format 4.6.2, @lingui/cli 6.12.0, @lingui/core 6.12.0, @lingui/react 6.12.0, @marcalexiei/oxfmt-config 2.0.1, @marcalexiei/oxlint-config 1.10.0, @parlajs/compiler 0.0.0 (33942bd), @parlajs/core 0.0.0 (33942bd), @parlajs/react 0.0.0 (33942bd), @types/node 26.6.7, i18next 27.2.7, i18next-icu 2.7.1, intl-messageformat 12.2.1, lefthook 2.2.1, oxfmt 0.80.0, oxlint 1.95.0, oxlint-tsgolint 7.0.2008, react 19.3.1, react-dom 19.3.1, react-i18next 18.0.3, react-intl 12.2.1, rolldown 1.2.19, typescript 7.0.2, vitest 5.1.1.

### Runtime (minified, React excluded)

|                                                           |     min |    gzip |  brotli |
| --------------------------------------------------------- | ------: | ------: | ------: |
| @parlajs/react 0.0.0 (33942bd), includes core             |  7.0 kB |  3.0 kB |  2.7 kB |
| i18next 27.2.7 + react-i18next 18.0.3                     | 54.6 kB | 17.6 kB | 15.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3 + i18next-icu 2.7.1 | 95.5 kB | 30.0 kB | 26.5 kB |
| react-intl 12.2.1 (without the ICU parser)                | 22.5 kB |  6.8 kB |  6.1 kB |
| @lingui/core 6.12.0 + @lingui/react 6.12.0                | 10.0 kB |  4.1 kB |  3.7 kB |
| paraglide 3.2.2 (generated runtime, no React binding)     |  3.2 kB |  1.6 kB |  1.4 kB |

### One locale, one namespace (200 messages)

|                                                                     |     raw |   gzip | brotli |
| ------------------------------------------------------------------- | ------: | -----: | -----: |
| parla 0.0.0 (33942bd) compiled chunk (minified JS)                  | 13.0 kB | 1.3 kB | 0.8 kB |
| i18next 27.2.7 JSON (`{{var}}`, `_one`/`_other` plurals)            | 10.9 kB | 1.2 kB | 0.7 kB |
| i18next-icu 2.7.1 JSON (ICU strings, parsed in the browser)         | 10.6 kB | 1.1 kB | 0.7 kB |
| react-intl 12.2.1 JSON (precompiled ASTs)                           | 20.3 kB | 1.2 kB | 0.8 kB |
| lingui 6.12.0 compiled catalog (minified JS)                        | 11.8 kB | 1.1 kB | 0.8 kB |
| paraglide 3.2.2 message functions (minified JS, one locale's build) | 12.2 kB | 0.8 kB | 0.5 kB |

### Type-check (TypeScript 7.0.2, median of 5 runs)

|                                | check | total | memory | types | instantiations |
| ------------------------------ | ----: | ----: | -----: | ----: | -------------: |
| baseline (200 string literals) |  1 ms | 21 ms |  24 MB |   945 |              1 |
| parla 0.0.0 (33942bd)          |  2 ms | 22 ms |  25 MB |  1009 |            213 |
| i18next 27.2.7                 | 66 ms | 92 ms |  48 MB | 14033 |          90144 |
| i18next-icu 2.7.1              | 62 ms | 86 ms |  48 MB | 14257 |          91829 |
| react-intl 12.2.1              | 20 ms | 43 ms |  39 MB |  6956 |          17997 |
| lingui 6.12.0                  |  1 ms | 21 ms |  25 MB |  1619 |              9 |
| paraglide 3.2.2                |  2 ms | 22 ms |  27 MB |  1643 |            804 |

### Heap (Node v26.13.1, median of 5 fresh processes)

|                       | loaded | after formatting all 200 |
| --------------------- | -----: | -----------------------: |
| parla 0.0.0 (33942bd) | 152 kB |                   238 kB |
| i18next 27.2.7        | 260 kB |                   463 kB |
| i18next-icu 2.7.1     | 422 kB |                  1331 kB |
| react-intl 12.2.1     | 517 kB |                   611 kB |
| lingui 6.12.0         | 120 kB |                   172 kB |
| paraglide 3.2.2       | 218 kB |                   285 kB |

### Throughput (Node v26.13.1, darwin-arm64)

|                                        | parla 0.0.0 (33942bd) |               i18next 27.2.7 |            i18next-icu 2.7.1 |           react-intl 12.2.1 |                lingui 6.12.0 |              paraglide 3.2.2 |
| -------------------------------------- | --------------------: | ---------------------------: | ---------------------------: | --------------------------: | ---------------------------: | ---------------------------: |
| plain string                           |              237.6M/s | 978k/s (parla 242.9× faster) | 1.1M/s (parla 213.4× faster) | 47.0M/s (parla 5.1× faster) | 15.0M/s (parla 15.8× faster) | 237.6M/s (parla 1.0× faster) |
| interpolation                          |              107.1M/s | 766k/s (parla 139.9× faster) | 966k/s (parla 110.9× faster) | 1.1M/s (parla 97.8× faster) |  7.3M/s (parla 14.6× faster) | 121.2M/s (parla 1.1× slower) |
| plural                                 |                2.9M/s |   494k/s (parla 5.8× faster) |   354k/s (parla 8.1× faster) |  408k/s (parla 7.0× faster) |   862k/s (parla 3.3× faster) |   1.9M/s (parla 1.5× faster) |
| cold start (create + load + 1 message) |                198k/s |    46k/s (parla 4.3× faster) |    40k/s (parla 5.0× faster) |  295k/s (parla 1.5× slower) |   457k/s (parla 2.3× slower) |                         none |

<!-- /results -->

## Reading them

- Parla, Lingui and Paraglide run compiled messages, react-intl precompiled ASTs; i18next resolves at call time.
- A cold start creates an instance, loads the messages and formats one: the module cache keeps the chunk, so it is not download time. Paraglide has neither instance nor load, so none.
- A heap is the library's core and 200 messages, without React.
- Paraglide's per-locale build reloads the page to change locale, and its runtime needs no React binding.
- Lingui's values are `Record<string, unknown>`: it types keys only. With its macros (`` t`Hi ${name}` ``, `<Trans>`) the source text is the message, and tsc never sees the translations.
- react-intl's `MessageArguments` are declared by hand, or by a script of yours: it ships no generator.
- i18next's `enableSelector: 'optimize'` type-checks faster, but takes exact keys, so no plurals: not used here.
- Plural syntax differs (`_one` keys, ICU, MF2 selectors); output is the same.
