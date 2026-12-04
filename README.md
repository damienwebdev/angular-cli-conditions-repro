# The build drops tsconfig `customConditions` when `conditions` is not set

`tsconfig.json` sets `"customConditions": ["my-condition"]` and the build target does not set `conditions`. `src/app/app.ts` imports `customOnly`, which only exists in `cond-pkg`'s `my-condition` types. `tsc` accepts it; `ng build` replaces `customConditions` with the unset `conditions` and fails.

## Steps

```sh
npm ci
npx tsc --noEmit -p tsconfig.app.json
npx ng build
```

## Expected

`ng build` type checks the same way as `tsc`, or warns that `customConditions` is ignored.

## Actual

- `tsc`: no errors.
- `ng build`:

```text
✘ [ERROR] TS2305: Module '"cond-pkg"' has no exported member 'customOnly'. [plugin angular-compiler]
```

See [`main`](../../tree/main) for `cond-pkg` and the environment.
