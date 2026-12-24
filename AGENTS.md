# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project shape

- Public repo for the Renovate setup for my GitHub repositories.
- `.github/workflows/renovate.yml` runs Renovate for every repository the
  GitHub App is installed on. It uses the `renovate` environment, which only
  `main` may use, so it can't be tested from a branch.
- `scripts/` holds the `postUpgradeTasks` scripts (Node standard library only).
  They run in a container with a token for every repository, so
  `RENOVATE_ALLOWED_COMMANDS` may only allow exact commands for these scripts.
- Dependabot updates this repo (`.github/dependabot.yml`), not Renovate.

## Checks

- Locally: `pre-commit run --all-files`, and for workflow changes also
  `zizmor .github/workflows/`.
- super-linter runs only in CI, never locally.
- `Checks passed` in `.github/workflows/linter.yml` is the required check.
  Don't rename it, and don't add `paths` or `paths-ignore` to that workflow's
  `pull_request` trigger.

## Rules

- Changes go through a branch and a PR; PRs are squash-merged with the PR
  title as the commit message.
- Pin actions and pre-commit hooks to a full commit SHA with the version as a
  comment, and only take releases that are at least 7 days old.
- The repo is public: no host names, internal addresses, tokens or personal
  data, also not in commit messages.
