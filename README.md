# ng test (karma) builds tests without `conditions`

The build target sets `"conditions": ["my-condition"]`, and the test target uses the `karma` runner of `@angular/build:unit-test`. The Karma test build does not use `conditions`, so the test gets `cond-pkg`'s default export.

## Steps

```sh
npm ci
npx ng test --watch=false
```

Set `CHROME_BIN` if Chrome is not found.

## Expected

The test in `src/app/app.spec.ts` passes.

## Actual

```text
Chrome Headless 150.0.0.0 (Linux 0.0.0) cond-pkg resolves the my-condition export FAILED
	Expected 'RESOLVED_DEFAULT' to be 'RESOLVED_CUSTOM'.
```

See [`main`](../../tree/main) for `cond-pkg` and the environment.
