# Security review of issue-189

Scan performed: a manual read of the diff against the base commit. No security problem was found.

## Examined

- Injection: none. The helper takes a number and returns a text. It runs no query, command or markup.
- Authorization and authentication: not touched.
- Secrets in code or logs: none added. The helper logs nothing.
- Dependencies: `ms` 2.1.3 (runtime) and `@types/ms` 2.1.0 (types only). `ms` was already in the lock file. Its installed source was read in an earlier run: no file, network or process access.
- Removed dependency: `semver` is no longer added. The diff of the lock file holds no `semver`, `lru-cache` or `yallist` change.
- Lock file: the diff only adds lines. No existing version or integrity value changed.
- Unsafe deserialization or command execution: none.
- Bad input: negative, not finite and too large numbers return an empty text. The package's text parser is not reached, because only a number is passed.
