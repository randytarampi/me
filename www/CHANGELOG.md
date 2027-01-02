# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.1.4](https://github.com/randytarampi/me/compare/v8.1.3...v8.1.4) (2027-01-02)

**Note:** Version bump only for package @randy.tarampi/www





## [8.1.1](https://github.com/randytarampi/me/compare/v8.1.0...v8.1.1) (2026-12-31)

**Note:** Version bump only for package @randy.tarampi/www





# [8.1.0](https://github.com/randytarampi/me/compare/v8.0.0...v8.1.0) (2026-12-31)

### Bug Fixes

* **build:** de-duplicate prd RAF polyfill ([9b0c739](https://github.com/randytarampi/me/commit/9b0c7390d3af9dc201c8d928678292aac49520f5))
* **build:** select per-stage web assets in www, resume and letter builds ([4e3d673](https://github.com/randytarampi/me/commit/4e3d673b67a5afb3e549eee391e957a63f9fa58f))
* declare the build binaries each package actually invokes ([7e2bb8d](https://github.com/randytarampi/me/commit/7e2bb8d4d4a15f9a77545352c9976adddfda9c17))
* **deps:** yarn patch react-materialize function-component defaultProps for React 19 ([c77b35f](https://github.com/randytarampi/me/commit/c77b35fab5fcd045402f87f638fff0d2d1ee0096))
* **jsx,letter,www:** restore wrapper-level defaultProps on connected containers ([d3e044f](https://github.com/randytarampi/me/commit/d3e044fe9910ad3859999e8b9d8d67b13c7b7c78))
* **jsx:** isolate route-bound feed state ([f417849](https://github.com/randytarampi/me/commit/f417849c04f752846a29cc3f39bc155c34f8ab79))
* **jsx:** make runtime navigation authoritative ([a2b376b](https://github.com/randytarampi/me/commit/a2b376b72e5c0dbc415e0116f0ebebfedfd38d18))
* **jsx:** restore nested route matching and titles ([91a2103](https://github.com/randytarampi/me/commit/91a2103be5a4b532b621bda5ddee75622adb82e1))
* separate preuninstall from clean, use lerna run clean in clean.sh ([6daa335](https://github.com/randytarampi/me/commit/6daa335800dd46fe8968f7154b637a30d0e15046))
* **test:** correct nyc require depth for relocated workspaces ([0369a62](https://github.com/randytarampi/me/commit/0369a6276e39e29708e31a6631a098b4d4774e81))
* **test:** point nyc at babel.register.cjs ([71f13a2](https://github.com/randytarampi/me/commit/71f13a2170dffa6fe9f3a293640558a096ce2480))
* **test:** report coverage instead of gating on a threshold nobody set ([21f2ded](https://github.com/randytarampi/me/commit/21f2ded6ba89275b5ee06d5197a7482fb3a9153d))
* **test:** stop nyc re-registering Babel in every child process ([4be8bf7](https://github.com/randytarampi/me/commit/4be8bf75c69c3fd5e43378f738a16601c91fb44f))
* **www:** gate Crisp injection on a configured website id ([833f64c](https://github.com/randytarampi/me/commit/833f64cc194b320b1af7c82de47e7f7ee0a72946))
* **www:** read binary assets raw in the docs copy task ([acb4759](https://github.com/randytarampi/me/commit/acb4759d0e95eee099b718b61c7ad730a41878d4))

### Features

* **service:** Add the local V5 feed harness. One command owns LocalStack → migrate → seed → Offline → webpack → layered tests → cleanup, so we stop paying 30-minute deploy tolls to learn things localhost can tell us in seconds. 🏎️ ([f82304c](https://github.com/randytarampi/me/commit/f82304c72547487445196467bf9dfc9016dbe54d))


# [8.0.0](https://github.com/randytarampi/me/compare/v7.0.1...v8.0.0) (2026-06-28)


### Bug Fixes

* **build:** make it actually build. Babel 8 dropped bugfixes, Docker doesn't need a TTY. 🤦‍♂️ ([1823e4f](https://github.com/randytarampi/me/commit/1823e4f9a8599e62eb538de16125108d661fe66e))
* **www,letter,resume:** finish killing react-hot-loader. It's been dying since 2022. Let it go. 🪦 Also: relax engines.node to >=20. ([162a3bc](https://github.com/randytarampi/me/commit/162a3bca5059aa9305dee2a634e876964f20fcb7))


### chore

* **package:** Upgrade :allthethings:. ([533e87e](https://github.com/randytarampi/me/commit/533e87e4f39e13cc5e007b70cb760346c7f7bdad))
* **package:** Upgrade packages for 2020-11-22. ([1d6dc26](https://github.com/randytarampi/me/commit/1d6dc260baf7de78aa571b50830c7f8359b3b1fd))


### Features

* **www:** migrate to React 19 + react-router v7 ([19b0097](https://github.com/randytarampi/me/commit/19b0097008b112ddc703b537ff8074f7707deb4b))


### BREAKING CHANGES

* **package:** Also upgrade packages to support `node^12.22` (dropping support for `node<=10`), which is about to go unsupported this year anyways, but hey...

Signed-off-by: Randy Tarampi <rt@randytarampi.ca>
* **package:** Drop support for node@8





# [7.0.0](https://github.com/randytarampi/me/compare/v6.3.5...v7.0.0) (2020-10-19)

**Note:** Version bump only for package @randy.tarampi/www





## [6.3.4](https://github.com/randytarampi/me/compare/v6.3.3...v6.3.4) (2020-09-23)


### Bug Fixes

* **package:** Upgrade packages for 2020-09-23. ([40b9654](https://github.com/randytarampi/me/commit/40b965499f1dcf6f232c8d6e31b6b699f8da9da2))





## [6.3.3](https://github.com/randytarampi/me/compare/v6.3.2...v6.3.3) (2020-08-31)

**Note:** Version bump only for package @randy.tarampi/www





## [6.3.2](https://github.com/randytarampi/me/compare/v6.3.1...v6.3.2) (2020-08-30)


### Bug Fixes

* **jsx:** Downgrade to history^4.10.1. ([796096f](https://github.com/randytarampi/me/commit/796096fb2e07750aa2ddb4563ef8616dde719d74))





## [6.3.1](https://github.com/randytarampi/me/compare/v6.3.0...v6.3.1) (2020-08-29)


### Bug Fixes

* Don't include fonts from `materialize-css` 'cause there are no more fonts to include. ([15e6603](https://github.com/randytarampi/me/commit/15e6603063d527ecdfa708bea885dabcdfc23cb0))
* **package:** Bump packages for security updates (2020-08-29) ([ed0ea39](https://github.com/randytarampi/me/commit/ed0ea390730cd15ac879f2b1aba6f0acb3d03742)), closes [/github.com/randytarampi/slamscan/pull/131#issuecomment-669014514](https://github.com//github.com/randytarampi/slamscan/pull/131/issues/issuecomment-669014514) [/github.com/randytarampi/lwip/pull/47#issuecomment-669576137](https://github.com//github.com/randytarampi/lwip/pull/47/issues/issuecomment-669576137) [/github.com/randytarampi/lwip/pull/46#issuecomment-669587798](https://github.com//github.com/randytarampi/lwip/pull/46/issues/issuecomment-669587798) [/github.com/randytarampi/pseudolocalize/pull/43#issuecomment-669639431](https://github.com//github.com/randytarampi/pseudolocalize/pull/43/issues/issuecomment-669639431) [/github.com/randytarampi/pseudolocalize/pull/44#issuecomment-669640745](https://github.com//github.com/randytarampi/pseudolocalize/pull/44/issues/issuecomment-669640745) [/github.com/randytarampi/pseudoimage/pull/60#issuecomment-669730376](https://github.com//github.com/randytarampi/pseudoimage/pull/60/issues/issuecomment-669730376) [/github.com/randytarampi/slamscan/pull/132#issuecomment-669738806](https://github.com//github.com/randytarampi/slamscan/pull/132/issues/issuecomment-669738806) [/github.com/randytarampi/slamscan/pull/134#issuecomment-669738983](https://github.com//github.com/randytarampi/slamscan/pull/134/issues/issuecomment-669738983) [/github.com/randytarampi/slamscan/pull/133#issuecomment-669739016](https://github.com//github.com/randytarampi/slamscan/pull/133/issues/issuecomment-669739016) [/github.com/randytarampi/pseudoimage/pull/61#issuecomment-669743569](https://github.com//github.com/randytarampi/pseudoimage/pull/61/issues/issuecomment-669743569) [/github.com/randytarampi/slamscan/pull/135#issuecomment-671014646](https://github.com//github.com/randytarampi/slamscan/pull/135/issues/issuecomment-671014646) [/github.com/randytarampi/pseudolocalize/pull/45#issuecomment-673205158](https://github.com//github.com/randytarampi/pseudolocalize/pull/45/issues/issuecomment-673205158) [/github.com/randytarampi/pseudoimage/pull/62#issuecomment-673288919](https://github.com//github.com/randytarampi/pseudoimage/pull/62/issues/issuecomment-673288919) [/github.com/randytarampi/lwip/pull/48#issuecomment-674452146](https://github.com//github.com/randytarampi/lwip/pull/48/issues/issuecomment-674452146) [/github.com/randytarampi/me/pull/748#issuecomment-674633206](https://github.com//github.com/randytarampi/me/pull/748/issues/issuecomment-674633206)





# [6.3.0](https://github.com/randytarampi/me/compare/v6.2.11...v6.3.0) (2020-05-24)

**Note:** Version bump only for package @randy.tarampi/www





## [6.2.11](https://github.com/randytarampi/me/compare/v6.2.10...v6.2.11) (2020-05-07)

**Note:** Version bump only for package @randy.tarampi/www





## [6.2.10](https://github.com/randytarampi/me/compare/v6.2.9...v6.2.10) (2020-05-05)


### Bug Fixes

* Apply some Snyk patches. ([206ede9](https://github.com/randytarampi/me/commit/206ede927a84a2ed376d13adf294476538450223))





## [6.2.9](https://github.com/randytarampi/me/compare/v6.2.8...v6.2.9) (2020-05-05)

**Note:** Version bump only for package @randy.tarampi/www





## [6.2.8](https://github.com/randytarampi/me/compare/v6.2.7...v6.2.8) (2020-05-04)

**Note:** Version bump only for package @randy.tarampi/www





## [6.2.7](https://github.com/randytarampi/me/compare/v6.2.6...v6.2.7) (2020-05-04)

**Note:** Version bump only for package @randy.tarampi/www





## [6.2.6](https://github.com/randytarampi/me/compare/v6.2.5...v6.2.6) (2020-05-03)


### Bug Fixes

* **www:** Fix `.bear` alignment on mobile displays. ([9b698c1](https://github.com/randytarampi/me/commit/9b698c17ff6fd2d21a9410184e6cd2bb408ab6dc))





## [6.2.5](https://github.com/randytarampi/me/compare/v6.2.4...v6.2.5) (2020-05-03)


### Bug Fixes

* **www:** Configure `WorkboxPlugin` consistently across our ESM and ES5 Webpack configurations ([dd71ec9](https://github.com/randytarampi/me/commit/dd71ec9796930cc399aa5e872268119b6cadedec))
* **www:** Configure `WorkboxPlugin` consistently across our ESM and ES5 Webpack configurations. Properly. ([39e3c05](https://github.com/randytarampi/me/commit/39e3c0500db00c4147b7191f3219bba2710ff841))
* **www:** Configure `WorkboxPlugin` consistently across our ESM and ES5 Webpack configurations. Properly. ([7bb81b2](https://github.com/randytarampi/me/commit/7bb81b2da030f4b3dc5e3aba8c7b39d412fe6656))
* **www:** Resolve https://github.com/randytarampi/me/issues/171 and `Toast` the user when they're offline. ([785ea7b](https://github.com/randytarampi/me/commit/785ea7b58c565ef6bb0540a09362347eed554a8f))





## [6.2.4](https://github.com/randytarampi/me/compare/v6.2.3...v6.2.4) (2020-05-02)

**Note:** Version bump only for package @randy.tarampi/www





## [6.2.3](https://github.com/randytarampi/me/compare/v6.2.2...v6.2.3) (2020-05-01)


### Bug Fixes

* **www:** Workbox's `navigateFallback` refers to a file path, not an application route. ([99eca9b](https://github.com/randytarampi/me/commit/99eca9b8fbe52eae3bddbd7e584f876e7cd8fc3e))





## [6.2.2](https://github.com/randytarampi/me/compare/v6.2.1...v6.2.2) (2020-05-01)


### Bug Fixes

* packages/www/package.json & packages/www/.snyk to reduce vulnerabilities ([0e344fc](https://github.com/randytarampi/me/commit/0e344fc5df034288194f92b61e691c06dfbaef4c))
* packages/www/package.json & packages/www/.snyk to reduce vulnerabilities ([edd2a75](https://github.com/randytarampi/me/commit/edd2a758190fede58d93e1fd3974132bc76000cd))





## [6.2.1](https://github.com/randytarampi/me/compare/v6.2.0...v6.2.1) (2020-04-29)

**Note:** Version bump only for package @randy.tarampi/www





# [6.2.0](https://github.com/randytarampi/me/compare/v6.1.21...v6.2.0) (2020-04-27)


### Bug Fixes

* Fix `[@randy](https://github.com/randy).tarampi/assets` inclusion. ([ea8d129](https://github.com/randytarampi/me/commit/ea8d1295823d74251296dffdb2f547f67059b5db))





## [6.1.21](https://github.com/randytarampi/me/compare/v6.1.20...v6.1.21) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.20](https://github.com/randytarampi/me/compare/v6.1.19...v6.1.20) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.19](https://github.com/randytarampi/me/compare/v6.1.18...v6.1.19) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.18](https://github.com/randytarampi/me/compare/v6.1.17...v6.1.18) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.17](https://github.com/randytarampi/me/compare/v6.1.16...v6.1.17) (2020-04-26)


### Bug Fixes

* **jsx:** Get `CopyWebpackPlugin` to copy fonts over correctly. ([3030f14](https://github.com/randytarampi/me/commit/3030f14ff5f4ec837d22c7356aa2e1aa6d934933))
* **package:** Fix bad references to `[@randy](https://github.com/randy).tarampi/views/templates/index.pug`. ([1461cf0](https://github.com/randytarampi/me/commit/1461cf04211d86a35d8034fc8b9e05b5469832f9))





## [6.1.16](https://github.com/randytarampi/me/compare/v6.1.15...v6.1.16) (2020-04-23)


### Reverts

* chore(package): Use a patched version of `react-materialize` 'cause of https://github.com/react-materialize/react-materialize/issues/880 and https://github.com/react-materialize/react-materialize/issues/1085 and https://github.com/react-materialize/react-materialize/pull/1106." ([ae492af](https://github.com/randytarampi/me/commit/ae492af795f90d4d7b546a4c9dea2cbd8c3f7b9f))





## [6.1.15](https://github.com/randytarampi/me/compare/v6.1.14...v6.1.15) (2020-04-22)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.14](https://github.com/randytarampi/me/compare/v6.1.13...v6.1.14) (2020-04-21)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.13](https://github.com/randytarampi/me/compare/v6.1.12...v6.1.13) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.12](https://github.com/randytarampi/me/compare/v6.1.11...v6.1.12) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.11](https://github.com/randytarampi/me/compare/v6.1.10...v6.1.11) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.10](https://github.com/randytarampi/me/compare/v6.1.9...v6.1.10) (2020-02-02)


### Bug Fixes

* **www:** Don't unregister the old SW on forced updates. ([190e880](https://github.com/randytarampi/me/commit/190e880d51a5c484161ca1ba305adf6467c7c9da))





## [6.1.9](https://github.com/randytarampi/me/compare/v6.1.8...v6.1.9) (2020-01-26)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.8](https://github.com/randytarampi/me/compare/v6.1.7...v6.1.8) (2020-01-20)


### Bug Fixes

* **www:** Force reload the page when the user says they want to `unregisterServiceWorkerAndReload`. ([b9bfcec](https://github.com/randytarampi/me/commit/b9bfcec1780b939075f6ee2917977391c1c7a54f))





## [6.1.7](https://github.com/randytarampi/me/compare/v6.1.6...v6.1.7) (2020-01-19)


### Bug Fixes

* **www:** Inject some sensible `noscript` content. ([6a6f68f](https://github.com/randytarampi/me/commit/6a6f68f6e97e52195e3695488e1e5fa848b5e769))





## [6.1.6](https://github.com/randytarampi/me/compare/v6.1.5...v6.1.6) (2020-01-18)


### Bug Fixes

* **www:** Always use my latest loaded resume and cover letter (for each variant). ([d7d7ede](https://github.com/randytarampi/me/commit/d7d7ede253b7e296ec4146be57eb775a15741d05))





## [6.1.5](https://github.com/randytarampi/me/compare/v6.1.4...v6.1.5) (2020-01-16)

**Note:** Version bump only for package @randy.tarampi/www





## [6.1.4](https://github.com/randytarampi/me/compare/v6.1.3...v6.1.4) (2020-01-14)


### Bug Fixes

* **www:** `Gallery` posts featured on the home page need to show their `.post-metadata`. Redux. ([5afa291](https://github.com/randytarampi/me/commit/5afa291b2795a4d80e7742e4117475f93858c029))





## [6.1.3](https://github.com/randytarampi/me/compare/v6.1.2...v6.1.3) (2020-01-14)


### Bug Fixes

* **www:** `Gallery` posts featured on the home page need to show their `.post-metadata`. ([be9b06a](https://github.com/randytarampi/me/commit/be9b06a861ee38d1154f67ee3b1d23fb47fe4957))


### Reverts

* fix(www): There's no real reason to have this exception for `.post--gallery .post-metadata.hide-on-med-and-up`." ([c90f541](https://github.com/randytarampi/me/commit/c90f5416de18d5ea60aa31df476687e1b7d5a5d4))





## [6.1.2](https://github.com/randytarampi/me/compare/v6.1.1...v6.1.2) (2020-01-13)


### Bug Fixes

* **www:** There's no real reason to have this exception for `.post--gallery .post-metadata.hide-on-med-and-up`. ([10822ec](https://github.com/randytarampi/me/commit/10822ecb47334bf062f78a60b0fa31d29b465060))





## [6.1.1](https://github.com/randytarampi/me/compare/v6.1.0...v6.1.1) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/www





# [6.1.0](https://github.com/randytarampi/me/compare/v6.0.5...v6.1.0) (2020-01-12)


### Features

* Retool my content for 2020. ([e54cd3c](https://github.com/randytarampi/me/commit/e54cd3c326a9824f51748ba23e0f680a561925a3))





## [6.0.5](https://github.com/randytarampi/me/compare/v6.0.4...v6.0.5) (2020-01-11)

**Note:** Version bump only for package @randy.tarampi/www





## [6.0.4](https://github.com/randytarampi/me/compare/v6.0.3...v6.0.4) (2020-01-11)

**Note:** Version bump only for package @randy.tarampi/www





## [6.0.3](https://github.com/randytarampi/me/compare/v6.0.2...v6.0.3) (2020-01-10)


### Bug Fixes

* Don't serve our test web app out of `dev.randytarampi.ca`, but out of `www.dev.randytarampi.ca`. ([53df730](https://github.com/randytarampi/me/commit/53df730c21fd4eeac4671525ee733a885fddfacb))
* **www:** We should really `unregisterServiceWorkerAndReload` on SW updates. ([54c7e42](https://github.com/randytarampi/me/commit/54c7e42991e23f5e689086a615a3d11a45b8fda3))





## [6.0.2](https://github.com/randytarampi/me/compare/v6.0.1...v6.0.2) (2020-01-08)

**Note:** Version bump only for package @randy.tarampi/www





## [6.0.1](https://github.com/randytarampi/me/compare/v6.0.0...v6.0.1) (2020-01-06)

**Note:** Version bump only for package @randy.tarampi/www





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

* packages/www/.snyk & packages/www/package.json to reduce vulnerabilities ([f2ba964](https://github.com/randytarampi/me/commit/f2ba964))





## [4.0.15](https://github.com/randytarampi/me/compare/v4.0.14...v4.0.15) (2019-07-05)


### Bug Fixes

* **www:** Apply Synk patch for SNYK-JS-LODASH-450202. ([58542de](https://github.com/randytarampi/me/commit/58542de))
* packages/www/.snyk & packages/www/package.json to reduce vulnerabilities ([3a623f0](https://github.com/randytarampi/me/commit/3a623f0))
* packages/www/.snyk & packages/www/package.json to reduce vulnerabilities ([9f27ecf](https://github.com/randytarampi/me/commit/9f27ecf))





## [4.0.14](https://github.com/randytarampi/me/compare/v4.0.13...v4.0.14) (2019-06-01)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.13](https://github.com/randytarampi/me/compare/v4.0.12...v4.0.13) (2019-05-27)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.12](https://github.com/randytarampi/me/compare/v4.0.11...v4.0.12) (2019-05-20)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.11](https://github.com/randytarampi/me/compare/v4.0.10...v4.0.11) (2019-05-19)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.10](https://github.com/randytarampi/me/compare/v4.0.9...v4.0.10) (2019-05-13)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.9](https://github.com/randytarampi/me/compare/v4.0.8...v4.0.9) (2019-05-06)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.8](https://github.com/randytarampi/me/compare/v4.0.7...v4.0.8) (2019-05-04)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.7](https://github.com/randytarampi/me/compare/v4.0.6...v4.0.7) (2019-05-01)


### Bug Fixes

* **www:** `Materialize.toast` -> `M.toast`. ([5c0b521](https://github.com/randytarampi/me/commit/5c0b521))





## [4.0.6](https://github.com/randytarampi/me/compare/v4.0.5...v4.0.6) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.5](https://github.com/randytarampi/me/compare/v4.0.4...v4.0.5) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.4](https://github.com/randytarampi/me/compare/v4.0.3...v4.0.4) (2019-04-28)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.3](https://github.com/randytarampi/me/compare/v4.0.2...v4.0.3) (2019-04-25)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.2](https://github.com/randytarampi/me/compare/v4.0.1...v4.0.2) (2019-04-22)

**Note:** Version bump only for package @randy.tarampi/www





## [4.0.1](https://github.com/randytarampi/me/compare/v4.0.0...v4.0.1) (2019-04-21)

**Note:** Version bump only for package @randy.tarampi/www





# [4.0.0](https://github.com/randytarampi/me/compare/v3.11.0...v4.0.0) (2019-04-21)

**Note:** Version bump only for package @randy.tarampi/www





# [3.11.0](https://github.com/randytarampi/me/compare/v3.10.1...v3.11.0) (2019-04-21)


### Bug Fixes

* **package:** Fix for react-materialize@3.1.1 (and materialize-css@1.0.0) ([318ea96](https://github.com/randytarampi/me/commit/318ea96))


### Features

* **www:** Serve ESM bundles. ([30d7ce7](https://github.com/randytarampi/me/commit/30d7ce7))


### Reverts

* chore(greenkeeper): react-redux@7.0.2. ([b6b9b36](https://github.com/randytarampi/me/commit/b6b9b36))
* chore(greenkeeper): webpack-serve@3.1.0. ([d39e251](https://github.com/randytarampi/me/commit/d39e251)), closes [#451](https://github.com/randytarampi/me/issues/451)





## [3.10.1](https://github.com/randytarampi/me/compare/v3.10.0...v3.10.1) (2019-03-25)

**Note:** Version bump only for package @randy.tarampi/www





# [3.10.0](https://github.com/randytarampi/me/compare/v3.9.10...v3.10.0) (2019-03-23)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.10](https://github.com/randytarampi/me/compare/v3.9.9...v3.9.10) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.9](https://github.com/randytarampi/me/compare/v3.9.8...v3.9.9) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.8](https://github.com/randytarampi/me/compare/v3.9.7...v3.9.8) (2019-03-17)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.7](https://github.com/randytarampi/me/compare/v3.9.6...v3.9.7) (2019-03-11)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.6](https://github.com/randytarampi/me/compare/v3.9.5...v3.9.6) (2019-03-10)


### Bug Fixes

* **css:** Remove elevation on `.post--link` and `.post--words`. ([478b905](https://github.com/randytarampi/me/commit/478b905))





## [3.9.5](https://github.com/randytarampi/me/compare/v3.9.4...v3.9.5) (2019-03-08)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.4](https://github.com/randytarampi/me/compare/v3.9.3...v3.9.4) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.3](https://github.com/randytarampi/me/compare/v3.9.2...v3.9.3) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/www





## [3.9.2](https://github.com/randytarampi/me/compare/v3.9.1...v3.9.2) (2019-02-20)


### Bug Fixes

* **package:** Prefer exact versions. Again. ([34addde](https://github.com/randytarampi/me/commit/34addde))





## [3.9.1](https://github.com/randytarampi/me/compare/v3.9.0...v3.9.1) (2019-02-19)

**Note:** Version bump only for package @randy.tarampi/www





# [3.9.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.9.0) (2019-02-17)


### Features

* **package:** Add `repository.directory` field to `package.json` per https://github.com/lerna/lerna/commit/aec5023. ([9cf9a50](https://github.com/randytarampi/me/commit/9cf9a50))





# [3.8.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.8.0) (2019-02-17)

**Note:** Version bump only for package @randy.tarampi/www





## [3.7.2](https://github.com/randytarampi/me/compare/v3.7.1...v3.7.2) (2019-02-15)

**Note:** Version bump only for package @randy.tarampi/www





## [3.7.1](https://github.com/randytarampi/me/compare/v3.7.0...v3.7.1) (2019-02-13)

**Note:** Version bump only for package @randy.tarampi/www





# [3.7.0](https://github.com/randytarampi/me/compare/v3.6.0...v3.7.0) (2019-02-12)

**Note:** Version bump only for package @randy.tarampi/www





# [3.6.0](https://github.com/randytarampi/me/compare/v3.5.0...v3.6.0) (2019-02-12)


### Reverts

* chore(package): update dependencies ([90b77be](https://github.com/randytarampi/me/commit/90b77be))





## [3.5.2](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.2) (2019-02-11)


### Reverts

* chore(package): update dependencies ([90b77be](https://github.com/randytarampi/me/commit/90b77be))





## [3.5.1](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.1) (2019-02-11)


### Reverts

* chore(package): update dependencies ([90b77be](https://github.com/randytarampi/me/commit/90b77be))





# [3.5.0](https://github.com/randytarampi/me/compare/v3.4.9...v3.5.0) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.9](https://github.com/randytarampi/me/compare/v3.4.8...v3.4.9) (2019-02-10)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.8](https://github.com/randytarampi/me/compare/v3.4.7...v3.4.8) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.7](https://github.com/randytarampi/me/compare/v3.4.6...v3.4.7) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.6](https://github.com/randytarampi/me/compare/v3.4.5...v3.4.6) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.5](https://github.com/randytarampi/me/compare/v3.4.4...v3.4.5) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.4](https://github.com/randytarampi/me/compare/v3.4.3...v3.4.4) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.3](https://github.com/randytarampi/me/compare/v3.4.2...v3.4.3) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.2](https://github.com/randytarampi/me/compare/v3.4.1...v3.4.2) (2019-02-05)

**Note:** Version bump only for package @randy.tarampi/www





## [3.4.1](https://github.com/randytarampi/me/compare/v3.4.0...v3.4.1) (2019-01-30)

**Note:** Version bump only for package @randy.tarampi/www





# [3.4.0](https://github.com/randytarampi/me/compare/v3.3.3...v3.4.0) (2019-01-30)


### Features

* **service:** Polish off Facebook `Post`s per randytarampi/me.photos[#9](https://github.com/randytarampi/me/issues/9). ([e474a08](https://github.com/randytarampi/me/commit/e474a08))





## [3.3.3](https://github.com/randytarampi/me/compare/v3.3.2...v3.3.3) (2019-01-29)

**Note:** Version bump only for package @randy.tarampi/www





## [3.3.2](https://github.com/randytarampi/me/compare/v3.3.1...v3.3.2) (2019-01-24)


### Bug Fixes

* **www:** Generate a `map.html` file so we don't give crawlers 404s. ([61c70b4](https://github.com/randytarampi/me/commit/61c70b4))





## [3.3.1](https://github.com/randytarampi/me/compare/v3.3.0...v3.3.1) (2019-01-24)

**Note:** Version bump only for package @randy.tarampi/www





# [3.3.0](https://github.com/randytarampi/me/compare/v3.2.1...v3.3.0) (2019-01-23)

**Note:** Version bump only for package @randy.tarampi/www





## [3.2.1](https://github.com/randytarampi/me/compare/v3.2.0...v3.2.1) (2019-01-21)

**Note:** Version bump only for package @randy.tarampi/www





# [3.2.0](https://github.com/randytarampi/me/compare/v3.1.1...v3.2.0) (2019-01-21)

**Note:** Version bump only for package @randy.tarampi/www





## [3.1.1](https://github.com/randytarampi/me/compare/v3.1.0...v3.1.1) (2019-01-18)

**Note:** Version bump only for package @randy.tarampi/www





# [3.1.0](https://github.com/randytarampi/me/compare/v3.0.2...v3.1.0) (2019-01-18)

**Note:** Version bump only for package @randy.tarampi/www





## [3.0.2](https://github.com/randytarampi/me/compare/v3.0.1...v3.0.2) (2019-01-17)


### Bug Fixes

* **www:** Fix `.block--new .post-words` to have no elevation. ([d4a262f](https://github.com/randytarampi/me/commit/d4a262f))





## [3.0.1](https://github.com/randytarampi/me/compare/v3.0.0...v3.0.1) (2019-01-16)


### Bug Fixes

* **www:** Store and rehydrate `ui.routes` state. ([f5600af](https://github.com/randytarampi/me/commit/f5600af))





# [3.0.0](https://github.com/randytarampi/me/compare/v2.13.4...v3.0.0) (2019-01-14)


### chore

* **package:** Bump a major version. One last time. ([e1bad58](https://github.com/randytarampi/me/commit/e1bad58)), closes [#177](https://github.com/randytarampi/me/issues/177)


### BREAKING CHANGES

* **package:** There are many...
  - ad0f16f - Remove all support for `_rawFilter`.





## [2.13.4](https://github.com/randytarampi/me/compare/v2.13.3...v2.13.4) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/www





## [2.13.3](https://github.com/randytarampi/me/compare/v2.13.2...v2.13.3) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/www





## [2.13.2](https://github.com/randytarampi/me/compare/v2.13.1...v2.13.2) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/www





## [2.13.1](https://github.com/randytarampi/me/compare/v2.13.0...v2.13.1) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/www





# 2.13.0 (2019-01-14)


### Features

* **jsx:** Give `Post`s a `PostLocationComponent`. ([91adc10](https://github.com/randytarampi/me/commit/91adc10))





## [2.12.4](https://github.com/randytarampi/me/compare/v2.12.3...v2.12.4) (2018-12-29)

**Note:** Version bump only for package @randy.tarampi/www





## [2.12.3](https://github.com/randytarampi/me/compare/v2.12.2...v2.12.3) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/www





## [2.12.2](https://github.com/randytarampi/me/compare/v2.12.1...v2.12.2) (2018-12-27)


### Bug Fixes

* Don't include the ESM builds when we webpack the `pug` templates. ([59e7e34](https://github.com/randytarampi/me/commit/59e7e34))





## [2.12.1](https://github.com/randytarampi/me/compare/v2.12.0...v2.12.1) (2018-12-26)


### Bug Fixes

* Only copy the required `[@randy](https://github.com/randy).tarampi/assets/web` for the `NODE_ENV`. ([71bde2a](https://github.com/randytarampi/me/commit/71bde2a))





# [2.12.0](https://github.com/randytarampi/me/compare/v2.11.5...v2.12.0) (2018-12-24)


### Bug Fixes

* `html-webpack-plugin` needs to `excludeChunks` like `vendor` and `styles`. ([916d4ea](https://github.com/randytarampi/me/commit/916d4ea))
* Let `[@babel](https://github.com/babel)/preset-env` figure out which polyfills to load. ([57c2f90](https://github.com/randytarampi/me/commit/57c2f90))


### Features

* **www:** Serve ESM code. ([c1e615b](https://github.com/randytarampi/me/commit/c1e615b))


### Reverts

* feat(www): Serve ESM code. ([fb4597a](https://github.com/randytarampi/me/commit/fb4597a))





## [2.11.5](https://github.com/randytarampi/me/compare/v2.11.4...v2.11.5) (2018-12-22)

**Note:** Version bump only for package @randy.tarampi/www





## [2.11.4](https://github.com/randytarampi/me/compare/v2.11.3...v2.11.4) (2018-12-16)

**Note:** Version bump only for package @randy.tarampi/www





## [2.11.3](https://github.com/randytarampi/me/compare/v2.11.2...v2.11.3) (2018-12-16)


### Bug Fixes

* **jsx:** Rejig `Error` and `ErrorWrapper` so `PostsComponent`, `ResumeComponent` and `LetterComponent` can display _specific_ errors of their own. ([083bfc9](https://github.com/randytarampi/me/commit/083bfc9))


### Performance Improvements

* **jsx:** These `Component`s can actually be `PureComponent`s. ([4cd2fde](https://github.com/randytarampi/me/commit/4cd2fde))





## [2.11.2](https://github.com/randytarampi/me/compare/v2.11.1...v2.11.2) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/www





## [2.11.1](https://github.com/randytarampi/me/compare/v2.11.0...v2.11.1) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/www





# [2.11.0](https://github.com/randytarampi/me/compare/v2.10.6...v2.11.0) (2018-12-14)


### Bug Fixes

* **www:** Constrain the `.error` page height so we don't see a scrollbar. ([2486e85](https://github.com/randytarampi/me/commit/2486e85))


### Features

* **www:** Serve webpacked ESM code for clients that accept it. ([799c175](https://github.com/randytarampi/me/commit/799c175))


### Reverts

* feat(www): Serve webpacked ESM code for clients that accept it. ([08ebf06](https://github.com/randytarampi/me/commit/08ebf06))





## [2.10.6](https://github.com/randytarampi/me/compare/v2.10.5...v2.10.6) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/www





## [2.10.5](https://github.com/randytarampi/me/compare/v2.10.4...v2.10.5) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/www





## [2.10.4](https://github.com/randytarampi/me/compare/v2.10.3...v2.10.4) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/www





## [2.10.3](https://github.com/randytarampi/me/compare/v2.10.2...v2.10.3) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/www





## [2.10.2](https://github.com/randytarampi/me/compare/v2.10.1...v2.10.2) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/www





## [2.10.1](https://github.com/randytarampi/me/compare/v2.10.0...v2.10.1) (2018-12-12)


### Bug Fixes

* **jsx:** Fix `materialize-css` test setup. ([fbf64ed](https://github.com/randytarampi/me/commit/fbf64ed))





# [2.10.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.10.0) (2018-12-12)


### Bug Fixes

* **jsx:** Expect consumers of `[@randy](https://github.com/randy).tarampi/jsx` to bring their own `jquery` and `materialize-css`. ([f7b989c](https://github.com/randytarampi/me/commit/f7b989c))
* **www:** Define the ESM `babelLoaderExclusions` correctly. ([3525c07](https://github.com/randytarampi/me/commit/3525c07))
* **www:** ESLint. ([ed8dbf5](https://github.com/randytarampi/me/commit/ed8dbf5))
* **www:** Just roll with the old ES5 setup for now. ([223e579](https://github.com/randytarampi/me/commit/223e579))


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))
* **www:** Build and serve ES Modules and old ES5 code. ([2a2c81c](https://github.com/randytarampi/me/commit/2a2c81c))





# [2.9.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.9.0) (2018-12-12)


### Bug Fixes

* **jsx:** Expect consumers of `[@randy](https://github.com/randy).tarampi/jsx` to bring their own `jquery` and `materialize-css`. ([f7b989c](https://github.com/randytarampi/me/commit/f7b989c))
* **www:** Define the ESM `babelLoaderExclusions` correctly. ([3525c07](https://github.com/randytarampi/me/commit/3525c07))
* **www:** ESLint. ([ed8dbf5](https://github.com/randytarampi/me/commit/ed8dbf5))
* **www:** Just roll with the old ES5 setup for now. ([223e579](https://github.com/randytarampi/me/commit/223e579))


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))
* **www:** Build and serve ES Modules and old ES5 code. ([2a2c81c](https://github.com/randytarampi/me/commit/2a2c81c))





## [2.8.1](https://github.com/randytarampi/me/compare/v2.8.0...v2.8.1) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/www





# [2.8.0](https://github.com/randytarampi/me/compare/v2.7.0...v2.8.0) (2018-12-11)


### Features

* **www:** Add `Posts` to the home page and close [#170](https://github.com/randytarampi/me/issues/170). ([1f2e631](https://github.com/randytarampi/me/commit/1f2e631))
* **www:** Page `title` varies with page content, per [#179](https://github.com/randytarampi/me/issues/179). ([3b88bfe](https://github.com/randytarampi/me/commit/3b88bfe))





# [2.7.0](https://github.com/randytarampi/me/compare/v2.6.0...v2.7.0) (2018-12-11)


### Bug Fixes

* **www:** Don't include `src/public/sw/**` in coverage calculations. ([b86cd09](https://github.com/randytarampi/me/commit/b86cd09))


### Features

* **www:** Support a custom `swInstaller` and use it to notify the user to reload the page after an update has been downloaded. ([11b835d](https://github.com/randytarampi/me/commit/11b835d))





# [2.6.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.6.0) (2018-12-10)

**Note:** Version bump only for package @randy.tarampi/www





# [2.5.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.5.0) (2018-12-10)

**Note:** Version bump only for package @randy.tarampi/www





## [2.4.6](https://github.com/randytarampi/me/compare/v2.4.5...v2.4.6) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/www





## [2.4.5](https://github.com/randytarampi/me/compare/v2.4.4...v2.4.5) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/www





## [2.4.4](https://github.com/randytarampi/me/compare/v2.4.3...v2.4.4) (2018-12-09)


### Bug Fixes

* **webpack:** Disable workbox service worker `offlineGoogleAnalytics`. ([1812f66](https://github.com/randytarampi/me/commit/1812f66))





## [2.4.3](https://github.com/randytarampi/me/compare/v2.4.2...v2.4.3) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/www





## [2.4.2](https://github.com/randytarampi/me/compare/v2.4.1...v2.4.2) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/www





## [2.4.1](https://github.com/randytarampi/me/compare/v2.4.0...v2.4.1) (2018-12-08)

**Note:** Version bump only for package @randy.tarampi/www





# [2.4.0](https://github.com/randytarampi/me/compare/v2.3.0...v2.4.0) (2018-12-08)

**Note:** Version bump only for package @randy.tarampi/www





# [2.3.0](https://github.com/randytarampi/me/compare/v2.2.3...v2.3.0) (2018-12-06)

**Note:** Version bump only for package @randy.tarampi/www





## [2.2.3](https://github.com/randytarampi/me/compare/v2.2.2...v2.2.3) (2018-12-02)

**Note:** Version bump only for package @randy.tarampi/www





## [2.2.2](https://github.com/randytarampi/me/compare/v2.2.1...v2.2.2) (2018-11-28)


### Bug Fixes

* **js:** Consistently use `Photo.name` and `Post.name` as keys instead of hardcoded strings. ([fb41257](https://github.com/randytarampi/me/commit/fb41257)), closes [/github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5#diff-32607347f8126e6534ebc7ebaec4853](https://github.com//github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5/issues/diff-32607347f8126e6534ebc7ebaec4853)
* **js:** Explicitly give `Post` and `Photo` classes a `type` so we can rely on that instead of the `class`'s `name`, which seems to get rekt in the minification process. ([113058b](https://github.com/randytarampi/me/commit/113058b)), closes [/github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5#diff-32607347f8126e6534ebc7ebaec4853](https://github.com//github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5/issues/diff-32607347f8126e6534ebc7ebaec4853)





## [2.2.1](https://github.com/randytarampi/me/compare/v2.2.0...v2.2.1) (2018-11-28)

**Note:** Version bump only for package @randy.tarampi/www





# [2.2.0](https://github.com/randytarampi/me/compare/v2.1.4...v2.2.0) (2018-11-27)


### Features

* **www:** Adjust `CampaignLink`s per dfdac6e1890a77f57ccbf78cbb9f189e7fdb7be6. ([90da1d9](https://github.com/randytarampi/me/commit/90da1d9))





## [2.1.4](https://github.com/randytarampi/me/compare/v2.1.3...v2.1.4) (2018-11-27)

**Note:** Version bump only for package @randy.tarampi/www





## [2.1.3](https://github.com/randytarampi/me/compare/v2.1.2...v2.1.3) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/www





## [2.1.2](https://github.com/randytarampi/me/compare/v2.1.1...v2.1.2) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/www





## [2.1.1](https://github.com/randytarampi/me/compare/v2.1.0...v2.1.1) (2018-11-25)

**Note:** Version bump only for package @randy.tarampi/www





# [2.1.0](https://github.com/randytarampi/me/compare/v2.0.7...v2.1.0) (2018-11-25)


### Bug Fixes

* **jsx:** `renderSwipeableRoutes` renders child routes. ([831c0cf](https://github.com/randytarampi/me/commit/831c0cf))
* **jsx:** Pass routes `props` along to `*RouteHandler`. ([1a878cc](https://github.com/randytarampi/me/commit/1a878cc))
* **jsx:** Suppress iterated `Tab` `key` warning. ([4b5fb1d](https://github.com/randytarampi/me/commit/4b5fb1d))


### Features

* **jsx:** Polish off support for viewing `Post`s by `tags`, per [#76](https://github.com/randytarampi/me/issues/76). ([fa0b60e](https://github.com/randytarampi/me/commit/fa0b60e))





## [2.0.7](https://github.com/randytarampi/me/compare/v2.0.6...v2.0.7) (2018-11-25)

**Note:** Version bump only for package @randy.tarampi/www





## [2.0.6](https://github.com/randytarampi/me/compare/v2.0.5...v2.0.6) (2018-11-24)

**Note:** Version bump only for package @randy.tarampi/www





## [2.0.5](https://github.com/randytarampi/me/compare/v2.0.4...v2.0.5) (2018-11-23)

**Note:** Version bump only for package @randy.tarampi/www





## [2.0.4](https://github.com/randytarampi/me/compare/v2.0.3...v2.0.4) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/www





## [2.0.3](https://github.com/randytarampi/me/compare/v2.0.2...v2.0.3) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/www





## [2.0.2](https://github.com/randytarampi/me/compare/v2.0.1...v2.0.2) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/www





## [2.0.1](https://github.com/randytarampi/me/compare/v2.0.0...v2.0.1) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/www





# [2.0.0](https://github.com/randytarampi/me/compare/v1.7.2...v2.0.0) (2018-11-20)


### Bug Fixes

* **www:** Fix link to `service` instead of `posts`. ([e52da59](https://github.com/randytarampi/me/commit/e52da59))





## [1.7.2](https://github.com/randytarampi/me/compare/v1.7.1...v1.7.2) (2018-11-19)


### Bug Fixes

* Fix bad references to `[@randy](https://github.com/randy).tarampi/js`. ([336bdc2](https://github.com/randytarampi/me/commit/336bdc2))
* Fix bad references to `[@randy](https://github.com/randy).tarampi/jsx`. ([3fdec20](https://github.com/randytarampi/me/commit/3fdec20))





## [1.7.1](https://github.com/randytarampi/me/compare/v1.7.0...v1.7.1) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/www





# [1.7.0](https://github.com/randytarampi/me/compare/v1.6.3...v1.7.0) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/www





## [1.6.3](https://github.com/randytarampi/me/compare/v1.6.2...v1.6.3) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/www





## [1.6.2](https://github.com/randytarampi/me/compare/v1.6.1...v1.6.2) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/www





## [1.6.1](https://github.com/randytarampi/me/compare/v1.6.0...v1.6.1) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/www





# [1.6.0](https://github.com/randytarampi/me/compare/v1.5.3...v1.6.0) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/www





## [1.5.3](https://github.com/randytarampi/me/compare/v1.5.2...v1.5.3) (2018-11-15)


### Bug Fixes

* **www:** Remove `.text` from the home page content. ([f487f09](https://github.com/randytarampi/me/commit/f487f09))





## [1.5.2](https://github.com/randytarampi/me/compare/v1.5.1...v1.5.2) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/www





## [1.5.1](https://github.com/randytarampi/me/compare/v1.5.0...v1.5.1) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/www





# [1.5.0](https://github.com/randytarampi/me/compare/v1.4.0...v1.5.0) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/www





# [1.4.0](https://github.com/randytarampi/me/compare/v1.3.9...v1.4.0) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.9](https://github.com/randytarampi/me/compare/v1.3.8...v1.3.9) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.8](https://github.com/randytarampi/me/compare/v1.3.7...v1.3.8) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.7](https://github.com/randytarampi/me/compare/v1.3.6...v1.3.7) (2018-11-08)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.6](https://github.com/randytarampi/me/compare/v1.3.5...v1.3.6) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.5](https://github.com/randytarampi/me/compare/v1.3.4...v1.3.5) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.4](https://github.com/randytarampi/me/compare/v1.3.3...v1.3.4) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.3](https://github.com/randytarampi/me/compare/v1.3.2...v1.3.3) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.2](https://github.com/randytarampi/me/compare/v1.3.1...v1.3.2) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/www





## [1.3.1](https://github.com/randytarampi/me/compare/v1.3.0...v1.3.1) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/www





# [1.3.0](https://github.com/randytarampi/me/compare/v1.2.5...v1.3.0) (2018-11-06)


### Features

* **jsx:** `configureStore` and `configureOfflineStore` take `middleware`. ([5ab0fff](https://github.com/randytarampi/me/commit/5ab0fff))





## [1.2.5](https://github.com/randytarampi/me/compare/v1.2.4...v1.2.5) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/www





## [1.2.4](https://github.com/randytarampi/me/compare/v1.2.3...v1.2.4) (2018-11-05)


### Bug Fixes

* **package:** `lib` now lives in `src/lib`. ([84cced2](https://github.com/randytarampi/me/commit/84cced2))





## [1.2.3](https://github.com/randytarampi/me/compare/v1.2.2...v1.2.3) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/www





## [1.2.2](https://github.com/randytarampi/me/compare/v1.2.1...v1.2.2) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/www





## [1.2.1](https://github.com/randytarampi/me/compare/v1.2.0...v1.2.1) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/www





# [1.2.0](https://github.com/randytarampi/me/compare/v1.1.8...v1.2.0) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/www





## [1.1.8](https://github.com/randytarampi/me/compare/v1.1.7...v1.1.8) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/www





## [1.1.7](https://github.com/randytarampi/me/compare/v1.1.6...v1.1.7) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/www





## [1.1.6](https://github.com/randytarampi/me/compare/v1.1.5...v1.1.6) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/www





## [1.1.5](https://github.com/randytarampi/me/compare/v1.1.4...v1.1.5) (2018-11-03)


### Bug Fixes

* **package:** Fix for `connected-react-router^5.0.0`, per [#183](https://github.com/randytarampi/me/issues/183). ([1119b69](https://github.com/randytarampi/me/commit/1119b69))
* **package:** Fix to `materialize-css@0.100.2`, for `react-materialize`. ([8aef31f](https://github.com/randytarampi/me/commit/8aef31f))





## [1.1.4](https://github.com/randytarampi/me/compare/v1.1.3...v1.1.4) (2018-11-03)


### Bug Fixes

* **jsx:** `configureStore` -> `configureOfflineStore`, and add plain `configureStore` from [c79241c9df71a1a9da829b3a38573c40e3bc9b48](https://github.com/randytarampi/me/blob/c79241c9df71a1a9da829b3a38573c40e3bc9b48/packages/jsx/src/lib/store/configureStore.js). ([690e21a](https://github.com/randytarampi/me/commit/690e21a))





## [1.1.3](https://github.com/randytarampi/me/compare/v1.1.2...v1.1.3) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/www





## [1.1.2](https://github.com/randytarampi/me/compare/v1.1.1...v1.1.2) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/www





## [1.1.1](https://github.com/randytarampi/me/compare/v1.1.0...v1.1.1) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/www





# [1.1.0](https://github.com/randytarampi/me/compare/v1.0.2...v1.1.0) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/www





## [1.0.2](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.2) (2018-11-01)


### Bug Fixes

* **package:** Packages don't `build` on `prepare` when `$IS_PUBLISHING`. ([44f196e](https://github.com/randytarampi/me/commit/44f196e))





## [1.0.1](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.1) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/www





# [1.0.0](https://github.com/randytarampi/me/compare/v0.48.0...v1.0.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/www





# [0.48.0](https://github.com/randytarampi/me/compare/v0.47.22...v0.48.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.22](https://github.com/randytarampi/me/compare/v0.47.21...v0.47.22) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.21](https://github.com/randytarampi/me/compare/v0.47.20...v0.47.21) (2018-10-31)


### Bug Fixes

* **travis:** Don't `build` on `prepare` when `$IS_PUBLISHING`. ([6cbf3c8](https://github.com/randytarampi/me/commit/6cbf3c8))


### Reverts

* chore(babel): `useBuiltIns: "entry"` -> `useBuiltIns: "usage"`. ([803e94d](https://github.com/randytarampi/me/commit/803e94d))





## [0.47.20](https://github.com/randytarampi/me/compare/v0.47.19...v0.47.20) (2018-10-31)


### Bug Fixes

* **travis:** Only rebuild on `prepack` when `$RELEASE` and `$CI`. ([f76a911](https://github.com/randytarampi/me/commit/f76a911))





## [0.47.19](https://github.com/randytarampi/me/compare/v0.47.18...v0.47.19) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.18](https://github.com/randytarampi/me/compare/v0.47.17...v0.47.18) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.17](https://github.com/randytarampi/me/compare/v0.47.16...v0.47.17) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.16](https://github.com/randytarampi/me/compare/v0.47.15...v0.47.16) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.15](https://github.com/randytarampi/me/compare/v0.47.14...v0.47.15) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.14](https://github.com/randytarampi/me/compare/v0.47.13...v0.47.14) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.13](https://github.com/randytarampi/me/compare/v0.47.12...v0.47.13) (2018-10-30)


### Bug Fixes

* **css:** Don't bother with `node-sass-tilde-importer`. ([31e9361](https://github.com/randytarampi/me/commit/31e9361))
* **package:** Fix inverted logic in 2bbe750e51d43f389ca8fb688fd8db8ab78ec9d0. ([118b1a2](https://github.com/randytarampi/me/commit/118b1a2))
* **posts:** Build `prd` assets for release once. ([2bbe750](https://github.com/randytarampi/me/commit/2bbe750))
* Remove `package-lock`s. ([b2bf2db](https://github.com/randytarampi/me/commit/b2bf2db))
* **travis:** Turns out Travis uses `sh` instead of `bash`, so make these standard conditionals. ([76fef6b](https://github.com/randytarampi/me/commit/76fef6b))





## [0.47.12](https://github.com/randytarampi/me/compare/v0.47.11...v0.47.12) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/www







**Note:** Version bump only for package @randy.tarampi/www





## [0.47.10](https://github.com/randytarampi/me/compare/v0.47.9...v0.47.10) (2018-10-29)


### Bug Fixes

* **package:** Just nuke all these `package-lock`s for now. ([a6c7d72](https://github.com/randytarampi/me/commit/a6c7d72))
* **www:** `workbox-webpack-plugin` is actually a `devDependency`. ([f676871](https://github.com/randytarampi/me/commit/f676871))





## [0.47.9](https://github.com/randytarampi/me/compare/v0.47.8...v0.47.9) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.8](https://github.com/randytarampi/me/compare/v0.47.7...v0.47.8) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.7](https://github.com/randytarampi/me/compare/v0.47.6...v0.47.7) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.6](https://github.com/randytarampi/me/compare/v0.47.5...v0.47.6) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.5](https://github.com/randytarampi/me/compare/v0.47.4...v0.47.5) (2018-10-29)


### Bug Fixes

* **www:** RSS Feed link should actually open in a new tab. ([d0ba7a0](https://github.com/randytarampi/me/commit/d0ba7a0))





## [0.47.4](https://github.com/randytarampi/me/compare/v0.47.3...v0.47.4) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.3](https://github.com/randytarampi/me/compare/v0.47.2...v0.47.3) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/www





## [0.47.2](https://github.com/randytarampi/me/compare/v0.47.1...v0.47.2) (2018-10-28)


### Bug Fixes

* **package:** Use `materialize@0.100.2`. ([f737259](https://github.com/randytarampi/me/commit/f737259))





## [0.47.1](https://github.com/randytarampi/me/compare/v0.47.0...v0.47.1) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/www





# [0.47.0](https://github.com/randytarampi/me/compare/v0.46.1...v0.47.0) (2018-10-28)


### Features

* **www:** Shill my RSS feed on `/`. ([f386e05](https://github.com/randytarampi/me/commit/f386e05)), closes [randytarampi/me.blog#3](https://github.com/randytarampi/me.blog/issues/3)





## [0.46.1](https://github.com/randytarampi/me/compare/v0.46.0...v0.46.1) (2018-10-26)

**Note:** Version bump only for package @randy.tarampi/www





# [0.46.0](https://github.com/randytarampi/me/compare/v0.45.8...v0.46.0) (2018-10-26)


### Bug Fixes

* **www:** `redux-offline` also needs to know things about `LetterSection`s. ([e82ca73](https://github.com/randytarampi/me/commit/e82ca73))
* **www:** Don't cache API responses. ([9747ef9](https://github.com/randytarampi/me/commit/9747ef9))


### Features

* **www:** `redux-offline` persists `Person`s properly. ([7adff23](https://github.com/randytarampi/me/commit/7adff23))
* **www:** `redux-offline` persists `Post`s properly. ([2e08933](https://github.com/randytarampi/me/commit/2e08933))
* **www:** `redux-offline` persists `Resume` sub-entities properly. ([5e90b41](https://github.com/randytarampi/me/commit/5e90b41))
* **www:** Initial work integrating `redux-offline`. ([24e93f2](https://github.com/randytarampi/me/commit/24e93f2))





## [0.45.8](https://github.com/randytarampi/me/compare/v0.45.7...v0.45.8) (2018-10-24)


### Bug Fixes

* **www:** Run builds with `CAMPAIGN_SOURCE` and `CAMPAIGN_CONTENT`. ([5bd93ec](https://github.com/randytarampi/me/commit/5bd93ec))





## [0.45.7](https://github.com/randytarampi/me/compare/v0.45.6...v0.45.7) (2018-10-22)

**Note:** Version bump only for package @randy.tarampi/www





## [0.45.6](https://github.com/randytarampi/me/compare/v0.45.5...v0.45.6) (2018-10-21)


### Bug Fixes

* **www:** Service worker caches consistently `purgeOnQuotaError`. ([9982f79](https://github.com/randytarampi/me/commit/9982f79))





## [0.45.5](https://github.com/randytarampi/me/compare/v0.45.4...v0.45.5) (2018-10-21)

**Note:** Version bump only for package @randy.tarampi/www





## [0.45.4](https://github.com/randytarampi/me/compare/v0.45.3...v0.45.4) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/www





## [0.45.3](https://github.com/randytarampi/me/compare/v0.45.2...v0.45.3) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/www





## [0.45.2](https://github.com/randytarampi/me/compare/v0.45.1...v0.45.2) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/www





## [0.45.1](https://github.com/randytarampi/me/compare/v0.45.0...v0.45.1) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/www





# [0.45.0](https://github.com/randytarampi/me/compare/v0.44.0...v0.45.0) (2018-10-20)


### Features

* **assets:** Use separate favicons and splash screens for each environment. ([e1b799e](https://github.com/randytarampi/me/commit/e1b799e))





# [0.44.0](https://github.com/randytarampi/me/compare/v0.43.13...v0.44.0) (2018-10-19)


### Bug Fixes

* **www:** Only precache my signature, everything else can just get cached when it comes down. ([c0438ff](https://github.com/randytarampi/me/commit/c0438ff))


### Features

* **www:** `$crisp` callbacks dispatch redux actions. ([90ad97d](https://github.com/randytarampi/me/commit/90ad97d))





## [0.43.13](https://github.com/randytarampi/me/compare/v0.43.12...v0.43.13) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.12](https://github.com/randytarampi/me/compare/v0.43.11...v0.43.12) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.11](https://github.com/randytarampi/me/compare/v0.43.10...v0.43.11) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.10](https://github.com/randytarampi/me/compare/v0.43.9...v0.43.10) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.9](https://github.com/randytarampi/me/compare/v0.43.8...v0.43.9) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.8](https://github.com/randytarampi/me/compare/v0.43.7...v0.43.8) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.7](https://github.com/randytarampi/me/compare/v0.43.6...v0.43.7) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.6](https://github.com/randytarampi/me/compare/v0.43.5...v0.43.6) (2018-10-17)


### Bug Fixes

* **www:** Also cache the Crisp chat JS file. ([6b233d6](https://github.com/randytarampi/me/commit/6b233d6))
* **www:** Also need to copy the CNAME to `/docs` on release. ([283a870](https://github.com/randytarampi/me/commit/283a870))





## [0.43.5](https://github.com/randytarampi/me/compare/v0.43.4...v0.43.5) (2018-10-17)


### Bug Fixes

* **www:** Throw in the towel and just serve everything out of `/docs`. ([91a09fe](https://github.com/randytarampi/me/commit/91a09fe))





## [0.43.4](https://github.com/randytarampi/me/compare/v0.43.3...v0.43.4) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/www





## [0.43.3](https://github.com/randytarampi/me/compare/v0.43.2...v0.43.3) (2018-10-17)


### Bug Fixes

* **www:** Don't include `unsupportedPath` in the sitemap. ([3b04ab5](https://github.com/randytarampi/me/commit/3b04ab5))
* **www:** Just precache all my `assets`. ([721d86c](https://github.com/randytarampi/me/commit/721d86c))
* **www:** Precache `html` files correctly. ([8f7d381](https://github.com/randytarampi/me/commit/8f7d381))
* **www:** Precache `html` files explicitly out of `/`. ([f2bc410](https://github.com/randytarampi/me/commit/f2bc410))
* **www:** Properly define a webpack `publicPath`. ([68e33f5](https://github.com/randytarampi/me/commit/68e33f5)), closes [/github.com/GoogleChrome/workbox/issues/1227#issuecomment-428277030](https://github.com//github.com/GoogleChrome/workbox/issues/1227/issues/issuecomment-428277030)
* **www:** Serve the `manifest.json` alongside `index.html`. ([fb71364](https://github.com/randytarampi/me/commit/fb71364))





## [0.43.2](https://github.com/randytarampi/me/compare/v0.43.1...v0.43.2) (2018-10-16)


### Bug Fixes

* **www:** Consolidate the service worker caches. ([1d73a0d](https://github.com/randytarampi/me/commit/1d73a0d))
* **www:** Make `Sitemap` absolute in `robots.txt`. ([0cdd1c1](https://github.com/randytarampi/me/commit/0cdd1c1))
* **www:** Service worker needs `navigateFallback` defined. ([4bb211c](https://github.com/randytarampi/me/commit/4bb211c))





## [0.43.1](https://github.com/randytarampi/me/compare/v0.43.0...v0.43.1) (2018-10-16)


### Bug Fixes

* **www:** Also cache `html` files. ([7421d3d](https://github.com/randytarampi/me/commit/7421d3d))
* **www:** We need to copy the `precache-manifest` to the root directory. ([e5d3245](https://github.com/randytarampi/me/commit/e5d3245))





# [0.43.0](https://github.com/randytarampi/me/compare/v0.42.2...v0.43.0) (2018-10-16)


### Bug Fixes

* **www:** `external` cache has 100 `maxEntries`. ([9667f65](https://github.com/randytarampi/me/commit/9667f65))
* **www:** `external` cache will `purgeOnQuotaError`. ([035a720](https://github.com/randytarampi/me/commit/035a720))
* **www:** Need to copy Roboto fonts 'cause of `materialize-css@0.100.2`. ([b82782b](https://github.com/randytarampi/me/commit/b82782b))


### Features

* **www:** Add a basic service worker that caches some assets. ([f1e8ab7](https://github.com/randytarampi/me/commit/f1e8ab7))
* **www:** Also see if we can cache `posts.postsUrl` responses. ([90966c6](https://github.com/randytarampi/me/commit/90966c6))





## [0.42.2](https://github.com/randytarampi/me/compare/v0.42.1...v0.42.2) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/www





## [0.42.1](https://github.com/randytarampi/me/compare/v0.42.0...v0.42.1) (2018-10-16)


### Bug Fixes

* **jsx:** `ConnectedSwipeableTabs` grabs `Tab`s off the `routes`. ([6c71e1f](https://github.com/randytarampi/me/commit/6c71e1f))
* **jsx:** Couple `indexedRoutes` to the idea of "routes with tabs". ([1d79d88](https://github.com/randytarampi/me/commit/1d79d88))





# [0.42.0](https://github.com/randytarampi/me/compare/v0.41.7...v0.42.0) (2018-10-15)


### Bug Fixes

* **jsx:** `renderSwipeableRoutes` only renders the best matching route. ([6ed752c](https://github.com/randytarampi/me/commit/6ed752c))


### Features

* **www:** `/(photos|words)` -> `/blog`. ([5c83275](https://github.com/randytarampi/me/commit/5c83275))





## [0.41.7](https://github.com/randytarampi/me/compare/v0.41.6...v0.41.7) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/www





## [0.41.6](https://github.com/randytarampi/me/compare/v0.41.5...v0.41.6) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/www





## [0.41.5](https://github.com/randytarampi/me/compare/v0.41.4...v0.41.5) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/www





## [0.41.4](https://github.com/randytarampi/me/compare/v0.41.3...v0.41.4) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/www





## [0.41.3](https://github.com/randytarampi/me/compare/v0.41.2...v0.41.3) (2018-10-15)


### Bug Fixes

* **www:** Add more test coverage to get over the 80% threshold. ([dfd187d](https://github.com/randytarampi/me/commit/dfd187d))





## [0.41.2](https://github.com/randytarampi/me/compare/v0.41.1...v0.41.2) (2018-10-14)

**Note:** Version bump only for package @randy.tarampi/www





## [0.41.1](https://github.com/randytarampi/me/compare/v0.41.0...v0.41.1) (2018-10-13)

**Note:** Version bump only for package @randy.tarampi/www





# [0.41.0](https://github.com/randytarampi/me/compare/v0.40.19...v0.41.0) (2018-10-13)


### Features

* **www:** Use `react-swipeable-views` to knock off [#145](https://github.com/randytarampi/me/issues/145). ([c79241c](https://github.com/randytarampi/me/commit/c79241c))





## [0.40.19](https://github.com/randytarampi/me/compare/v0.40.18...v0.40.19) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/www





## [0.40.18](https://github.com/randytarampi/me/compare/v0.40.17...v0.40.18) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/www





## [0.40.17](https://github.com/randytarampi/me/compare/v0.40.16...v0.40.17) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/www





## [0.40.16](https://github.com/randytarampi/me/compare/v0.40.15...v0.40.16) (2018-10-09)

**Note:** Version bump only for package @randy.tarampi/www





## [0.40.15](https://github.com/randytarampi/me/compare/v0.40.14...v0.40.15) (2018-10-05)

**Note:** Version bump only for package @randy.tarampi/www





## [0.40.14](https://github.com/randytarampi/me/compare/v0.40.13...v0.40.14) (2018-10-04)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.13"></a>
## [0.40.13](https://github.com/randytarampi/me/compare/v0.40.12...v0.40.13) (2018-09-30)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.12"></a>
## [0.40.12](https://github.com/randytarampi/me/compare/v0.40.11...v0.40.12) (2018-09-30)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.11"></a>
## [0.40.11](https://github.com/randytarampi/me/compare/v0.40.10...v0.40.11) (2018-09-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.10"></a>
## [0.40.10](https://github.com/randytarampi/me/compare/v0.40.9...v0.40.10) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.9"></a>
## [0.40.9](https://github.com/randytarampi/me/compare/v0.40.8...v0.40.9) (2018-09-26)


### Bug Fixes

* **jsx:** Add the `raf/polyfill` while I'm in here. ([f970386](https://github.com/randytarampi/me/commit/f970386))





<a name="0.40.8"></a>
## [0.40.8](https://github.com/randytarampi/me/compare/v0.40.7...v0.40.8) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.7"></a>
## [0.40.7](https://github.com/randytarampi/me/compare/v0.40.6...v0.40.7) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.6"></a>
## [0.40.6](https://github.com/randytarampi/me/compare/v0.40.5...v0.40.6) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.5"></a>
## [0.40.5](https://github.com/randytarampi/me/compare/v0.40.4...v0.40.5) (2018-09-25)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.4"></a>
## [0.40.4](https://github.com/randytarampi/me/compare/v0.40.3...v0.40.4) (2018-09-25)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.3"></a>
## [0.40.3](https://github.com/randytarampi/me/compare/v0.40.2...v0.40.3) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.2"></a>
## [0.40.2](https://github.com/randytarampi/me/compare/v0.40.1...v0.40.2) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.1"></a>
## [0.40.1](https://github.com/randytarampi/me/compare/v0.40.0...v0.40.1) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.40.0"></a>
# [0.40.0](https://github.com/randytarampi/me/compare/v0.39.13...v0.40.0) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.13"></a>
## [0.39.13](https://github.com/randytarampi/me/compare/v0.39.12...v0.39.13) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.12"></a>
## [0.39.12](https://github.com/randytarampi/me/compare/v0.39.11...v0.39.12) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.11"></a>
## [0.39.11](https://github.com/randytarampi/me/compare/v0.39.10...v0.39.11) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.10"></a>
## [0.39.10](https://github.com/randytarampi/me/compare/v0.39.9...v0.39.10) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.9"></a>
## [0.39.9](https://github.com/randytarampi/me/compare/v0.39.8...v0.39.9) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.8"></a>
## [0.39.8](https://github.com/randytarampi/me/compare/v0.39.7...v0.39.8) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.7"></a>
## [0.39.7](https://github.com/randytarampi/me/compare/v0.39.6...v0.39.7) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.6"></a>
## [0.39.6](https://github.com/randytarampi/me/compare/v0.39.5...v0.39.6) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.5"></a>
## [0.39.5](https://github.com/randytarampi/me/compare/v0.39.4...v0.39.5) (2018-09-22)


### Bug Fixes

* **resume:** Split out `jsonresume-theme` from `[@randy](https://github.com/randy).tarampi/resume`. ([abf0005](https://github.com/randytarampi/me/commit/abf0005))


### Reverts

* chore(www): Bring polyfills in before `vendor`. ([03e0d8c](https://github.com/randytarampi/me/commit/03e0d8c))





<a name="0.39.4"></a>
## [0.39.4](https://github.com/randytarampi/me/compare/v0.39.3...v0.39.4) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.3"></a>
## [0.39.3](https://github.com/randytarampi/me/compare/v0.39.2...v0.39.3) (2018-09-22)


### Bug Fixes

* Rely on `prepack` to `NODE_ENV=prd npm run build`. ([6438959](https://github.com/randytarampi/me/commit/6438959))





<a name="0.39.2"></a>
## [0.39.2](https://github.com/randytarampi/me/compare/v0.39.1...v0.39.2) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.1"></a>
## [0.39.1](https://github.com/randytarampi/me/compare/v0.39.0...v0.39.1) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.39.0"></a>
# [0.39.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.39.0) (2018-09-22)


### Bug Fixes

* **letters:** Fix copy/pasta'd `letters` source directory. ([8efe337](https://github.com/randytarampi/me/commit/8efe337))


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.38.0"></a>
# [0.38.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.38.0) (2018-09-22)


### Bug Fixes

* **letters:** Fix copy/pasta'd `letters` source directory. ([8efe337](https://github.com/randytarampi/me/commit/8efe337))


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.37.0"></a>
# [0.37.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.37.0) (2018-09-22)


### Bug Fixes

* **letters:** Fix copy/pasta'd `letters` source directory. ([8efe337](https://github.com/randytarampi/me/commit/8efe337))


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.36.0"></a>
# [0.36.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.36.0) (2018-09-21)


### Bug Fixes

* **letters:** Fix copy/pasta'd `letters` source directory. ([8efe337](https://github.com/randytarampi/me/commit/8efe337))


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.35.0"></a>
# [0.35.0](https://github.com/randytarampi/me/compare/v0.34.3...v0.35.0) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.34.3"></a>
## [0.34.3](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.3) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.34.2"></a>
## [0.34.2](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.2) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.34.1"></a>
## [0.34.1](https://github.com/randytarampi/me/compare/v0.34.0...v0.34.1) (2018-09-19)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.34.0"></a>
# [0.34.0](https://github.com/randytarampi/me/compare/v0.33.2...v0.34.0) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.33.2"></a>
## [0.33.2](https://github.com/randytarampi/me/compare/v0.33.1...v0.33.2) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.33.1"></a>
## [0.33.1](https://github.com/randytarampi/me/compare/v0.33.0...v0.33.1) (2018-09-18)


### Bug Fixes

* **views:** Set canonical URLs correctly. ([178d3eb](https://github.com/randytarampi/me/commit/178d3eb))





<a name="0.33.0"></a>
# [0.33.0](https://github.com/randytarampi/me/compare/v0.32.1...v0.33.0) (2018-09-18)


### Features

* **www:** Build sitemaps. ([b3e4823](https://github.com/randytarampi/me/commit/b3e4823))


### Reverts

* chore: Use `react-materialize@3.0.0-beta.0`. ([62289f0](https://github.com/randytarampi/me/commit/62289f0))





<a name="0.32.1"></a>
## [0.32.1](https://github.com/randytarampi/me/compare/v0.32.0...v0.32.1) (2018-09-17)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.32.0"></a>
# [0.32.0](https://github.com/randytarampi/me/compare/v0.31.7...v0.32.0) (2018-09-17)


### Bug Fixes

* Try fixing iOS 6 Safari and IE<=10 brokenness by adding `[@babel](https://github.com/babel)/plugin-transform-proto-to-assign`. ([59b4cc7](https://github.com/randytarampi/me/commit/59b4cc7))


### Features

* Add some basic structured data to our pages per [#25](https://github.com/randytarampi/me/issues/25). ([a513c63](https://github.com/randytarampi/me/commit/a513c63))





<a name="0.31.7"></a>
## [0.31.7](https://github.com/randytarampi/me/compare/v0.31.6...v0.31.7) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.31.6"></a>
## [0.31.6](https://github.com/randytarampi/me/compare/v0.31.5...v0.31.6) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.31.5"></a>
## [0.31.5](https://github.com/randytarampi/me/compare/v0.31.4...v0.31.5) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.31.4"></a>
## [0.31.4](https://github.com/randytarampi/me/compare/v0.31.3...v0.31.4) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.31.3"></a>
## [0.31.3](https://github.com/randytarampi/me/compare/v0.31.2...v0.31.3) (2018-09-15)


### Bug Fixes

* **www:** Encapsulate `Main` content in a `Container`. ([3829891](https://github.com/randytarampi/me/commit/3829891))





<a name="0.31.2"></a>
## [0.31.2](https://github.com/randytarampi/me/compare/v0.31.1...v0.31.2) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.31.1"></a>
## [0.31.1](https://github.com/randytarampi/me/compare/v0.31.0...v0.31.1) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.30.0"></a>
# [0.30.0](https://github.com/randytarampi/me/compare/v0.29.1...v0.30.0) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.29.1"></a>
## [0.29.1](https://github.com/randytarampi/me/compare/v0.29.0...v0.29.1) (2018-09-14)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.29.0"></a>
# [0.29.0](https://github.com/randytarampi/me/compare/v0.28.0...v0.29.0) (2018-09-14)


### Features

* **config:** Pull more details about `me` into the config, per [#54](https://github.com/randytarampi/me/issues/54). ([c198fdd](https://github.com/randytarampi/me/commit/c198fdd)), closes [#25](https://github.com/randytarampi/me/issues/25)





<a name="0.28.0"></a>
# [0.28.0](https://github.com/randytarampi/me/compare/v0.27.1...v0.28.0) (2018-09-13)


### Features

* **letter:** Redux `letter` per [#68](https://github.com/randytarampi/me/issues/68). ([1faf9f2](https://github.com/randytarampi/me/commit/1faf9f2)), closes [#69](https://github.com/randytarampi/me/issues/69) [#55](https://github.com/randytarampi/me/issues/55)





<a name="0.27.1"></a>
## [0.27.1](https://github.com/randytarampi/me/compare/v0.27.0...v0.27.1) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.27.0"></a>
# [0.27.0](https://github.com/randytarampi/me/compare/v0.26.1...v0.27.0) (2018-09-13)


### Features

* **resume:** Redux `resume` per [#69](https://github.com/randytarampi/me/issues/69). ([10544a4](https://github.com/randytarampi/me/commit/10544a4)), closes [#67](https://github.com/randytarampi/me/issues/67) [#68](https://github.com/randytarampi/me/issues/68)





<a name="0.26.1"></a>
## [0.26.1](https://github.com/randytarampi/me/compare/v0.26.0...v0.26.1) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.26.0"></a>
# [0.26.0](https://github.com/randytarampi/me/compare/v0.25.4...v0.26.0) (2018-09-12)


### Features

* Close [#24](https://github.com/randytarampi/me/issues/24) and fully flesh out module's public interfaces. ([0042eda](https://github.com/randytarampi/me/commit/0042eda)), closes [#67](https://github.com/randytarampi/me/issues/67)





<a name="0.25.4"></a>
## [0.25.4](https://github.com/randytarampi/me/compare/v0.25.3...v0.25.4) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.25.3"></a>
## [0.25.3](https://github.com/randytarampi/me/compare/v0.25.2...v0.25.3) (2018-09-11)


### Bug Fixes

* **www:** Fix reference broken in a8f9a049680397e577b969b2ae5f94debf1f9237. ([4cd20ee](https://github.com/randytarampi/me/commit/4cd20ee))





<a name="0.25.2"></a>
## [0.25.2](https://github.com/randytarampi/me/compare/v0.25.1...v0.25.2) (2018-09-11)


### Bug Fixes

* **www:** Also add `letter.html` file so we don't fall on the `404.html`. ([54f5af7](https://github.com/randytarampi/me/commit/54f5af7))





<a name="0.25.1"></a>
## [0.25.1](https://github.com/randytarampi/me/compare/v0.25.0...v0.25.1) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.25.0"></a>
# [0.25.0](https://github.com/randytarampi/me/compare/v0.24.7...v0.25.0) (2018-09-11)


### Features

* **www:** Start serving up a generic `letter`. ([aecbd51](https://github.com/randytarampi/me/commit/aecbd51)), closes [#55](https://github.com/randytarampi/me/issues/55) [#68](https://github.com/randytarampi/me/issues/68)





<a name="0.24.6"></a>
## [0.24.6](https://github.com/randytarampi/me/compare/v0.24.5...v0.24.6) (2018-09-10)


### Bug Fixes

* **www:** Add pages for `blog`, `photos`, `words` and `resume`. ([516f37d](https://github.com/randytarampi/me/commit/516f37d))





<a name="0.24.5"></a>
## [0.24.5](https://github.com/randytarampi/me/compare/v0.24.4...v0.24.5) (2018-09-10)


### Bug Fixes

* **package:** update materialize-css to version 1.0.0 ([5cefe80](https://github.com/randytarampi/me/commit/5cefe80))





<a name="0.24.4"></a>
## [0.24.4](https://github.com/randytarampi/me/compare/v0.24.3...v0.24.4) (2018-09-09)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.24.3"></a>
## [0.24.3](https://github.com/randytarampi/me/compare/v0.24.2...v0.24.3) (2018-09-09)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.24.2"></a>
## [0.24.2](https://github.com/randytarampi/me/compare/v0.24.1...v0.24.2) (2018-09-09)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.24.1"></a>
## [0.24.1](https://github.com/randytarampi/me/compare/v0.24.0...v0.24.1) (2018-09-07)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.24.0"></a>
# [0.24.0](https://github.com/randytarampi/me/compare/v0.23.12...v0.24.0) (2018-09-06)


### Features

* **jsx:** Add more flavour to my browser logger messages. ([a730d1c](https://github.com/randytarampi/me/commit/a730d1c))





<a name="0.23.12"></a>
## [0.23.12](https://github.com/randytarampi/me/compare/v0.23.11...v0.23.12) (2018-09-06)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.11"></a>
## [0.23.11](https://github.com/randytarampi/me/compare/v0.23.10...v0.23.11) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.10"></a>
## [0.23.10](https://github.com/randytarampi/me/compare/v0.23.9...v0.23.10) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.9"></a>
## [0.23.9](https://github.com/randytarampi/me/compare/v0.23.8...v0.23.9) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.8"></a>
## [0.23.8](https://github.com/randytarampi/me/compare/v0.23.7...v0.23.8) (2018-09-04)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.7"></a>
## [0.23.7](https://github.com/randytarampi/me/compare/v0.23.6...v0.23.7) (2018-09-04)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.6"></a>
## [0.23.6](https://github.com/randytarampi/me/compare/v0.23.5...v0.23.6) (2018-09-04)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.5"></a>
## [0.23.5](https://github.com/randytarampi/me/compare/v0.23.4...v0.23.5) (2018-09-04)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.4"></a>
## [0.23.4](https://github.com/randytarampi/me/compare/v0.23.3...v0.23.4) (2018-09-03)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.3"></a>
## [0.23.3](https://github.com/randytarampi/me/compare/v0.23.2...v0.23.3) (2018-09-03)


### Bug Fixes

* **jsx:** Fix these duplicated `intro-hello-bear`s in the DOM. ([5abb866](https://github.com/randytarampi/me/commit/5abb866))





<a name="0.23.2"></a>
## [0.23.2](https://github.com/randytarampi/me/compare/v0.23.1...v0.23.2) (2018-09-02)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.1"></a>
## [0.23.1](https://github.com/randytarampi/me/compare/v0.23.0...v0.23.1) (2018-09-02)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.23.0"></a>
# [0.23.0](https://github.com/randytarampi/me/compare/v0.22.9...v0.23.0) (2018-09-02)


### Features

* Use bunyan for logging per [#78](https://github.com/randytarampi/me/issues/78). ([d03610b](https://github.com/randytarampi/me/commit/d03610b)), closes [#81](https://github.com/randytarampi/me/issues/81) [#81](https://github.com/randytarampi/me/issues/81)





<a name="0.22.9"></a>
## [0.22.9](https://github.com/randytarampi/me/compare/v0.22.8...v0.22.9) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.8"></a>
## [0.22.8](https://github.com/randytarampi/me/compare/v0.22.7...v0.22.8) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.7"></a>
## [0.22.7](https://github.com/randytarampi/me/compare/v0.22.6...v0.22.7) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.6"></a>
## [0.22.6](https://github.com/randytarampi/me/compare/v0.22.5...v0.22.6) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.5"></a>
## [0.22.5](https://github.com/randytarampi/me/compare/v0.22.4...v0.22.5) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.4"></a>
## [0.22.4](https://github.com/randytarampi/me/compare/v0.22.3...v0.22.4) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.3"></a>
## [0.22.3](https://github.com/randytarampi/me/compare/v0.22.2...v0.22.3) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.2"></a>
## [0.22.2](https://github.com/randytarampi/me/compare/v0.22.1...v0.22.2) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.1"></a>
## [0.22.1](https://github.com/randytarampi/me/compare/v0.22.0...v0.22.1) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.22.0"></a>
# [0.22.0](https://github.com/randytarampi/me/compare/v0.21.0...v0.22.0) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.21.0"></a>
# [0.21.0](https://github.com/randytarampi/me/compare/v0.20.6...v0.21.0) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.6"></a>
## [0.20.6](https://github.com/randytarampi/me/compare/v0.20.5...v0.20.6) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.5"></a>
## [0.20.5](https://github.com/randytarampi/me/compare/v0.20.4...v0.20.5) (2018-08-30)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.4"></a>
## [0.20.4](https://github.com/randytarampi/me/compare/v0.20.3...v0.20.4) (2018-08-29)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.3"></a>
## [0.20.3](https://github.com/randytarampi/me/compare/v0.20.2...v0.20.3) (2018-08-29)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.2"></a>
## [0.20.2](https://github.com/randytarampi/me/compare/v0.20.1...v0.20.2) (2018-08-29)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.1"></a>
## [0.20.1](https://github.com/randytarampi/me/compare/v0.20.0...v0.20.1) (2018-08-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.20.0"></a>
# [0.20.0](https://github.com/randytarampi/me/compare/v0.19.6...v0.20.0) (2018-08-28)


### Bug Fixes

* **jsx:** JSX tests also define a JSDOM `global.document`. ([fbd50d7](https://github.com/randytarampi/me/commit/fbd50d7))
* **www:** Fix copy/pasta on the home page. ([1ad1a03](https://github.com/randytarampi/me/commit/1ad1a03))


### Features

* **jsx:** Reduxify `ʕ•ᴥ•ʔ`s. ([8726f68](https://github.com/randytarampi/me/commit/8726f68)), closes [#16](https://github.com/randytarampi/me/issues/16)
* **www:** Also link to merch. ([f160d0d](https://github.com/randytarampi/me/commit/f160d0d))





<a name="0.19.6"></a>
## [0.19.6](https://github.com/randytarampi/me/compare/v0.19.5...v0.19.6) (2018-08-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.19.5"></a>
## [0.19.5](https://github.com/randytarampi/me/compare/v0.19.4...v0.19.5) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.19.4"></a>
## [0.19.4](https://github.com/randytarampi/me/compare/v0.19.3...v0.19.4) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.19.3"></a>
## [0.19.3](https://github.com/randytarampi/me/compare/v0.19.2...v0.19.3) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.19.2"></a>
## [0.19.2](https://github.com/randytarampi/me/compare/v0.19.1...v0.19.2) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.19.1"></a>
## [0.19.1](https://github.com/randytarampi/me/compare/v0.19.0...v0.19.1) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.19.0"></a>
# [0.19.0](https://github.com/randytarampi/me/compare/v0.18.4...v0.19.0) (2018-08-27)


### Bug Fixes

* **jsx:** Fix broken 404 pages. ([18847d0](https://github.com/randytarampi/me/commit/18847d0))


### Features

* **jsx:** Automagically show the error page when we encounter an error. ([7b1e953](https://github.com/randytarampi/me/commit/7b1e953))
* Use `Immutable` everywhere per [#23](https://github.com/randytarampi/me/issues/23). ([#62](https://github.com/randytarampi/me/issues/62)) ([656d981](https://github.com/randytarampi/me/commit/656d981)), closes [#12](https://github.com/randytarampi/me/issues/12)





<a name="0.18.4"></a>
## [0.18.4](https://github.com/randytarampi/me/compare/v0.18.3...v0.18.4) (2018-08-26)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.18.3"></a>
## [0.18.3](https://github.com/randytarampi/me/compare/v0.18.2...v0.18.3) (2018-08-25)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.18.2"></a>
## [0.18.2](https://github.com/randytarampi/me/compare/v0.18.1...v0.18.2) (2018-08-24)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.18.1"></a>
## [0.18.1](https://github.com/randytarampi/me/compare/v0.18.0...v0.18.1) (2018-08-24)


### Bug Fixes

* User facing URLs should be `https`, and rooted at `www.randytarampi.ca`. ([f3ee4ea](https://github.com/randytarampi/me/commit/f3ee4ea))





<a name="0.18.0"></a>
# [0.18.0](https://github.com/randytarampi/me/compare/v0.17.1...v0.18.0) (2018-08-24)


### Bug Fixes

* **resume:** Fix style building regression introduced in 02a3e11b1cd92b965d74d4a1dfaf0900d8771938. ([a8c7442](https://github.com/randytarampi/me/commit/a8c7442))
* Centralize most of the webpack configuration. ([9e44bb4](https://github.com/randytarampi/me/commit/9e44bb4))


### Features

* **resume:** Add a `Projects` section and link tracking. ([#53](https://github.com/randytarampi/me/issues/53)) ([d8e2ac2](https://github.com/randytarampi/me/commit/d8e2ac2)), closes [#46](https://github.com/randytarampi/me/issues/46) [#19](https://github.com/randytarampi/me/issues/19)
* **resume:** Add PDF resume link tracking via a `CampaignLink`. ([0547bd5](https://github.com/randytarampi/me/commit/0547bd5)), closes [#19](https://github.com/randytarampi/me/issues/19)





<a name="0.17.1"></a>
## [0.17.1](https://github.com/randytarampi/me/compare/v0.17.0...v0.17.1) (2018-08-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.17.0"></a>
# [0.17.0](https://github.com/randytarampi/me/compare/v0.16.5...v0.17.0) (2018-08-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.16.5"></a>
## [0.16.5](https://github.com/randytarampi/me/compare/v0.16.4...v0.16.5) (2018-08-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.16.4"></a>
## [0.16.4](https://github.com/randytarampi/me/compare/v0.16.3...v0.16.4) (2018-08-23)


### Bug Fixes

* **www:** Load `query-string` and other modules using babel. ([41ec9b4](https://github.com/randytarampi/me/commit/41ec9b4))





<a name="0.16.3"></a>
## [0.16.3](https://github.com/randytarampi/me/compare/v0.16.2...v0.16.3) (2018-08-23)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.16.2"></a>
## [0.16.2](https://github.com/randytarampi/me/compare/v0.16.1...v0.16.2) (2018-08-21)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.16.1"></a>
## [0.16.1](https://github.com/randytarampi/me/compare/v0.16.0...v0.16.1) (2018-08-20)


### Bug Fixes

* **jsx:** Fix the link to my resume off the main page. ([7e598bf](https://github.com/randytarampi/me/commit/7e598bf))





<a name="0.16.0"></a>
# [0.16.0](https://github.com/randytarampi/me/compare/v0.15.0...v0.16.0) (2018-08-20)


### Bug Fixes

* **www:** Fix error centering on mobile. ([3ddb39d](https://github.com/randytarampi/me/commit/3ddb39d))





<a name="0.15.0"></a>
# [0.15.0](https://github.com/randytarampi/me/compare/v0.14.3...v0.15.0) (2018-08-19)


### Features

* **sentry:** Upload sentry artifacts for `dev` builds. ([508cff4](https://github.com/randytarampi/me/commit/508cff4))





<a name="0.14.0"></a>
# [0.14.0](https://github.com/randytarampi/me/compare/v0.13.1...v0.14.0) (2018-08-18)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.13.0"></a>
# [0.13.0](https://github.com/randytarampi/me/compare/v0.12.1...v0.13.0) (2018-08-17)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.12.0"></a>
# [0.12.0](https://github.com/randytarampi/me/compare/v0.11.3...v0.12.0) (2018-08-17)


### Bug Fixes

* **ci:** Just use `lerna run` to run `cover` and `test` where appropriate. ([81be267](https://github.com/randytarampi/me/commit/81be267))


### Features

* **views:** Add `[@randy](https://github.com/randy).tarampi/views` because all this pug duplication is gross. ([0309dd4](https://github.com/randytarampi/me/commit/0309dd4))





<a name="0.11.3"></a>
## [0.11.3](https://github.com/randytarampi/me/compare/v0.11.2...v0.11.3) (2018-08-15)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.11.2"></a>
## [0.11.2](https://github.com/randytarampi/me/compare/v0.11.1...v0.11.2) (2018-08-15)


### Bug Fixes

* **www:** Link on the home page sends a text instead of trying to call. ([1f014bd](https://github.com/randytarampi/me/commit/1f014bd))
* **www:** Link on the home page sends an email with some text content. ([fc3d306](https://github.com/randytarampi/me/commit/fc3d306))





<a name="0.11.0"></a>
# [0.11.0](https://github.com/randytarampi/me/compare/v0.10.9...v0.11.0) (2018-08-14)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.10.8"></a>
## [0.10.8](https://github.com/randytarampi/me/compare/v0.10.7...v0.10.8) (2018-08-12)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.10.7"></a>
## [0.10.7](https://github.com/randytarampi/me/compare/v0.10.6...v0.10.7) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.10.6"></a>
## [0.10.6](https://github.com/randytarampi/me/compare/v0.10.5...v0.10.6) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.10.5"></a>
## [0.10.5](https://github.com/randytarampi/me/compare/v0.10.4...v0.10.5) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.10.4"></a>
## [0.10.4](https://github.com/randytarampi/me/compare/v0.10.3...v0.10.4) (2018-08-11)


### Bug Fixes

* **www:** Fix `Intro` styles. ([f68225f](https://github.com/randytarampi/me/commit/f68225f))





<a name="0.10.3"></a>
## [0.10.3](https://github.com/randytarampi/me/compare/v0.10.2...v0.10.3) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.10.0"></a>
# [0.10.0](https://github.com/randytarampi/me/compare/v0.9.1...v0.10.0) (2018-08-10)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.9.1"></a>
## [0.9.1](https://github.com/randytarampi/me/compare/v0.9.0...v0.9.1) (2018-08-10)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.9.0"></a>
# [0.9.0](https://github.com/randytarampi/me/compare/v0.8.2...v0.9.0) (2018-08-10)


### Bug Fixes

* **js:** Add `[@randy](https://github.com/randy).tarampi/js` as a dependency of `www`. ([6629226](https://github.com/randytarampi/me/commit/6629226))


### Features

* **www:** Add a 404 page. ([ecd0a00](https://github.com/randytarampi/me/commit/ecd0a00)), closes [#28](https://github.com/randytarampi/me/issues/28)





<a name="0.8.2"></a>
## [0.8.2](https://github.com/randytarampi/me/compare/v0.8.1...v0.8.2) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.8.1"></a>
## [0.8.1](https://github.com/randytarampi/me/compare/v0.8.0...v0.8.1) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.8.0"></a>
# [0.8.0](https://github.com/randytarampi/me/compare/v0.7.0...v0.8.0) (2018-08-08)


### Bug Fixes

* **www:** No `overflow-x: hidden` on `.block__bear`. ([b1ce86b](https://github.com/randytarampi/me/commit/b1ce86b))


### Features

* **www:** Cleanup responsive styles per random tourist feedback. ([cfad368](https://github.com/randytarampi/me/commit/cfad368))
* **www:** Do the whole SEO thing because a random CV writer told me to. ([ece11fd](https://github.com/randytarampi/me/commit/ece11fd))





<a name="0.7.0"></a>
# [0.7.0](https://github.com/randytarampi/me/compare/v0.6.8...v0.7.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.6.5"></a>
## [0.6.5](https://github.com/randytarampi/me/compare/v0.6.4...v0.6.5) (2018-08-06)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.6.2"></a>
## [0.6.2](https://github.com/randytarampi/me/compare/v0.6.1...v0.6.2) (2018-08-04)


### Bug Fixes

* **www:** Fix client side page titles. ([946b7d3](https://github.com/randytarampi/me/commit/946b7d3)), closes [#22](https://github.com/randytarampi/me/issues/22)





<a name="0.6.1"></a>
## [0.6.1](https://github.com/randytarampi/me/compare/v0.6.0...v0.6.1) (2018-08-04)


### Bug Fixes

* **travis:** Fix broken deploy caused by e812d8a914397280b80406e365f274b8297173cd. ([1c38756](https://github.com/randytarampi/me/commit/1c38756))
* **www:** Hack around the fontawesome font copying issue. ([e812d8a](https://github.com/randytarampi/me/commit/e812d8a)), closes [#21](https://github.com/randytarampi/me/issues/21)
* **www:** More missing fontawesome font diagnosis per 58bd1331292461641c03805be47db84e91f04f51. ([fea25c8](https://github.com/randytarampi/me/commit/fea25c8))
* **www:** More missing fontawesome font diagnosis per 6b7c37f39cd7239ae29e0fedd92ead8074e1fba9. ([58bd133](https://github.com/randytarampi/me/commit/58bd133))





<a name="0.6.0"></a>
# [0.6.0](https://github.com/randytarampi/me/compare/v0.5.1...v0.6.0) (2018-08-03)


### Bug Fixes

* **www:** More missing fontawesome font diagnosis per ae8b63d46850ce58cda03381bccd5a4a27f23323. ([6b7c37f](https://github.com/randytarampi/me/commit/6b7c37f))





<a name="0.5.0"></a>
# [0.5.0](https://github.com/randytarampi/me/compare/v0.4.0...v0.5.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.4.0"></a>
# [0.4.0](https://github.com/randytarampi/me/compare/v0.3.2...v0.4.0) (2018-08-03)


### Bug Fixes

* **travis:** Actually copy assets to the `www` and `resume` root directories on deploy. ([28f4421](https://github.com/randytarampi/me/commit/28f4421))


### Features

* **favicon:** Add a variety of favicons. ([0552c1f](https://github.com/randytarampi/me/commit/0552c1f))
* **resume:** Make an actually decent PDF resume. ([7678c86](https://github.com/randytarampi/me/commit/7678c86)), closes [#9](https://github.com/randytarampi/me/issues/9) [#10](https://github.com/randytarampi/me/issues/10) [#5](https://github.com/randytarampi/me/issues/5)





<a name="0.3.1"></a>
## [0.3.1](https://github.com/randytarampi/me/compare/v0.3.0...v0.3.1) (2018-08-01)


### Bug Fixes

* **travis:** Actually copy assets to the `www` and `resume` root directories on deploy. ([5399301](https://github.com/randytarampi/me/commit/5399301))





<a name="0.3.0"></a>
# [0.3.0](https://github.com/randytarampi/me/compare/v0.2.0...v0.3.0) (2018-08-01)


### Bug Fixes

* **webpack:** Take another shot at fixing webpack HMR. ([12186d6](https://github.com/randytarampi/me/commit/12186d6))
* **www:** Fix Webpack HMR configuration. ([8184b02](https://github.com/randytarampi/me/commit/8184b02))


### Features

* **jsx:** Add a `ServerReduxRoot` that mirrors `ClientReduxRoot`. ([fb04cc1](https://github.com/randytarampi/me/commit/fb04cc1))
* **resume:** Use react SSR instead of handlebars. ([c6f6ae6](https://github.com/randytarampi/me/commit/c6f6ae6))
* **www:** Make `resume` available at https://www.randytarampi.ca/resume. ([faf278c](https://github.com/randytarampi/me/commit/faf278c))





<a name="0.2.0"></a>
# [0.2.0](https://github.com/randytarampi/me/compare/v0.1.11...v0.2.0) (2018-07-30)


### Bug Fixes

* **css:** Fix the pulling in of `css` assets during builds. ([d3c270d](https://github.com/randytarampi/me/commit/d3c270d))


### Features

* **resume:** Style `resume` consistently with the rest of the app. ([#2](https://github.com/randytarampi/me/issues/2)) ([9c2fa27](https://github.com/randytarampi/me/commit/9c2fa27))





<a name="0.1.11"></a>
## [0.1.11](https://github.com/randytarampi/me/compare/v0.1.10...v0.1.11) (2018-07-28)


### Bug Fixes

* **webpack:** The commit env variable in Travis land is `TRAVIS_COMMIT`. ([e32f8ea](https://github.com/randytarampi/me/commit/e32f8ea))
* **www:** Don't require babel to parse `webpack.config.js`. ([3a778c6](https://github.com/randytarampi/me/commit/3a778c6))





<a name="0.1.10"></a>
## [0.1.10](https://github.com/randytarampi/me/compare/v0.1.9...v0.1.10) (2018-07-28)


### Bug Fixes

* Use `webpack-sentry-plugin` instead of `[@sentry](https://github.com/sentry)/webpack-plugin`. ([5522bab](https://github.com/randytarampi/me/commit/5522bab))
* **travis:** Only build `docs` for `www` on deploy. ([e7146ff](https://github.com/randytarampi/me/commit/e7146ff))





<a name="0.1.9"></a>
## [0.1.9](https://github.com/randytarampi/me/compare/v0.1.8...v0.1.9) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.8"></a>
## [0.1.8](https://github.com/randytarampi/me/compare/v0.1.7...v0.1.8) (2018-07-28)


### Bug Fixes

* **www:** Actually move the built `html` files into the root directory. ([36da20f](https://github.com/randytarampi/me/commit/36da20f))





<a name="0.1.7"></a>
## [0.1.7](https://github.com/randytarampi/me/compare/v0.1.6...v0.1.7) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.6"></a>
## [0.1.6](https://github.com/randytarampi/me/compare/v0.1.5...v0.1.6) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.5"></a>
## [0.1.5](https://github.com/randytarampi/me/compare/v0.1.4...v0.1.5) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.4"></a>
## [0.1.4](https://github.com/randytarampi/me/compare/v0.1.3...v0.1.4) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.3"></a>
## [0.1.3](https://github.com/randytarampi/me/compare/v0.1.2...v0.1.3) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.2"></a>
## [0.1.2](https://github.com/randytarampi/me/compare/v0.1.1...v0.1.2) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.1"></a>
## [0.1.1](https://github.com/randytarampi/me/compare/v0.1.0...v0.1.1) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.1.0"></a>
# [0.1.0](https://github.com/randytarampi/me/compare/v0.0.11...v0.1.0) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.0.11"></a>
## [0.0.11](https://github.com/randytarampi/me/compare/v0.0.10...v0.0.11) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/www





<a name="0.0.10"></a>
## [0.0.10](https://github.com/randytarampi/me/compare/v0.0.9...v0.0.10) (2018-07-27)


### Bug Fixes

* **www:** Only build and add assets on `Deploy`. ([0131302](https://github.com/randytarampi/me/commit/0131302))
* **www:** This is actually `[@randy](https://github.com/randy).tarampi/www`. ([7a7991b](https://github.com/randytarampi/me/commit/7a7991b))





<a name="0.0.9"></a>
## [0.0.9](https://github.com/randytarampi/me/compare/v0.0.8...v0.0.9) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/web





<a name="0.0.8"></a>
## [0.0.8](https://github.com/randytarampi/me/compare/v0.0.7...v0.0.8) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/web





<a name="0.0.7"></a>
## [0.0.7](https://github.com/randytarampi/me/compare/v0.0.6...v0.0.7) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/web





<a name="0.0.6"></a>
## 0.0.6 (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/web
