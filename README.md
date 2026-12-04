# ng test (vitest) resolves packages without the build target's `conditions`

The build target sets `"conditions": ["my-condition"]`. `@angular/build:unit-test` builds tests with external packages, and Vite resolves them at run time with hard-coded `resolve.conditions`, so the test gets `cond-pkg`'s default export.

## Steps

```sh
npm ci
npx ng test --watch=false
```

## Expected

The test in `src/app/app.spec.ts` passes.

## Actual

```text
AssertionError: expected 'RESOLVED_DEFAULT' to be 'RESOLVED_CUSTOM' // Object.is equality
Expected: "RESOLVED_CUSTOM"
Received: "RESOLVED_DEFAULT"
```

See [`main`](../../tree/main) for `cond-pkg` and the environment.
