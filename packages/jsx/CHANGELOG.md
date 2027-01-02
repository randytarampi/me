# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.1.4](https://github.com/randytarampi/me/compare/v8.1.3...v8.1.4) (2027-01-02)

**Note:** Version bump only for package @randy.tarampi/jsx





# [8.1.0](https://github.com/randytarampi/me/compare/v8.0.0...v8.1.0) (2026-12-31)

### Bug Fixes

* **a11y:** expose selected swipeable tabs ([9cb1325](https://github.com/randytarampi/me/commit/9cb13251e5fbba2ef551df9cba7d3fca0a8afdc2))
* **blog:** enable V5 for deployed dev ([d6e5a6b](https://github.com/randytarampi/me/commit/d6e5a6be0ac048bd25ad72860ebc9de67a4b8908))
* **build:** let library build scripts inherit the caller's env instead ([ce0886f](https://github.com/randytarampi/me/commit/ce0886f570b8a347a60388d1f74faa60d7263a61))
* declare the build binaries each package actually invokes ([7e2bb8d](https://github.com/randytarampi/me/commit/7e2bb8d4d4a15f9a77545352c9976adddfda9c17))
* delete 26 zombie .snyk files and gate release on CI success. No publishing without testing. 🧪 ([67b89a7](https://github.com/randytarampi/me/commit/67b89a7a8a17c07da9329db6f34490b04ec5cbed))
* **deps:** yarn patch react-materialize function-component defaultProps for React 19 ([c77b35f](https://github.com/randytarampi/me/commit/c77b35fab5fcd045402f87f638fff0d2d1ee0096))
* disable dev telemetry ([34798b4](https://github.com/randytarampi/me/commit/34798b40ab607a9afaa500a3fb4190465b5e2857))
* fix css package's Sass build, spurious act() warnings, and redux-persist keyPath errors ([d700c7e](https://github.com/randytarampi/me/commit/d700c7e79c571219a2634de40744d216e5541dc4))
* **jsx,letter,www:** restore wrapper-level defaultProps on connected containers ([d3e044f](https://github.com/randytarampi/me/commit/d3e044fe9910ad3859999e8b9d8d67b13c7b7c78))
* **jsx:** align post card prop contracts ([f3d46df](https://github.com/randytarampi/me/commit/f3d46dfb314fa6c83b46b37a41c332a3a19efcab))
* **jsx:** anchor marker icons at their visual centres ([2b5b98e](https://github.com/randytarampi/me/commit/2b5b98ec7461b065ad78b1c4a319f0de118363a9))
* **jsx:** arm card reveal transition once instead of toggling on map motion listeners ([60506d1](https://github.com/randytarampi/me/commit/60506d1180f44b7c2478021a2a4786785ecee811))
* **jsx:** content-measure text map cards and ease overlay transitions ([08e9c4c](https://github.com/randytarampi/me/commit/08e9c4c8f328826e6bcc85706135d547a8df562e))
* **jsx:** declare HistoryRouter's props and pass children positionally ([702f15d](https://github.com/randytarampi/me/commit/702f15d1c847b4f3e02f0c68c41692c9162c0616))
* **jsx:** don't cancel an in-flight posts request on duplicate edge notifications ([f86f9fd](https://github.com/randytarampi/me/commit/f86f9fd3bca1da5b632be632590e552eb94927f2))
* **jsx:** drop path builtin from reactRouter.cjs. Webpack 5 doesn't polyfill node core modules and Can't resolve 'path' kills the browser build. String ops do the same job. ([06cdbf3](https://github.com/randytarampi/me/commit/06cdbf34b2425ed20d8d06df69a4d79fcd0be527))
* **jsx:** fix @googlemaps/markerclusterer named-import interop under real ESM ([96ce7b8](https://github.com/randytarampi/me/commit/96ce7b8dcd2c9070de49a6e3d2e5d55978bf849a))
* **jsx:** guard blog infinite loading against double-fire ([0a7f586](https://github.com/randytarampi/me/commit/0a7f586e7d65c507adcbbdbb19e4d4770b372cea))
* **jsx:** guard post card overlay lifecycle ([73895c8](https://github.com/randytarampi/me/commit/73895c8b2839804622674fa10a3757c55deadb62))
* **jsx:** honour the public feed route prop ([1bd5c35](https://github.com/randytarampi/me/commit/1bd5c355c4c600c24d079a7c02f4dd7efbc93358))
* **jsx:** isolate route-bound feed state ([f417849](https://github.com/randytarampi/me/commit/f417849c04f752846a29cc3f39bc155c34f8ab79))
* **jsx:** keep the loading indicator up until map tiles paint ([36d527d](https://github.com/randytarampi/me/commit/36d527d59b1e2f12b46ecf992b44e3ea2dc44958))
* **jsx:** make MarkerClusterer import work in both webpack and Node ([a575d94](https://github.com/randytarampi/me/commit/a575d94e22e0c3b7e2fbbd2a7441ae08807e2860))
* **jsx:** make runtime navigation authoritative ([a2b376b](https://github.com/randytarampi/me/commit/a2b376b72e5c0dbc415e0116f0ebebfedfd38d18))
* **jsx:** manage post markers imperatively to stop per-pan setOptions churn ([c7144ae](https://github.com/randytarampi/me/commit/c7144ae025543a9488f3eba2898493df397c5271))
* **jsx:** move @sentry/browser to correct alphabetical position in dependencies ([ca53ad9](https://github.com/randytarampi/me/commit/ca53ad9f4eeba23c088a374ec0383e85bae5eee6))
* **jsx:** move PostLocationComponent's mapId default into the connect closure ([48a862f](https://github.com/randytarampi/me/commit/48a862ff80089a66a2b755297ca39d8cec526b25))
* **jsx:** name the one JSX-bearing source file `.jsx` ([11dcae9](https://github.com/randytarampi/me/commit/11dcae9a0e794451247fd41deee348e5ba777e19))
* **jsx:** only mount 404 when no other route matches ([da96a0c](https://github.com/randytarampi/me/commit/da96a0c853205a60aa35e0b651415a8dc8af612a))
* **jsx:** pan opened post cards fully into the map viewport ([cf51e83](https://github.com/randytarampi/me/commit/cf51e83b9ff1ccd326fea1a7c8a5f7b3d2169854))
* **jsx:** persist V5 pagination cursors ([64c9653](https://github.com/randytarampi/me/commit/64c9653cb19ad0fa57a08ce00c489aea8fd0b1e1))
* **jsx:** preserve subtype redirects during tab sync ([06cc806](https://github.com/randytarampi/me/commit/06cc80641a1a867808d9c1b676e833db9eefdb72))
* **jsx:** reconcile post card heights after paint ([c94ba72](https://github.com/randytarampi/me/commit/c94ba72cfc76f8beac648031544b8319c45e5d3f))
* **jsx:** recover from stale feed cursors ([bfa3b9a](https://github.com/randytarampi/me/commit/bfa3b9aeacf11b0204cb21bd42de50aa1c5640f4))
* **jsx:** release the infinite-load guard before render reconciliation ([8aaf785](https://github.com/randytarampi/me/commit/8aaf785ef12bf0a92ddf5b2dd428e152b1a50eb3))
* **jsx:** remove reactRouter.cjs's Node-only dynamic-require hack ([d54d2d3](https://github.com/randytarampi/me/commit/d54d2d311e9beb721e431bb71fe0de9bfed4fcee))
* **jsx:** repair invalid destructuring in four component tests ([ee0ea52](https://github.com/randytarampi/me/commit/ee0ea5211f3e760b5407a67d0cee002b6f53204a))
* **jsx:** replace abandoned react-google-maps with [@vis](https://github.com/vis).gl/react-google-maps ([caa3b10](https://github.com/randytarampi/me/commit/caa3b106cdc4d87a79832aa628455a7d745e3a55))
* **jsx:** reseed clusterer when map instance changes ([538a46f](https://github.com/randytarampi/me/commit/538a46fe2f4f89395b1e507ecf2fc56d45cdac06))
* **jsx:** restore defaultProps semantics as destructure defaults for React 19 ([d359281](https://github.com/randytarampi/me/commit/d359281e429eb3545897b8bb09be4c5220a7dc83))
* **jsx:** restore frameless map post cards ([0e92630](https://github.com/randytarampi/me/commit/0e92630099f4a02337e03bf4f2b5fa3d10232f3b))
* **jsx:** restore nested route matching and titles ([91a2103](https://github.com/randytarampi/me/commit/91a2103be5a4b532b621bda5ddee75622adb82e1))
* **jsx:** restore viewport-sized map cards ([cc5fefc](https://github.com/randytarampi/me/commit/cc5fefc456538a3c1c4bcf5f5ef5a9c7820dbb44))
* **jsx:** resync materialize tabs after mount ([997276b](https://github.com/randytarampi/me/commit/997276b5e97f9cc61baccb9b2cca39b3940000fe))
* **jsx:** retry tab sync after route updates ([a4f0054](https://github.com/randytarampi/me/commit/a4f0054dfee2d6cc58e53f02c683c2c93ac6d0bc))
* **jsx:** satisfy eslint on the imperative post-marker component ([93f07dd](https://github.com/randytarampi/me/commit/93f07ddcbf9784badaae937e4fe7b78a00473bb3))
* **jsx:** scope stored post cursors to their producing query ([acabee0](https://github.com/randytarampi/me/commit/acabee044f13e6c02fac77c0eb9698609b0043a1))
* **jsx:** select map media for device pixel ratio ([e244156](https://github.com/randytarampi/me/commit/e24415644b4bad4c803485e1613eb0b253ffb322))
* **jsx:** show the standard project spinner while the map loads ([4890c48](https://github.com/randytarampi/me/commit/4890c489ed056763bc6bfa41938b515da5bb3228))
* **jsx:** stabilise overlay lifecycle ([f170c58](https://github.com/randytarampi/me/commit/f170c583c13a97cd779256bbc7060a97e32ce6b4))
* **jsx:** steady native map cards ([dafd637](https://github.com/randytarampi/me/commit/dafd63762f1bfc07f22e8d973d2ea61947c7d317))
* **jsx:** support Materialize tab link collections ([db27e81](https://github.com/randytarampi/me/commit/db27e819eefc43119b8f25db99b0e55bf0c8f26d))
* **jsx:** Suppress card transition while the map is moving ([a22ec11](https://github.com/randytarampi/me/commit/a22ec11e0590d2bbb41edc9cb121a8009857e57e))
* **jsx:** suppress map interaction idle fetches ([a80d1e8](https://github.com/randytarampi/me/commit/a80d1e827405f7845350eec285ff229c59045e2b))
* **jsx:** sync tabs after materialize mount ([7537807](https://github.com/randytarampi/me/commit/753780721578b7e5e73e959453256a42e612a7e8))
* **jsx:** sync tabs from the live route ([0501971](https://github.com/randytarampi/me/commit/05019711be7236fb335c83126f0b354cc8ee8f05))
* **jsx:** use a namespace import for immutable in reactShim ([249ef39](https://github.com/randytarampi/me/commit/249ef39cd46837659fa7c117b13163fe6134f3d3))
* **letter:** unwrap CJS interop for schema-dot-org-json-ld-components ([d69c53b](https://github.com/randytarampi/me/commit/d69c53bac4737cd7498df20431db7fa9641aecc9)), closes [#945](https://github.com/randytarampi/me/issues/945)
* **posts:** restore date-published blog pagination ([4080bc1](https://github.com/randytarampi/me/commit/4080bc16623a1a71fa23636177a20e54f9da5674))
* **routes:** honour nested route handlers ([9115800](https://github.com/randytarampi/me/commit/91158008b6f445cd7d58dde289af762354b03e53))
* **routing:** preserve nested subtype paths ([da55aca](https://github.com/randytarampi/me/commit/da55aca86f617d114ec6fd01b16f79b7b3b6869c))
* separate preuninstall from clean, use lerna run clean in clean.sh ([6daa335](https://github.com/randytarampi/me/commit/6daa335800dd46fe8968f7154b637a30d0e15046))
* **test:** point nyc at babel.register.cjs ([71f13a2](https://github.com/randytarampi/me/commit/71f13a2170dffa6fe9f3a293640558a096ce2480))
* **test:** report coverage instead of gating on a threshold nobody set ([21f2ded](https://github.com/randytarampi/me/commit/21f2ded6ba89275b5ee06d5197a7482fb3a9153d))
* **test:** stop nyc re-registering Babel in every child process ([4be8bf7](https://github.com/randytarampi/me/commit/4be8bf75c69c3fd5e43378f738a16601c91fb44f))
* **ui:** clear tab selection on unknown routes ([109ee34](https://github.com/randytarampi/me/commit/109ee34b44abb1f5ec8122dd4b3c2af3a7d6df4b))
* **workspaces:** run prepack/kill:server scripts through a real shell ([2324112](https://github.com/randytarampi/me/commit/232411257ae6702f4f5a2ff6692df2dd1b95e29f))

### Features

* **posts:** add V5 public feed pagination ([e634a09](https://github.com/randytarampi/me/commit/e634a096c51ddb141fb2abfbca91992e5a01246e))


# [8.0.0](https://github.com/randytarampi/me/compare/v7.0.1...v8.0.0) (2026-06-28)


### Bug Fixes

* **build:** make it actually build. Babel 8 dropped bugfixes, Docker doesn't need a TTY. 🤦‍♂️ ([1823e4f](https://github.com/randytarampi/me/commit/1823e4f9a8599e62eb538de16125108d661fe66e))
* **jsx:** stop react-router from blowing up the test harness. Targeted requires instead of the ESM-only root. 🤞 ([1ce4d73](https://github.com/randytarampi/me/commit/1ce4d73006601b19143b129f7982c5561a5ff564))
* upgrade react-swipeable-views from 0.13.9 to 0.14.0 ([8cab1aa](https://github.com/randytarampi/me/commit/8cab1aae3c70be179f867d0018538bf8b1ff9ef5))
* upgrade react-swipeable-views-utils from 0.13.9 to 0.14.0 ([97f5124](https://github.com/randytarampi/me/commit/97f5124ff60a3496f4852c1229fcbdf57a1c06fa))


### chore

* **package:** Upgrade :allthethings:. ([533e87e](https://github.com/randytarampi/me/commit/533e87e4f39e13cc5e007b70cb760346c7f7bdad))
* **package:** Upgrade packages for 2020-11-22. ([1d6dc26](https://github.com/randytarampi/me/commit/1d6dc260baf7de78aa571b50830c7f8359b3b1fd))


### Features

* **jsx:** migrate to React 19 + enzyme compat shim + react-router v7 + redux-thunk v3 + immutable v5 ([58b86ed](https://github.com/randytarampi/me/commit/58b86ed3a1d7f2cd80761eba49ea15bafc7cd898))


### BREAKING CHANGES

* **package:** Also upgrade packages to support `node^12.22` (dropping support for `node<=10`), which is about to go unsupported this year anyways, but hey...

Signed-off-by: Randy Tarampi <rt@randytarampi.ca>
* **package:** Drop support for node@8





# [7.0.0](https://github.com/randytarampi/me/compare/v6.3.5...v7.0.0) (2020-10-19)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.3.4](https://github.com/randytarampi/me/compare/v6.3.3...v6.3.4) (2020-09-23)


### Bug Fixes

* **package:** Upgrade packages for 2020-09-23. ([40b9654](https://github.com/randytarampi/me/commit/40b965499f1dcf6f232c8d6e31b6b699f8da9da2))





## [6.3.2](https://github.com/randytarampi/me/compare/v6.3.1...v6.3.2) (2020-08-30)


### Bug Fixes

* **jsx:** Downgrade to history^4.10.1. ([796096f](https://github.com/randytarampi/me/commit/796096fb2e07750aa2ddb4563ef8616dde719d74))





## [6.3.1](https://github.com/randytarampi/me/compare/v6.3.0...v6.3.1) (2020-08-29)


### Bug Fixes

* **package:** Bump packages for security updates (2020-08-29) ([ed0ea39](https://github.com/randytarampi/me/commit/ed0ea390730cd15ac879f2b1aba6f0acb3d03742)), closes [/github.com/randytarampi/slamscan/pull/131#issuecomment-669014514](https://github.com//github.com/randytarampi/slamscan/pull/131/issues/issuecomment-669014514) [/github.com/randytarampi/lwip/pull/47#issuecomment-669576137](https://github.com//github.com/randytarampi/lwip/pull/47/issues/issuecomment-669576137) [/github.com/randytarampi/lwip/pull/46#issuecomment-669587798](https://github.com//github.com/randytarampi/lwip/pull/46/issues/issuecomment-669587798) [/github.com/randytarampi/pseudolocalize/pull/43#issuecomment-669639431](https://github.com//github.com/randytarampi/pseudolocalize/pull/43/issues/issuecomment-669639431) [/github.com/randytarampi/pseudolocalize/pull/44#issuecomment-669640745](https://github.com//github.com/randytarampi/pseudolocalize/pull/44/issues/issuecomment-669640745) [/github.com/randytarampi/pseudoimage/pull/60#issuecomment-669730376](https://github.com//github.com/randytarampi/pseudoimage/pull/60/issues/issuecomment-669730376) [/github.com/randytarampi/slamscan/pull/132#issuecomment-669738806](https://github.com//github.com/randytarampi/slamscan/pull/132/issues/issuecomment-669738806) [/github.com/randytarampi/slamscan/pull/134#issuecomment-669738983](https://github.com//github.com/randytarampi/slamscan/pull/134/issues/issuecomment-669738983) [/github.com/randytarampi/slamscan/pull/133#issuecomment-669739016](https://github.com//github.com/randytarampi/slamscan/pull/133/issues/issuecomment-669739016) [/github.com/randytarampi/pseudoimage/pull/61#issuecomment-669743569](https://github.com//github.com/randytarampi/pseudoimage/pull/61/issues/issuecomment-669743569) [/github.com/randytarampi/slamscan/pull/135#issuecomment-671014646](https://github.com//github.com/randytarampi/slamscan/pull/135/issues/issuecomment-671014646) [/github.com/randytarampi/pseudolocalize/pull/45#issuecomment-673205158](https://github.com//github.com/randytarampi/pseudolocalize/pull/45/issues/issuecomment-673205158) [/github.com/randytarampi/pseudoimage/pull/62#issuecomment-673288919](https://github.com//github.com/randytarampi/pseudoimage/pull/62/issues/issuecomment-673288919) [/github.com/randytarampi/lwip/pull/48#issuecomment-674452146](https://github.com//github.com/randytarampi/lwip/pull/48/issues/issuecomment-674452146) [/github.com/randytarampi/me/pull/748#issuecomment-674633206](https://github.com//github.com/randytarampi/me/pull/748/issues/issuecomment-674633206)





# [6.3.0](https://github.com/randytarampi/me/compare/v6.2.11...v6.3.0) (2020-05-24)


### Bug Fixes

* **jsx:** The `TravisShield` needs to point to the travis.com repo. ([ed2f9b1](https://github.com/randytarampi/me/commit/ed2f9b1fd094213ebb080bcdec50b37482633a00))


### Features

* **jsx:** Adjust the `PrintableHeader` block for domestic German address formatting. ([5eaa66a](https://github.com/randytarampi/me/commit/5eaa66a6a84f04df4e66abec95513fabf0fc5972))





## [6.2.11](https://github.com/randytarampi/me/compare/v6.2.10...v6.2.11) (2020-05-07)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.2.10](https://github.com/randytarampi/me/compare/v6.2.9...v6.2.10) (2020-05-05)


### Bug Fixes

* Apply some Snyk patches. ([206ede9](https://github.com/randytarampi/me/commit/206ede927a84a2ed376d13adf294476538450223))





## [6.2.7](https://github.com/randytarampi/me/compare/v6.2.6...v6.2.7) (2020-05-04)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.2.6](https://github.com/randytarampi/me/compare/v6.2.5...v6.2.6) (2020-05-03)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.2.4](https://github.com/randytarampi/me/compare/v6.2.3...v6.2.4) (2020-05-02)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.2.3](https://github.com/randytarampi/me/compare/v6.2.2...v6.2.3) (2020-05-01)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.2.2](https://github.com/randytarampi/me/compare/v6.2.1...v6.2.2) (2020-05-01)


### Bug Fixes

* packages/jsx/package.json & packages/jsx/.snyk to reduce vulnerabilities ([360428e](https://github.com/randytarampi/me/commit/360428e8cff66d34cd5ff8a7189a7d209cd7ac5c))
* packages/jsx/package.json & packages/jsx/.snyk to reduce vulnerabilities ([d71a6f0](https://github.com/randytarampi/me/commit/d71a6f079fd67157811f367ed113bb4cd37692bd))





# [6.2.0](https://github.com/randytarampi/me/compare/v6.1.21...v6.2.0) (2020-04-27)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.21](https://github.com/randytarampi/me/compare/v6.1.20...v6.1.21) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.20](https://github.com/randytarampi/me/compare/v6.1.19...v6.1.20) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.19](https://github.com/randytarampi/me/compare/v6.1.18...v6.1.19) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.18](https://github.com/randytarampi/me/compare/v6.1.17...v6.1.18) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.17](https://github.com/randytarampi/me/compare/v6.1.16...v6.1.17) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.16](https://github.com/randytarampi/me/compare/v6.1.15...v6.1.16) (2020-04-23)


### Bug Fixes

* **jsx:** Fix tests for 2ed01722a28725625e65b96bbdc6df5477e4f97d. ([17a88e2](https://github.com/randytarampi/me/commit/17a88e23cb4c03c6af6b47d0381529c355e5ac87))
* **www:** Fix a `Tabs` regression from `react-materialize@3.7.0`. ([2ed0172](https://github.com/randytarampi/me/commit/2ed01722a28725625e65b96bbdc6df5477e4f97d)), closes [/github.com/react-materialize/react-materialize/pull/1079/files#diff-f8f6138478fd4cda2a0f875f28829252R38](https://github.com//github.com/react-materialize/react-materialize/pull/1079/files/issues/diff-f8f6138478fd4cda2a0f875f28829252R38)


### Reverts

* chore(package): Use a patched version of `react-materialize` 'cause of https://github.com/react-materialize/react-materialize/issues/880 and https://github.com/react-materialize/react-materialize/issues/1085 and https://github.com/react-materialize/react-materialize/pull/1106." ([ae492af](https://github.com/randytarampi/me/commit/ae492af795f90d4d7b546a4c9dea2cbd8c3f7b9f))





## [6.1.15](https://github.com/randytarampi/me/compare/v6.1.14...v6.1.15) (2020-04-22)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.14](https://github.com/randytarampi/me/compare/v6.1.13...v6.1.14) (2020-04-21)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.13](https://github.com/randytarampi/me/compare/v6.1.12...v6.1.13) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.12](https://github.com/randytarampi/me/compare/v6.1.11...v6.1.12) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.11](https://github.com/randytarampi/me/compare/v6.1.10...v6.1.11) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.10](https://github.com/randytarampi/me/compare/v6.1.9...v6.1.10) (2020-02-02)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.9](https://github.com/randytarampi/me/compare/v6.1.8...v6.1.9) (2020-01-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.8](https://github.com/randytarampi/me/compare/v6.1.7...v6.1.8) (2020-01-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.7](https://github.com/randytarampi/me/compare/v6.1.6...v6.1.7) (2020-01-19)


### Bug Fixes

* **jsx:** `generateGoogleMapMarkerClustererUrl` should be a base64 data URI. ([6b6252f](https://github.com/randytarampi/me/commit/6b6252f8f2eec99a33d691dda3e44f801f28ecab))
* **jsx:** More sensible `postCoordinates` stringification. ([b7953a7](https://github.com/randytarampi/me/commit/b7953a76237a1bdc2c640f66a6e96e6e28a5ddc9))


### Performance Improvements

* **jsx:** Double `FETCHING_POSTS_PER_PAGE` and half `MAPPED_POSTS_FETCHING_POSTS_PER_PAGE`. ([4246e09](https://github.com/randytarampi/me/commit/4246e0946959a23e48c1484c28f2db6ebda553f8))





## [6.1.6](https://github.com/randytarampi/me/compare/v6.1.5...v6.1.6) (2020-01-18)


### Bug Fixes

* **www:** Always use my latest loaded resume and cover letter (for each variant). ([d7d7ede](https://github.com/randytarampi/me/commit/d7d7ede253b7e296ec4146be57eb775a15741d05))





## [6.1.5](https://github.com/randytarampi/me/compare/v6.1.4...v6.1.5) (2020-01-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.4](https://github.com/randytarampi/me/compare/v6.1.3...v6.1.4) (2020-01-14)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.3](https://github.com/randytarampi/me/compare/v6.1.2...v6.1.3) (2020-01-14)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.2](https://github.com/randytarampi/me/compare/v6.1.1...v6.1.2) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.1.1](https://github.com/randytarampi/me/compare/v6.1.0...v6.1.1) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/jsx





# [6.1.0](https://github.com/randytarampi/me/compare/v6.0.5...v6.1.0) (2020-01-12)


### Features

* Retool my content for 2020. ([e54cd3c](https://github.com/randytarampi/me/commit/e54cd3c326a9824f51748ba23e0f680a561925a3))





## [6.0.5](https://github.com/randytarampi/me/compare/v6.0.4...v6.0.5) (2020-01-11)


### Bug Fixes

* **jsx:** Fix tab highlighting during tab switching. ([9fca940](https://github.com/randytarampi/me/commit/9fca940506507c3fcf42774ed6c307b415516453))
* **jsx:** Fix tab highlighting on initial load. ([4f5414e](https://github.com/randytarampi/me/commit/4f5414ec9bcc739a63176fd0ff627027d900c279))





## [6.0.4](https://github.com/randytarampi/me/compare/v6.0.3...v6.0.4) (2020-01-11)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.0.3](https://github.com/randytarampi/me/compare/v6.0.2...v6.0.3) (2020-01-10)


### Bug Fixes

* **jsx:** `PostMarker`s need to pass their `InfoBox`es' children a `react-redux` `Provider` with the correct `store`. ([ac071fa](https://github.com/randytarampi/me/commit/ac071fa1fb93803556a809ccb18235057402f9c2))
* **jsx:** `PrintableHeader` addresses shouldn't necessarily need a `Location.region`. ([99cb3d5](https://github.com/randytarampi/me/commit/99cb3d535dbe68b477ca4026e9946780c902fddc))
* **jsx:** Suppress `GoogleMapComponent` constructor error. ([8447792](https://github.com/randytarampi/me/commit/84477920d6563a53cf9daf9011c47139aaf0ef22))
* **jsx:** Suppress `PostsComponent` `propTypes` error. ([053db42](https://github.com/randytarampi/me/commit/053db428c3f85736a27fd6360793ed4f0ca8dbdf))
* **jsx:** This now lives on `travis-ci.com`. ([e3e6c22](https://github.com/randytarampi/me/commit/e3e6c22a594faac754fe6f9b516570f0a522d01d))





## [6.0.2](https://github.com/randytarampi/me/compare/v6.0.1...v6.0.2) (2020-01-08)

**Note:** Version bump only for package @randy.tarampi/jsx





## [6.0.1](https://github.com/randytarampi/me/compare/v6.0.0...v6.0.1) (2020-01-06)

**Note:** Version bump only for package @randy.tarampi/jsx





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

* packages/jsx/.snyk & packages/jsx/package.json to reduce vulnerabilities ([6f863fe](https://github.com/randytarampi/me/commit/6f863fe))





## [4.0.15](https://github.com/randytarampi/me/compare/v4.0.14...v4.0.15) (2019-07-05)


### Bug Fixes

* **jsx:** Apply Synk patch for SNYK-JS-LODASH-450202. ([a995907](https://github.com/randytarampi/me/commit/a995907))
* packages/jsx/.snyk & packages/jsx/package.json to reduce vulnerabilities ([ceb47d0](https://github.com/randytarampi/me/commit/ceb47d0))
* packages/jsx/.snyk & packages/jsx/package.json to reduce vulnerabilities ([069349f](https://github.com/randytarampi/me/commit/069349f))





## [4.0.14](https://github.com/randytarampi/me/compare/v4.0.13...v4.0.14) (2019-06-01)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.13](https://github.com/randytarampi/me/compare/v4.0.12...v4.0.13) (2019-05-27)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.12](https://github.com/randytarampi/me/compare/v4.0.11...v4.0.12) (2019-05-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.11](https://github.com/randytarampi/me/compare/v4.0.10...v4.0.11) (2019-05-19)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.10](https://github.com/randytarampi/me/compare/v4.0.9...v4.0.10) (2019-05-13)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.9](https://github.com/randytarampi/me/compare/v4.0.8...v4.0.9) (2019-05-06)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.8](https://github.com/randytarampi/me/compare/v4.0.7...v4.0.8) (2019-05-04)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.7](https://github.com/randytarampi/me/compare/v4.0.6...v4.0.7) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.6](https://github.com/randytarampi/me/compare/v4.0.5...v4.0.6) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.5](https://github.com/randytarampi/me/compare/v4.0.4...v4.0.5) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.4](https://github.com/randytarampi/me/compare/v4.0.3...v4.0.4) (2019-04-28)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.3](https://github.com/randytarampi/me/compare/v4.0.2...v4.0.3) (2019-04-25)

**Note:** Version bump only for package @randy.tarampi/jsx





## [4.0.2](https://github.com/randytarampi/me/compare/v4.0.1...v4.0.2) (2019-04-22)


### Bug Fixes

* **jsx:** Tab selection updates on keyboard press. ([5a51a35](https://github.com/randytarampi/me/commit/5a51a35))





## [4.0.1](https://github.com/randytarampi/me/compare/v4.0.0...v4.0.1) (2019-04-21)


### Bug Fixes

* **jsx:** Actually fix misselected tabs on load. ([6484453](https://github.com/randytarampi/me/commit/6484453))





# [4.0.0](https://github.com/randytarampi/me/compare/v3.11.0...v4.0.0) (2019-04-21)


### Bug Fixes

* **jsx:** Blindly try and fix misselected tabs on load. ([7ba0774](https://github.com/randytarampi/me/commit/7ba0774))
* **jsx:** Don't assume that we'll always have `M` in scope here. ([dc13602](https://github.com/randytarampi/me/commit/dc13602))
* **jsx:** Don't assume that we'll always have `M` in scope here. Redux. ([f5441da](https://github.com/randytarampi/me/commit/f5441da))


### Reverts

* release(travis): Release v3.11.0. ([aed4978](https://github.com/randytarampi/me/commit/aed4978))
* revert: release(travis): Release v3.11.0. ([436fdea](https://github.com/randytarampi/me/commit/436fdea))


### BREAKING CHANGES

* See the notes in [feat(greenkeeper): react-materialize@3.1.1.](https://github.com/randytarampi/me/commit/3f0924d57d46fa7b28447b72a6bdfe95e8ec8e78).

This reverts commit aed497856530622a451b0a8c645a62ae656451cf.





# [3.11.0](https://github.com/randytarampi/me/compare/v3.10.1...v3.11.0) (2019-04-21)


### Bug Fixes

* **package:** Fix for react-materialize@3.1.1 (and materialize-css@1.0.0) ([318ea96](https://github.com/randytarampi/me/commit/318ea96))


### Reverts

* chore(greenkeeper): react-redux@7.0.2. ([abef986](https://github.com/randytarampi/me/commit/abef986))
* chore(greenkeeper): webpack-serve@3.1.0. ([d39e251](https://github.com/randytarampi/me/commit/d39e251)), closes [#451](https://github.com/randytarampi/me/issues/451)





## [3.10.1](https://github.com/randytarampi/me/compare/v3.10.0...v3.10.1) (2019-03-25)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.10.0](https://github.com/randytarampi/me/compare/v3.9.10...v3.10.0) (2019-03-23)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.10](https://github.com/randytarampi/me/compare/v3.9.9...v3.9.10) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.9](https://github.com/randytarampi/me/compare/v3.9.8...v3.9.9) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.8](https://github.com/randytarampi/me/compare/v3.9.7...v3.9.8) (2019-03-17)


### Bug Fixes

* **jsx:** Fix for the upgrade to react-router-config@4.4.0 in [#384](https://github.com/randytarampi/me/issues/384) ([be78846](https://github.com/randytarampi/me/commit/be78846))


### Reverts

* perf(jsx): Set `FETCHING_MAPPED_POSTS_PER_PAGE` to 16. ([aaec473](https://github.com/randytarampi/me/commit/aaec473))





## [3.9.7](https://github.com/randytarampi/me/compare/v3.9.6...v3.9.7) (2019-03-11)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.6](https://github.com/randytarampi/me/compare/v3.9.5...v3.9.6) (2019-03-10)


### Performance Improvements

* **jsx:** Set `FETCHING_MAPPED_POSTS_PER_PAGE` to 16. ([6e2b0f5](https://github.com/randytarampi/me/commit/6e2b0f5))





## [3.9.5](https://github.com/randytarampi/me/compare/v3.9.4...v3.9.5) (2019-03-08)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.4](https://github.com/randytarampi/me/compare/v3.9.3...v3.9.4) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.3](https://github.com/randytarampi/me/compare/v3.9.2...v3.9.3) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.9.2](https://github.com/randytarampi/me/compare/v3.9.1...v3.9.2) (2019-02-20)


### Bug Fixes

* **package:** Prefer exact versions. Again. ([34addde](https://github.com/randytarampi/me/commit/34addde))





## [3.9.1](https://github.com/randytarampi/me/compare/v3.9.0...v3.9.1) (2019-02-19)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.9.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.9.0) (2019-02-17)


### Bug Fixes

* **jsx:** ESLint. ([84cbac2](https://github.com/randytarampi/me/commit/84cbac2))
* **jsx:** Fix bad stubs forgotten in e0330136a7aa32ee919b43df7793537bad49e34f. ([82e092d](https://github.com/randytarampi/me/commit/82e092d))
* **jsx:** Just use `getLocation` from `connected-react-router`. ([e033013](https://github.com/randytarampi/me/commit/e033013))


### Features

* **package:** Add `repository.directory` field to `package.json` per https://github.com/lerna/lerna/commit/aec5023. ([9cf9a50](https://github.com/randytarampi/me/commit/9cf9a50))





# [3.8.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.8.0) (2019-02-17)


### Bug Fixes

* **jsx:** ESLint. ([84cbac2](https://github.com/randytarampi/me/commit/84cbac2))
* **jsx:** Fix bad stubs forgotten in e0330136a7aa32ee919b43df7793537bad49e34f. ([82e092d](https://github.com/randytarampi/me/commit/82e092d))
* **jsx:** Just use `getLocation` from `connected-react-router`. ([e033013](https://github.com/randytarampi/me/commit/e033013))





## [3.7.2](https://github.com/randytarampi/me/compare/v3.7.1...v3.7.2) (2019-02-15)


### Bug Fixes

* **jsx:** ESLint. ([84cbac2](https://github.com/randytarampi/me/commit/84cbac2))
* **jsx:** Fix bad stubs forgotten in e0330136a7aa32ee919b43df7793537bad49e34f. ([82e092d](https://github.com/randytarampi/me/commit/82e092d))
* **jsx:** Just use `getLocation` from `connected-react-router`. ([e033013](https://github.com/randytarampi/me/commit/e033013))





## [3.7.1](https://github.com/randytarampi/me/compare/v3.7.0...v3.7.1) (2019-02-13)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.7.0](https://github.com/randytarampi/me/compare/v3.6.0...v3.7.0) (2019-02-12)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.6.0](https://github.com/randytarampi/me/compare/v3.5.0...v3.6.0) (2019-02-12)


### Reverts

* chore(package): update dependencies ([4d95803](https://github.com/randytarampi/me/commit/4d95803))





## [3.5.2](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.2) (2019-02-11)


### Reverts

* chore(package): update dependencies ([4d95803](https://github.com/randytarampi/me/commit/4d95803))





## [3.5.1](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.1) (2019-02-11)


### Reverts

* chore(package): update dependencies ([4d95803](https://github.com/randytarampi/me/commit/4d95803))





# [3.5.0](https://github.com/randytarampi/me/compare/v3.4.9...v3.5.0) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.9](https://github.com/randytarampi/me/compare/v3.4.8...v3.4.9) (2019-02-10)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.8](https://github.com/randytarampi/me/compare/v3.4.7...v3.4.8) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.7](https://github.com/randytarampi/me/compare/v3.4.6...v3.4.7) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.6](https://github.com/randytarampi/me/compare/v3.4.5...v3.4.6) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.5](https://github.com/randytarampi/me/compare/v3.4.4...v3.4.5) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.4](https://github.com/randytarampi/me/compare/v3.4.3...v3.4.4) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.3](https://github.com/randytarampi/me/compare/v3.4.2...v3.4.3) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.4.2](https://github.com/randytarampi/me/compare/v3.4.1...v3.4.2) (2019-02-05)


### Bug Fixes

* **package:** Don't bother to `npm shrinkwrap`. ([9c64f6e](https://github.com/randytarampi/me/commit/9c64f6e))
* **package:** Fix mangled `package.json`s from 9c64f6e6c3ebc0cf830b57a2b5c3e237bc7e7921. ([7241912](https://github.com/randytarampi/me/commit/7241912))





## [3.4.1](https://github.com/randytarampi/me/compare/v3.4.0...v3.4.1) (2019-01-30)


### Bug Fixes

* **jsx:** Fix bad import of `LinkPost`. ([717ec2e](https://github.com/randytarampi/me/commit/717ec2e))





# [3.4.0](https://github.com/randytarampi/me/compare/v3.3.3...v3.4.0) (2019-01-30)


### Bug Fixes

* **jsx:** Just cache uncalculable `Post` height in `PostsComponent`. ([1db4893](https://github.com/randytarampi/me/commit/1db4893))
* **jsx:** Prefer `POST_ENTITIES` over `[Post, Photo, Gallery]`. ([b244e53](https://github.com/randytarampi/me/commit/b244e53))


### Features

* **service:** Polish off Facebook `Post`s per randytarampi/me.photos[#9](https://github.com/randytarampi/me/issues/9). ([e474a08](https://github.com/randytarampi/me/commit/e474a08))
* **service:** Pull Facebook posts per [#250](https://github.com/randytarampi/me/issues/250) and randytarampi/me.photos[#9](https://github.com/randytarampi/me/issues/9). ([d3c26d7](https://github.com/randytarampi/me/commit/d3c26d7))





## [3.3.3](https://github.com/randytarampi/me/compare/v3.3.2...v3.3.3) (2019-01-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.3.2](https://github.com/randytarampi/me/compare/v3.3.1...v3.3.2) (2019-01-24)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.3.1](https://github.com/randytarampi/me/compare/v3.3.0...v3.3.1) (2019-01-24)


### Bug Fixes

* **jsx:** `PostTitleComponent`'s `CampaignLink` prefers `text` over `children`. ([ab21e41](https://github.com/randytarampi/me/commit/ab21e41))





# [3.3.0](https://github.com/randytarampi/me/compare/v3.2.1...v3.3.0) (2019-01-23)


### Bug Fixes

* **jsx:** ESLint. ([26c4bb4](https://github.com/randytarampi/me/commit/26c4bb4))


### Features

* **service:** First pass at adding Twitter. ([3f0e2ee](https://github.com/randytarampi/me/commit/3f0e2ee)), closes [#79](https://github.com/randytarampi/me/issues/79)





## [3.2.1](https://github.com/randytarampi/me/compare/v3.2.0...v3.2.1) (2019-01-21)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.2.0](https://github.com/randytarampi/me/compare/v3.1.1...v3.2.0) (2019-01-21)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.1.1](https://github.com/randytarampi/me/compare/v3.1.0...v3.1.1) (2019-01-18)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.1.0](https://github.com/randytarampi/me/compare/v3.0.2...v3.1.0) (2019-01-18)


### Features

* **jsx:** Hide the `Post` override tags on the map and blog. ([0d92492](https://github.com/randytarampi/me/commit/0d92492)), closes [#241](https://github.com/randytarampi/me/issues/241)


### Reverts

* chore(greenkeeper): Update dependencies. ([cf926d0](https://github.com/randytarampi/me/commit/cf926d0))





## [3.0.2](https://github.com/randytarampi/me/compare/v3.0.1...v3.0.2) (2019-01-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [3.0.1](https://github.com/randytarampi/me/compare/v3.0.0...v3.0.1) (2019-01-16)

**Note:** Version bump only for package @randy.tarampi/jsx





# [3.0.0](https://github.com/randytarampi/me/compare/v2.13.4...v3.0.0) (2019-01-14)


### chore

* **package:** Bump a major version. One last time. ([e1bad58](https://github.com/randytarampi/me/commit/e1bad58)), closes [#177](https://github.com/randytarampi/me/issues/177)


### BREAKING CHANGES

* **package:** There are many...
  - ad0f16f - Remove all support for `_rawFilter`.





## [2.13.4](https://github.com/randytarampi/me/compare/v2.13.3...v2.13.4) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.13.3](https://github.com/randytarampi/me/compare/v2.13.2...v2.13.3) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.13.2](https://github.com/randytarampi/me/compare/v2.13.1...v2.13.2) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.13.1](https://github.com/randytarampi/me/compare/v2.13.0...v2.13.1) (2019-01-14)


### Bug Fixes

* **jsx:** `PostLocationComponentInternal` shouldn't assume that a `Place` has a `lat` and `long`. ([4d82255](https://github.com/randytarampi/me/commit/4d82255))





# 2.13.0 (2019-01-14)


### Bug Fixes

* **jsx:** `fetchPostsForBlog` for `tags` properly. ([0d6e3b6](https://github.com/randytarampi/me/commit/0d6e3b6))
* **jsx:** `fetchPostsForBlog` requests tagged posts from the date of the oldest tagged post, not the oldest post. ([65019e9](https://github.com/randytarampi/me/commit/65019e9))
* **jsx:** Actually `hide-on-med-and-down` the `PostBody` for `Photo`s. ([358cd62](https://github.com/randytarampi/me/commit/358cd62))
* **jsx:** Add forgotten line from 65019e98390d17ca7ebb65ce914d630c262e1363. ([9acb71b](https://github.com/randytarampi/me/commit/9acb71b))
* **jsx:** Don't rely on `Set` to uniquely `union` `Post`s based on hashcode. ([3aa2311](https://github.com/randytarampi/me/commit/3aa2311))
* **jsx:** Try `greedy` `gestureHandling` in `ComposedGoogleMap`. ([b62d426](https://github.com/randytarampi/me/commit/b62d426))


### Features

* **jsx:** `PostLocationComponent` displays location name, address or DMS coordinates. ([0c9f30d](https://github.com/randytarampi/me/commit/0c9f30d))
* **jsx:** Give `Post`s a `PostLocationComponent`. ([91adc10](https://github.com/randytarampi/me/commit/91adc10))





## [2.12.4](https://github.com/randytarampi/me/compare/v2.12.3...v2.12.4) (2018-12-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.12.3](https://github.com/randytarampi/me/compare/v2.12.2...v2.12.3) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.12.2](https://github.com/randytarampi/me/compare/v2.12.1...v2.12.2) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.12.1](https://github.com/randytarampi/me/compare/v2.12.0...v2.12.1) (2018-12-26)

**Note:** Version bump only for package @randy.tarampi/jsx





# [2.12.0](https://github.com/randytarampi/me/compare/v2.11.5...v2.12.0) (2018-12-24)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.11.5](https://github.com/randytarampi/me/compare/v2.11.4...v2.11.5) (2018-12-22)


### Bug Fixes

* **jsx:** Fix tests. ([e3cc6f8](https://github.com/randytarampi/me/commit/e3cc6f8))





## [2.11.4](https://github.com/randytarampi/me/compare/v2.11.3...v2.11.4) (2018-12-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.11.3](https://github.com/randytarampi/me/compare/v2.11.2...v2.11.3) (2018-12-16)


### Bug Fixes

* **jsx:** Rejig `Error` and `ErrorWrapper` so `PostsComponent`, `ResumeComponent` and `LetterComponent` can display _specific_ errors of their own. ([083bfc9](https://github.com/randytarampi/me/commit/083bfc9))


### Performance Improvements

* **jsx:** These `Component`s can actually be `PureComponent`s. ([4cd2fde](https://github.com/randytarampi/me/commit/4cd2fde))





## [2.11.2](https://github.com/randytarampi/me/compare/v2.11.1...v2.11.2) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.11.1](https://github.com/randytarampi/me/compare/v2.11.0...v2.11.1) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/jsx





# [2.11.0](https://github.com/randytarampi/me/compare/v2.10.6...v2.11.0) (2018-12-14)


### Performance Improvements

* **jsx:** Don't enable the `elementResize` sensor on `DimensionsWrappedPosts`. ([cf499a0](https://github.com/randytarampi/me/commit/cf499a0))


### Reverts

* fix(jsx): Better keep `.nav-tabs__swipeable` in sync with redux state. ([19c9b6a](https://github.com/randytarampi/me/commit/19c9b6a))





## [2.10.6](https://github.com/randytarampi/me/compare/v2.10.5...v2.10.6) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.10.5](https://github.com/randytarampi/me/compare/v2.10.4...v2.10.5) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.10.4](https://github.com/randytarampi/me/compare/v2.10.3...v2.10.4) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.10.3](https://github.com/randytarampi/me/compare/v2.10.2...v2.10.3) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.10.2](https://github.com/randytarampi/me/compare/v2.10.1...v2.10.2) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.10.1](https://github.com/randytarampi/me/compare/v2.10.0...v2.10.1) (2018-12-12)


### Bug Fixes

* **jsx:** Fix `materialize-css` test setup. ([fbf64ed](https://github.com/randytarampi/me/commit/fbf64ed))





# [2.10.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.10.0) (2018-12-12)


### Bug Fixes

* **jsx:** Expect consumers of `[@randy](https://github.com/randy).tarampi/jsx` to bring their own `jquery` and `materialize-css`. ([f7b989c](https://github.com/randytarampi/me/commit/f7b989c))


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))
* **www:** Start tree shaking. ([0ebf7f6](https://github.com/randytarampi/me/commit/0ebf7f6))


### Reverts

* chore(jsx): Prefer `#swipeable-nav-tabs` over `.nav-tabs__swipeable`. ([30836bb](https://github.com/randytarampi/me/commit/30836bb))





# [2.9.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.9.0) (2018-12-12)


### Bug Fixes

* **jsx:** Expect consumers of `[@randy](https://github.com/randy).tarampi/jsx` to bring their own `jquery` and `materialize-css`. ([f7b989c](https://github.com/randytarampi/me/commit/f7b989c))


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))
* **www:** Start tree shaking. ([0ebf7f6](https://github.com/randytarampi/me/commit/0ebf7f6))


### Reverts

* chore(jsx): Prefer `#swipeable-nav-tabs` over `.nav-tabs__swipeable`. ([30836bb](https://github.com/randytarampi/me/commit/30836bb))





## [2.8.1](https://github.com/randytarampi/me/compare/v2.8.0...v2.8.1) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/jsx





# [2.8.0](https://github.com/randytarampi/me/compare/v2.7.0...v2.8.0) (2018-12-11)


### Bug Fixes

* **jsx:** `CampaignLink` can't rely on `window` to be present. ([bd4e310](https://github.com/randytarampi/me/commit/bd4e310))
* **jsx:** `CampaignLink` defers to `InternalLink` when appropriate. ([e18d95a](https://github.com/randytarampi/me/commit/e18d95a))


### Features

* **www:** Add `Posts` to the home page and close [#170](https://github.com/randytarampi/me/issues/170). ([1f2e631](https://github.com/randytarampi/me/commit/1f2e631))





# [2.7.0](https://github.com/randytarampi/me/compare/v2.6.0...v2.7.0) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/jsx





# [2.6.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.6.0) (2018-12-10)


### Bug Fixes

* **jsx:** ESLint. ([4fc0bd5](https://github.com/randytarampi/me/commit/4fc0bd5))
* **jsx:** Load even more content to reduce jitter on `posts`. ([5544c36](https://github.com/randytarampi/me/commit/5544c36))


### Reverts

* fix(jsx): ESLint. ([98e0e02](https://github.com/randytarampi/me/commit/98e0e02))
* revert: fix(jsx): ESLint. ([7aa167e](https://github.com/randytarampi/me/commit/7aa167e))





# [2.5.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.5.0) (2018-12-10)


### Bug Fixes

* **jsx:** ESLint. ([4fc0bd5](https://github.com/randytarampi/me/commit/4fc0bd5))
* **jsx:** Load even more content to reduce jitter on `posts`. ([5544c36](https://github.com/randytarampi/me/commit/5544c36))





## [2.4.6](https://github.com/randytarampi/me/compare/v2.4.5...v2.4.6) (2018-12-09)


### Bug Fixes

* **jsx:** Don't persist *any* offline `error` state. ([d50e6cf](https://github.com/randytarampi/me/commit/d50e6cf))





## [2.4.5](https://github.com/randytarampi/me/compare/v2.4.4...v2.4.5) (2018-12-09)


### Bug Fixes

* **jsx:** `Gallery` should just use a `Carousel` on all viewport sizes. ([134621b](https://github.com/randytarampi/me/commit/134621b))


### Performance Improvements

* **jsx:** `Gallery` and `Photo` `Row` have `backgroundImage` only on large screens. ([1b087a6](https://github.com/randytarampi/me/commit/1b087a6))
* **jsx:** Try and limit `Posts` render jitter by rounding `scaledHeight`s. ([eeb6b0f](https://github.com/randytarampi/me/commit/eeb6b0f))





## [2.4.4](https://github.com/randytarampi/me/compare/v2.4.3...v2.4.4) (2018-12-09)


### Bug Fixes

* **config:** Set the default `utm_medium` configuration to `referral`. ([4c153eb](https://github.com/randytarampi/me/commit/4c153eb)), closes [#212](https://github.com/randytarampi/me/issues/212)
* **jsx:** Abide by Unsplash's attribution guidelines per [#212](https://github.com/randytarampi/me/issues/212). ([f576fa6](https://github.com/randytarampi/me/commit/f576fa6))





## [2.4.3](https://github.com/randytarampi/me/compare/v2.4.2...v2.4.3) (2018-12-09)


### Bug Fixes

* **jsx:** Just show the lead `Gallery` `Photo` on mobile and tablet. ([05cc27c](https://github.com/randytarampi/me/commit/05cc27c))





## [2.4.2](https://github.com/randytarampi/me/compare/v2.4.1...v2.4.2) (2018-12-09)


### Bug Fixes

* **jsx:** Be a little safer around handling unknown `Post` types. ([f8d3fef](https://github.com/randytarampi/me/commit/f8d3fef))


### Reverts

* fix(jsx): ESLint. ([a25b744](https://github.com/randytarampi/me/commit/a25b744))
* fix(jsx): Hack in smoother scrolling on mobile & tablet after [#133](https://github.com/randytarampi/me/issues/133). ([0bb540c](https://github.com/randytarampi/me/commit/0bb540c))





## [2.4.1](https://github.com/randytarampi/me/compare/v2.4.0...v2.4.1) (2018-12-08)


### Bug Fixes

* **jsx:** ESLint. ([a5bf2f2](https://github.com/randytarampi/me/commit/a5bf2f2))
* **jsx:** Hack in smoother scrolling on mobile & tablet after [#133](https://github.com/randytarampi/me/issues/133). ([70b4622](https://github.com/randytarampi/me/commit/70b4622))





# [2.4.0](https://github.com/randytarampi/me/compare/v2.3.0...v2.4.0) (2018-12-08)


### Features

* **jsx:** Show `Gallery` `Posts` and close [#133](https://github.com/randytarampi/me/issues/133). ([856c1ea](https://github.com/randytarampi/me/commit/856c1ea))





# [2.3.0](https://github.com/randytarampi/me/compare/v2.2.3...v2.3.0) (2018-12-06)


### Bug Fixes

* **jsx:** Fix tests broken in 6376e1c35206db5227a928aa60841f8f3430f24d. ([a9394a7](https://github.com/randytarampi/me/commit/a9394a7))
* **jsx:** Fix tests broken in b80d861b2f578c7b2c4194a4b752886ef552e4e7. ([90f313e](https://github.com/randytarampi/me/commit/90f313e))


### Features

* **browser-logger:** [@randy](https://github.com/randy).tarampi/jsx/logger -> [@randy](https://github.com/randy).tarampi/browser-logger. ([e41f2a5](https://github.com/randytarampi/me/commit/e41f2a5)), closes [#206](https://github.com/randytarampi/me/issues/206)
* **jsx:** `Post`s and `Photo`s use `BrandedLink`s where possible. ([6376e1c](https://github.com/randytarampi/me/commit/6376e1c)), closes [#210](https://github.com/randytarampi/me/issues/210)
* **jsx:** Add a Tumblr `BrandedLink`. ([edd724d](https://github.com/randytarampi/me/commit/edd724d)), closes [#209](https://github.com/randytarampi/me/issues/209)
* **jsx:** Add an Unsplash `BrandedLink`. ([59a03ef](https://github.com/randytarampi/me/commit/59a03ef)), closes [#209](https://github.com/randytarampi/me/issues/209)
* **redux-metrics:** [@randy](https://github.com/randy).tarampi/jsx/metrics -> [@randy](https://github.com/randy).tarampi/redux-metrics. ([f78520e](https://github.com/randytarampi/me/commit/f78520e)), closes [#207](https://github.com/randytarampi/me/issues/207)





## [2.2.3](https://github.com/randytarampi/me/compare/v2.2.2...v2.2.3) (2018-12-02)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.2.2](https://github.com/randytarampi/me/compare/v2.2.1...v2.2.2) (2018-11-28)


### Bug Fixes

* **js:** Consistently use `Photo.name` and `Post.name` as keys instead of hardcoded strings. ([fb41257](https://github.com/randytarampi/me/commit/fb41257)), closes [/github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5#diff-32607347f8126e6534ebc7ebaec4853](https://github.com//github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5/issues/diff-32607347f8126e6534ebc7ebaec4853)
* **js:** Explicitly give `Post` and `Photo` classes a `type` so we can rely on that instead of the `class`'s `name`, which seems to get rekt in the minification process. ([113058b](https://github.com/randytarampi/me/commit/113058b)), closes [/github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5#diff-32607347f8126e6534ebc7ebaec4853](https://github.com//github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5/issues/diff-32607347f8126e6534ebc7ebaec4853)





## [2.2.1](https://github.com/randytarampi/me/compare/v2.2.0...v2.2.1) (2018-11-28)

**Note:** Version bump only for package @randy.tarampi/jsx





# [2.2.0](https://github.com/randytarampi/me/compare/v2.1.4...v2.2.0) (2018-11-27)


### Features

* **jsx:** `CampaignLink` `text` is the fall back for `utm_term`. ([dfdac6e](https://github.com/randytarampi/me/commit/dfdac6e))





## [2.1.4](https://github.com/randytarampi/me/compare/v2.1.3...v2.1.4) (2018-11-27)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.1.3](https://github.com/randytarampi/me/compare/v2.1.2...v2.1.3) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.1.2](https://github.com/randytarampi/me/compare/v2.1.1...v2.1.2) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.1.1](https://github.com/randytarampi/me/compare/v2.1.0...v2.1.1) (2018-11-25)


### Bug Fixes

* **jsx:** Make `Post` and `Photo` markup more consistent. ([1a20bfe](https://github.com/randytarampi/me/commit/1a20bfe))





# [2.1.0](https://github.com/randytarampi/me/compare/v2.0.7...v2.1.0) (2018-11-25)


### Bug Fixes

* **jsx:** `renderSwipeableRoutes` renders child routes. ([831c0cf](https://github.com/randytarampi/me/commit/831c0cf))
* **jsx:** Fix `.post-tags` for Safari. ([7f4130a](https://github.com/randytarampi/me/commit/7f4130a)), closes [#0032](https://github.com/randytarampi/me/issues/0032)
* **jsx:** Polish off coverage for `fetchPosts`. ([83afb98](https://github.com/randytarampi/me/commit/83afb98))


### Features

* **jsx:** `Photo` pulls `.post-metadata` out to the right on `.l` & `.xl` screens. ([1cd9251](https://github.com/randytarampi/me/commit/1cd9251)), closes [#131](https://github.com/randytarampi/me/issues/131)
* **jsx:** `Post` pulls `.post-metadata` out to the right on `.l` & `.xl` screens. ([42bd6fd](https://github.com/randytarampi/me/commit/42bd6fd)), closes [#131](https://github.com/randytarampi/me/issues/131)
* **jsx:** Polish off support for viewing `Post`s by `tags`, per [#76](https://github.com/randytarampi/me/issues/76). ([fa0b60e](https://github.com/randytarampi/me/commit/fa0b60e))
* **jsx:** Show tags for `Photo`s, per [#76](https://github.com/randytarampi/me/issues/76). ([6fd6439](https://github.com/randytarampi/me/commit/6fd6439))
* **jsx:** Show tags for `Post`s, per [#76](https://github.com/randytarampi/me/issues/76). ([217f25a](https://github.com/randytarampi/me/commit/217f25a))





## [2.0.7](https://github.com/randytarampi/me/compare/v2.0.6...v2.0.7) (2018-11-25)


### Performance Improvements

* **jsx:** Don't reduce the entire `route` into state on `SET_ROUTES`. ([0d5dd2d](https://github.com/randytarampi/me/commit/0d5dd2d))





## [2.0.6](https://github.com/randytarampi/me/compare/v2.0.5...v2.0.6) (2018-11-24)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.0.5](https://github.com/randytarampi/me/compare/v2.0.4...v2.0.5) (2018-11-23)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.0.4](https://github.com/randytarampi/me/compare/v2.0.3...v2.0.4) (2018-11-22)


### Performance Improvements

* **jsx:** Set `FETCHING_POSTS_PER_PAGE` to `4`. ([0576f3b](https://github.com/randytarampi/me/commit/0576f3b)), closes [#131](https://github.com/randytarampi/me/issues/131)





## [2.0.3](https://github.com/randytarampi/me/compare/v2.0.2...v2.0.3) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.0.2](https://github.com/randytarampi/me/compare/v2.0.1...v2.0.2) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [2.0.1](https://github.com/randytarampi/me/compare/v2.0.0...v2.0.1) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/jsx





# [2.0.0](https://github.com/randytarampi/me/compare/v1.7.2...v2.0.0) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.7.2](https://github.com/randytarampi/me/compare/v1.7.1...v1.7.2) (2018-11-19)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.7.1](https://github.com/randytarampi/me/compare/v1.7.0...v1.7.1) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.7.0](https://github.com/randytarampi/me/compare/v1.6.3...v1.7.0) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.6.3](https://github.com/randytarampi/me/compare/v1.6.2...v1.6.3) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.6.2](https://github.com/randytarampi/me/compare/v1.6.1...v1.6.2) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.6.1](https://github.com/randytarampi/me/compare/v1.6.0...v1.6.1) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.6.0](https://github.com/randytarampi/me/compare/v1.5.3...v1.6.0) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.5.3](https://github.com/randytarampi/me/compare/v1.5.2...v1.5.3) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.5.2](https://github.com/randytarampi/me/compare/v1.5.1...v1.5.2) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.5.1](https://github.com/randytarampi/me/compare/v1.5.0...v1.5.1) (2018-11-14)


### Bug Fixes

* **jsx:** Smoother scrolling through `Posts`. ([ff54429](https://github.com/randytarampi/me/commit/ff54429))





# [1.5.0](https://github.com/randytarampi/me/compare/v1.4.0...v1.5.0) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.4.0](https://github.com/randytarampi/me/compare/v1.3.9...v1.4.0) (2018-11-14)


### Features

* **job-application:** Add `NpmVersionShield`s to `resume` and `letter`. ([5a91eaa](https://github.com/randytarampi/me/commit/5a91eaa))





## [1.3.9](https://github.com/randytarampi/me/compare/v1.3.8...v1.3.9) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.8](https://github.com/randytarampi/me/compare/v1.3.7...v1.3.8) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.7](https://github.com/randytarampi/me/compare/v1.3.6...v1.3.7) (2018-11-08)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.6](https://github.com/randytarampi/me/compare/v1.3.5...v1.3.6) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.5](https://github.com/randytarampi/me/compare/v1.3.4...v1.3.5) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.4](https://github.com/randytarampi/me/compare/v1.3.3...v1.3.4) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.3](https://github.com/randytarampi/me/compare/v1.3.2...v1.3.3) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.2](https://github.com/randytarampi/me/compare/v1.3.1...v1.3.2) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.3.1](https://github.com/randytarampi/me/compare/v1.3.0...v1.3.1) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.3.0](https://github.com/randytarampi/me/compare/v1.2.5...v1.3.0) (2018-11-06)


### Features

* **jsx:** `configureStore` and `configureOfflineStore` take `middleware`. ([5ab0fff](https://github.com/randytarampi/me/commit/5ab0fff))





## [1.2.5](https://github.com/randytarampi/me/compare/v1.2.4...v1.2.5) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.2.4](https://github.com/randytarampi/me/compare/v1.2.3...v1.2.4) (2018-11-05)


### Bug Fixes

* **jsx:** Grossly export un`babel`ed test utilities for use elsewhere. ([145f40e](https://github.com/randytarampi/me/commit/145f40e))
* **package:** `lib` now lives in `src/lib`. ([84cced2](https://github.com/randytarampi/me/commit/84cced2))





## [1.2.3](https://github.com/randytarampi/me/compare/v1.2.2...v1.2.3) (2018-11-05)


### Bug Fixes

* **jsx:** Reduce post loading jitter even more by upping `FETCHING_POSTS_PER_PAGE`. ([2d87c7c](https://github.com/randytarampi/me/commit/2d87c7c))





## [1.2.2](https://github.com/randytarampi/me/compare/v1.2.1...v1.2.2) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.2.1](https://github.com/randytarampi/me/compare/v1.2.0...v1.2.1) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.2.0](https://github.com/randytarampi/me/compare/v1.1.8...v1.2.0) (2018-11-04)


### Features

* **jsx:** `CampaignLink` buys into a `CampaignContext`. ([171fdfb](https://github.com/randytarampi/me/commit/171fdfb))





## [1.1.8](https://github.com/randytarampi/me/compare/v1.1.7...v1.1.8) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.1.7](https://github.com/randytarampi/me/compare/v1.1.6...v1.1.7) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.1.6](https://github.com/randytarampi/me/compare/v1.1.5...v1.1.6) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.1.5](https://github.com/randytarampi/me/compare/v1.1.4...v1.1.5) (2018-11-03)


### Bug Fixes

* **package:** Fix for `connected-react-router^5.0.0`, per [#183](https://github.com/randytarampi/me/issues/183). ([1119b69](https://github.com/randytarampi/me/commit/1119b69))
* **package:** Fix to `immutable@4.0.0-rc.10`, per [#174](https://github.com/randytarampi/me/issues/174). ([a1bda81](https://github.com/randytarampi/me/commit/a1bda81))





## [1.1.4](https://github.com/randytarampi/me/compare/v1.1.3...v1.1.4) (2018-11-03)


### Bug Fixes

* **jsx:** `configureStore` -> `configureOfflineStore`, and add plain `configureStore` from [c79241c9df71a1a9da829b3a38573c40e3bc9b48](https://github.com/randytarampi/me/blob/c79241c9df71a1a9da829b3a38573c40e3bc9b48/packages/jsx/src/lib/store/configureStore.js). ([690e21a](https://github.com/randytarampi/me/commit/690e21a))





## [1.1.3](https://github.com/randytarampi/me/compare/v1.1.2...v1.1.3) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.1.2](https://github.com/randytarampi/me/compare/v1.1.1...v1.1.2) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.1.1](https://github.com/randytarampi/me/compare/v1.1.0...v1.1.1) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.1.0](https://github.com/randytarampi/me/compare/v1.0.2...v1.1.0) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/jsx





## [1.0.2](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.2) (2018-11-01)


### Bug Fixes

* **package:** Packages don't `build` on `prepare` when `$IS_PUBLISHING`. ([44f196e](https://github.com/randytarampi/me/commit/44f196e))





## [1.0.1](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.1) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/jsx





# [1.0.0](https://github.com/randytarampi/me/compare/v0.48.0...v1.0.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/jsx





# [0.48.0](https://github.com/randytarampi/me/compare/v0.47.22...v0.48.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.22](https://github.com/randytarampi/me/compare/v0.47.21...v0.47.22) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.21](https://github.com/randytarampi/me/compare/v0.47.20...v0.47.21) (2018-10-31)


### Bug Fixes

* **travis:** Don't `build` on `prepare` when `$IS_PUBLISHING`. ([6cbf3c8](https://github.com/randytarampi/me/commit/6cbf3c8))


### Reverts

* chore(babel): `useBuiltIns: "entry"` -> `useBuiltIns: "usage"`. ([803e94d](https://github.com/randytarampi/me/commit/803e94d))





## [0.47.20](https://github.com/randytarampi/me/compare/v0.47.19...v0.47.20) (2018-10-31)


### Bug Fixes

* **travis:** Only rebuild on `prepack` when `$RELEASE` and `$CI`. ([f76a911](https://github.com/randytarampi/me/commit/f76a911))





## [0.47.19](https://github.com/randytarampi/me/compare/v0.47.18...v0.47.19) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.18](https://github.com/randytarampi/me/compare/v0.47.17...v0.47.18) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.17](https://github.com/randytarampi/me/compare/v0.47.16...v0.47.17) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.16](https://github.com/randytarampi/me/compare/v0.47.15...v0.47.16) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.15](https://github.com/randytarampi/me/compare/v0.47.14...v0.47.15) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.14](https://github.com/randytarampi/me/compare/v0.47.13...v0.47.14) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.13](https://github.com/randytarampi/me/compare/v0.47.12...v0.47.13) (2018-10-30)


### Bug Fixes

* **package:** Fix inverted logic in 2bbe750e51d43f389ca8fb688fd8db8ab78ec9d0. ([118b1a2](https://github.com/randytarampi/me/commit/118b1a2))
* **posts:** Build `prd` assets for release once. ([2bbe750](https://github.com/randytarampi/me/commit/2bbe750))
* Remove `package-lock`s. ([b2bf2db](https://github.com/randytarampi/me/commit/b2bf2db))
* **travis:** Turns out Travis uses `sh` instead of `bash`, so make these standard conditionals. ([76fef6b](https://github.com/randytarampi/me/commit/76fef6b))





## [0.47.12](https://github.com/randytarampi/me/compare/v0.47.11...v0.47.12) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/jsx







**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.10](https://github.com/randytarampi/me/compare/v0.47.9...v0.47.10) (2018-10-29)


### Bug Fixes

* **jsx:** Explicitly depend on `query-string`. ([f6a3729](https://github.com/randytarampi/me/commit/f6a3729))
* **package:** Just nuke all these `package-lock`s for now. ([a6c7d72](https://github.com/randytarampi/me/commit/a6c7d72))





## [0.47.9](https://github.com/randytarampi/me/compare/v0.47.8...v0.47.9) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.8](https://github.com/randytarampi/me/compare/v0.47.7...v0.47.8) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.7](https://github.com/randytarampi/me/compare/v0.47.6...v0.47.7) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.6](https://github.com/randytarampi/me/compare/v0.47.5...v0.47.6) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.5](https://github.com/randytarampi/me/compare/v0.47.4...v0.47.5) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.4](https://github.com/randytarampi/me/compare/v0.47.3...v0.47.4) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.3](https://github.com/randytarampi/me/compare/v0.47.2...v0.47.3) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.2](https://github.com/randytarampi/me/compare/v0.47.1...v0.47.2) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.47.1](https://github.com/randytarampi/me/compare/v0.47.0...v0.47.1) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/jsx





# [0.47.0](https://github.com/randytarampi/me/compare/v0.46.1...v0.47.0) (2018-10-28)


### Bug Fixes

* Lock down `immutable@4.0.0-rc.10`. ([fc34855](https://github.com/randytarampi/me/commit/fc34855))





## [0.46.1](https://github.com/randytarampi/me/compare/v0.46.0...v0.46.1) (2018-10-26)


### Bug Fixes

* **jsx:** `persistAutoRehydrate` should only log when `__BUILD_IS_DEVELOPMENT__`. ([836374f](https://github.com/randytarampi/me/commit/836374f))





# [0.46.0](https://github.com/randytarampi/me/compare/v0.45.8...v0.46.0) (2018-10-26)


### Bug Fixes

* **jsx:** `fetchPosts` follows `fetchResume` in its failure handling. ([d91be33](https://github.com/randytarampi/me/commit/d91be33))
* **jsx:** `fetchPosts` graceful error handling dispatches a `FETCHING_POSTS_FAILURE_RECOVERY`. ([5cf4ca3](https://github.com/randytarampi/me/commit/5cf4ca3)), closes [/github.com/redux-offline/redux-offline#3](https://github.com//github.com/redux-offline/redux-offline/issues/3)
* ESLint. ([f60cddf](https://github.com/randytarampi/me/commit/f60cddf))
* **jsx:** ESLint. ([3d96ce9](https://github.com/randytarampi/me/commit/3d96ce9))
* **jsx:** ESLint. ([76084bd](https://github.com/randytarampi/me/commit/76084bd))
* **jsx:** Revive `DateTime` `posts` metadata on `REHYDRATE`. ([e90d503](https://github.com/randytarampi/me/commit/e90d503))
* **www:** Don't cache API responses. ([9747ef9](https://github.com/randytarampi/me/commit/9747ef9))


### Features

* **www:** Initial work integrating `redux-offline`. ([24e93f2](https://github.com/randytarampi/me/commit/24e93f2))
* Buy into `castDatePropertyToDateTime` everywhere. ([e40b777](https://github.com/randytarampi/me/commit/e40b777))





## [0.45.8](https://github.com/randytarampi/me/compare/v0.45.7...v0.45.8) (2018-10-24)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.45.7](https://github.com/randytarampi/me/compare/v0.45.6...v0.45.7) (2018-10-22)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.45.6](https://github.com/randytarampi/me/compare/v0.45.5...v0.45.6) (2018-10-21)


### Bug Fixes

* **jsx:** Mitigate jittery loading on `/blog` by increasing the number of available `Post`s. ([c3fc674](https://github.com/randytarampi/me/commit/c3fc674))





## [0.45.5](https://github.com/randytarampi/me/compare/v0.45.4...v0.45.5) (2018-10-21)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.45.4](https://github.com/randytarampi/me/compare/v0.45.3...v0.45.4) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.45.3](https://github.com/randytarampi/me/compare/v0.45.2...v0.45.3) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.45.2](https://github.com/randytarampi/me/compare/v0.45.1...v0.45.2) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.45.1](https://github.com/randytarampi/me/compare/v0.45.0...v0.45.1) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/jsx





# [0.45.0](https://github.com/randytarampi/me/compare/v0.44.0...v0.45.0) (2018-10-20)


### Features

* **jsx:** Push info into the GTM data layer for `CRISP_CHAT_CLOSED`, `CRISP_CHAT_OPENED` and `CRISP_WEBSITE_AVAILABILITY_CHANGED`. ([d4a7141](https://github.com/randytarampi/me/commit/d4a7141))





# [0.44.0](https://github.com/randytarampi/me/compare/v0.43.13...v0.44.0) (2018-10-19)


### Bug Fixes

* **jsx:** Fix bad file references from 875ad4bcb837c7a1ae77911ff185d1c37c3716d8. ([af84c83](https://github.com/randytarampi/me/commit/af84c83))


### Features

* **www:** `$crisp` callbacks dispatch redux actions. ([90ad97d](https://github.com/randytarampi/me/commit/90ad97d))
* **www:** `$crisp` callbacks get picked up by metrics middleware. ([d3f01df](https://github.com/randytarampi/me/commit/d3f01df))





## [0.43.13](https://github.com/randytarampi/me/compare/v0.43.12...v0.43.13) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.12](https://github.com/randytarampi/me/compare/v0.43.11...v0.43.12) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.11](https://github.com/randytarampi/me/compare/v0.43.10...v0.43.11) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.10](https://github.com/randytarampi/me/compare/v0.43.9...v0.43.10) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.9](https://github.com/randytarampi/me/compare/v0.43.8...v0.43.9) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.8](https://github.com/randytarampi/me/compare/v0.43.7...v0.43.8) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.7](https://github.com/randytarampi/me/compare/v0.43.6...v0.43.7) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.6](https://github.com/randytarampi/me/compare/v0.43.5...v0.43.6) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.5](https://github.com/randytarampi/me/compare/v0.43.4...v0.43.5) (2018-10-17)


### Bug Fixes

* **jsx:** Fix tests added in 1bf8b9dbc0f26c55e808f3a8fb02d6ce58264cee. ([62b8ba4](https://github.com/randytarampi/me/commit/62b8ba4))





## [0.43.4](https://github.com/randytarampi/me/compare/v0.43.3...v0.43.4) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.3](https://github.com/randytarampi/me/compare/v0.43.2...v0.43.3) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.2](https://github.com/randytarampi/me/compare/v0.43.1...v0.43.2) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.43.1](https://github.com/randytarampi/me/compare/v0.43.0...v0.43.1) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/jsx





# [0.43.0](https://github.com/randytarampi/me/compare/v0.42.2...v0.43.0) (2018-10-16)


### Bug Fixes

* **jsx:** Make `.nav-header__tabs` sticky. ([0c03512](https://github.com/randytarampi/me/commit/0c03512))
* **www:** `ConnectedSwipeableRoutes` is bound to keyboard arrows. ([d635233](https://github.com/randytarampi/me/commit/d635233))





## [0.42.2](https://github.com/randytarampi/me/compare/v0.42.1...v0.42.2) (2018-10-16)


### Bug Fixes

* **jsx:** Only render `swipeableRoutes` under `ConnectedSwipeableRoutes`. ([8d571f4](https://github.com/randytarampi/me/commit/8d571f4))





## [0.42.1](https://github.com/randytarampi/me/compare/v0.42.0...v0.42.1) (2018-10-16)


### Bug Fixes

* **jsx:** `ConnectedSwipeableTabs` grabs `Tab`s off the `routes`. ([6c71e1f](https://github.com/randytarampi/me/commit/6c71e1f))
* **jsx:** Couple `indexedRoutes` to the idea of "routes with tabs". ([1d79d88](https://github.com/randytarampi/me/commit/1d79d88))
* **jsx:** Mask the slow renders of the next slide with longer animations. ([3cf2af4](https://github.com/randytarampi/me/commit/3cf2af4))





# [0.42.0](https://github.com/randytarampi/me/compare/v0.41.7...v0.42.0) (2018-10-15)


### Bug Fixes

* **jsx:** `renderSwipeableRoutes` only renders the best matching route. ([6ed752c](https://github.com/randytarampi/me/commit/6ed752c))


### Features

* **www:** `/(photos|words)` -> `/blog`. ([5c83275](https://github.com/randytarampi/me/commit/5c83275))


### Reverts

* fix(jsx): Only render routes with defined `path`s. ([f328672](https://github.com/randytarampi/me/commit/f328672))





## [0.41.7](https://github.com/randytarampi/me/compare/v0.41.6...v0.41.7) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.41.6](https://github.com/randytarampi/me/compare/v0.41.5...v0.41.6) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.41.5](https://github.com/randytarampi/me/compare/v0.41.4...v0.41.5) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.41.4](https://github.com/randytarampi/me/compare/v0.41.3...v0.41.4) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.41.3](https://github.com/randytarampi/me/compare/v0.41.2...v0.41.3) (2018-10-15)


### Bug Fixes

* **jsx:** Fix tests for 02634515f0009dffce2e330dda3663a3dde6f78e. ([ca87a38](https://github.com/randytarampi/me/commit/ca87a38))
* **jsx:** Show the correct `swipeableTabs` state on load. ([0263451](https://github.com/randytarampi/me/commit/0263451))





## [0.41.2](https://github.com/randytarampi/me/compare/v0.41.1...v0.41.2) (2018-10-14)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.41.1](https://github.com/randytarampi/me/compare/v0.41.0...v0.41.1) (2018-10-13)


### Bug Fixes

* **jsx:** Only render routes with defined `path`s. ([35ea87b](https://github.com/randytarampi/me/commit/35ea87b))
* **www:** Change manifest display from `minimal-ui` to `fullscreen`. ([22a7f6f](https://github.com/randytarampi/me/commit/22a7f6f))





# [0.41.0](https://github.com/randytarampi/me/compare/v0.40.19...v0.41.0) (2018-10-13)


### Features

* **www:** Use `react-swipeable-views` to knock off [#145](https://github.com/randytarampi/me/issues/145). ([c79241c](https://github.com/randytarampi/me/commit/c79241c))





## [0.40.19](https://github.com/randytarampi/me/compare/v0.40.18...v0.40.19) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.40.18](https://github.com/randytarampi/me/compare/v0.40.17...v0.40.18) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.40.17](https://github.com/randytarampi/me/compare/v0.40.16...v0.40.17) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.40.16](https://github.com/randytarampi/me/compare/v0.40.15...v0.40.16) (2018-10-09)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.40.15](https://github.com/randytarampi/me/compare/v0.40.14...v0.40.15) (2018-10-05)

**Note:** Version bump only for package @randy.tarampi/jsx





## [0.40.14](https://github.com/randytarampi/me/compare/v0.40.13...v0.40.14) (2018-10-04)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.13"></a>
## [0.40.13](https://github.com/randytarampi/me/compare/v0.40.12...v0.40.13) (2018-09-30)


### Bug Fixes

* **package:** update reselect to version 4.0.0 ([a57af7c](https://github.com/randytarampi/me/commit/a57af7c))





<a name="0.40.12"></a>
## [0.40.12](https://github.com/randytarampi/me/compare/v0.40.11...v0.40.12) (2018-09-30)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.11"></a>
## [0.40.11](https://github.com/randytarampi/me/compare/v0.40.10...v0.40.11) (2018-09-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.10"></a>
## [0.40.10](https://github.com/randytarampi/me/compare/v0.40.9...v0.40.10) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.9"></a>
## [0.40.9](https://github.com/randytarampi/me/compare/v0.40.8...v0.40.9) (2018-09-26)


### Bug Fixes

* **jsx:** Add the `raf/polyfill` while I'm in here. ([f970386](https://github.com/randytarampi/me/commit/f970386))





<a name="0.40.8"></a>
## [0.40.8](https://github.com/randytarampi/me/compare/v0.40.7...v0.40.8) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.7"></a>
## [0.40.7](https://github.com/randytarampi/me/compare/v0.40.6...v0.40.7) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.6"></a>
## [0.40.6](https://github.com/randytarampi/me/compare/v0.40.5...v0.40.6) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.5"></a>
## [0.40.5](https://github.com/randytarampi/me/compare/v0.40.4...v0.40.5) (2018-09-25)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.4"></a>
## [0.40.4](https://github.com/randytarampi/me/compare/v0.40.3...v0.40.4) (2018-09-25)


### Bug Fixes

* **resume:** Support a `SoundCloudLink` from `[@randy](https://github.com/randy).tarampi/jsx`. ([0fa9d93](https://github.com/randytarampi/me/commit/0fa9d93))





<a name="0.40.3"></a>
## [0.40.3](https://github.com/randytarampi/me/compare/v0.40.2...v0.40.3) (2018-09-24)


### Bug Fixes

* **package:** update react-progressive-image to version 0.6.0 ([84283ad](https://github.com/randytarampi/me/commit/84283ad))





<a name="0.40.2"></a>
## [0.40.2](https://github.com/randytarampi/me/compare/v0.40.1...v0.40.2) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.1"></a>
## [0.40.1](https://github.com/randytarampi/me/compare/v0.40.0...v0.40.1) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.40.0"></a>
# [0.40.0](https://github.com/randytarampi/me/compare/v0.39.13...v0.40.0) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.13"></a>
## [0.39.13](https://github.com/randytarampi/me/compare/v0.39.12...v0.39.13) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.12"></a>
## [0.39.12](https://github.com/randytarampi/me/compare/v0.39.11...v0.39.12) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.11"></a>
## [0.39.11](https://github.com/randytarampi/me/compare/v0.39.10...v0.39.11) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.10"></a>
## [0.39.10](https://github.com/randytarampi/me/compare/v0.39.9...v0.39.10) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.9"></a>
## [0.39.9](https://github.com/randytarampi/me/compare/v0.39.8...v0.39.9) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.8"></a>
## [0.39.8](https://github.com/randytarampi/me/compare/v0.39.7...v0.39.8) (2018-09-23)


### Bug Fixes

* **jsx:** `utm_name` -> `utm_campaign`. ([fb2d041](https://github.com/randytarampi/me/commit/fb2d041))





<a name="0.39.7"></a>
## [0.39.7](https://github.com/randytarampi/me/compare/v0.39.6...v0.39.7) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.6"></a>
## [0.39.6](https://github.com/randytarampi/me/compare/v0.39.5...v0.39.6) (2018-09-23)


### Bug Fixes

* **jsx:** Resolve `PostsComponent` `DimensionsHOC` `ref` warning. ([f47ed77](https://github.com/randytarampi/me/commit/f47ed77))





<a name="0.39.5"></a>
## [0.39.5](https://github.com/randytarampi/me/compare/v0.39.4...v0.39.5) (2018-09-22)


### Bug Fixes

* **docs:** Better namespace the `ga-beacon` path. ([803878a](https://github.com/randytarampi/me/commit/803878a))
* **resume:** Split out `jsonresume-theme` from `[@randy](https://github.com/randy).tarampi/resume`. ([abf0005](https://github.com/randytarampi/me/commit/abf0005))


### Reverts

* chore(www): Bring polyfills in before `vendor`. ([03e0d8c](https://github.com/randytarampi/me/commit/03e0d8c))





<a name="0.39.4"></a>
## [0.39.4](https://github.com/randytarampi/me/compare/v0.39.3...v0.39.4) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.3"></a>
## [0.39.3](https://github.com/randytarampi/me/compare/v0.39.2...v0.39.3) (2018-09-22)


### Bug Fixes

* Rely on `prepack` to `NODE_ENV=prd npm run build`. ([6438959](https://github.com/randytarampi/me/commit/6438959))





<a name="0.39.2"></a>
## [0.39.2](https://github.com/randytarampi/me/compare/v0.39.1...v0.39.2) (2018-09-22)


### Bug Fixes

* **docs:** `https://nodei.co/npm` -> `https://nodeico.herokuapp.com`. ([25a8929](https://github.com/randytarampi/me/commit/25a8929))





<a name="0.39.1"></a>
## [0.39.1](https://github.com/randytarampi/me/compare/v0.39.0...v0.39.1) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.39.0"></a>
# [0.39.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.39.0) (2018-09-22)


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.38.0"></a>
# [0.38.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.38.0) (2018-09-22)


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.37.0"></a>
# [0.37.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.37.0) (2018-09-22)


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.36.0"></a>
# [0.36.0](https://github.com/randytarampi/me/compare/v0.35.0...v0.36.0) (2018-09-21)


### Features

* **resume:** Make `resume` publishable per [#67](https://github.com/randytarampi/me/issues/67). ([7686d58](https://github.com/randytarampi/me/commit/7686d58))





<a name="0.35.0"></a>
# [0.35.0](https://github.com/randytarampi/me/compare/v0.34.3...v0.35.0) (2018-09-20)


### Bug Fixes

* **package:** update react-progressive-image to version 0.5.0 ([6519622](https://github.com/randytarampi/me/commit/6519622))





<a name="0.34.3"></a>
## [0.34.3](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.3) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.34.2"></a>
## [0.34.2](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.2) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.34.1"></a>
## [0.34.1](https://github.com/randytarampi/me/compare/v0.34.0...v0.34.1) (2018-09-19)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.34.0"></a>
# [0.34.0](https://github.com/randytarampi/me/compare/v0.33.2...v0.34.0) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.33.2"></a>
## [0.33.2](https://github.com/randytarampi/me/compare/v0.33.1...v0.33.2) (2018-09-18)


### Bug Fixes

* **jsx:** `Post` and `Photo` dates should be on separate lines. ([b043a92](https://github.com/randytarampi/me/commit/b043a92))
* **jsx:** Display `dateCreated` as a `DATETIME_FULL`, not `DATETIME_MED`. ([7d26456](https://github.com/randytarampi/me/commit/7d26456))
* **jsx:** Display `datePublished` as a `DATE_MED`, not `DATETIME_MED`. ([c9d21c9](https://github.com/randytarampi/me/commit/c9d21c9))
* **jsx:** Display `datePublished` before `dateCreated`. ([e859651](https://github.com/randytarampi/me/commit/e859651))
* **jsx:** Fix test for change made in 94aa5e781caebbf5514130c404bd76af7dc8ff14. ([ae069c4](https://github.com/randytarampi/me/commit/ae069c4))
* **jsx:** Photo `.post-source` link points to the image page at the source. ([94aa5e7](https://github.com/randytarampi/me/commit/94aa5e7))
* **jsx:** Walk back my `dateCreated` formatting change in 7d26456b5ecd689b197fb6f209706d4eede70b91. ([afa0664](https://github.com/randytarampi/me/commit/afa0664))
* **jsx:** Words `Post`s raw HTML content should be well contained. ([c652ef4](https://github.com/randytarampi/me/commit/c652ef4))





<a name="0.33.1"></a>
## [0.33.1](https://github.com/randytarampi/me/compare/v0.33.0...v0.33.1) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.33.0"></a>
# [0.33.0](https://github.com/randytarampi/me/compare/v0.32.1...v0.33.0) (2018-09-18)


### Bug Fixes

* **jsx:** Fix bad `clean` task. ([185d804](https://github.com/randytarampi/me/commit/185d804))
* **jsx:** Restore files accidentally deleted in de017fd50409f071f7dbbebf31f64b5edc33d05f. ([70c6466](https://github.com/randytarampi/me/commit/70c6466))


### Reverts

* chore: Use `react-materialize@3.0.0-beta.0`. ([62289f0](https://github.com/randytarampi/me/commit/62289f0))





<a name="0.32.1"></a>
## [0.32.1](https://github.com/randytarampi/me/compare/v0.32.0...v0.32.1) (2018-09-17)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.32.0"></a>
# [0.32.0](https://github.com/randytarampi/me/compare/v0.31.7...v0.32.0) (2018-09-17)


### Bug Fixes

* **jsx:** `Posts` shouldn't assume we have any `posts` loaded. ([13b9e06](https://github.com/randytarampi/me/commit/13b9e06))
* Try fixing iOS 6 Safari and IE<=10 brokenness by adding `[@babel](https://github.com/babel)/plugin-transform-proto-to-assign`. ([59b4cc7](https://github.com/randytarampi/me/commit/59b4cc7))


### Features

* Add some basic structured data to our pages per [#25](https://github.com/randytarampi/me/issues/25). ([a513c63](https://github.com/randytarampi/me/commit/a513c63))





<a name="0.31.7"></a>
## [0.31.7](https://github.com/randytarampi/me/compare/v0.31.6...v0.31.7) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.31.6"></a>
## [0.31.6](https://github.com/randytarampi/me/compare/v0.31.5...v0.31.6) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.31.5"></a>
## [0.31.5](https://github.com/randytarampi/me/compare/v0.31.4...v0.31.5) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.31.4"></a>
## [0.31.4](https://github.com/randytarampi/me/compare/v0.31.3...v0.31.4) (2018-09-16)


### Bug Fixes

* **package:** update react-progressive-image to version 0.4.0 ([6e4fb47](https://github.com/randytarampi/me/commit/6e4fb47))





<a name="0.31.3"></a>
## [0.31.3](https://github.com/randytarampi/me/compare/v0.31.2...v0.31.3) (2018-09-15)


### Bug Fixes

* **jsx:** Fix tests. ([c995543](https://github.com/randytarampi/me/commit/c995543))





<a name="0.31.2"></a>
## [0.31.2](https://github.com/randytarampi/me/compare/v0.31.1...v0.31.2) (2018-09-15)


### Bug Fixes

* **jsx:** Fix bad Photo creator link. ([a7e04da](https://github.com/randytarampi/me/commit/a7e04da))





<a name="0.31.1"></a>
## [0.31.1](https://github.com/randytarampi/me/compare/v0.31.0...v0.31.1) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.30.0"></a>
# [0.30.0](https://github.com/randytarampi/me/compare/v0.29.1...v0.30.0) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.29.1"></a>
## [0.29.1](https://github.com/randytarampi/me/compare/v0.29.0...v0.29.1) (2018-09-14)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.29.0"></a>
# [0.29.0](https://github.com/randytarampi/me/compare/v0.28.0...v0.29.0) (2018-09-14)


### Features

* **jsx:** Put my full mailing address in my `PrintableHeader`. ([843a959](https://github.com/randytarampi/me/commit/843a959))





<a name="0.28.0"></a>
# [0.28.0](https://github.com/randytarampi/me/compare/v0.27.1...v0.28.0) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.27.1"></a>
## [0.27.1](https://github.com/randytarampi/me/compare/v0.27.0...v0.27.1) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.27.0"></a>
# [0.27.0](https://github.com/randytarampi/me/compare/v0.26.1...v0.27.0) (2018-09-13)


### Features

* **resume:** Redux `resume` per [#69](https://github.com/randytarampi/me/issues/69). ([10544a4](https://github.com/randytarampi/me/commit/10544a4)), closes [#67](https://github.com/randytarampi/me/issues/67) [#68](https://github.com/randytarampi/me/issues/68)





<a name="0.26.1"></a>
## [0.26.1](https://github.com/randytarampi/me/compare/v0.26.0...v0.26.1) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.26.0"></a>
# [0.26.0](https://github.com/randytarampi/me/compare/v0.25.4...v0.26.0) (2018-09-12)


### Features

* Close [#24](https://github.com/randytarampi/me/issues/24) and fully flesh out module's public interfaces. ([0042eda](https://github.com/randytarampi/me/commit/0042eda)), closes [#67](https://github.com/randytarampi/me/issues/67)





<a name="0.25.4"></a>
## [0.25.4](https://github.com/randytarampi/me/compare/v0.25.3...v0.25.4) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.25.3"></a>
## [0.25.3](https://github.com/randytarampi/me/compare/v0.25.2...v0.25.3) (2018-09-11)


### Bug Fixes

* **jsx:** `PrintableSection` should just be full width on mobile. ([7fa18f6](https://github.com/randytarampi/me/commit/7fa18f6))





<a name="0.25.2"></a>
## [0.25.2](https://github.com/randytarampi/me/compare/v0.25.1...v0.25.2) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.25.1"></a>
## [0.25.1](https://github.com/randytarampi/me/compare/v0.25.0...v0.25.1) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.25.0"></a>
# [0.25.0](https://github.com/randytarampi/me/compare/v0.24.7...v0.25.0) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.24.6"></a>
## [0.24.6](https://github.com/randytarampi/me/compare/v0.24.5...v0.24.6) (2018-09-10)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.24.5"></a>
## [0.24.5](https://github.com/randytarampi/me/compare/v0.24.4...v0.24.5) (2018-09-10)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.24.2"></a>
## [0.24.2](https://github.com/randytarampi/me/compare/v0.24.1...v0.24.2) (2018-09-09)


### Bug Fixes

* **jsx:** Actually export `util` as I wanted in d09c6637d1703cc98b00297b339d2ad9faa5a5e6. ([5a9eebf](https://github.com/randytarampi/me/commit/5a9eebf))


### Reverts

* chore(jsx): Export store decorated `shallow` and `mount`. ([027be89](https://github.com/randytarampi/me/commit/027be89))





<a name="0.24.1"></a>
## [0.24.1](https://github.com/randytarampi/me/compare/v0.24.0...v0.24.1) (2018-09-07)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.24.0"></a>
# [0.24.0](https://github.com/randytarampi/me/compare/v0.23.12...v0.24.0) (2018-09-06)


### Features

* **jsx:** Add more flavour to my browser logger messages. ([a730d1c](https://github.com/randytarampi/me/commit/a730d1c))





<a name="0.23.12"></a>
## [0.23.12](https://github.com/randytarampi/me/compare/v0.23.11...v0.23.12) (2018-09-06)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.23.11"></a>
## [0.23.11](https://github.com/randytarampi/me/compare/v0.23.10...v0.23.11) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.23.10"></a>
## [0.23.10](https://github.com/randytarampi/me/compare/v0.23.9...v0.23.10) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.23.9"></a>
## [0.23.9](https://github.com/randytarampi/me/compare/v0.23.8...v0.23.9) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.23.8"></a>
## [0.23.8](https://github.com/randytarampi/me/compare/v0.23.7...v0.23.8) (2018-09-04)


### Bug Fixes

* **jsx:** Add tests for some mostly stable components. Per [#12](https://github.com/randytarampi/me/issues/12). ([88abca3](https://github.com/randytarampi/me/commit/88abca3))





<a name="0.23.7"></a>
## [0.23.7](https://github.com/randytarampi/me/compare/v0.23.6...v0.23.7) (2018-09-04)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.23.6"></a>
## [0.23.6](https://github.com/randytarampi/me/compare/v0.23.5...v0.23.6) (2018-09-04)


### Bug Fixes

* **jsx:** Don't overload references to `action` here. ([bca0fb3](https://github.com/randytarampi/me/commit/bca0fb3))





<a name="0.23.5"></a>
## [0.23.5](https://github.com/randytarampi/me/compare/v0.23.4...v0.23.5) (2018-09-04)


### Bug Fixes

* **jsx:** `configureLogger` should always return some kind of configuration. ([a95b896](https://github.com/randytarampi/me/commit/a95b896))





<a name="0.23.4"></a>
## [0.23.4](https://github.com/randytarampi/me/compare/v0.23.3...v0.23.4) (2018-09-03)


### Bug Fixes

* **css:** `.photo` is really just `.post--photo`. ([18dc56e](https://github.com/randytarampi/me/commit/18dc56e))





<a name="0.23.3"></a>
## [0.23.3](https://github.com/randytarampi/me/compare/v0.23.2...v0.23.3) (2018-09-03)


### Bug Fixes

* **jsx:** Fix the current location reference on the 404 page. ([0389089](https://github.com/randytarampi/me/commit/0389089))
* **jsx:** Fix these duplicated `intro-hello-bear`s in the DOM. ([5abb866](https://github.com/randytarampi/me/commit/5abb866))





<a name="0.23.2"></a>
## [0.23.2](https://github.com/randytarampi/me/compare/v0.23.1...v0.23.2) (2018-09-02)


### Bug Fixes

* **jsx:** Colorize the log output. ([5722d80](https://github.com/randytarampi/me/commit/5722d80))





<a name="0.23.1"></a>
## [0.23.1](https://github.com/randytarampi/me/compare/v0.23.0...v0.23.1) (2018-09-02)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.23.0"></a>
# [0.23.0](https://github.com/randytarampi/me/compare/v0.22.9...v0.23.0) (2018-09-02)


### Bug Fixes

* **jsx:** Only `raven.install()` when `window.LOGGER.streams.sentry` is true. ([7551524](https://github.com/randytarampi/me/commit/7551524))


### Features

* Use bunyan for logging per [#78](https://github.com/randytarampi/me/issues/78). ([d03610b](https://github.com/randytarampi/me/commit/d03610b)), closes [#81](https://github.com/randytarampi/me/issues/81) [#81](https://github.com/randytarampi/me/issues/81)





<a name="0.22.5"></a>
## [0.22.5](https://github.com/randytarampi/me/compare/v0.22.4...v0.22.5) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.22.4"></a>
## [0.22.4](https://github.com/randytarampi/me/compare/v0.22.3...v0.22.4) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.22.3"></a>
## [0.22.3](https://github.com/randytarampi/me/compare/v0.22.2...v0.22.3) (2018-08-31)


### Bug Fixes

* **jsx:** Forgotten reference to `getSizedPhoto`. ([f65b3bf](https://github.com/randytarampi/me/commit/f65b3bf))
* **jsx:** I actually meant `getSizedPhotoForDisplay` here. ([9b10a4c](https://github.com/randytarampi/me/commit/9b10a4c))





<a name="0.22.2"></a>
## [0.22.2](https://github.com/randytarampi/me/compare/v0.22.1...v0.22.2) (2018-08-31)


### Bug Fixes

* **www:** Seems like scrolling is a lot smoother if we load a bunch more photos. ([0d2178e](https://github.com/randytarampi/me/commit/0d2178e))





<a name="0.22.0"></a>
# [0.22.0](https://github.com/randytarampi/me/compare/v0.21.0...v0.22.0) (2018-08-31)


### Features

* **jsx:** Add some low rent progressive image loading. ([ed43977](https://github.com/randytarampi/me/commit/ed43977))





<a name="0.21.0"></a>
# [0.21.0](https://github.com/randytarampi/me/compare/v0.20.6...v0.21.0) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.20.6"></a>
## [0.20.6](https://github.com/randytarampi/me/compare/v0.20.5...v0.20.6) (2018-08-31)


### Bug Fixes

* **jsx:** More working around jankiness loading `Post`s. ([184b88c](https://github.com/randytarampi/me/commit/184b88c))





<a name="0.20.5"></a>
## [0.20.5](https://github.com/randytarampi/me/compare/v0.20.4...v0.20.5) (2018-08-30)


### Bug Fixes

* **jsx:** Work around jankiness loading `Post`s. ([f13cdca](https://github.com/randytarampi/me/commit/f13cdca)), closes [#70](https://github.com/randytarampi/me/issues/70)





<a name="0.20.4"></a>
## [0.20.4](https://github.com/randytarampi/me/compare/v0.20.3...v0.20.4) (2018-08-29)


### Bug Fixes

* **jsx:** Load `Posts` in a smoother fashion. ([1086499](https://github.com/randytarampi/me/commit/1086499)), closes [#70](https://github.com/randytarampi/me/issues/70)
* **jsx:** Try closing [#70](https://github.com/randytarampi/me/issues/70) again by setting a hardcoded `infiniteLoadBeginEdgeOffset`. ([9093bb1](https://github.com/randytarampi/me/commit/9093bb1))


### Reverts

* revert: fix(jsx): Use my fork of `react-dimensions` to close [#70](https://github.com/randytarampi/me/issues/70). ([77a6726](https://github.com/randytarampi/me/commit/77a6726))





<a name="0.20.3"></a>
## [0.20.3](https://github.com/randytarampi/me/compare/v0.20.2...v0.20.3) (2018-08-29)


### Reverts

* fix(jsx): Use my fork of `react-dimensions` to close [#70](https://github.com/randytarampi/me/issues/70). ([f257166](https://github.com/randytarampi/me/commit/f257166))





<a name="0.20.2"></a>
## [0.20.2](https://github.com/randytarampi/me/compare/v0.20.1...v0.20.2) (2018-08-29)


### Bug Fixes

* **jsx:** Suppress `data-metrics-value` value type warning. ([b983743](https://github.com/randytarampi/me/commit/b983743)), closes [#70](https://github.com/randytarampi/me/issues/70)
* **jsx:** Suppress `div` inside `p` warning. ([9877b67](https://github.com/randytarampi/me/commit/9877b67)), closes [#70](https://github.com/randytarampi/me/issues/70)
* **jsx:** Use my fork of `react-dimensions` to close [#70](https://github.com/randytarampi/me/issues/70). ([97d5c53](https://github.com/randytarampi/me/commit/97d5c53))





<a name="0.20.1"></a>
## [0.20.1](https://github.com/randytarampi/me/compare/v0.20.0...v0.20.1) (2018-08-28)


### Bug Fixes

* **jsx:** `ʕ•ᴥ•ʔ nose bonking` composes an email in the same window. ([cdf4c8f](https://github.com/randytarampi/me/commit/cdf4c8f)), closes [#17](https://github.com/randytarampi/me/issues/17)





<a name="0.20.0"></a>
# [0.20.0](https://github.com/randytarampi/me/compare/v0.19.6...v0.20.0) (2018-08-28)


### Bug Fixes

* **jsx:** `Emoji` opt-in to `react-metrics` declarative tracking. ([dab0748](https://github.com/randytarampi/me/commit/dab0748))
* **jsx:** JSX tests also define a JSDOM `global.document`. ([fbd50d7](https://github.com/randytarampi/me/commit/fbd50d7))
* **jsx:** Resolve install warning about not having "sinon" in "devDependencies". ([76d4a75](https://github.com/randytarampi/me/commit/76d4a75))


### Features

* **jsx:** Reduxify `ʕ•ᴥ•ʔ`s. ([8726f68](https://github.com/randytarampi/me/commit/8726f68)), closes [#16](https://github.com/randytarampi/me/issues/16)





<a name="0.19.6"></a>
## [0.19.6](https://github.com/randytarampi/me/compare/v0.19.5...v0.19.6) (2018-08-28)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.19.4"></a>
## [0.19.4](https://github.com/randytarampi/me/compare/v0.19.3...v0.19.4) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.19.3"></a>
## [0.19.3](https://github.com/randytarampi/me/compare/v0.19.2...v0.19.3) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.19.2"></a>
## [0.19.2](https://github.com/randytarampi/me/compare/v0.19.1...v0.19.2) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.19.1"></a>
## [0.19.1](https://github.com/randytarampi/me/compare/v0.19.0...v0.19.1) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.19.0"></a>
# [0.19.0](https://github.com/randytarampi/me/compare/v0.18.4...v0.19.0) (2018-08-27)


### Bug Fixes

* **jsx:** Fix broken 404 pages. ([18847d0](https://github.com/randytarampi/me/commit/18847d0))
* **jsx:** Fix broken navigation introduced with 595b9ca9931f59043cf7b7e634d5309f2c3c7daf ([a7f4d23](https://github.com/randytarampi/me/commit/a7f4d23))
* **jsx:** Fix tests broken in 595b9ca9931f59043cf7b7e634d5309f2c3c7daf and 7b1e95342ee61fe33c972bb6090f446429eb84b3. ([b353a00](https://github.com/randytarampi/me/commit/b353a00))
* **jsx:** Prioritize `Post.datePublished` over `Post.dateCreated`. ([539d54e](https://github.com/randytarampi/me/commit/539d54e))
* **jsx:** Reduce immutables into the `routing` state's subtree. ([ffb399c](https://github.com/randytarampi/me/commit/ffb399c))


### Features

* **jsx:** Automagically show the error page when we encounter an error. ([7b1e953](https://github.com/randytarampi/me/commit/7b1e953))
* Use `Immutable` everywhere per [#23](https://github.com/randytarampi/me/issues/23). ([#62](https://github.com/randytarampi/me/issues/62)) ([656d981](https://github.com/randytarampi/me/commit/656d981)), closes [#12](https://github.com/randytarampi/me/issues/12)





<a name="0.18.4"></a>
## [0.18.4](https://github.com/randytarampi/me/compare/v0.18.3...v0.18.4) (2018-08-26)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.18.3"></a>
## [0.18.3](https://github.com/randytarampi/me/compare/v0.18.2...v0.18.3) (2018-08-25)


### Bug Fixes

* **jsx:** Actually hookup `react-metrics` for pageview and link tracking. ([cb0c774](https://github.com/randytarampi/me/commit/cb0c774))





<a name="0.18.1"></a>
## [0.18.1](https://github.com/randytarampi/me/compare/v0.18.0...v0.18.1) (2018-08-24)


### Bug Fixes

* User facing URLs should be `https`, and rooted at `www.randytarampi.ca`. ([f3ee4ea](https://github.com/randytarampi/me/commit/f3ee4ea))
* **jsx:** Fix dangling `?` on `CampaignLink` when there are no query parameters. ([e3ab68d](https://github.com/randytarampi/me/commit/e3ab68d))





<a name="0.18.0"></a>
# [0.18.0](https://github.com/randytarampi/me/compare/v0.17.1...v0.18.0) (2018-08-24)


### Bug Fixes

* **jsx:** `InternalLink`s' `onClick` calls `e.preventDefault()`. ([a9465e2](https://github.com/randytarampi/me/commit/a9465e2))
* **jsx:** 404 page gives you the option to click through to `redirectionLocation`. ([71aa676](https://github.com/randytarampi/me/commit/71aa676))
* **jsx:** Address `InternalLink` prop types warning. ([5d0b868](https://github.com/randytarampi/me/commit/5d0b868))
* Centralize most of the webpack configuration. ([9e44bb4](https://github.com/randytarampi/me/commit/9e44bb4))


### Features

* **resume:** Add PDF resume link tracking via a `CampaignLink`. ([0547bd5](https://github.com/randytarampi/me/commit/0547bd5)), closes [#19](https://github.com/randytarampi/me/issues/19)





<a name="0.17.0"></a>
# [0.17.0](https://github.com/randytarampi/me/compare/v0.16.5...v0.17.0) (2018-08-23)


### Features

* **jsx:** Use the version 2 `get(Posts|Photos|Words)` API. ([ee00df7](https://github.com/randytarampi/me/commit/ee00df7)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15) [randytarampi/me.photos#11](https://github.com/randytarampi/me.photos/issues/11) [randytarampi/me.words#1](https://github.com/randytarampi/me.words/issues/1)
* **www:** Rework `Post` fetching and state management. ([#51](https://github.com/randytarampi/me/issues/51)) ([620be7d](https://github.com/randytarampi/me/commit/620be7d)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15) [randytarampi/me.photos#11](https://github.com/randytarampi/me.photos/issues/11) [randytarampi/me.words#1](https://github.com/randytarampi/me.words/issues/1) [#23](https://github.com/randytarampi/me/issues/23) [#12](https://github.com/randytarampi/me/issues/12)





<a name="0.16.4"></a>
## [0.16.4](https://github.com/randytarampi/me/compare/v0.16.3...v0.16.4) (2018-08-23)


### Bug Fixes

* **www:** Load `query-string` and other modules using babel. ([41ec9b4](https://github.com/randytarampi/me/commit/41ec9b4))





<a name="0.16.1"></a>
## [0.16.1](https://github.com/randytarampi/me/compare/v0.16.0...v0.16.1) (2018-08-20)


### Bug Fixes

* **jsx:** `clearError` on `@[@router](https://github.com/router)/LOCATION_CHANGE`. ([730d75e](https://github.com/randytarampi/me/commit/730d75e))
* **jsx:** Don't pass `InternalLinkInternal` an `href` otherwise it gets propagated down to the `<a/>`. ([2523308](https://github.com/randytarampi/me/commit/2523308))
* **jsx:** Fix the link to my resume off the main page. ([7e598bf](https://github.com/randytarampi/me/commit/7e598bf))





<a name="0.16.0"></a>
# [0.16.0](https://github.com/randytarampi/me/compare/v0.15.0...v0.16.0) (2018-08-20)


### Bug Fixes

* **jsx:** `clearError` on the `timedRedirect`. ([d71eb7a](https://github.com/randytarampi/me/commit/d71eb7a))
* **jsx:** Fix `.loading-spinner` regression introduced in 4876717388754113e12cbfa4f1239b77e54601cd. ([e067f2d](https://github.com/randytarampi/me/commit/e067f2d))
* **jsx:** Make `.error__message--header`s look like headers. ([e1a8923](https://github.com/randytarampi/me/commit/e1a8923))
* **jsx:** Per 3ddb39d855a34a9b756091c6b90286465ab2db89, fix `.loading-spinner` centering. ([4876717](https://github.com/randytarampi/me/commit/4876717))
* **www:** Fix error centering on mobile. ([3ddb39d](https://github.com/randytarampi/me/commit/3ddb39d))


### Features

* **www:** Add a 500 page while I'm here. ([5effd9d](https://github.com/randytarampi/me/commit/5effd9d)), closes [#49](https://github.com/randytarampi/me/issues/49)
* **www:** If we try and load posts but don't have any, serve up a nice message telling them to come back later. ([c4769fe](https://github.com/randytarampi/me/commit/c4769fe)), closes [#49](https://github.com/randytarampi/me/issues/49)





<a name="0.15.0"></a>
# [0.15.0](https://github.com/randytarampi/me/compare/v0.14.3...v0.15.0) (2018-08-19)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.14.0"></a>
# [0.14.0](https://github.com/randytarampi/me/compare/v0.13.1...v0.14.0) (2018-08-18)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.13.0"></a>
# [0.13.0](https://github.com/randytarampi/me/compare/v0.12.1...v0.13.0) (2018-08-17)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.12.0"></a>
# [0.12.0](https://github.com/randytarampi/me/compare/v0.11.3...v0.12.0) (2018-08-17)


### Features

* **letter:** Copy/pasta from `resume` to build `letter`s. ([f31bdf7](https://github.com/randytarampi/me/commit/f31bdf7))





<a name="0.11.3"></a>
## [0.11.3](https://github.com/randytarampi/me/compare/v0.11.2...v0.11.3) (2018-08-15)


### Bug Fixes

* **jsx:** `Error` should actually respect the `redirectionTimeout`. ([194a806](https://github.com/randytarampi/me/commit/194a806))





<a name="0.11.2"></a>
## [0.11.2](https://github.com/randytarampi/me/compare/v0.11.1...v0.11.2) (2018-08-15)


### Bug Fixes

* **www:** Link on the home page sends a text instead of trying to call. ([1f014bd](https://github.com/randytarampi/me/commit/1f014bd))
* **www:** Link on the home page sends an email with some text content. ([fc3d306](https://github.com/randytarampi/me/commit/fc3d306))





<a name="0.11.0"></a>
# [0.11.0](https://github.com/randytarampi/me/compare/v0.10.9...v0.11.0) (2018-08-14)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.10.8"></a>
## [0.10.8](https://github.com/randytarampi/me/compare/v0.10.7...v0.10.8) (2018-08-12)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.10.7"></a>
## [0.10.7](https://github.com/randytarampi/me/compare/v0.10.6...v0.10.7) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.10.6"></a>
## [0.10.6](https://github.com/randytarampi/me/compare/v0.10.5...v0.10.6) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.10.5"></a>
## [0.10.5](https://github.com/randytarampi/me/compare/v0.10.4...v0.10.5) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.10.3"></a>
## [0.10.3](https://github.com/randytarampi/me/compare/v0.10.2...v0.10.3) (2018-08-11)


### Bug Fixes

* **jsx:** Actually pass `props` through to the `renderRoutes` call. ([1398ea8](https://github.com/randytarampi/me/commit/1398ea8))





<a name="0.10.0"></a>
# [0.10.0](https://github.com/randytarampi/me/compare/v0.9.1...v0.10.0) (2018-08-10)


### Bug Fixes

* **jsx:** Correct the `AngelList` link `serviceUrl`. ([a53f6e7](https://github.com/randytarampi/me/commit/a53f6e7))


### Features

* **resume:** Add a couple more profile links to my resume. ([667a63f](https://github.com/randytarampi/me/commit/667a63f))





<a name="0.9.1"></a>
## [0.9.1](https://github.com/randytarampi/me/compare/v0.9.0...v0.9.1) (2018-08-10)


### Bug Fixes

* **www:** `.loading-spinner` should be centered. ([3edede9](https://github.com/randytarampi/me/commit/3edede9))





<a name="0.9.0"></a>
# [0.9.0](https://github.com/randytarampi/me/compare/v0.8.2...v0.9.0) (2018-08-10)


### Features

* **www:** Add a 404 page. ([ecd0a00](https://github.com/randytarampi/me/commit/ecd0a00)), closes [#28](https://github.com/randytarampi/me/issues/28)





<a name="0.8.2"></a>
## [0.8.2](https://github.com/randytarampi/me/compare/v0.8.1...v0.8.2) (2018-08-08)


### Bug Fixes

* **jsx:** `.post-body` should infer `p` children. ([6c8d072](https://github.com/randytarampi/me/commit/6c8d072))
* **jsx:** Don't duplicate `Post.body` text when `Post.body` is an `Array`. ([0d10271](https://github.com/randytarampi/me/commit/0d10271))





<a name="0.8.1"></a>
## [0.8.1](https://github.com/randytarampi/me/compare/v0.8.0...v0.8.1) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.8.0"></a>
# [0.8.0](https://github.com/randytarampi/me/compare/v0.7.0...v0.8.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.7.0"></a>
# [0.7.0](https://github.com/randytarampi/me/compare/v0.6.8...v0.7.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.6.1"></a>
## [0.6.1](https://github.com/randytarampi/me/compare/v0.6.0...v0.6.1) (2018-08-04)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.6.0"></a>
# [0.6.0](https://github.com/randytarampi/me/compare/v0.5.1...v0.6.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.5.0"></a>
# [0.5.0](https://github.com/randytarampi/me/compare/v0.4.0...v0.5.0) (2018-08-03)


### Features

* **jsx:** Handle the HTML returned in tumblr photo captions. ([177a9d9](https://github.com/randytarampi/me/commit/177a9d9)), closes [#12](https://github.com/randytarampi/me/issues/12) [randytarampi/me.photos#17](https://github.com/randytarampi/me.photos/issues/17)
* **jsx:** Make all links open in new windows. ([6df20cd](https://github.com/randytarampi/me/commit/6df20cd)), closes [randytarampi/me.photos#8](https://github.com/randytarampi/me.photos/issues/8)





<a name="0.4.0"></a>
# [0.4.0](https://github.com/randytarampi/me/compare/v0.3.2...v0.4.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.3.0"></a>
# [0.3.0](https://github.com/randytarampi/me/compare/v0.2.0...v0.3.0) (2018-08-01)


### Features

* **jsx:** Add a `ServerReduxRoot` that mirrors `ClientReduxRoot`. ([fb04cc1](https://github.com/randytarampi/me/commit/fb04cc1))
* **resume:** Use react SSR instead of handlebars. ([c6f6ae6](https://github.com/randytarampi/me/commit/c6f6ae6))





<a name="0.2.0"></a>
# [0.2.0](https://github.com/randytarampi/me/compare/v0.1.11...v0.2.0) (2018-07-30)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.1.8"></a>
## [0.1.8](https://github.com/randytarampi/me/compare/v0.1.7...v0.1.8) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.1.7"></a>
## [0.1.7](https://github.com/randytarampi/me/compare/v0.1.6...v0.1.7) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.1.0"></a>
# [0.1.0](https://github.com/randytarampi/me/compare/v0.0.11...v0.1.0) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.0.11"></a>
## [0.0.11](https://github.com/randytarampi/me/compare/v0.0.10...v0.0.11) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.0.10"></a>
## [0.0.10](https://github.com/randytarampi/me/compare/v0.0.9...v0.0.10) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.0.9"></a>
## [0.0.9](https://github.com/randytarampi/me/compare/v0.0.8...v0.0.9) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.0.8"></a>
## [0.0.8](https://github.com/randytarampi/me/compare/v0.0.7...v0.0.8) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.0.7"></a>
## [0.0.7](https://github.com/randytarampi/me/compare/v0.0.6...v0.0.7) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/jsx





<a name="0.0.6"></a>
## 0.0.6 (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/jsx
