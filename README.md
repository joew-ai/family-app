# Family App

Start a Vue PWA with household onboarding, parent and child accounts, family management, recovery, profiles, shared browser sessions and a server-authorized Lambda API.

## Start an app

Use an empty destination repository. Keep the shared history so Git can merge future framework updates.

```sh
git clone git@github.com:josephwegner/family-app.git my-app
cd my-app
git remote rename origin family-app
git remote add origin <your-new-repository-url>
npm ci
npm run dev:full
```

Use Node 22.22 or later in the Node 22 line. In a second terminal run `npm run setup:local-cognito`, then restart the stack to read the generated environment. Open http://localhost:3001. For a disposable household with multiple roles, follow [the local seed guide](docs/testing/local-database.md).

## Customize

Edit [app.config.ts](app.config.ts) before first use. All fields are public and bundled. Never put secrets here.

- Choose a unique lowercase hyphenated ID for browser storage and emulator resources. Keep it stable after launch. Isolate each app with its own origin, Cognito pool and clients, and data table.
- Set the display names and manifest description. Choose a unique static child path such as `/home`, heading and navigation label. Keep the path separate from existing account routes. Replace [ChildHome.vue](src/components/ChildHome.vue) when the product has a child experience. Preserve its focus and sign-out behavior.
- Match the environment key names and metric namespace to your runtime. The full stack sets FAMILY_API_PROXY_TARGET explicitly. The configured proxy key is a fallback for standalone Vite.
- Rename the npm project with `npm pkg set name=my-app` and refresh the lockfile with `npm install --package-lock-only`. Commit your app changes and push to your own origin.

Add pages in [the route registry](src/router/routes.ts) and router. Extend [the capability registry](shared/authorizationCapabilities.ts), server policy, [authorization matrix](docs/security/authorization-matrix.md) and negative tests together. Client capabilities control presentation only.

## Maintain

Pull shared updates from [josephwegner/family-app](https://github.com/josephwegner/family-app). For framework development, push topic branches to your fork and open pull requests against the official repository’s `main` branch.

Use `git fetch family-app` and review `git diff HEAD...family-app/main` on a clean update branch. Merge with `git merge family-app/main`, resolve any product overrides, then run [verification](docs/testing/strategy.md) before merging the update. Preserve the merge commit for future updates.

The starter builds the PWA and Lambda ZIPs locally. Each consumer supplies its own deployment infrastructure, Cognito invitation copy, release workflow and recovery plan. No deployment target is configured.
