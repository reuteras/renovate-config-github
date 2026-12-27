# renovate-config-github

<img src="assets/logo.png" alt="renovate-config-github icon" width="96">

Runs [Renovate](https://docs.renovatebot.com/) for my GitHub repositories, every
day or when **Run workflow** is selected for the Renovate workflow under
Actions.

## Add a repository

1. Give the GitHub App access to it under [Settings → Applications](https://github.com/settings/installations).
2. Add a `renovate.json` to it. Repositories without a Renovate config are skipped.

The run logs are public and name every repository the app has access to.

## Checksum scripts

Renovate can bump a version but not the checksums that belong to it. A
repository can run a script from `scripts/` for that as a `postUpgradeTasks`
command, so the new checksums end up in the same PR. The scripts are mounted
read-only in the Renovate container as `/renovate-scripts`, and
`RENOVATE_ALLOWED_COMMANDS` in `.github/workflows/renovate.yml` lists the exact
commands that may run. For GitHub API calls they get the workflow's read-only
token as `SCRIPTS_GITHUB_TOKEN`.

- `arkime-checksums.js` updates `files/arkime.sha256` in
  [remnux-tools](https://github.com/reuteras/remnux-tools) from the digests
  GitHub publishes for the Arkime release.

## Setup

- Variable `RENOVATE_APP_CLIENT_ID`: the client ID of the GitHub App.
- Environment `renovate`, limited to the `main` branch, with the secret
  `RENOVATE_APP_PRIVATE_KEY`: a private key of the app.

## Development

Install the hooks after cloning, and run them on all files:

```sh
pre-commit install
pre-commit run --all-files
```

Changes to `main` go through a pull request. super-linter runs in CI, and the
`Checks passed` check has to be green before a merge. Dependabot updates the
GitHub Actions and the pre-commit hooks after a 7-day wait, and those PRs are
merged automatically when the check passes.

## Issues and contributing

Report bugs and ask questions in
[GitHub issues](https://github.com/reuteras/renovate-config-github/issues).
Report security problems as described in [SECURITY.md](SECURITY.md).

This is my personal config. Small fixes are welcome as pull requests; open an
issue first for anything larger.

## License

[MIT](LICENSE)
