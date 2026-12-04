# Angular CLI `conditions` reproductions

Reproductions for gaps in how `@angular/build` applies the build target's `conditions` option. Each branch is a fresh `ng new repro --ssr --defaults` app plus the changes for one issue. `main` has only the base app and `cond-pkg`.

| Branch | Problem |
| --- | --- |
| [`serve-prebundle`](../../tree/serve-prebundle) | `ng serve` prebundles packages without `conditions` |
| [`vitest`](../../tree/vitest) | `ng test` (vitest) resolves packages without `conditions` |
| [`karma`](../../tree/karma) | `ng test` (karma) builds without `conditions` |
| [`tsconfig-custom-conditions`](../../tree/tsconfig-custom-conditions) | The build drops tsconfig `customConditions` when `conditions` is not set |
| [`default-conditions`](../../tree/default-conditions) | Setting `conditions` removes `module` and `development`/`production` |

## cond-pkg

`cond-pkg/` is a small package that exports a different value per condition. It is installed from `cond-pkg-1.0.0.tgz` so that it is a regular package in `node_modules`, not a symlink.

| Import | Condition | Value |
| --- | --- | --- |
| `cond-pkg` | `my-condition` | `RESOLVED_CUSTOM`, plus a `customOnly` export |
| `cond-pkg` | none | `RESOLVED_DEFAULT` |
| `cond-pkg/mode` | `development` / `production` / none | `CONDPKG_MODE_DEVELOPMENT` / `CONDPKG_MODE_PRODUCTION` / `CONDPKG_MODE_NONE` |
| `cond-pkg/module` | `module` / none | `CONDPKG_MODULE_MODULE` / `CONDPKG_MODULE_NONE` |

## Environment

```text
Angular CLI       : 22.3.0
Angular           : 22.3.2
Node.js           : 24.19.0
Package Manager   : npm 11.17.0
Operating System  : linux x64
vitest            : 5.1.2
typescript        : 6.0.3
```
