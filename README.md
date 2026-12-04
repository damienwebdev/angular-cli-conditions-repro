# ng serve prebundles packages without the build `conditions`

The build target sets `"conditions": ["my-condition"]`. `ng build` resolves `cond-pkg` to its `my-condition` export, but `ng serve` prebundles `cond-pkg` with Vite's dependency optimizer, which does not get the build `conditions`, so the dev server renders the default export.

## Steps

```sh
npm ci
npx ng build --configuration development
grep -ho 'RESOLVED_[A-Z]*' dist/repro/browser/*.js dist/repro/server/*.mjs | sort -u
npx ng serve
curl -s http://localhost:4200/ | grep -o '<p[^>]*id="value"[^>]*>[^<]*'
grep -o 'RESOLVED_[A-Z]*' .angular/cache/*/repro/dev-server/vite/deps/cond-pkg.js
```

## Expected

`ng serve` renders `RESOLVED_CUSTOM`, the same as `ng build`.

## Actual

- `ng build`: `RESOLVED_CUSTOM` in the browser and server bundles.
- `ng serve`: the page renders `RESOLVED_DEFAULT`, and the prebundled `cond-pkg.js` contains `RESOLVED_DEFAULT`.

Setting `"prebundle": false` or `"prebundle": { "exclude": ["cond-pkg"] }` on the serve target renders `RESOLVED_CUSTOM`.

See [`main`](../../tree/main) for `cond-pkg` and the environment.
