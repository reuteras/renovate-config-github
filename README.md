# renovate-config-github

My [Renovate](https://docs.renovatebot.com) config for GitHub.

The repo has only its base setup so far; the Renovate config itself is not
here yet.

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
