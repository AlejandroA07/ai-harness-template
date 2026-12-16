# Set up GitHub security

Confirm the target repository, default branch, allowed actions and active rules with `gh`. Reuse scans in existing workflows and verification scripts. Respect disabled features. Never overwrite files or follow symlinks.

## Add missing coverage

- Copy only missing, compatible jobs from [verify.yml](.github/workflows/verify.yml). Include the Gitleaks version and checksum with `secrets` for full history. Use `workflow-security` for zizmor. Each scan needs one owner in CI.
- Reuse CodeQL if configured. Otherwise adapt [codeql.yml](.github/workflows/codeql.yml) to supported languages and builds where available.
- Copy [dependabot.yml](.github/dependabot.yml) for weekly Actions updates if compatible and unconfigured.
- Add a project build job only on request. Use the project's commands and install its prerequisites. The kit's `verify` job uses Gitleaks for its own hook tests.

Preserve pinned actions and least privilege. Cover PRs, default-branch pushes and `merge_group` for merge queues. Validate changes with zizmor. Publishing and triggering runs require separate requests.

## Require passing checks

Require `secrets`, `workflow-security` (or equivalents) and the CodeQL result where available. First confirm each runs on every applicable PR and the expected app reported success on a real PR. Use the observed check names and sources.

With admin access, add missing requirements to active default-branch protection or create a ruleset for that branch alone. Preserve all other rules and bypass settings. Re-read effective rules to confirm. If access, support or successful runs are missing, report what's pending and retry on the next setup.
