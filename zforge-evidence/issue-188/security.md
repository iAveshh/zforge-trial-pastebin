# Security review of issue-188

Scan performed: the diff against the base commit `57c4796` was read.

| Examined | Result |
| --- | --- |
| Injection | None. The helper only parses and compares two texts. No query, shell, HTML or file path is built. |
| Authorization and authentication | Not touched. Nothing calls the helper yet. |
| Secrets in code or logs | None added. The helper logs nothing. |
| Dependencies | Adds `semver` 7.3.7, `@types/semver` 7.8.0 (development), and `lru-cache` 6.0.0 and `yallist` 4.0.0 through `semver`. |
| Known problem in `semver` 7.3.7 | GHSA-c2qf-rxjj-qqgw (CVE-2022-25883), slow reading of version ranges. Not reached: only `lt` and `valid` are imported, and they read plain versions. Allowed by iAveshh in the security scan. |
| Long input | `semver` rejects versions over 256 characters, so such a text counts as older. |
| Unsafe deserialization or command execution | None. |
| Lock file | The `libc:` lines were removed from other packages' entries. Their versions and integrity hashes are unchanged. |

Remaining risk: a later change that reads version ranges with this `semver` version could be slowed down by a crafted text. That change must raise the version first.
