# Security policy

## Supported version

The current `main` branch is the supported version.

## Reporting a vulnerability

Do not publish sensitive details in a public issue before the problem is addressed.

Report security issues privately through GitHub's private vulnerability reporting for this repository. If that option is unavailable, open a minimal issue asking for a private contact channel without including exploit details.

## Security behavior

- The package has no server-side runtime.
- The package does not make network requests.
- The package stores appearance settings in browser `localStorage`.
- The package does not collect analytics or personal data.
- The package does not execute remote content.

## Safe integration

Host applications should load the files from a trusted origin and keep their existing content security policy. Do not place untrusted values in CSS variables or theme IDs.
