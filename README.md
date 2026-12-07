# ServiceBook marketing site (retired)

> **Retired on 2026-12-07.** This repository is not part of the revision-2
> SBMS delivery and must not be deployed. See [`RETIRED.md`](./RETIRED.md).

The revision-2 product documentation lives in:

- `api/docs/` — requirements extract, roles matrix, API contract, schema, decisions
- `technical/docs/` — developer documentation
- `guide-docs/` — client and provider guides

## Historical build instructions

```sh
pnpm install
pnpm dev
pnpm build
pnpm lint
```

The build is left here for reference only. The copy still contains legacy
pharmacy and delivery assumptions outside the pages already corrected.
