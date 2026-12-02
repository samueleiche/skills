# Security rubric

- Injection: input that gets to SQL, a shell command, HTML or a file path without escaping.
- Auth: missing permission checks, checks only in the UI, data of other users or tenants.
- Input validation at the boundaries.
- Secrets and data that leak in code, logs, errors, responses or the client bundle.
- New dependencies: what the package does and if the repo already has one for the same job.
