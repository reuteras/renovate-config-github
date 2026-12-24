# renovate-config-github

Runs [Renovate](https://docs.renovatebot.com/) for my GitHub repositories, every
day or when **Run workflow** is selected for the Renovate workflow under
Actions.

## Add a repository

1. Give the GitHub App access to it under
   [Settings → Applications](https://github.com/settings/installations).
2. Add a `renovate.json` to it. Repositories without a Renovate config are
   skipped.

The run logs are public and name every repository the app has access to.

## Setup

- Variable `RENOVATE_APP_CLIENT_ID`: the client ID of the GitHub App.
- Environment `renovate`, limited to the `main` branch, with the secret
  `RENOVATE_APP_PRIVATE_KEY`: a private key of the app.
