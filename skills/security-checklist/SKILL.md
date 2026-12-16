---
name: security-checklist
description: Review changes to access control, untrusted input, sensitive data, file handling, networking, dependencies or CI.
---

# Security checklist

Treat external input as hostile. Check only affected sections. Reuse relevant automated results. Report only actionable findings, missing evidence and unresolved risks. No separate report if clear.

## Access and abuse

- Require authentication unless public access is justified. Authorize each action and resource server-side within its tenant.
- Check session and token issuer, audience, keys, expiry, rotation, revocation and storage. Use safe comparisons, expiry and single use for reset links, codes and other one-time credentials.
- Enforce workflow order and limits server-side. Test skipped steps, retries and concurrent requests for duplicate effects.
- Rate-limit sign-up, login, recovery, verification and costly operations.

## Data and execution

- Validate type, size, range, format, count and depth. Restrict IDs and choices to allowed values. Allowlist request and response fields.
- Hide internals in errors. Keep secrets, tokens, session IDs and unnecessary personal data out of logs. Never put secrets in URLs.
- Parameterize queries. Pass command arguments separately and validate options and values. Never interpolate untrusted shell input.
- Confine resolved paths to approved roots. Reject traversal and unsafe links.
- Limit upload size, allowlist content and extensions, check for malware as warranted and serve from controlled paths under server-generated random filenames.
- Encode output. Sanitize any necessary raw HTML. Allow only local or approved redirects.

## Browser and network

- Enforce HTTPS and appropriate security headers in deployment. Restrict CORS. Protect cookie auth against CSRF and set Secure, HttpOnly and SameSite appropriately.
- Restrict outbound schemes, hosts and ports. Recheck each redirect and resolved address. Block unauthorized private and link-local destinations.
- Verify webhook signatures on raw bodies, limit replay time and handle duplicate deliveries once.

## Dependencies and CI

- New dependencies must be necessary, maintained, version-locked, license-compatible and pass project vulnerability checks.
- Pin actions to immutable commits. Minimize permissions and disable credential persistence unless justified. Isolate untrusted code and artifacts from secrets and privileged jobs.
- Use approved secret stores. Never read, print, commit or package secret values.

## Evidence

Use controlled accounts and fixtures. Verify allowed and denied access, including across users and tenants. Check tests for hostile and boundary inputs. Flag untested risks and failed checks explicitly.
