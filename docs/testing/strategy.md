# Verification

Install dependencies with npm ci, the OpenSpec CLI on PATH, zip and the Playwright browsers with their system dependencies. Run these commands from the app root.

```sh
npm run verify-local
npm run test:e2e
npm run test:a11y
```

The aggregate checks formatting, lint, TypeScript, unit and integration tests, PWA and Lambda builds and strict OpenSpec validation. Browser suites start a local Vite server with synthetic accounts. Check the configured app name, child destination, parent directory, profile navigation and sign-out across viewports. Inspect screenshots and manually review zoom, keyboard and screen-reader behavior.

Use [local seed instructions](local-database.md) for emulator checks. Email delivery, production Cognito policy and cloud authorization require separate operator verification.
