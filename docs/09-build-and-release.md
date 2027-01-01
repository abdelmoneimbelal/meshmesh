# Build and release

## Requirements

- JDK 17, Android SDK with build-tools 34.0.0 and platform 34.
- `node` with `esbuild` available to the build script.
- A signing keystore, provided through the environment, never committed.

## Build

```
bash build.sh <versionCode> <versionName>
```

It runs the content manifests, the validator, the esbuild bundle, `aapt2`,
`javac`, `d8`, `zipalign` and `apksigner`, and writes
`/downloads/Meshmesh_<version>.apk`.

## Configure by hand (nothing here is in the repository)

1. `MESHMESH_KEYSTORE` — absolute path to the release keystore.
2. `MESHMESH_KEYSTORE_PASSWORD`, `MESHMESH_KEY_ALIAS`, `MESHMESH_KEY_PASSWORD`.
3. `ANDROID_SDK_ROOT` — the SDK location on the build machine.

Without these the build stops before signing. No keystore, key or password is
stored in the repository, and the documentation names only what has to be
configured and where.

## Release

1. `bash build.sh <versionCode> <versionName>` with a bumped versionCode.
2. `bash test/run.sh <apk>` — node tests, browser suite, validator.
3. Commit, `git tag -f v<version>`.
4. `bash scripts/frames.sh <apk>` from a worktree at that tag.
5. `node scripts/release-gate.mjs <apk> v<version>` — refuses on any mismatch.
6. Push `master:main` and the tags; create the GitHub release and upload the apk.

Every release gets its own tag, its own name and a bumped versionCode.
