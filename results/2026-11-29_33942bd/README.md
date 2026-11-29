# Results 2026-11-29_33942bd

![Bar charts of each metric below, per library](overview.svg)

2026-11-29 08:02 UTC, Apple M3, darwin-arm64. Ratios are against Parla.

Versions: @formatjs/cli 6.23.1, @inlang/paraglide-js 3.2.2, @inlang/plugin-message-format 4.6.2, @lingui/cli 6.12.0, @lingui/core 6.12.0, @lingui/react 6.12.0, @marcalexiei/oxfmt-config 2.0.1, @marcalexiei/oxlint-config 1.10.0, @parlajs/compiler 0.0.0 (33942bd), @parlajs/core 0.0.0 (33942bd), @parlajs/react 0.0.0 (33942bd), @types/node 26.6.7, i18next 27.2.7, i18next-icu 2.7.1, intl-messageformat 12.2.1, lefthook 2.2.1, oxfmt 0.80.0, oxlint 1.95.0, oxlint-tsgolint 7.0.2008, react 19.3.1, react-dom 19.3.1, react-i18next 18.0.3, react-intl 12.2.1, rolldown 1.2.19, typescript 7.0.2, vitest 5.1.1.

## Runtime (minified, React excluded)

|                                                           |     min |    gzip |  brotli |
| --------------------------------------------------------- | ------: | ------: | ------: |
| @parlajs/react 0.0.0 (33942bd), includes core             |  7.0 kB |  3.0 kB |  2.7 kB |
| i18next 27.2.7 + react-i18next 18.0.3                     | 54.6 kB | 17.6 kB | 15.9 kB |
| i18next 27.2.7 + react-i18next 18.0.3 + i18next-icu 2.7.1 | 95.5 kB | 30.0 kB | 26.5 kB |
| react-intl 12.2.1 (without the ICU parser)                | 22.5 kB |  6.8 kB |  6.1 kB |
| @lingui/core 6.12.0 + @lingui/react 6.12.0                | 10.0 kB |  4.1 kB |  3.7 kB |
| paraglide 3.2.2 (generated runtime, no React binding)     |  3.2 kB |  1.6 kB |  1.4 kB |

## One locale, one namespace (200 messages)

|                                                                     |     raw |   gzip | brotli |
| ------------------------------------------------------------------- | ------: | -----: | -----: |
| parla 0.0.0 (33942bd) compiled chunk (minified JS)                  | 13.0 kB | 1.3 kB | 0.8 kB |
| i18next 27.2.7 JSON (`{{var}}`, `_one`/`_other` plurals)            | 10.9 kB | 1.2 kB | 0.7 kB |
| i18next-icu 2.7.1 JSON (ICU strings, parsed in the browser)         | 10.6 kB | 1.1 kB | 0.7 kB |
| react-intl 12.2.1 JSON (precompiled ASTs)                           | 20.3 kB | 1.2 kB | 0.8 kB |
| lingui 6.12.0 compiled catalog (minified JS)                        | 11.8 kB | 1.1 kB | 0.8 kB |
| paraglide 3.2.2 message functions (minified JS, one locale's build) | 12.2 kB | 0.8 kB | 0.5 kB |

## Type-check (TypeScript 7.0.2, median of 5 runs)

|                                | check | total | memory | types | instantiations |
| ------------------------------ | ----: | ----: | -----: | ----: | -------------: |
| baseline (200 string literals) |  1 ms | 21 ms |  24 MB |   945 |              1 |
| parla 0.0.0 (33942bd)          |  2 ms | 22 ms |  25 MB |  1009 |            213 |
| i18next 27.2.7                 | 66 ms | 92 ms |  48 MB | 14033 |          90144 |
| i18next-icu 2.7.1              | 62 ms | 86 ms |  48 MB | 14257 |          91829 |
| react-intl 12.2.1              | 20 ms | 43 ms |  39 MB |  6956 |          17997 |
| lingui 6.12.0                  |  1 ms | 21 ms |  25 MB |  1619 |              9 |
| paraglide 3.2.2                |  2 ms | 22 ms |  27 MB |  1643 |            804 |

## Heap (Node v26.13.1, median of 5 fresh processes)

|                       | loaded | after formatting all 200 |
| --------------------- | -----: | -----------------------: |
| parla 0.0.0 (33942bd) | 152 kB |                   238 kB |
| i18next 27.2.7        | 260 kB |                   463 kB |
| i18next-icu 2.7.1     | 422 kB |                  1331 kB |
| react-intl 12.2.1     | 517 kB |                   611 kB |
| lingui 6.12.0         | 120 kB |                   172 kB |
| paraglide 3.2.2       | 218 kB |                   285 kB |

## Throughput (Node v26.13.1, darwin-arm64)

|                                        | parla 0.0.0 (33942bd) |               i18next 27.2.7 |            i18next-icu 2.7.1 |           react-intl 12.2.1 |                lingui 6.12.0 |              paraglide 3.2.2 |
| -------------------------------------- | --------------------: | ---------------------------: | ---------------------------: | --------------------------: | ---------------------------: | ---------------------------: |
| plain string                           |              237.6M/s | 978k/s (parla 242.9× faster) | 1.1M/s (parla 213.4× faster) | 47.0M/s (parla 5.1× faster) | 15.0M/s (parla 15.8× faster) | 237.6M/s (parla 1.0× faster) |
| interpolation                          |              107.1M/s | 766k/s (parla 139.9× faster) | 966k/s (parla 110.9× faster) | 1.1M/s (parla 97.8× faster) |  7.3M/s (parla 14.6× faster) | 121.2M/s (parla 1.1× slower) |
| plural                                 |                2.9M/s |   494k/s (parla 5.8× faster) |   354k/s (parla 8.1× faster) |  408k/s (parla 7.0× faster) |   862k/s (parla 3.3× faster) |   1.9M/s (parla 1.5× faster) |
| cold start (create + load + 1 message) |                198k/s |    46k/s (parla 4.3× faster) |    40k/s (parla 5.0× faster) |  295k/s (parla 1.5× slower) |   457k/s (parla 2.3× slower) |                         none |
