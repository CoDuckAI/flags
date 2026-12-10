# Contributing

Use Node 22.13+ and the pnpm version pinned in `package.json`. Install dependencies and run the complete verification gate before
opening a pull request:

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm release:pack
```

Behavioral changes to bucketing or evaluation require new golden vectors and tests. Never
change an existing vector after publication; introduce a new schema version instead.

Changes must preserve the headless SDK architecture. Optional interfaces should call the
management SDK rather than duplicate evaluation or mutation logic.

Keep README examples executable. `pnpm docs:check` verifies the quickstart against
`examples/quickstart.mjs`, runs it, and checks local documentation links. See
[RELEASING.md](RELEASING.md) for the distinct steps of packaging, tagging and npm publication.

## Public repository artifacts

Keep proof packs, reports, screenshots, recordings and HAR files outside this repository.
`pnpm artifacts:check` scans the complete tracked tree, including files force-added despite
`.gitignore`. CI runs it before dependency installation and as part of `pnpm check`.

Directories named `proof`, starting with `proof-`, or starting with `report` are forbidden
at any depth. Media files (`png`, `jpg`, `jpeg`, `gif`, `webp`, `mp4`, `webm`, `mov`, `har`)
are rejected case-insensitively. If documentation needs a public asset, review it for private
data and add its exact path under `docs/assets/` to `DOCS_ASSET_ALLOWLIST` in
`scripts/check-public-artifacts.mjs`. The allowlist starts empty; adding a directory wildcard
is not supported, and proof/report directories cannot be allowlisted.
