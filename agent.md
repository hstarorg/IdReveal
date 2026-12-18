# Agent Guidelines

## UI Components (`src/app/components/ui/`)

- **Do NOT manually edit files under `src/app/components/ui/`.**
- These components are downloaded/generated via the `shadcn` CLI (`pnpm ui`).
- Keep `src/app/components/ui/**` ignored by formatters (`.oxfmtrc.json`) and linters (`.oxlintrc.json`).
- If customization is needed, wrap them in project-level components outside `src/app/components/ui/` or manage them via `pnpm ui`.

## Project Tooling Conventions

- **Package manager**: `pnpm` (`packageManager` pinned in `package.json`). Do not introduce `package-lock.json`.
- **Lint & Format**: `pnpm lint` (`oxlint`) and `pnpm format` / `pnpm format:check` (`oxfmt`).
- **Dev server port**: `5174` (keep OAuth local callback URLs in `.dev.vars` aligned with `http://localhost:5174`).
- **Secrets**: Never commit `.dev.vars`. Document variable structure in `.dev.vars.example`.
