# funniest-reason-running-late

[![Repo](https://img.shields.io/badge/repo-jehan771%2Ffunniest--reason--running--late-blue)](https://github.com/jehan771/funniest-reason-running-late)
[![Runtime](https://img.shields.io/badge/runtime-Node%2022-green)](https://github.com/jehan771/funniest-reason-running-late)
[![License](https://img.shields.io/badge/license-MIT-yellow)](https://github.com/jehan771/funniest-reason-running-late)

Entry for the make.fun one-line competition "The Funniest Reason You Are
Running Late Today". The program deterministically writes a single
standalone excuse (113 characters) to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, defaulting to `/output`).

## Run

```sh
node --experimental-strip-types main.ts
# or with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

## License

MIT — see [LICENSE](LICENSE).
