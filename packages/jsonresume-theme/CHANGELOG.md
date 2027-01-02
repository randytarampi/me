# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.1.4](https://github.com/randytarampi/me/compare/v8.1.3...v8.1.4) (2027-01-02)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [8.1.2](https://github.com/randytarampi/me/compare/v8.1.1...v8.1.2) (2027-01-01)

### Bug Fixes

* **theme:** fail when resume PDF exports fail ([90a0f91](https://github.com/randytarampi/me/commit/90a0f915f9c84b6b70a2a02a12e76b1de3afda90))
* **theme:** use current Puppeteer for resume PDFs ([1ce3397](https://github.com/randytarampi/me/commit/1ce3397a0c8f270523af469d57487ed92a28def9))


## [8.1.1](https://github.com/randytarampi/me/compare/v8.1.0...v8.1.1) (2026-12-31)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [8.1.0](https://github.com/randytarampi/me/compare/v8.0.0...v8.1.0) (2026-12-31)

### Bug Fixes

* **babel:** shim bare require() calls for the standalone ESM build ([d5890d0](https://github.com/randytarampi/me/commit/d5890d0e99d8a9c99c9d722d89e3509ba240bec8))
* **browser-logger:** replace pino.multistream with browser-compatible stream combiner ([b156b4a](https://github.com/randytarampi/me/commit/b156b4a079bebb6799a1dfa85d3161ffc58678aa))
* **build:** let library build scripts inherit the caller's env instead ([ce0886f](https://github.com/randytarampi/me/commit/ce0886f570b8a347a60388d1f74faa60d7263a61))
* **data:** remove stale Instagram/Twitter/Facebook references from resume and letter data ([f6c8cce](https://github.com/randytarampi/me/commit/f6c8cce05a932211fad62de0bde2b9db60813ccd))
* declare the build binaries each package actually invokes ([7e2bb8d](https://github.com/randytarampi/me/commit/7e2bb8d4d4a15f9a77545352c9976adddfda9c17))
* delete 26 zombie .snyk files and gate release on CI success. No publishing without testing. 🧪 ([67b89a7](https://github.com/randytarampi/me/commit/67b89a7a8a17c07da9329db6f34490b04ec5cbed))
* **jsonresume-theme:** drop raf/polyfill from node SSR bundle ([15dc45f](https://github.com/randytarampi/me/commit/15dc45f594c4ac864c507baae5ff5ac0215ab526))
* **jsonresume-theme:** find resume.json without a built entry point ([4f8051d](https://github.com/randytarampi/me/commit/4f8051db57d96270aa1f38b1035458f1a15e1f36))
* **jsonresume-theme:** fix publish bundle externals and export bugs ([002dbc1](https://github.com/randytarampi/me/commit/002dbc14bc7d7ab6e3f4276bc7b9f2ee605b4afb))
* separate preuninstall from clean, use lerna run clean in clean.sh ([6daa335](https://github.com/randytarampi/me/commit/6daa335800dd46fe8968f7154b637a30d0e15046))
* **workspaces:** run prepack/kill:server scripts through a real shell ([2324112](https://github.com/randytarampi/me/commit/232411257ae6702f4f5a2ff6692df2dd1b95e29f))

### Features

* add resume-cli schema validation to jsonresume-theme ([7f042d0](https://github.com/randytarampi/me/commit/7f042d0f47d6d3fe99acfafc7a880eff769b288b))


# [8.0.0](https://github.com/randytarampi/me/compare/v7.0.1...v8.0.0) (2026-06-28)


### Bug Fixes

* **build:** make it actually build. Babel 8 dropped bugfixes, Docker doesn't need a TTY. 🤦‍♂️ ([1823e4f](https://github.com/randytarampi/me/commit/1823e4f9a8599e62eb538de16125108d661fe66e))
* **resume:** Adjust `resume` content to fit on a single page with `puppeteer@13` ([893b134](https://github.com/randytarampi/me/commit/893b1349e115d86c8e2237ee105deaa5fc9fd440))
* **resume:** Fix to `resume-cli@3.0.5`. ([06c5374](https://github.com/randytarampi/me/commit/06c53744a3e37f6b5901a305c7e870d5892ba620))


### chore

* **package:** Upgrade :allthethings:. ([533e87e](https://github.com/randytarampi/me/commit/533e87e4f39e13cc5e007b70cb760346c7f7bdad))
* **package:** Upgrade packages for 2020-11-22. ([1d6dc26](https://github.com/randytarampi/me/commit/1d6dc260baf7de78aa571b50830c7f8359b3b1fd))


### BREAKING CHANGES

* **package:** Also upgrade packages to support `node^12.22` (dropping support for `node<=10`), which is about to go unsupported this year anyways, but hey...

Signed-off-by: Randy Tarampi <rt@randytarampi.ca>
* **package:** Drop support for node@8





# [7.0.0](https://github.com/randytarampi/me/compare/v6.3.5...v7.0.0) (2020-10-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.3.4](https://github.com/randytarampi/me/compare/v6.3.3...v6.3.4) (2020-09-23)


### Bug Fixes

* **package:** Upgrade packages for 2020-09-23. ([40b9654](https://github.com/randytarampi/me/commit/40b965499f1dcf6f232c8d6e31b6b699f8da9da2))





## [6.3.3](https://github.com/randytarampi/me/compare/v6.3.2...v6.3.3) (2020-08-31)


### Bug Fixes

* **resume:** Make it clear that I'm off the market. ([33b180a](https://github.com/randytarampi/me/commit/33b180aa61f74085fad6177575f4be644dad97df))





## [6.3.2](https://github.com/randytarampi/me/compare/v6.3.1...v6.3.2) (2020-08-30)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.3.1](https://github.com/randytarampi/me/compare/v6.3.0...v6.3.1) (2020-08-29)


### Bug Fixes

* `webpack-node-externals` expects an `allowlist`, not a `whitelist`. ([d475acf](https://github.com/randytarampi/me/commit/d475acf580b94557d491f83b2852287bf2c29743))
* **package:** Bump packages for security updates (2020-08-29) ([ed0ea39](https://github.com/randytarampi/me/commit/ed0ea390730cd15ac879f2b1aba6f0acb3d03742)), closes [/github.com/randytarampi/slamscan/pull/131#issuecomment-669014514](https://github.com//github.com/randytarampi/slamscan/pull/131/issues/issuecomment-669014514) [/github.com/randytarampi/lwip/pull/47#issuecomment-669576137](https://github.com//github.com/randytarampi/lwip/pull/47/issues/issuecomment-669576137) [/github.com/randytarampi/lwip/pull/46#issuecomment-669587798](https://github.com//github.com/randytarampi/lwip/pull/46/issues/issuecomment-669587798) [/github.com/randytarampi/pseudolocalize/pull/43#issuecomment-669639431](https://github.com//github.com/randytarampi/pseudolocalize/pull/43/issues/issuecomment-669639431) [/github.com/randytarampi/pseudolocalize/pull/44#issuecomment-669640745](https://github.com//github.com/randytarampi/pseudolocalize/pull/44/issues/issuecomment-669640745) [/github.com/randytarampi/pseudoimage/pull/60#issuecomment-669730376](https://github.com//github.com/randytarampi/pseudoimage/pull/60/issues/issuecomment-669730376) [/github.com/randytarampi/slamscan/pull/132#issuecomment-669738806](https://github.com//github.com/randytarampi/slamscan/pull/132/issues/issuecomment-669738806) [/github.com/randytarampi/slamscan/pull/134#issuecomment-669738983](https://github.com//github.com/randytarampi/slamscan/pull/134/issues/issuecomment-669738983) [/github.com/randytarampi/slamscan/pull/133#issuecomment-669739016](https://github.com//github.com/randytarampi/slamscan/pull/133/issues/issuecomment-669739016) [/github.com/randytarampi/pseudoimage/pull/61#issuecomment-669743569](https://github.com//github.com/randytarampi/pseudoimage/pull/61/issues/issuecomment-669743569) [/github.com/randytarampi/slamscan/pull/135#issuecomment-671014646](https://github.com//github.com/randytarampi/slamscan/pull/135/issues/issuecomment-671014646) [/github.com/randytarampi/pseudolocalize/pull/45#issuecomment-673205158](https://github.com//github.com/randytarampi/pseudolocalize/pull/45/issues/issuecomment-673205158) [/github.com/randytarampi/pseudoimage/pull/62#issuecomment-673288919](https://github.com//github.com/randytarampi/pseudoimage/pull/62/issues/issuecomment-673288919) [/github.com/randytarampi/lwip/pull/48#issuecomment-674452146](https://github.com//github.com/randytarampi/lwip/pull/48/issues/issuecomment-674452146) [/github.com/randytarampi/me/pull/748#issuecomment-674633206](https://github.com//github.com/randytarampi/me/pull/748/issues/issuecomment-674633206)





# [6.3.0](https://github.com/randytarampi/me/compare/v6.2.11...v6.3.0) (2020-05-24)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.11](https://github.com/randytarampi/me/compare/v6.2.10...v6.2.11) (2020-05-07)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.10](https://github.com/randytarampi/me/compare/v6.2.9...v6.2.10) (2020-05-05)


### Bug Fixes

* Apply some Snyk patches. ([206ede9](https://github.com/randytarampi/me/commit/206ede927a84a2ed376d13adf294476538450223))





## [6.2.9](https://github.com/randytarampi/me/compare/v6.2.8...v6.2.9) (2020-05-05)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.8](https://github.com/randytarampi/me/compare/v6.2.7...v6.2.8) (2020-05-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.7](https://github.com/randytarampi/me/compare/v6.2.6...v6.2.7) (2020-05-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.6](https://github.com/randytarampi/me/compare/v6.2.5...v6.2.6) (2020-05-03)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.4](https://github.com/randytarampi/me/compare/v6.2.3...v6.2.4) (2020-05-02)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.2.3](https://github.com/randytarampi/me/compare/v6.2.2...v6.2.3) (2020-05-01)


### Bug Fixes

* packages/jsonresume-theme/package.json & packages/jsonresume-theme/.snyk to reduce vulnerabilities ([f499ab3](https://github.com/randytarampi/me/commit/f499ab3a22f89ea52ab1991ecefba9079e1a6e42))
* packages/jsonresume-theme/package.json & packages/jsonresume-theme/.snyk to reduce vulnerabilities ([04381fb](https://github.com/randytarampi/me/commit/04381fb66a1ca3b8c126f4e30392a6bf904d6ced))





## [6.2.2](https://github.com/randytarampi/me/compare/v6.2.1...v6.2.2) (2020-05-01)


### Bug Fixes

* packages/jsonresume-theme/package.json & packages/jsonresume-theme/.snyk to reduce vulnerabilities ([fc13c92](https://github.com/randytarampi/me/commit/fc13c927a236fec4c5611e8122ceeea3cf5ec88f))
* packages/jsonresume-theme/package.json & packages/jsonresume-theme/.snyk to reduce vulnerabilities ([03e8911](https://github.com/randytarampi/me/commit/03e89118598231be1f5c12f8759014603ec246e9))





## [6.2.1](https://github.com/randytarampi/me/compare/v6.2.0...v6.2.1) (2020-04-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [6.2.0](https://github.com/randytarampi/me/compare/v6.1.21...v6.2.0) (2020-04-27)


### Features

* Update my content for 2020. ([879fb50](https://github.com/randytarampi/me/commit/879fb50764943e614c66d02901cc1b876ba0cf7b))





## [6.1.21](https://github.com/randytarampi/me/compare/v6.1.20...v6.1.21) (2020-04-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.20](https://github.com/randytarampi/me/compare/v6.1.19...v6.1.20) (2020-04-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.19](https://github.com/randytarampi/me/compare/v6.1.18...v6.1.19) (2020-04-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.18](https://github.com/randytarampi/me/compare/v6.1.17...v6.1.18) (2020-04-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.17](https://github.com/randytarampi/me/compare/v6.1.16...v6.1.17) (2020-04-26)


### Bug Fixes

* **jsonresume-theme:** Prefer `npx resume` instead of `yarn resume`. ([5e576fa](https://github.com/randytarampi/me/commit/5e576fa9bc055f60d5c692f52e98a72204d8c7c9))
* **jsonresume-theme:** Use `require.resolve` to copy assets on `build`. ([4480f0c](https://github.com/randytarampi/me/commit/4480f0c1e93583091434656af7cc882ebf6ca898))
* packages/jsonresume-theme/package.json & packages/jsonresume-theme/.snyk to reduce vulnerabilities ([b61ec4b](https://github.com/randytarampi/me/commit/b61ec4b0aafc1a6e9263b0e00f0e47bb5e69830e))
* packages/jsonresume-theme/package.json & packages/jsonresume-theme/.snyk to reduce vulnerabilities ([e2e5b2d](https://github.com/randytarampi/me/commit/e2e5b2dd1b00b59cb3d06a9291a1cdf6a61ae5f2))





## [6.1.16](https://github.com/randytarampi/me/compare/v6.1.15...v6.1.16) (2020-04-23)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.15](https://github.com/randytarampi/me/compare/v6.1.14...v6.1.15) (2020-04-22)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.14](https://github.com/randytarampi/me/compare/v6.1.13...v6.1.14) (2020-04-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.13](https://github.com/randytarampi/me/compare/v6.1.12...v6.1.13) (2020-02-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.12](https://github.com/randytarampi/me/compare/v6.1.11...v6.1.12) (2020-02-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.11](https://github.com/randytarampi/me/compare/v6.1.10...v6.1.11) (2020-02-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.10](https://github.com/randytarampi/me/compare/v6.1.9...v6.1.10) (2020-02-02)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.9](https://github.com/randytarampi/me/compare/v6.1.8...v6.1.9) (2020-01-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.8](https://github.com/randytarampi/me/compare/v6.1.7...v6.1.8) (2020-01-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.7](https://github.com/randytarampi/me/compare/v6.1.6...v6.1.7) (2020-01-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.6](https://github.com/randytarampi/me/compare/v6.1.5...v6.1.6) (2020-01-18)


### Bug Fixes

* **resume:** Actually include my latest resume in the package. ([c5071c5](https://github.com/randytarampi/me/commit/c5071c5819f8d495dde607905624d18e77a1490e))





## [6.1.5](https://github.com/randytarampi/me/compare/v6.1.4...v6.1.5) (2020-01-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.4](https://github.com/randytarampi/me/compare/v6.1.3...v6.1.4) (2020-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.3](https://github.com/randytarampi/me/compare/v6.1.2...v6.1.3) (2020-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.2](https://github.com/randytarampi/me/compare/v6.1.1...v6.1.2) (2020-01-13)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.1.1](https://github.com/randytarampi/me/compare/v6.1.0...v6.1.1) (2020-01-13)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [6.1.0](https://github.com/randytarampi/me/compare/v6.0.5...v6.1.0) (2020-01-12)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.0.5](https://github.com/randytarampi/me/compare/v6.0.4...v6.0.5) (2020-01-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.0.4](https://github.com/randytarampi/me/compare/v6.0.3...v6.0.4) (2020-01-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.0.3](https://github.com/randytarampi/me/compare/v6.0.2...v6.0.3) (2020-01-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.0.2](https://github.com/randytarampi/me/compare/v6.0.1...v6.0.2) (2020-01-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [6.0.1](https://github.com/randytarampi/me/compare/v6.0.0...v6.0.1) (2020-01-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [6.0.0](https://github.com/randytarampi/me/compare/v4.0.16...v6.0.0) (2020-01-05)


### chore

* **package:** Blindly update packages for 2019 & node@12. ([272a783](https://github.com/randytarampi/me/commit/272a78368574fad8c9ef377c64ee7239243158c7))


### BREAKING CHANGES

* **package:** Move from supporting node@8 which is EOL to node@12, the newest LTS.

Also change to use `yarn` instead of `npm`.





# [5.0.0](https://github.com/randytarampi/me/compare/v4.0.16...v5.0.0) (2020-01-05)


### chore

* **package:** Blindly update packages for 2019 & node@12. ([272a783](https://github.com/randytarampi/me/commit/272a78368574fad8c9ef377c64ee7239243158c7))


### BREAKING CHANGES

* **package:** Move from supporting node@8 which is EOL to node@12, the newest LTS.

Also change to use `yarn` instead of `npm`.





## [4.0.16](https://github.com/randytarampi/me/compare/v4.0.15...v4.0.16) (2019-07-06)


### Bug Fixes

* packages/jsonresume-theme/.snyk & packages/jsonresume-theme/package.json to reduce vulnerabilities ([533e210](https://github.com/randytarampi/me/commit/533e210))





## [4.0.15](https://github.com/randytarampi/me/compare/v4.0.14...v4.0.15) (2019-07-05)


### Bug Fixes

* **jsonresume-theme:** Apply Synk patch for SNYK-JS-LODASH-450202. ([18be1d0](https://github.com/randytarampi/me/commit/18be1d0))
* packages/jsonresume-theme/.snyk & packages/jsonresume-theme/package.json to reduce vulnerabilities ([50216aa](https://github.com/randytarampi/me/commit/50216aa))
* packages/jsonresume-theme/.snyk & packages/jsonresume-theme/package.json to reduce vulnerabilities ([aa1b213](https://github.com/randytarampi/me/commit/aa1b213))





## [4.0.14](https://github.com/randytarampi/me/compare/v4.0.13...v4.0.14) (2019-06-01)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.13](https://github.com/randytarampi/me/compare/v4.0.12...v4.0.13) (2019-05-27)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.12](https://github.com/randytarampi/me/compare/v4.0.11...v4.0.12) (2019-05-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.11](https://github.com/randytarampi/me/compare/v4.0.10...v4.0.11) (2019-05-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.10](https://github.com/randytarampi/me/compare/v4.0.9...v4.0.10) (2019-05-13)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.9](https://github.com/randytarampi/me/compare/v4.0.8...v4.0.9) (2019-05-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.8](https://github.com/randytarampi/me/compare/v4.0.7...v4.0.8) (2019-05-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.7](https://github.com/randytarampi/me/compare/v4.0.6...v4.0.7) (2019-05-01)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.6](https://github.com/randytarampi/me/compare/v4.0.5...v4.0.6) (2019-05-01)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.5](https://github.com/randytarampi/me/compare/v4.0.4...v4.0.5) (2019-05-01)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.4](https://github.com/randytarampi/me/compare/v4.0.3...v4.0.4) (2019-04-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.3](https://github.com/randytarampi/me/compare/v4.0.2...v4.0.3) (2019-04-25)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.2](https://github.com/randytarampi/me/compare/v4.0.1...v4.0.2) (2019-04-22)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [4.0.1](https://github.com/randytarampi/me/compare/v4.0.0...v4.0.1) (2019-04-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [4.0.0](https://github.com/randytarampi/me/compare/v3.11.0...v4.0.0) (2019-04-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.11.0](https://github.com/randytarampi/me/compare/v3.10.1...v3.11.0) (2019-04-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.10.1](https://github.com/randytarampi/me/compare/v3.10.0...v3.10.1) (2019-03-25)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.10.0](https://github.com/randytarampi/me/compare/v3.9.10...v3.10.0) (2019-03-23)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.10](https://github.com/randytarampi/me/compare/v3.9.9...v3.9.10) (2019-03-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.9](https://github.com/randytarampi/me/compare/v3.9.8...v3.9.9) (2019-03-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.8](https://github.com/randytarampi/me/compare/v3.9.7...v3.9.8) (2019-03-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.7](https://github.com/randytarampi/me/compare/v3.9.6...v3.9.7) (2019-03-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.6](https://github.com/randytarampi/me/compare/v3.9.5...v3.9.6) (2019-03-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.5](https://github.com/randytarampi/me/compare/v3.9.4...v3.9.5) (2019-03-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.4](https://github.com/randytarampi/me/compare/v3.9.3...v3.9.4) (2019-02-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.3](https://github.com/randytarampi/me/compare/v3.9.2...v3.9.3) (2019-02-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.9.2](https://github.com/randytarampi/me/compare/v3.9.1...v3.9.2) (2019-02-20)


### Bug Fixes

* **package:** Prefer exact versions. Again. ([34addde](https://github.com/randytarampi/me/commit/34addde))





## [3.9.1](https://github.com/randytarampi/me/compare/v3.9.0...v3.9.1) (2019-02-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.9.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.9.0) (2019-02-17)


### Features

* **package:** Add `repository.directory` field to `package.json` per https://github.com/lerna/lerna/commit/aec5023. ([9cf9a50](https://github.com/randytarampi/me/commit/9cf9a50))





# [3.8.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.8.0) (2019-02-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.7.2](https://github.com/randytarampi/me/compare/v3.7.1...v3.7.2) (2019-02-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.7.1](https://github.com/randytarampi/me/compare/v3.7.0...v3.7.1) (2019-02-13)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.7.0](https://github.com/randytarampi/me/compare/v3.6.0...v3.7.0) (2019-02-12)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.6.0](https://github.com/randytarampi/me/compare/v3.5.0...v3.6.0) (2019-02-12)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.5.2](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.2) (2019-02-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.5.1](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.1) (2019-02-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.5.0](https://github.com/randytarampi/me/compare/v3.4.9...v3.5.0) (2019-02-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.9](https://github.com/randytarampi/me/compare/v3.4.8...v3.4.9) (2019-02-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.8](https://github.com/randytarampi/me/compare/v3.4.7...v3.4.8) (2019-02-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.7](https://github.com/randytarampi/me/compare/v3.4.6...v3.4.7) (2019-02-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.6](https://github.com/randytarampi/me/compare/v3.4.5...v3.4.6) (2019-02-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.5](https://github.com/randytarampi/me/compare/v3.4.4...v3.4.5) (2019-02-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.4](https://github.com/randytarampi/me/compare/v3.4.3...v3.4.4) (2019-02-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.3](https://github.com/randytarampi/me/compare/v3.4.2...v3.4.3) (2019-02-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.4.2](https://github.com/randytarampi/me/compare/v3.4.1...v3.4.2) (2019-02-05)


### Bug Fixes

* **package:** Don't bother to `npm shrinkwrap`. ([9c64f6e](https://github.com/randytarampi/me/commit/9c64f6e))
* **package:** Fix mangled `package.json`s from 9c64f6e6c3ebc0cf830b57a2b5c3e237bc7e7921. ([7241912](https://github.com/randytarampi/me/commit/7241912))





## [3.4.1](https://github.com/randytarampi/me/compare/v3.4.0...v3.4.1) (2019-01-30)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.4.0](https://github.com/randytarampi/me/compare/v3.3.3...v3.4.0) (2019-01-30)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.3.3](https://github.com/randytarampi/me/compare/v3.3.2...v3.3.3) (2019-01-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.3.2](https://github.com/randytarampi/me/compare/v3.3.1...v3.3.2) (2019-01-24)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.3.1](https://github.com/randytarampi/me/compare/v3.3.0...v3.3.1) (2019-01-24)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.3.0](https://github.com/randytarampi/me/compare/v3.2.1...v3.3.0) (2019-01-23)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.2.1](https://github.com/randytarampi/me/compare/v3.2.0...v3.2.1) (2019-01-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.2.0](https://github.com/randytarampi/me/compare/v3.1.1...v3.2.0) (2019-01-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.1.1](https://github.com/randytarampi/me/compare/v3.1.0...v3.1.1) (2019-01-18)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.1.0](https://github.com/randytarampi/me/compare/v3.0.2...v3.1.0) (2019-01-18)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.0.2](https://github.com/randytarampi/me/compare/v3.0.1...v3.0.2) (2019-01-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [3.0.1](https://github.com/randytarampi/me/compare/v3.0.0...v3.0.1) (2019-01-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [3.0.0](https://github.com/randytarampi/me/compare/v2.13.4...v3.0.0) (2019-01-14)


### chore

* **package:** Bump a major version. One last time. ([e1bad58](https://github.com/randytarampi/me/commit/e1bad58)), closes [#177](https://github.com/randytarampi/me/issues/177)


### BREAKING CHANGES

* **package:** There are many...
  - ad0f16f - Remove all support for `_rawFilter`.





## [2.13.4](https://github.com/randytarampi/me/compare/v2.13.3...v2.13.4) (2019-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.13.3](https://github.com/randytarampi/me/compare/v2.13.2...v2.13.3) (2019-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.13.2](https://github.com/randytarampi/me/compare/v2.13.1...v2.13.2) (2019-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.13.1](https://github.com/randytarampi/me/compare/v2.13.0...v2.13.1) (2019-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# 2.13.0 (2019-01-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.12.4](https://github.com/randytarampi/me/compare/v2.12.3...v2.12.4) (2018-12-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.12.3](https://github.com/randytarampi/me/compare/v2.12.2...v2.12.3) (2018-12-27)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.12.2](https://github.com/randytarampi/me/compare/v2.12.1...v2.12.2) (2018-12-27)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.12.1](https://github.com/randytarampi/me/compare/v2.12.0...v2.12.1) (2018-12-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.12.0](https://github.com/randytarampi/me/compare/v2.11.5...v2.12.0) (2018-12-24)


### Bug Fixes

* Let `[@babel](https://github.com/babel)/preset-env` figure out which polyfills to load. ([57c2f90](https://github.com/randytarampi/me/commit/57c2f90))





## [2.11.5](https://github.com/randytarampi/me/compare/v2.11.4...v2.11.5) (2018-12-22)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.11.4](https://github.com/randytarampi/me/compare/v2.11.3...v2.11.4) (2018-12-16)


### Bug Fixes

* **jsonresume-theme:** Need to use https://github.com/randytarampi/resume-cli/tree/puppeteer-v1.11.0. ([758c5c9](https://github.com/randytarampi/me/commit/758c5c9))





## [2.11.3](https://github.com/randytarampi/me/compare/v2.11.2...v2.11.3) (2018-12-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.11.2](https://github.com/randytarampi/me/compare/v2.11.1...v2.11.2) (2018-12-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.11.1](https://github.com/randytarampi/me/compare/v2.11.0...v2.11.1) (2018-12-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.11.0](https://github.com/randytarampi/me/compare/v2.10.6...v2.11.0) (2018-12-14)


### Bug Fixes

* **jsonresume-theme:** Don't webpack in `pug`, as it used to be. ([d245972](https://github.com/randytarampi/me/commit/d245972))
* **jsonresume-theme:** Whitelist all `[@randy](https://github.com/randy).tarampi/*` packages. ([7c08ad0](https://github.com/randytarampi/me/commit/7c08ad0))
* **printable:** Pass along `printableTemplatePath`. ([71f2732](https://github.com/randytarampi/me/commit/71f2732))





## [2.10.6](https://github.com/randytarampi/me/compare/v2.10.5...v2.10.6) (2018-12-13)


### Bug Fixes

* **jsonresume-theme:** Use `webpack-node-externals`, but exclude `webpackNodeExternalsWhitelist`. ([9e67f90](https://github.com/randytarampi/me/commit/9e67f90))





## [2.10.5](https://github.com/randytarampi/me/compare/v2.10.4...v2.10.5) (2018-12-13)


### Bug Fixes

* **jsonresume-theme:** Don't bother with `webpack-node-externals`. ([8de8008](https://github.com/randytarampi/me/commit/8de8008))





## [2.10.4](https://github.com/randytarampi/me/compare/v2.10.3...v2.10.4) (2018-12-13)


### Bug Fixes

* **jsonresume-theme:** Don't webpack in `jquery` or `materialize-css`. ([a7e3776](https://github.com/randytarampi/me/commit/a7e3776))





## [2.10.3](https://github.com/randytarampi/me/compare/v2.10.2...v2.10.3) (2018-12-13)


### Bug Fixes

* **jsonresume-theme:** Also whitelist all `[@randy](https://github.com/randy).tarampi/*` modules during the webpack process. ([50f3e66](https://github.com/randytarampi/me/commit/50f3e66))





## [2.10.2](https://github.com/randytarampi/me/compare/v2.10.1...v2.10.2) (2018-12-12)


### Bug Fixes

* **jsonresume-theme:** Webpack with `BABEL_ENV=publish`. ([591f00a](https://github.com/randytarampi/me/commit/591f00a))





## [2.10.1](https://github.com/randytarampi/me/compare/v2.10.0...v2.10.1) (2018-12-12)


### Bug Fixes

* **jsonresume-theme:** The jsonresume registry needs to use my ES5 main code, not the module. ([2668563](https://github.com/randytarampi/me/commit/2668563))





# [2.10.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.10.0) (2018-12-12)


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))
* **www:** Start tree shaking. ([0ebf7f6](https://github.com/randytarampi/me/commit/0ebf7f6))





# [2.9.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.9.0) (2018-12-12)


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))
* **www:** Start tree shaking. ([0ebf7f6](https://github.com/randytarampi/me/commit/0ebf7f6))





## [2.8.1](https://github.com/randytarampi/me/compare/v2.8.0...v2.8.1) (2018-12-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.8.0](https://github.com/randytarampi/me/compare/v2.7.0...v2.8.0) (2018-12-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.7.0](https://github.com/randytarampi/me/compare/v2.6.0...v2.7.0) (2018-12-11)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.6.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.6.0) (2018-12-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.5.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.5.0) (2018-12-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.4.6](https://github.com/randytarampi/me/compare/v2.4.5...v2.4.6) (2018-12-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.4.5](https://github.com/randytarampi/me/compare/v2.4.4...v2.4.5) (2018-12-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.4.4](https://github.com/randytarampi/me/compare/v2.4.3...v2.4.4) (2018-12-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.4.3](https://github.com/randytarampi/me/compare/v2.4.2...v2.4.3) (2018-12-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.4.2](https://github.com/randytarampi/me/compare/v2.4.1...v2.4.2) (2018-12-09)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.4.1](https://github.com/randytarampi/me/compare/v2.4.0...v2.4.1) (2018-12-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.4.0](https://github.com/randytarampi/me/compare/v2.3.0...v2.4.0) (2018-12-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.3.0](https://github.com/randytarampi/me/compare/v2.2.3...v2.3.0) (2018-12-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.2.3](https://github.com/randytarampi/me/compare/v2.2.2...v2.2.3) (2018-12-02)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.2.2](https://github.com/randytarampi/me/compare/v2.2.1...v2.2.2) (2018-11-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.2.1](https://github.com/randytarampi/me/compare/v2.2.0...v2.2.1) (2018-11-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.2.0](https://github.com/randytarampi/me/compare/v2.1.4...v2.2.0) (2018-11-27)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.1.4](https://github.com/randytarampi/me/compare/v2.1.3...v2.1.4) (2018-11-27)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.1.3](https://github.com/randytarampi/me/compare/v2.1.2...v2.1.3) (2018-11-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.1.2](https://github.com/randytarampi/me/compare/v2.1.1...v2.1.2) (2018-11-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.1.1](https://github.com/randytarampi/me/compare/v2.1.0...v2.1.1) (2018-11-25)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [2.1.0](https://github.com/randytarampi/me/compare/v2.0.7...v2.1.0) (2018-11-25)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.7](https://github.com/randytarampi/me/compare/v2.0.6...v2.0.7) (2018-11-25)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.6](https://github.com/randytarampi/me/compare/v2.0.5...v2.0.6) (2018-11-24)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.5](https://github.com/randytarampi/me/compare/v2.0.4...v2.0.5) (2018-11-23)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.4](https://github.com/randytarampi/me/compare/v2.0.3...v2.0.4) (2018-11-22)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.3](https://github.com/randytarampi/me/compare/v2.0.2...v2.0.3) (2018-11-22)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.2](https://github.com/randytarampi/me/compare/v2.0.1...v2.0.2) (2018-11-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [2.0.1](https://github.com/randytarampi/me/compare/v2.0.0...v2.0.1) (2018-11-20)


### Bug Fixes

* **package:** update config to version 3.0.0 ([bb6794a](https://github.com/randytarampi/me/commit/bb6794a))





# [2.0.0](https://github.com/randytarampi/me/compare/v1.7.2...v2.0.0) (2018-11-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.7.2](https://github.com/randytarampi/me/compare/v1.7.1...v1.7.2) (2018-11-19)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.7.1](https://github.com/randytarampi/me/compare/v1.7.0...v1.7.1) (2018-11-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.7.0](https://github.com/randytarampi/me/compare/v1.6.3...v1.7.0) (2018-11-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.6.3](https://github.com/randytarampi/me/compare/v1.6.2...v1.6.3) (2018-11-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.6.2](https://github.com/randytarampi/me/compare/v1.6.1...v1.6.2) (2018-11-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.6.1](https://github.com/randytarampi/me/compare/v1.6.0...v1.6.1) (2018-11-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.6.0](https://github.com/randytarampi/me/compare/v1.5.3...v1.6.0) (2018-11-16)


### Bug Fixes

* **resume:** `résumé` -> `resume`. ([91d0834](https://github.com/randytarampi/me/commit/91d0834))





## [1.5.3](https://github.com/randytarampi/me/compare/v1.5.2...v1.5.3) (2018-11-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.5.2](https://github.com/randytarampi/me/compare/v1.5.1...v1.5.2) (2018-11-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.5.1](https://github.com/randytarampi/me/compare/v1.5.0...v1.5.1) (2018-11-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.5.0](https://github.com/randytarampi/me/compare/v1.4.0...v1.5.0) (2018-11-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.4.0](https://github.com/randytarampi/me/compare/v1.3.9...v1.4.0) (2018-11-14)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.9](https://github.com/randytarampi/me/compare/v1.3.8...v1.3.9) (2018-11-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.8](https://github.com/randytarampi/me/compare/v1.3.7...v1.3.8) (2018-11-10)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.7](https://github.com/randytarampi/me/compare/v1.3.6...v1.3.7) (2018-11-08)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.6](https://github.com/randytarampi/me/compare/v1.3.5...v1.3.6) (2018-11-07)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.5](https://github.com/randytarampi/me/compare/v1.3.4...v1.3.5) (2018-11-07)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.4](https://github.com/randytarampi/me/compare/v1.3.3...v1.3.4) (2018-11-07)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.3](https://github.com/randytarampi/me/compare/v1.3.2...v1.3.3) (2018-11-07)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.2](https://github.com/randytarampi/me/compare/v1.3.1...v1.3.2) (2018-11-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.3.1](https://github.com/randytarampi/me/compare/v1.3.0...v1.3.1) (2018-11-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.3.0](https://github.com/randytarampi/me/compare/v1.2.5...v1.3.0) (2018-11-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.2.5](https://github.com/randytarampi/me/compare/v1.2.4...v1.2.5) (2018-11-06)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.2.4](https://github.com/randytarampi/me/compare/v1.2.3...v1.2.4) (2018-11-05)


### Bug Fixes

* **package:** `lib` now lives in `src/lib`. ([84cced2](https://github.com/randytarampi/me/commit/84cced2))





## [1.2.3](https://github.com/randytarampi/me/compare/v1.2.2...v1.2.3) (2018-11-05)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.2.2](https://github.com/randytarampi/me/compare/v1.2.1...v1.2.2) (2018-11-05)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.2.1](https://github.com/randytarampi/me/compare/v1.2.0...v1.2.1) (2018-11-05)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.2.0](https://github.com/randytarampi/me/compare/v1.1.8...v1.2.0) (2018-11-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.8](https://github.com/randytarampi/me/compare/v1.1.7...v1.1.8) (2018-11-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.7](https://github.com/randytarampi/me/compare/v1.1.6...v1.1.7) (2018-11-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.6](https://github.com/randytarampi/me/compare/v1.1.5...v1.1.6) (2018-11-04)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.5](https://github.com/randytarampi/me/compare/v1.1.4...v1.1.5) (2018-11-03)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.4](https://github.com/randytarampi/me/compare/v1.1.3...v1.1.4) (2018-11-03)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.3](https://github.com/randytarampi/me/compare/v1.1.2...v1.1.3) (2018-11-02)


### Bug Fixes

* **jsonresume-theme:** Rebuild when `IS_PUBLISHING` so we don't publish with my default `resume-custom-content`. ([bfc4398](https://github.com/randytarampi/me/commit/bfc4398))





## [1.1.2](https://github.com/randytarampi/me/compare/v1.1.1...v1.1.2) (2018-11-02)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [1.1.1](https://github.com/randytarampi/me/compare/v1.1.0...v1.1.1) (2018-11-02)


### Bug Fixes

* **jsonresume-theme:** Only publish `dist/*{pug,css}`, not PDFs, etc. ([ca12f43](https://github.com/randytarampi/me/commit/ca12f43))





# [1.1.0](https://github.com/randytarampi/me/compare/v1.0.2...v1.1.0) (2018-11-01)


### Bug Fixes

* **jsonresume-theme:** Add a bunch more `pugLocals` driven off the `resume.json`. ([b573729](https://github.com/randytarampi/me/commit/b573729))
* **views:** Only inject elements dependent on `renderLocals` if they're defined. ([f434f25](https://github.com/randytarampi/me/commit/f434f25))





## [1.0.2](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.2) (2018-11-01)


### Bug Fixes

* **package:** Packages don't `build` on `prepare` when `$IS_PUBLISHING`. ([44f196e](https://github.com/randytarampi/me/commit/44f196e))





## [1.0.1](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.1) (2018-11-01)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [1.0.0](https://github.com/randytarampi/me/compare/v0.48.0...v1.0.0) (2018-10-31)


### chore

* **jsonresume:** Collapse `puppeteer` environment settings into `printable` ([c8e01ab](https://github.com/randytarampi/me/commit/c8e01ab))


### BREAKING CHANGES

* **jsonresume:** Pretty straight forward. Might as well get over the 1.x hump now.





# [0.48.0](https://github.com/randytarampi/me/compare/v0.47.22...v0.48.0) (2018-10-31)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.22](https://github.com/randytarampi/me/compare/v0.47.21...v0.47.22) (2018-10-31)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.21](https://github.com/randytarampi/me/compare/v0.47.20...v0.47.21) (2018-10-31)


### Bug Fixes

* **package:** Need trailing slashes otherwise unix `cp -r` gets confused. ([0e000bb](https://github.com/randytarampi/me/commit/0e000bb))
* **travis:** Don't `build` on `prepare` when `$IS_PUBLISHING`. ([6cbf3c8](https://github.com/randytarampi/me/commit/6cbf3c8))


### Reverts

* chore(babel): `useBuiltIns: "entry"` -> `useBuiltIns: "usage"`. ([803e94d](https://github.com/randytarampi/me/commit/803e94d))





## [0.47.20](https://github.com/randytarampi/me/compare/v0.47.19...v0.47.20) (2018-10-31)


### Bug Fixes

* **travis:** Only rebuild on `prepack` when `$RELEASE` and `$CI`. ([f76a911](https://github.com/randytarampi/me/commit/f76a911))





## [0.47.19](https://github.com/randytarampi/me/compare/v0.47.18...v0.47.19) (2018-10-31)


### Bug Fixes

* **travis:** Actually version `resume` and `letter` PDFs on release. ([78f4d64](https://github.com/randytarampi/me/commit/78f4d64))





## [0.47.18](https://github.com/randytarampi/me/compare/v0.47.17...v0.47.18) (2018-10-31)


### Bug Fixes

* ESLint. ([987e1e5](https://github.com/randytarampi/me/commit/987e1e5))





## [0.47.17](https://github.com/randytarampi/me/compare/v0.47.16...v0.47.17) (2018-10-31)


### Bug Fixes

* **resume:** Add standard `prepare` script. ([5f0bfc3](https://github.com/randytarampi/me/commit/5f0bfc3))





## [0.47.16](https://github.com/randytarampi/me/compare/v0.47.15...v0.47.16) (2018-10-30)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.15](https://github.com/randytarampi/me/compare/v0.47.14...v0.47.15) (2018-10-30)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.14](https://github.com/randytarampi/me/compare/v0.47.13...v0.47.14) (2018-10-30)


### Bug Fixes

* **job-applications:** Build PDFs with `CAMPAIGN_MEDIUM` set. ([8fc76de](https://github.com/randytarampi/me/commit/8fc76de))





## [0.47.13](https://github.com/randytarampi/me/compare/v0.47.12...v0.47.13) (2018-10-30)


### Bug Fixes

* Remove `package-lock`s. ([b2bf2db](https://github.com/randytarampi/me/commit/b2bf2db))
* **travis:** Turns out Travis uses `sh` instead of `bash`, so make these standard conditionals. ([76fef6b](https://github.com/randytarampi/me/commit/76fef6b))





## [0.47.12](https://github.com/randytarampi/me/compare/v0.47.11...v0.47.12) (2018-10-30)

**Note:** Version bump only for package jsonresume-theme-randytarampi







**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.10](https://github.com/randytarampi/me/compare/v0.47.9...v0.47.10) (2018-10-29)


### Bug Fixes

* **package:** Just nuke all these `package-lock`s for now. ([a6c7d72](https://github.com/randytarampi/me/commit/a6c7d72))





## [0.47.9](https://github.com/randytarampi/me/compare/v0.47.8...v0.47.9) (2018-10-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.8](https://github.com/randytarampi/me/compare/v0.47.7...v0.47.8) (2018-10-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.7](https://github.com/randytarampi/me/compare/v0.47.6...v0.47.7) (2018-10-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.6](https://github.com/randytarampi/me/compare/v0.47.5...v0.47.6) (2018-10-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.5](https://github.com/randytarampi/me/compare/v0.47.4...v0.47.5) (2018-10-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.4](https://github.com/randytarampi/me/compare/v0.47.3...v0.47.4) (2018-10-29)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.3](https://github.com/randytarampi/me/compare/v0.47.2...v0.47.3) (2018-10-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.2](https://github.com/randytarampi/me/compare/v0.47.1...v0.47.2) (2018-10-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.47.1](https://github.com/randytarampi/me/compare/v0.47.0...v0.47.1) (2018-10-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [0.47.0](https://github.com/randytarampi/me/compare/v0.46.1...v0.47.0) (2018-10-28)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.46.1](https://github.com/randytarampi/me/compare/v0.46.0...v0.46.1) (2018-10-26)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [0.46.0](https://github.com/randytarampi/me/compare/v0.45.8...v0.46.0) (2018-10-26)


### Bug Fixes

* Rename `default` resume, letter and job-application files as `resume`, `letter` and `job-application` respectively. ([24eff7e](https://github.com/randytarampi/me/commit/24eff7e))





## [0.45.8](https://github.com/randytarampi/me/compare/v0.45.7...v0.45.8) (2018-10-24)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.7](https://github.com/randytarampi/me/compare/v0.45.6...v0.45.7) (2018-10-22)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.6](https://github.com/randytarampi/me/compare/v0.45.5...v0.45.6) (2018-10-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.5](https://github.com/randytarampi/me/compare/v0.45.4...v0.45.5) (2018-10-21)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.4](https://github.com/randytarampi/me/compare/v0.45.3...v0.45.4) (2018-10-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.3](https://github.com/randytarampi/me/compare/v0.45.2...v0.45.3) (2018-10-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.2](https://github.com/randytarampi/me/compare/v0.45.1...v0.45.2) (2018-10-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.45.1](https://github.com/randytarampi/me/compare/v0.45.0...v0.45.1) (2018-10-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [0.45.0](https://github.com/randytarampi/me/compare/v0.44.0...v0.45.0) (2018-10-20)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [0.44.0](https://github.com/randytarampi/me/compare/v0.43.13...v0.44.0) (2018-10-19)


### Bug Fixes

* **jsonresume-theme:** Remove mistakenly committed `node_modules`. ([559565c](https://github.com/randytarampi/me/commit/559565c))





## [0.43.13](https://github.com/randytarampi/me/compare/v0.43.12...v0.43.13) (2018-10-18)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.12](https://github.com/randytarampi/me/compare/v0.43.11...v0.43.12) (2018-10-18)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.11](https://github.com/randytarampi/me/compare/v0.43.10...v0.43.11) (2018-10-18)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.10](https://github.com/randytarampi/me/compare/v0.43.9...v0.43.10) (2018-10-18)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.9](https://github.com/randytarampi/me/compare/v0.43.8...v0.43.9) (2018-10-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.8](https://github.com/randytarampi/me/compare/v0.43.7...v0.43.8) (2018-10-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.7](https://github.com/randytarampi/me/compare/v0.43.6...v0.43.7) (2018-10-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.6](https://github.com/randytarampi/me/compare/v0.43.5...v0.43.6) (2018-10-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.5](https://github.com/randytarampi/me/compare/v0.43.4...v0.43.5) (2018-10-17)


### Bug Fixes

* **jsonresume-theme:** Don't assume that `dist` will exist on build. ([742540d](https://github.com/randytarampi/me/commit/742540d))
* **jsonresume-theme:** Push `jsonresume-theme/docs` on `github-pages` deploy. ([290f7d6](https://github.com/randytarampi/me/commit/290f7d6))





## [0.43.4](https://github.com/randytarampi/me/compare/v0.43.3...v0.43.4) (2018-10-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.3](https://github.com/randytarampi/me/compare/v0.43.2...v0.43.3) (2018-10-17)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.2](https://github.com/randytarampi/me/compare/v0.43.1...v0.43.2) (2018-10-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.43.1](https://github.com/randytarampi/me/compare/v0.43.0...v0.43.1) (2018-10-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [0.43.0](https://github.com/randytarampi/me/compare/v0.42.2...v0.43.0) (2018-10-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.42.2](https://github.com/randytarampi/me/compare/v0.42.1...v0.42.2) (2018-10-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.42.1](https://github.com/randytarampi/me/compare/v0.42.0...v0.42.1) (2018-10-16)

**Note:** Version bump only for package jsonresume-theme-randytarampi





# [0.42.0](https://github.com/randytarampi/me/compare/v0.41.7...v0.42.0) (2018-10-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi





## [0.41.7](https://github.com/randytarampi/me/compare/v0.41.6...v0.41.7) (2018-10-15)

**Note:** Version bump only for package jsonresume-theme-randytarampi
