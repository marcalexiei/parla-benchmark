# Results 2026-11-29_aee32a1

![Bar charts of each metric below, per library](overview.svg)

2026-11-29 15:23 UTC, Apple M3, darwin-arm64. Ratios are against Parla.

Versions: @formatjs/cli 6.23.1, @inlang/paraglide-js 3.2.2, @inlang/plugin-message-format 4.6.2, @lingui/cli 6.12.0, @lingui/core 6.12.0, @lingui/react 6.12.0, @marcalexiei/oxfmt-config 2.0.1, @marcalexiei/oxlint-config 1.10.0, @parlajs/compiler 0.0.0 (aee32a1), @parlajs/core 0.0.0 (aee32a1), @parlajs/react 0.0.0 (aee32a1), @types/node 26.6.7, i18next 27.2.7, i18next-icu 2.7.1, intl-messageformat 12.2.1, lefthook 2.2.1, oxfmt 0.80.0, oxlint 1.95.0, oxlint-tsgolint 7.0.2008, react 19.3.1, react-dom 19.3.1, react-i18next 18.0.3, react-intl 12.2.1, rolldown 1.2.19, typescript 7.0.2, vitest 5.1.1.

## Runtime (minified, React excluded)

|                                                           |     min |    gzip |  brotli |
| --------------------------------------------------------- | ------: | ------: | ------: |
| @parlajs/react 0.0.0 (aee32a1), includes core             |  7.1 kB |  3.0 kB |  2.8 kB |
| i18next 27.2.7 + react-i18next 18.0.3                     | 54.6 kB | 17.6 kB | 15.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3 + i18next-icu 2.7.1 | 95.5 kB | 30.0 kB | 26.5 kB |
| react-intl 12.2.1 (without the ICU parser)                | 22.5 kB |  6.8 kB |  6.1 kB |
| @lingui/core 6.12.0 + @lingui/react 6.12.0                | 10.0 kB |  4.1 kB |  3.7 kB |
| paraglide 3.2.2 (generated runtime, no React binding)     |  3.2 kB |  1.6 kB |  1.4 kB |

## One locale, one namespace (200 messages)

|                                                                     |     raw |   gzip | brotli |
| ------------------------------------------------------------------- | ------: | -----: | -----: |
| parla 0.0.0 (aee32a1) compiled chunk (minified JS)                  | 12.3 kB | 1.2 kB | 0.8 kB |
| i18next 27.2.7 JSON (`{{var}}`, `_one`/`_other` plurals)            | 10.9 kB | 1.2 kB | 0.7 kB |
| i18next-icu 2.7.1 JSON (ICU strings, parsed in the browser)         | 10.6 kB | 1.1 kB | 0.7 kB |
| react-intl 12.2.1 JSON (precompiled ASTs)                           | 20.3 kB | 1.2 kB | 0.8 kB |
| lingui 6.12.0 compiled catalog (minified JS)                        | 11.8 kB | 1.1 kB | 0.8 kB |
| paraglide 3.2.2 message functions (minified JS, one locale's build) | 12.2 kB | 0.8 kB | 0.5 kB |

## Type-check (TypeScript 7.0.2, median of 5 runs)

|                                 | check | total | memory | types | instantiations |
| ------------------------------- | ----: | ----: | -----: | ----: | -------------: |
| baseline (200 string literals)  |  1 ms | 21 ms |  24 MB |   945 |              1 |
| parla 0.0.0 (aee32a1)           |  2 ms | 22 ms |  25 MB |  1061 |            319 |
| i18next 27.2.7                  | 62 ms | 81 ms |  48 MB | 14033 |          90144 |
| i18next 27.2.7, selector API    | 50 ms | 69 ms |  38 MB | 11959 |          85654 |
| i18next-icu 2.7.1               | 58 ms | 76 ms |  48 MB | 14257 |          91829 |
| i18next-icu 2.7.1, selector API | 42 ms | 62 ms |  38 MB | 11596 |          53125 |
| react-intl 12.2.1               | 20 ms | 41 ms |  39 MB |  6956 |          17997 |
| lingui 6.12.0                   |  1 ms | 19 ms |  25 MB |  1619 |              9 |
| paraglide 3.2.2                 |  2 ms | 21 ms |  27 MB |  1643 |            804 |

## Heap (Node v26.13.1, median of 5 fresh processes)

|                       | loaded | after formatting all 200 |
| --------------------- | -----: | -----------------------: |
| parla 0.0.0 (aee32a1) | 154 kB |                   234 kB |
| i18next 27.2.7        | 260 kB |                   463 kB |
| i18next-icu 2.7.1     | 422 kB |                  1331 kB |
| react-intl 12.2.1     | 517 kB |                   611 kB |
| lingui 6.12.0         | 120 kB |                   172 kB |
| paraglide 3.2.2       | 218 kB |                   285 kB |

## Start (Node v26.13.1, median of 31 fresh processes, counting 3)

|                       |  import |     load | first 3 messages |    total | total, counting 1,234 |
| --------------------- | ------: | -------: | ---------------: | -------: | --------------------: |
| parla 0.0.0 (aee32a1) | 0.37 ms |  0.84 ms |          0.33 ms |  1.54 ms |               9.54 ms |
| i18next 27.2.7        | 1.04 ms |  1.04 ms |          1.11 ms |  3.20 ms |               3.25 ms |
| i18next-icu 2.7.1     | 2.18 ms |  1.17 ms |          9.93 ms | 13.29 ms |              13.16 ms |
| react-intl 12.2.1     | 3.15 ms | 10.15 ms |          0.60 ms | 13.90 ms |              13.99 ms |
| lingui 6.12.0         | 0.38 ms |  0.28 ms |          8.50 ms |  9.22 ms |               9.11 ms |
| paraglide 3.2.2       | 0.96 ms |  0.01 ms |          0.29 ms |  1.26 ms |               1.28 ms |

## Throughput (Node v26.13.1, darwin-arm64)

|                                        | parla 0.0.0 (aee32a1) |               i18next 27.2.7 |            i18next-icu 2.7.1 |            react-intl 12.2.1 |                lingui 6.12.0 |              paraglide 3.2.2 |
| -------------------------------------- | --------------------: | ---------------------------: | ---------------------------: | ---------------------------: | ---------------------------: | ---------------------------: |
| plain string                           |              250.0M/s | 1.0M/s (parla 239.6× faster) | 1.2M/s (parla 210.5× faster) |  47.2M/s (parla 5.3× faster) | 14.4M/s (parla 17.3× faster) | 250.0M/s (parla 1.0× faster) |
| interpolation                          |               91.2M/s | 824k/s (parla 110.8× faster) |  1.0M/s (parla 88.1× faster) |  1.1M/s (parla 81.6× faster) |  7.5M/s (parla 12.1× faster) |  93.4M/s (parla 1.0× slower) |
| plural, 0 to 999                       |               76.2M/s | 505k/s (parla 151.0× faster) | 339k/s (parla 224.5× faster) | 396k/s (parla 192.6× faster) |  855k/s (parla 89.1× faster) |  1.9M/s (parla 39.8× faster) |
| plural, 1,000 and up                   |                2.4M/s |   493k/s (parla 4.9× faster) |   341k/s (parla 7.0× faster) |   396k/s (parla 6.1× faster) |   817k/s (parla 2.9× faster) |   1.8M/s (parla 1.3× faster) |
| cold start (create + load + 1 message) |                1.1M/s |   51k/s (parla 21.6× faster) |   42k/s (parla 26.4× faster) |   305k/s (parla 3.6× faster) |   490k/s (parla 2.3× faster) |                         none |
