# parla-benchmark

[Parla](https://github.com/marcalexiei/parla) vs i18next, i18next-icu, react-intl, Lingui and Paraglide: size, speed, type-check time, heap. Same 200 messages for all (`src/fixtures.js`), one workspace per library (`libraries/`).

```sh
pnpm parla:update   # pack ../parla into .packs/
pnpm test           # every library formats the same text
pnpm bench          # size, types, memory, perf; writes results/latest.json and the results below
pnpm render         # the results below, from results/latest.json (the pre-commit hook runs it)
pnpm delta a.json b.json   # what changed between two runs' data
```

CI runs it against Parla's `main` and writes the tables to the job summary. A manual run takes another `ref`: `gh workflow run bench.yml -f ref=<branch>`. Pull requests, and manual runs with a `ref`, also get a table of what changed against main.

Workarounds:

- Lingui and Paraglide compile under their `.tmp/`, like Parla (`setup` in `libraries/*/library.js`).
- Paraglide's plugin loads from `node_modules`, not a CDN.

## Results

Built from [`results/latest.json`](results/latest.json); earlier runs are in [`results/`](results/).

<!-- results -->

![Bar charts of each metric below, per library](results/overview.svg)

2026-11-29 07:30 UTC, Apple M3, darwin-arm64. Ratios are against Parla.

Versions: @inlang/paraglide-js 3.2.2, @inlang/plugin-message-format 4.6.2, @lingui/cli 6.12.0, @lingui/core 6.12.0, @lingui/react 6.12.0, @marcalexiei/oxfmt-config 2.0.1, @marcalexiei/oxlint-config 1.10.0, @parlajs/compiler 0.0.0 (33942bd), @parlajs/core 0.0.0 (33942bd), @parlajs/react 0.0.0 (33942bd), @types/node 26.6.7, esbuild 0.28.2, i18next 27.2.7, i18next-icu 2.7.1, intl-messageformat 12.2.1, lefthook 2.2.1, oxfmt 0.80.0, oxlint 1.95.0, oxlint-tsgolint 7.0.2008, react 19.3.1, react-dom 19.3.1, react-i18next 18.0.3, react-intl 12.2.1, typescript 7.0.2, vitest 5.1.1.

### Runtime (minified, React excluded)

|                                                           |     min |    gzip |  brotli |
| --------------------------------------------------------- | ------: | ------: | ------: |
| @parlajs/react 0.0.0 (33942bd), includes core             |  6.9 kB |  3.2 kB |  2.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3                     | 54.9 kB | 18.2 kB | 16.5 kB |
| i18next 27.2.7 + react-i18next 18.0.3 + i18next-icu 2.7.1 | 96.3 kB | 30.9 kB | 27.4 kB |
| react-intl 12.2.1 (includes the ICU parser)               | 50.4 kB | 14.8 kB | 13.2 kB |
| @lingui/core 6.12.0 + @lingui/react 6.12.0                | 10.5 kB |  4.4 kB |  3.9 kB |
| paraglide 3.2.2 (generated runtime, no React binding)     | 11.2 kB |  4.2 kB |  3.8 kB |

### One locale, one namespace (200 messages)

|                                                                                 |     raw |   gzip | brotli |
| ------------------------------------------------------------------------------- | ------: | -----: | -----: |
| parla 0.0.0 (33942bd) compiled chunk (minified JS)                              | 13.0 kB | 1.3 kB | 0.8 kB |
| i18next 27.2.7 JSON (`{{var}}`, `_one`/`_other` plurals)                        | 10.9 kB | 1.2 kB | 0.7 kB |
| i18next-icu 2.7.1 / react-intl 12.2.1 JSON (ICU strings, parsed in the browser) | 10.6 kB | 1.1 kB | 0.7 kB |
| lingui 6.12.0 compiled catalog (minified JS)                                    | 11.8 kB | 1.1 kB | 0.8 kB |
| paraglide 3.2.2 message functions (minified JS)                                 | 39.2 kB | 4.6 kB | 2.9 kB |

### Type-check (TypeScript 7.0.2, median of 5 runs)

|                                | check | total | memory | types | instantiations |
| ------------------------------ | ----: | ----: | -----: | ----: | -------------: |
| baseline (200 string literals) |  0 ms | 20 ms |  24 MB |   945 |              1 |
| parla 0.0.0 (33942bd)          |  2 ms | 21 ms |  25 MB |  1009 |            213 |
| i18next 27.2.7                 | 66 ms | 85 ms |  49 MB | 14563 |          99639 |
| react-intl 12.2.1              | 20 ms | 41 ms |  39 MB |  8363 |          10544 |
| lingui 6.12.0                  |  1 ms | 20 ms |  25 MB |  1619 |              9 |
| paraglide 3.2.2                |  2 ms | 20 ms |  27 MB |  1643 |            804 |

### Heap (Node v26.13.1, median of 5 fresh processes)

|                       |  loaded | after formatting all 200 |
| --------------------- | ------: | -----------------------: |
| parla 0.0.0 (33942bd) |  358 kB |                   447 kB |
| i18next 27.2.7        |  349 kB |                   565 kB |
| i18next-icu 2.7.1     |  711 kB |                  1613 kB |
| react-intl 12.2.1     |  745 kB |                  1103 kB |
| lingui 6.12.0         |  563 kB |                   616 kB |
| paraglide 3.2.2       | 1712 kB |                  1722 kB |

### Throughput (Node v26.13.1, darwin-arm64)

|                                        | parla 0.0.0 (33942bd) |              i18next 27.2.7 |           i18next-icu 2.7.1 |           react-intl 12.2.1 |               lingui 6.12.0 |             paraglide 3.2.2 |
| -------------------------------------- | --------------------: | --------------------------: | --------------------------: | --------------------------: | --------------------------: | --------------------------: |
| plain string                           |               38.1M/s | 890k/s (parla 42.8× faster) | 997k/s (parla 38.2× faster) | 1.7M/s (parla 22.1× faster) | 14.5M/s (parla 2.6× faster) | 11.3M/s (parla 3.4× faster) |
| interpolation                          |               37.3M/s | 720k/s (parla 51.7× faster) | 878k/s (parla 42.5× faster) | 1.3M/s (parla 29.6× faster) |  7.1M/s (parla 5.2× faster) | 10.4M/s (parla 3.6× faster) |
| plural                                 |                2.8M/s |  466k/s (parla 6.0× faster) |  310k/s (parla 9.0× faster) |  454k/s (parla 6.1× faster) |  853k/s (parla 3.3× faster) |  1.5M/s (parla 1.9× faster) |
| cold start (create + load + 1 message) |                296k/s |   78k/s (parla 3.8× faster) |   63k/s (parla 4.7× faster) |  248k/s (parla 1.2× faster) |   7k/s (parla 42.8× faster) | 7.2M/s (parla 24.2× slower) |

<!-- /results -->

## Reading them

- Parla, Lingui and Paraglide format compiled or cached messages; i18next and react-intl resolve at call time.
- Paraglide resolves the locale on every call.
- react-intl's cold start defers all parsing to each message's first format.
- Paraglide has no init step; its real start-up cost is importing its modules.
- i18next infers params from `as const` resources: 100k type instantiations.
- react-intl types keys only, not params.
- Lingui types keys only once `Register` is augmented (`messageIds`, as here), else `string`; values
  are `Record<string, unknown>`. With its macros (`` t`Hi ${name}` ``, `<Trans>`) the source text is
  the message: no key to type, and tsc never sees the translations.
- Paraglide's payload holds every locale per message unless built per locale (`experimentalStaticLocale`).
- Plural syntax differs (`_one` keys, ICU, MF2 selectors); output is the same.
- react-intl's runtime includes the ICU parser, which precompiling would drop.
