# Results 2026-12-02_b1cf6ef

![Bar charts of each metric below, per library](overview.svg)

2026-12-02 19:29 UTC, Apple M3, darwin-arm64. Ratios are against Parla.

Versions: @formatjs/cli 6.23.1, @inlang/paraglide-js 3.2.2, @inlang/plugin-message-format 4.6.2, @lingui/cli 6.12.0, @lingui/core 6.12.0, @lingui/react 6.12.0, @marcalexiei/oxfmt-config 2.0.1, @marcalexiei/oxlint-config 1.10.0, @parlajs/compiler 0.0.0 (b1cf6ef), @parlajs/core 0.0.0 (b1cf6ef), @parlajs/react 0.0.0 (b1cf6ef), @types/node 26.6.7, i18next 27.2.7, i18next-icu 2.7.1, intl-messageformat 12.2.1, lefthook 2.2.1, oxfmt 0.80.0, oxlint 1.95.0, oxlint-tsgolint 7.0.2008, react 19.3.1, react-dom 19.3.1, react-i18next 18.0.3, react-intl 12.2.1, rolldown 1.2.19, typescript 7.0.2, vitest 5.1.1.

## Runtime (minified, React excluded)

|                                                           |     min |    gzip |  brotli |
| --------------------------------------------------------- | ------: | ------: | ------: |
| @parlajs/react 0.0.0 (b1cf6ef), includes core             |  7.8 kB |  3.3 kB |  3.0 kB |
| i18next 27.2.7 + react-i18next 18.0.3                     | 54.6 kB | 17.6 kB | 15.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3 + i18next-icu 2.7.1 | 95.5 kB | 30.0 kB | 26.5 kB |
| react-intl 12.2.1 (without the ICU parser)                | 22.5 kB |  6.8 kB |  6.1 kB |
| @lingui/core 6.12.0 + @lingui/react 6.12.0                | 10.0 kB |  4.1 kB |  3.7 kB |
| paraglide 3.2.2 (generated runtime, no React binding)     |  3.2 kB |  1.6 kB |  1.4 kB |

## One locale, one namespace (200 messages)

|                                                                     |     raw |   gzip | brotli |
| ------------------------------------------------------------------- | ------: | -----: | -----: |
| parla 0.0.0 (b1cf6ef) compiled chunk (minified JS)                  | 12.3 kB | 1.2 kB | 0.8 kB |
| i18next 27.2.7 JSON (`{{var}}`, `_one`/`_other` plurals)            | 10.9 kB | 1.2 kB | 0.7 kB |
| i18next-icu 2.7.1 JSON (ICU strings, parsed in the browser)         | 10.6 kB | 1.1 kB | 0.7 kB |
| react-intl 12.2.1 JSON (precompiled ASTs)                           | 20.3 kB | 1.2 kB | 0.8 kB |
| lingui 6.12.0 compiled catalog (minified JS)                        | 11.8 kB | 1.1 kB | 0.8 kB |
| paraglide 3.2.2 message functions (minified JS, one locale's build) | 12.2 kB | 0.8 kB | 0.5 kB |

## Type-check (TypeScript 7.0.2, median of 5 runs)

|                                 | check |  total | memory | types | instantiations |
| ------------------------------- | ----: | -----: | -----: | ----: | -------------: |
| baseline (200 string literals)  |  1 ms |  22 ms |  24 MB |   945 |              1 |
| parla 0.0.0 (b1cf6ef)           |  2 ms |  22 ms |  25 MB |  1061 |            317 |
| i18next 27.2.7                  | 59 ms |  79 ms |  48 MB | 14033 |          90144 |
| i18next 27.2.7, selector API    | 54 ms |  79 ms |  38 MB | 11959 |          85654 |
| i18next-icu 2.7.1               | 74 ms | 103 ms |  48 MB | 14257 |          91829 |
| i18next-icu 2.7.1, selector API | 46 ms |  67 ms |  38 MB | 11596 |          53125 |
| react-intl 12.2.1               | 20 ms |  41 ms |  39 MB |  6956 |          17997 |
| lingui 6.12.0                   |  1 ms |  20 ms |  25 MB |  1619 |              9 |
| paraglide 3.2.2                 |  2 ms |  20 ms |  27 MB |  1643 |            804 |

## Heap (Node v26.14.0, median of 5 fresh processes)

|                       | loaded | after formatting all 200 |
| --------------------- | -----: | -----------------------: |
| parla 0.0.0 (b1cf6ef) | 159 kB |                   240 kB |
| i18next 27.2.7        | 260 kB |                   463 kB |
| i18next-icu 2.7.1     | 422 kB |                  1331 kB |
| react-intl 12.2.1     | 509 kB |                   600 kB |
| lingui 6.12.0         | 120 kB |                   172 kB |
| paraglide 3.2.2       | 219 kB |                   285 kB |

## Start (Node v26.14.0, median of 31 fresh processes, counting 3)

|                       |  import |     load | first 3 messages |    total | total, counting 1,234 |
| --------------------- | ------: | -------: | ---------------: | -------: | --------------------: |
| parla 0.0.0 (b1cf6ef) | 0.38 ms |  0.96 ms |          0.33 ms |  1.67 ms |               9.91 ms |
| i18next 27.2.7        | 1.04 ms |  1.12 ms |          1.11 ms |  3.28 ms |               3.26 ms |
| i18next-icu 2.7.1     | 2.17 ms |  1.17 ms |          9.82 ms | 13.14 ms |              13.41 ms |
| react-intl 12.2.1     | 3.20 ms | 10.21 ms |          0.55 ms | 13.92 ms |              13.98 ms |
| lingui 6.12.0         | 0.37 ms |  0.34 ms |          8.62 ms |  9.36 ms |               9.32 ms |
| paraglide 3.2.2       | 1.06 ms |  0.01 ms |          0.28 ms |  1.35 ms |               1.33 ms |

## Throughput (Node v26.14.0, darwin-arm64)

|                                        | parla 0.0.0 (b1cf6ef) |               i18next 27.2.7 |            i18next-icu 2.7.1 |            react-intl 12.2.1 |                lingui 6.12.0 |              paraglide 3.2.2 |
| -------------------------------------- | --------------------: | ---------------------------: | ---------------------------: | ---------------------------: | ---------------------------: | ---------------------------: |
| plain string                           |              244.9M/s | 989k/s (parla 247.7× faster) | 1.1M/s (parla 220.1× faster) |  48.9M/s (parla 5.0× faster) | 15.2M/s (parla 16.1× faster) | 247.4M/s (parla 1.0× slower) |
| interpolation                          |               92.0M/s | 818k/s (parla 112.4× faster) |  994k/s (parla 92.5× faster) |  1.0M/s (parla 88.4× faster) |  7.5M/s (parla 12.2× faster) |  91.6M/s (parla 1.0× faster) |
| plural, 0 to 999                       |               74.3M/s | 485k/s (parla 153.3× faster) | 344k/s (parla 216.1× faster) | 394k/s (parla 188.4× faster) |  822k/s (parla 90.4× faster) |  2.0M/s (parla 37.9× faster) |
| plural, 1,000 and up                   |                2.4M/s |   462k/s (parla 5.2× faster) |   335k/s (parla 7.2× faster) |   385k/s (parla 6.3× faster) |   729k/s (parla 3.3× faster) |   1.8M/s (parla 1.3× faster) |
| cold start (create + load + 1 message) |                1.5M/s |   50k/s (parla 30.8× faster) |   37k/s (parla 41.3× faster) |   307k/s (parla 5.0× faster) |   488k/s (parla 3.1× faster) |                         none |
