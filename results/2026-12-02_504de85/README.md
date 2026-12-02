# Results 2026-12-02_504de85

![Bar charts of each metric below, per library](overview.svg)

2026-12-02 04:25 UTC, Apple M3, darwin-arm64. Ratios are against Parla.

Versions: @formatjs/cli 6.23.1, @inlang/paraglide-js 3.2.2, @inlang/plugin-message-format 4.6.2, @lingui/cli 6.12.0, @lingui/core 6.12.0, @lingui/react 6.12.0, @marcalexiei/oxfmt-config 2.0.1, @marcalexiei/oxlint-config 1.10.0, @parlajs/compiler 0.0.0 (504de85), @parlajs/core 0.0.0 (504de85), @parlajs/react 0.0.0 (504de85), @types/node 26.6.7, i18next 27.2.7, i18next-icu 2.7.1, intl-messageformat 12.2.1, lefthook 2.2.1, oxfmt 0.80.0, oxlint 1.95.0, oxlint-tsgolint 7.0.2008, react 19.3.1, react-dom 19.3.1, react-i18next 18.0.3, react-intl 12.2.1, rolldown 1.2.19, typescript 7.0.2, vitest 5.1.1.

## Runtime (minified, React excluded)

|                                                           |     min |    gzip |  brotli |
| --------------------------------------------------------- | ------: | ------: | ------: |
| @parlajs/react 0.0.0 (504de85), includes core             |  7.6 kB |  3.2 kB |  2.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3                     | 54.6 kB | 17.6 kB | 15.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3 + i18next-icu 2.7.1 | 95.5 kB | 30.0 kB | 26.5 kB |
| react-intl 12.2.1 (without the ICU parser)                | 22.5 kB |  6.8 kB |  6.1 kB |
| @lingui/core 6.12.0 + @lingui/react 6.12.0                | 10.0 kB |  4.1 kB |  3.7 kB |
| paraglide 3.2.2 (generated runtime, no React binding)     |  3.2 kB |  1.6 kB |  1.4 kB |

## One locale, one namespace (200 messages)

|                                                                     |     raw |   gzip | brotli |
| ------------------------------------------------------------------- | ------: | -----: | -----: |
| parla 0.0.0 (504de85) compiled chunk (minified JS)                  | 12.3 kB | 1.2 kB | 0.8 kB |
| i18next 27.2.7 JSON (`{{var}}`, `_one`/`_other` plurals)            | 10.9 kB | 1.2 kB | 0.7 kB |
| i18next-icu 2.7.1 JSON (ICU strings, parsed in the browser)         | 10.6 kB | 1.1 kB | 0.7 kB |
| react-intl 12.2.1 JSON (precompiled ASTs)                           | 20.3 kB | 1.2 kB | 0.8 kB |
| lingui 6.12.0 compiled catalog (minified JS)                        | 11.8 kB | 1.1 kB | 0.8 kB |
| paraglide 3.2.2 message functions (minified JS, one locale's build) | 12.2 kB | 0.8 kB | 0.5 kB |

## Type-check (TypeScript 7.0.2, median of 5 runs)

|                                 | check | total | memory | types | instantiations |
| ------------------------------- | ----: | ----: | -----: | ----: | -------------: |
| baseline (200 string literals)  |  0 ms | 20 ms |  24 MB |   945 |              1 |
| parla 0.0.0 (504de85)           |  1 ms | 20 ms |  25 MB |  1061 |            319 |
| i18next 27.2.7                  | 62 ms | 84 ms |  48 MB | 14033 |          90144 |
| i18next 27.2.7, selector API    | 51 ms | 71 ms |  38 MB | 11959 |          85654 |
| i18next-icu 2.7.1               | 59 ms | 78 ms |  48 MB | 14257 |          91829 |
| i18next-icu 2.7.1, selector API | 44 ms | 64 ms |  38 MB | 11596 |          53125 |
| react-intl 12.2.1               | 20 ms | 42 ms |  39 MB |  6956 |          17997 |
| lingui 6.12.0                   |  1 ms | 20 ms |  25 MB |  1619 |              9 |
| paraglide 3.2.2                 |  2 ms | 21 ms |  27 MB |  1643 |            804 |

## Heap (Node v26.13.1, median of 5 fresh processes)

|                       | loaded | after formatting all 200 |
| --------------------- | -----: | -----------------------: |
| parla 0.0.0 (504de85) | 157 kB |                   238 kB |
| i18next 27.2.7        | 260 kB |                   463 kB |
| i18next-icu 2.7.1     | 422 kB |                  1331 kB |
| react-intl 12.2.1     | 517 kB |                   611 kB |
| lingui 6.12.0         | 120 kB |                   172 kB |
| paraglide 3.2.2       | 218 kB |                   284 kB |

## Start (Node v26.13.1, median of 31 fresh processes, counting 3)

|                       |  import |     load | first 3 messages |    total | total, counting 1,234 |
| --------------------- | ------: | -------: | ---------------: | -------: | --------------------: |
| parla 0.0.0 (504de85) | 0.38 ms |  0.88 ms |          0.34 ms |  1.61 ms |               9.69 ms |
| i18next 27.2.7        | 1.05 ms |  1.06 ms |          1.14 ms |  3.28 ms |               3.30 ms |
| i18next-icu 2.7.1     | 2.29 ms |  1.18 ms |          9.94 ms | 13.47 ms |              13.39 ms |
| react-intl 12.2.1     | 3.24 ms | 10.28 ms |          0.64 ms | 14.16 ms |              14.23 ms |
| lingui 6.12.0         | 0.40 ms |  0.29 ms |          8.57 ms |  9.26 ms |               9.18 ms |
| paraglide 3.2.2       | 0.97 ms |  0.01 ms |          0.30 ms |  1.28 ms |               1.29 ms |

## Throughput (Node v26.13.1, darwin-arm64)

|                                        | parla 0.0.0 (504de85) |               i18next 27.2.7 |            i18next-icu 2.7.1 |            react-intl 12.2.1 |                lingui 6.12.0 |              paraglide 3.2.2 |
| -------------------------------------- | --------------------: | ---------------------------: | ---------------------------: | ---------------------------: | ---------------------------: | ---------------------------: |
| plain string                           |              244.9M/s | 973k/s (parla 251.6× faster) | 1.1M/s (parla 214.6× faster) |  48.9M/s (parla 5.0× faster) | 15.1M/s (parla 16.3× faster) | 252.6M/s (parla 1.0× slower) |
| interpolation                          |               90.2M/s | 804k/s (parla 112.3× faster) |  986k/s (parla 91.5× faster) |  1.1M/s (parla 82.6× faster) |  7.2M/s (parla 12.5× faster) |  93.0M/s (parla 1.0× slower) |
| plural, 0 to 999                       |               73.0M/s | 490k/s (parla 148.7× faster) | 340k/s (parla 214.8× faster) | 404k/s (parla 180.5× faster) |  828k/s (parla 88.2× faster) |  1.9M/s (parla 38.0× faster) |
| plural, 1,000 and up                   |                2.4M/s |   465k/s (parla 5.2× faster) |   340k/s (parla 7.1× faster) |   393k/s (parla 6.1× faster) |   808k/s (parla 3.0× faster) |   1.9M/s (parla 1.3× faster) |
| cold start (create + load + 1 message) |                1.5M/s |   49k/s (parla 31.4× faster) |   41k/s (parla 37.3× faster) |   300k/s (parla 5.1× faster) |   469k/s (parla 3.3× faster) |                         none |
