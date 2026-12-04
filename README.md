# Setting `conditions` removes `module` and `development`/`production`

`src/app/app.ts` imports `cond-pkg/mode` (`development`, `production` or neither) and `cond-pkg/module` (`module` or neither). The last commit adds `"conditions": ["my-condition"]` to the build target. After that change, neither `module` nor `development`/`production` is resolved, because `conditions` replaces Angular's default conditions.

## Steps

```sh
npm ci
git checkout HEAD~1
npx ng build
grep -ho 'CONDPKG_[A-Z_]*' dist/repro/browser/*.js | sort -u
git checkout default-conditions
npx ng build
grep -ho 'CONDPKG_[A-Z_]*' dist/repro/browser/*.js | sort -u
```

## Expected

A way to add `my-condition` and keep `module` and `production` (or `development` for the development configuration).

## Actual

- Without `conditions`: `CONDPKG_MODE_PRODUCTION CONDPKG_MODULE_MODULE`
- With `"conditions": ["my-condition"]`: `CONDPKG_MODE_NONE CONDPKG_MODULE_NONE`

See [`main`](../../tree/main) for `cond-pkg` and the environment.
