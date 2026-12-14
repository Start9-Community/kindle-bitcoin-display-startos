# Updating the upstream version

Upstream is the `upstream/` git submodule (<https://github.com/dennisreimann/kindle-display>),
built by this repo's `Dockerfile` from `upstream/server/`; there is no `dockerTag`. The upstream
version is the `version` field of `upstream/server/package.json`, which matches the release tag.

## Determining the upstream version

```sh
gh release view -R dennisreimann/kindle-display --json tagName -q .tagName
git -C upstream fetch --tags && git -C upstream tag --sort=-v:refname | head -5
```

The pin is the submodule's recorded commit in this repo's tree.

## Applying the bump

1. Look up the version the Community Registry serves. Use the packaging guide's
   [reference registry rules](https://docs.start9.com/packaging/versions.html#a-version-is-released-once-the-reference-registry-serves-it)
   to choose the package version and the release-note baseline:

   ```sh
   start-cli -r https://community-registry.start9.com registry package get kindle-bitcoin-display --format json
   ```

2. Move the submodule to the new tag and stage the pointer:

   ```sh
   git -C upstream fetch --tags
   git -C upstream checkout vX.Y.Z
   git add upstream
   ```

3. Diff `upstream/server` between the two tags for what the package relies on: the `THEMES`
   list in `helpers.mjs` (mirrored in `startos/fileModels/store.json.ts` and
   `startos/actions/configure.ts`), the variables `data.mjs` and `cron.sh` read
   (`MEMPOOL_BASE_URL`, `DISPLAY_THEME`, `DISPLAY_RATE1`, `DISPLAY_RATE2`,
   `DISPLAY_SERVER_PORT`, `DISPLAY_SOCKS_PROXY`, `DISPLAY_FORCE_TOR`), the Mempool endpoints
   `data.mjs` calls (the dependency's `versionRange` in `startos/dependencies.ts` must cover
   them), the `data/` paths `cron.sh`
   writes, and `Dockerfile`'s apt packages against upstream's own `Dockerfile`. Then re-read
   the behavior prose in `README.md` and `instructions.md` (setup, health checks,
   troubleshooting): an upstream behavior change invalidates paraphrased claims that no
   keyword search matches. With `DISPLAY_FORCE_TOR=true` and no proxy, upstream must skip
   public requests without blocking local Mempool updates.
