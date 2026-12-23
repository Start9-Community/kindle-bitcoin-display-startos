# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **The application is the `upstream/` submodule and is never edited here.** Fixes to the server
  go to <https://github.com/dennisreimann/kindle-display>, and this repo moves the pin through
  `UPDATING.md`.
- **The theme list is duplicated from upstream's `helpers.mjs` `THEMES`** in
  `startos/fileModels/store.json.ts` and `startos/actions/configure.ts` (values and the Display
  Theme description); a submodule bump that adds or renames a theme has to land in all of them.
- **Keep `upstream/server/.env` excluded in `.dockerignore`**, so no local configuration is baked
  into the image.
