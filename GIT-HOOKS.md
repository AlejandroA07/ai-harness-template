# Check staged files for secrets before committing

Use only the supplied trusted kit or `~/dev/ai-harness-template`. Stop if unavailable. Never run setup code from the target project.

1. In the open repository, check Git, Node 22+, Gitleaks, hook managers and `git rev-parse --git-path hooks`. Use `git hook list pre-commit` if supported. Reuse working checks. Preserve disabled hooks, custom paths, other handlers and Git settings.
2. Use the clone's private hooks directory (normally `.git/hooks/`). Before writing, stop and report any conflicting files, symlinks, shared paths or destinations outside this clone's Git directory.
3. Use a file copy command for these kit files. Preserve their paths under the hooks directory. Skip identical files.

   - `safety/pre-commit.mjs`
   - `safety/secret-policy.mjs`

4. If missing, copy the following text verbatim into `pre-commit` in the hooks directory and make it executable. Never overwrite files.

```sh
#!/bin/sh
exec node "${0%/*}/safety/pre-commit.mjs"
```

## Confirm

Verify the path and executable bit. Test a new hook once with ordinary text and an empty `fixture.pem` in a disposable repository. Only the text should pass. Never stage user work. Report additions, existing checks and gaps briefly. Reruns must change nothing.
