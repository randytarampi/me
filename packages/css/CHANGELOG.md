# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [8.1.0](https://github.com/randytarampi/me/compare/v8.0.0...v8.1.0) (2026-12-31)

### Bug Fixes

* **build:** let library build scripts inherit the caller's env instead ([ce0886f](https://github.com/randytarampi/me/commit/ce0886f570b8a347a60388d1f74faa60d7263a61))
* **css:** make card text blocks hug their content ([67f919a](https://github.com/randytarampi/me/commit/67f919ad34274732907261d4de6b81b24553d34a))
* **css:** make white-on-black card text treatment unconditional ([eda8638](https://github.com/randytarampi/me/commit/eda8638093d801ab467a586ce28985ebc6b39892))
* **css:** render Tumblr post bodies as deliberate white-on-black panels ([9d305c3](https://github.com/randytarampi/me/commit/9d305c307ffe1e7c0408fa8715e3ea6de3289218))
* **css:** stop showOnA4/showOnLetter content from bleeding onto Legal PDFs ([9ec6605](https://github.com/randytarampi/me/commit/9ec6605a1248d92db403c7f247dc9cc1616fdefb))
* delete 26 zombie .snyk files and gate release on CI success. No publishing without testing. 🧪 ([67b89a7](https://github.com/randytarampi/me/commit/67b89a7a8a17c07da9329db6f34490b04ec5cbed))
* **jsx:** keep the loading indicator up until map tiles paint ([36d527d](https://github.com/randytarampi/me/commit/36d527d59b1e2f12b46ecf992b44e3ea2dc44958))
* **jsx:** restore frameless map post cards ([0e92630](https://github.com/randytarampi/me/commit/0e92630099f4a02337e03bf4f2b5fa3d10232f3b))
* **jsx:** restore viewport-sized map cards ([cc5fefc](https://github.com/randytarampi/me/commit/cc5fefc456538a3c1c4bcf5f5ef5a9c7820dbb44))
* **jsx:** show the standard project spinner while the map loads ([4890c48](https://github.com/randytarampi/me/commit/4890c489ed056763bc6bfa41938b515da5bb3228))
* **jsx:** steady native map cards ([dafd637](https://github.com/randytarampi/me/commit/dafd63762f1bfc07f22e8d973d2ea61947c7d317))
* **resume,css:** restore cumulative show-on-* semantics and reference-matching print layout ([64227b1](https://github.com/randytarampi/me/commit/64227b152ff901c3a9aa46538d1f271ccbfbdb56))
* **resume,css:** single-page printables with legible, centred footer ([6f7c40e](https://github.com/randytarampi/me/commit/6f7c40e958525c411f69eaf554dc7b2791f76fbd))
* separate preuninstall from clean, use lerna run clean in clean.sh ([6daa335](https://github.com/randytarampi/me/commit/6daa335800dd46fe8968f7154b637a30d0e15046))
* **workspaces:** run prepack/kill:server scripts through a real shell ([2324112](https://github.com/randytarampi/me/commit/232411257ae6702f4f5a2ff6692df2dd1b95e29f))

### Features

* **css,views:** standardize on Font Awesome 7 with self-hosted fonts ([d4a149b](https://github.com/randytarampi/me/commit/d4a149b7f433296dd22974201b7dbf0d0e90c8e4))

### Reverts

* Revert "fix(resume,css): single-page printables with legible, centred footer" ([6705c14](https://github.com/randytarampi/me/commit/6705c14af5a53c25ee7d0ff9398a2a7d4307fb67))


# [8.0.0](https://github.com/randytarampi/me/compare/v7.0.1...v8.0.0) (2026-06-28)


### Bug Fixes

* **css:** Remove `.printable:after` empty content. ([6a3d830](https://github.com/randytarampi/me/commit/6a3d830234087817777824c940199337935dac80))


### chore

* **package:** Upgrade :allthethings:. ([533e87e](https://github.com/randytarampi/me/commit/533e87e4f39e13cc5e007b70cb760346c7f7bdad))


### BREAKING CHANGES

* **package:** Also upgrade packages to support `node^12.22` (dropping support for `node<=10`), which is about to go unsupported this year anyways, but hey...

Signed-off-by: Randy Tarampi <rt@randytarampi.ca>





# [7.0.0](https://github.com/randytarampi/me/compare/v6.3.5...v7.0.0) (2020-10-19)

**Note:** Version bump only for package @randy.tarampi/css





## [6.3.1](https://github.com/randytarampi/me/compare/v6.3.0...v6.3.1) (2020-08-29)


### Bug Fixes

* **css:** Just rely on webpack to provide an `$asset-url` at build time. ([efcb4cc](https://github.com/randytarampi/me/commit/efcb4ccc21024196e635806147a3fb47d92bf025))
* Don't include fonts from `materialize-css` 'cause there are no more fonts to include. ([15e6603](https://github.com/randytarampi/me/commit/15e6603063d527ecdfa708bea885dabcdfc23cb0))





# [6.3.0](https://github.com/randytarampi/me/compare/v6.2.11...v6.3.0) (2020-05-24)


### Bug Fixes

* **css:** `.post .carousel-item`s shouldn't have a `min-height`. ([387dde2](https://github.com/randytarampi/me/commit/387dde21d720b0c066f22a4e95fc7156f7e1008e))





## [6.2.11](https://github.com/randytarampi/me/compare/v6.2.10...v6.2.11) (2020-05-07)

**Note:** Version bump only for package @randy.tarampi/css





## [6.2.10](https://github.com/randytarampi/me/compare/v6.2.9...v6.2.10) (2020-05-05)


### Bug Fixes

* Apply some Snyk patches. ([206ede9](https://github.com/randytarampi/me/commit/206ede927a84a2ed376d13adf294476538450223))





## [6.2.7](https://github.com/randytarampi/me/compare/v6.2.6...v6.2.7) (2020-05-04)

**Note:** Version bump only for package @randy.tarampi/css





## [6.2.6](https://github.com/randytarampi/me/compare/v6.2.5...v6.2.6) (2020-05-03)


### Bug Fixes

* **www:** Fix `.bear` alignment on mobile displays. ([9b698c1](https://github.com/randytarampi/me/commit/9b698c17ff6fd2d21a9410184e6cd2bb408ab6dc))





## [6.2.3](https://github.com/randytarampi/me/compare/v6.2.2...v6.2.3) (2020-05-01)

**Note:** Version bump only for package @randy.tarampi/css





## [6.2.1](https://github.com/randytarampi/me/compare/v6.2.0...v6.2.1) (2020-04-29)


### Bug Fixes

* **css:** `unset` the `background` on `html` nodes for `print` media. ([31af5d5](https://github.com/randytarampi/me/commit/31af5d58ad65bda8b49835b1d106774cac1ad307))
* **css:** Disable `box-shadow`s on `.text` on `print` media. ([8e2c542](https://github.com/randytarampi/me/commit/8e2c5421ee22d8a49bc5621763a69e1f0b4bc3c2))





# [6.2.0](https://github.com/randytarampi/me/compare/v6.1.21...v6.2.0) (2020-04-27)


### Bug Fixes

* **css:** Give the `html` background a colour. ([ae3007b](https://github.com/randytarampi/me/commit/ae3007bde224531e2d2a82f3f5176cc6b09b2dc0))





## [6.1.21](https://github.com/randytarampi/me/compare/v6.1.20...v6.1.21) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.20](https://github.com/randytarampi/me/compare/v6.1.19...v6.1.20) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.19](https://github.com/randytarampi/me/compare/v6.1.18...v6.1.19) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.18](https://github.com/randytarampi/me/compare/v6.1.17...v6.1.18) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.17](https://github.com/randytarampi/me/compare/v6.1.16...v6.1.17) (2020-04-26)


### Bug Fixes

* **jsx:** Get `CopyWebpackPlugin` to copy fonts over correctly. ([3030f14](https://github.com/randytarampi/me/commit/3030f14ff5f4ec837d22c7356aa2e1aa6d934933))





## [6.1.16](https://github.com/randytarampi/me/compare/v6.1.15...v6.1.16) (2020-04-23)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.15](https://github.com/randytarampi/me/compare/v6.1.14...v6.1.15) (2020-04-22)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.14](https://github.com/randytarampi/me/compare/v6.1.13...v6.1.14) (2020-04-21)


### Bug Fixes

* **css:** Fix `.text`'s `box-shadow` on puppeteer PDFs. ([44b53f4](https://github.com/randytarampi/me/commit/44b53f47ba3fa104c88193f1ac346d52389c8af0))





## [6.1.13](https://github.com/randytarampi/me/compare/v6.1.12...v6.1.13) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.12](https://github.com/randytarampi/me/compare/v6.1.11...v6.1.12) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.11](https://github.com/randytarampi/me/compare/v6.1.10...v6.1.11) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.10](https://github.com/randytarampi/me/compare/v6.1.9...v6.1.10) (2020-02-02)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.9](https://github.com/randytarampi/me/compare/v6.1.8...v6.1.9) (2020-01-26)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.8](https://github.com/randytarampi/me/compare/v6.1.7...v6.1.8) (2020-01-20)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.7](https://github.com/randytarampi/me/compare/v6.1.6...v6.1.7) (2020-01-19)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.6](https://github.com/randytarampi/me/compare/v6.1.5...v6.1.6) (2020-01-18)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.5](https://github.com/randytarampi/me/compare/v6.1.4...v6.1.5) (2020-01-16)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.4](https://github.com/randytarampi/me/compare/v6.1.3...v6.1.4) (2020-01-14)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.3](https://github.com/randytarampi/me/compare/v6.1.2...v6.1.3) (2020-01-14)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.2](https://github.com/randytarampi/me/compare/v6.1.1...v6.1.2) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/css





## [6.1.1](https://github.com/randytarampi/me/compare/v6.1.0...v6.1.1) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/css





# [6.1.0](https://github.com/randytarampi/me/compare/v6.0.5...v6.1.0) (2020-01-12)

**Note:** Version bump only for package @randy.tarampi/css





## [6.0.5](https://github.com/randytarampi/me/compare/v6.0.4...v6.0.5) (2020-01-11)

**Note:** Version bump only for package @randy.tarampi/css





## [6.0.4](https://github.com/randytarampi/me/compare/v6.0.3...v6.0.4) (2020-01-11)

**Note:** Version bump only for package @randy.tarampi/css





## [6.0.3](https://github.com/randytarampi/me/compare/v6.0.2...v6.0.3) (2020-01-10)

**Note:** Version bump only for package @randy.tarampi/css





## [6.0.2](https://github.com/randytarampi/me/compare/v6.0.1...v6.0.2) (2020-01-08)

**Note:** Version bump only for package @randy.tarampi/css





## [6.0.1](https://github.com/randytarampi/me/compare/v6.0.0...v6.0.1) (2020-01-06)

**Note:** Version bump only for package @randy.tarampi/css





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

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.15](https://github.com/randytarampi/me/compare/v4.0.14...v4.0.15) (2019-07-05)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.14](https://github.com/randytarampi/me/compare/v4.0.13...v4.0.14) (2019-06-01)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.13](https://github.com/randytarampi/me/compare/v4.0.12...v4.0.13) (2019-05-27)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.12](https://github.com/randytarampi/me/compare/v4.0.11...v4.0.12) (2019-05-20)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.11](https://github.com/randytarampi/me/compare/v4.0.10...v4.0.11) (2019-05-19)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.10](https://github.com/randytarampi/me/compare/v4.0.9...v4.0.10) (2019-05-13)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.9](https://github.com/randytarampi/me/compare/v4.0.8...v4.0.9) (2019-05-06)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.8](https://github.com/randytarampi/me/compare/v4.0.7...v4.0.8) (2019-05-04)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.7](https://github.com/randytarampi/me/compare/v4.0.6...v4.0.7) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.6](https://github.com/randytarampi/me/compare/v4.0.5...v4.0.6) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.5](https://github.com/randytarampi/me/compare/v4.0.4...v4.0.5) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.4](https://github.com/randytarampi/me/compare/v4.0.3...v4.0.4) (2019-04-28)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.3](https://github.com/randytarampi/me/compare/v4.0.2...v4.0.3) (2019-04-25)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.2](https://github.com/randytarampi/me/compare/v4.0.1...v4.0.2) (2019-04-22)

**Note:** Version bump only for package @randy.tarampi/css





## [4.0.1](https://github.com/randytarampi/me/compare/v4.0.0...v4.0.1) (2019-04-21)

**Note:** Version bump only for package @randy.tarampi/css





# [4.0.0](https://github.com/randytarampi/me/compare/v3.11.0...v4.0.0) (2019-04-21)

**Note:** Version bump only for package @randy.tarampi/css





# [3.11.0](https://github.com/randytarampi/me/compare/v3.10.1...v3.11.0) (2019-04-21)


### Bug Fixes

* **package:** Fix for react-materialize@3.1.1 (and materialize-css@1.0.0) ([318ea96](https://github.com/randytarampi/me/commit/318ea96))





## [3.10.1](https://github.com/randytarampi/me/compare/v3.10.0...v3.10.1) (2019-03-25)

**Note:** Version bump only for package @randy.tarampi/css





# [3.10.0](https://github.com/randytarampi/me/compare/v3.9.10...v3.10.0) (2019-03-23)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.10](https://github.com/randytarampi/me/compare/v3.9.9...v3.9.10) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.9](https://github.com/randytarampi/me/compare/v3.9.8...v3.9.9) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.8](https://github.com/randytarampi/me/compare/v3.9.7...v3.9.8) (2019-03-17)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.7](https://github.com/randytarampi/me/compare/v3.9.6...v3.9.7) (2019-03-11)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.6](https://github.com/randytarampi/me/compare/v3.9.5...v3.9.6) (2019-03-10)


### Bug Fixes

* **css:** Remove elevation on `.post--link` and `.post--words`. ([478b905](https://github.com/randytarampi/me/commit/478b905))





## [3.9.5](https://github.com/randytarampi/me/compare/v3.9.4...v3.9.5) (2019-03-08)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.4](https://github.com/randytarampi/me/compare/v3.9.3...v3.9.4) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.3](https://github.com/randytarampi/me/compare/v3.9.2...v3.9.3) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.2](https://github.com/randytarampi/me/compare/v3.9.1...v3.9.2) (2019-02-20)

**Note:** Version bump only for package @randy.tarampi/css





## [3.9.1](https://github.com/randytarampi/me/compare/v3.9.0...v3.9.1) (2019-02-19)

**Note:** Version bump only for package @randy.tarampi/css





# [3.9.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.9.0) (2019-02-17)


### Features

* **package:** Add `repository.directory` field to `package.json` per https://github.com/lerna/lerna/commit/aec5023. ([9cf9a50](https://github.com/randytarampi/me/commit/9cf9a50))





# [3.8.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.8.0) (2019-02-17)

**Note:** Version bump only for package @randy.tarampi/css





## [3.7.2](https://github.com/randytarampi/me/compare/v3.7.1...v3.7.2) (2019-02-15)

**Note:** Version bump only for package @randy.tarampi/css





## [3.7.1](https://github.com/randytarampi/me/compare/v3.7.0...v3.7.1) (2019-02-13)

**Note:** Version bump only for package @randy.tarampi/css





# [3.7.0](https://github.com/randytarampi/me/compare/v3.6.0...v3.7.0) (2019-02-12)

**Note:** Version bump only for package @randy.tarampi/css





# [3.6.0](https://github.com/randytarampi/me/compare/v3.5.0...v3.6.0) (2019-02-12)

**Note:** Version bump only for package @randy.tarampi/css





## [3.5.2](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.2) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/css





## [3.5.1](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.1) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/css





# [3.5.0](https://github.com/randytarampi/me/compare/v3.4.9...v3.5.0) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.9](https://github.com/randytarampi/me/compare/v3.4.8...v3.4.9) (2019-02-10)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.8](https://github.com/randytarampi/me/compare/v3.4.7...v3.4.8) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.7](https://github.com/randytarampi/me/compare/v3.4.6...v3.4.7) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.6](https://github.com/randytarampi/me/compare/v3.4.5...v3.4.6) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.5](https://github.com/randytarampi/me/compare/v3.4.4...v3.4.5) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.4](https://github.com/randytarampi/me/compare/v3.4.3...v3.4.4) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.3](https://github.com/randytarampi/me/compare/v3.4.2...v3.4.3) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/css





## [3.4.2](https://github.com/randytarampi/me/compare/v3.4.1...v3.4.2) (2019-02-05)


### Bug Fixes

* **package:** Don't bother to `npm shrinkwrap`. ([9c64f6e](https://github.com/randytarampi/me/commit/9c64f6e))
* **package:** Fix mangled `package.json`s from 9c64f6e6c3ebc0cf830b57a2b5c3e237bc7e7921. ([7241912](https://github.com/randytarampi/me/commit/7241912))





## [3.4.1](https://github.com/randytarampi/me/compare/v3.4.0...v3.4.1) (2019-01-30)

**Note:** Version bump only for package @randy.tarampi/css





# [3.4.0](https://github.com/randytarampi/me/compare/v3.3.3...v3.4.0) (2019-01-30)


### Features

* **service:** Polish off Facebook `Post`s per randytarampi/me.photos[#9](https://github.com/randytarampi/me/issues/9). ([e474a08](https://github.com/randytarampi/me/commit/e474a08))





## [3.3.3](https://github.com/randytarampi/me/compare/v3.3.2...v3.3.3) (2019-01-29)

**Note:** Version bump only for package @randy.tarampi/css





## [3.3.2](https://github.com/randytarampi/me/compare/v3.3.1...v3.3.2) (2019-01-24)

**Note:** Version bump only for package @randy.tarampi/css





## [3.3.1](https://github.com/randytarampi/me/compare/v3.3.0...v3.3.1) (2019-01-24)

**Note:** Version bump only for package @randy.tarampi/css





# [3.3.0](https://github.com/randytarampi/me/compare/v3.2.1...v3.3.0) (2019-01-23)

**Note:** Version bump only for package @randy.tarampi/css





## [3.2.1](https://github.com/randytarampi/me/compare/v3.2.0...v3.2.1) (2019-01-21)

**Note:** Version bump only for package @randy.tarampi/css





# [3.2.0](https://github.com/randytarampi/me/compare/v3.1.1...v3.2.0) (2019-01-21)

**Note:** Version bump only for package @randy.tarampi/css





## [3.1.1](https://github.com/randytarampi/me/compare/v3.1.0...v3.1.1) (2019-01-18)

**Note:** Version bump only for package @randy.tarampi/css





# [3.1.0](https://github.com/randytarampi/me/compare/v3.0.2...v3.1.0) (2019-01-18)

**Note:** Version bump only for package @randy.tarampi/css





## [3.0.2](https://github.com/randytarampi/me/compare/v3.0.1...v3.0.2) (2019-01-17)

**Note:** Version bump only for package @randy.tarampi/css





## [3.0.1](https://github.com/randytarampi/me/compare/v3.0.0...v3.0.1) (2019-01-16)

**Note:** Version bump only for package @randy.tarampi/css





# [3.0.0](https://github.com/randytarampi/me/compare/v2.13.4...v3.0.0) (2019-01-14)


### chore

* **package:** Bump a major version. One last time. ([e1bad58](https://github.com/randytarampi/me/commit/e1bad58)), closes [#177](https://github.com/randytarampi/me/issues/177)


### BREAKING CHANGES

* **package:** There are many...
  - ad0f16f - Remove all support for `_rawFilter`.





## [2.13.4](https://github.com/randytarampi/me/compare/v2.13.3...v2.13.4) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/css





## [2.13.3](https://github.com/randytarampi/me/compare/v2.13.2...v2.13.3) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/css





## [2.13.2](https://github.com/randytarampi/me/compare/v2.13.1...v2.13.2) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/css





## [2.13.1](https://github.com/randytarampi/me/compare/v2.13.0...v2.13.1) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/css





# 2.13.0 (2019-01-14)


### Bug Fixes

* **css:** `.marker-info-box` and `.marker-info-window` have elevation. ([f7b554c](https://github.com/randytarampi/me/commit/f7b554c))


### Features

* **jsx:** Give `Post`s a `PostLocationComponent`. ([91adc10](https://github.com/randytarampi/me/commit/91adc10))





## [2.12.4](https://github.com/randytarampi/me/compare/v2.12.3...v2.12.4) (2018-12-29)

**Note:** Version bump only for package @randy.tarampi/css





## [2.12.3](https://github.com/randytarampi/me/compare/v2.12.2...v2.12.3) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/css





## [2.12.2](https://github.com/randytarampi/me/compare/v2.12.1...v2.12.2) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/css





## [2.12.1](https://github.com/randytarampi/me/compare/v2.12.0...v2.12.1) (2018-12-26)

**Note:** Version bump only for package @randy.tarampi/css





# [2.12.0](https://github.com/randytarampi/me/compare/v2.11.5...v2.12.0) (2018-12-24)

**Note:** Version bump only for package @randy.tarampi/css





## [2.11.5](https://github.com/randytarampi/me/compare/v2.11.4...v2.11.5) (2018-12-22)

**Note:** Version bump only for package @randy.tarampi/css





## [2.11.4](https://github.com/randytarampi/me/compare/v2.11.3...v2.11.4) (2018-12-16)

**Note:** Version bump only for package @randy.tarampi/css





## [2.11.3](https://github.com/randytarampi/me/compare/v2.11.2...v2.11.3) (2018-12-16)

**Note:** Version bump only for package @randy.tarampi/css





## [2.11.2](https://github.com/randytarampi/me/compare/v2.11.1...v2.11.2) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/css





## [2.11.1](https://github.com/randytarampi/me/compare/v2.11.0...v2.11.1) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/css





# [2.11.0](https://github.com/randytarampi/me/compare/v2.10.6...v2.11.0) (2018-12-14)

**Note:** Version bump only for package @randy.tarampi/css





## [2.10.6](https://github.com/randytarampi/me/compare/v2.10.5...v2.10.6) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/css





## [2.10.5](https://github.com/randytarampi/me/compare/v2.10.4...v2.10.5) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/css





## [2.10.4](https://github.com/randytarampi/me/compare/v2.10.3...v2.10.4) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/css





## [2.10.3](https://github.com/randytarampi/me/compare/v2.10.2...v2.10.3) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/css





## [2.10.2](https://github.com/randytarampi/me/compare/v2.10.1...v2.10.2) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/css





## [2.10.1](https://github.com/randytarampi/me/compare/v2.10.0...v2.10.1) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/css





# [2.10.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.10.0) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/css





# [2.9.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.9.0) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/css





## [2.8.1](https://github.com/randytarampi/me/compare/v2.8.0...v2.8.1) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/css





# [2.8.0](https://github.com/randytarampi/me/compare/v2.7.0...v2.8.0) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/css





# [2.7.0](https://github.com/randytarampi/me/compare/v2.6.0...v2.7.0) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/css





# [2.6.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.6.0) (2018-12-10)

**Note:** Version bump only for package @randy.tarampi/css





# [2.5.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.5.0) (2018-12-10)

**Note:** Version bump only for package @randy.tarampi/css





## [2.4.6](https://github.com/randytarampi/me/compare/v2.4.5...v2.4.6) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/css





## [2.4.5](https://github.com/randytarampi/me/compare/v2.4.4...v2.4.5) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/css





## [2.4.4](https://github.com/randytarampi/me/compare/v2.4.3...v2.4.4) (2018-12-09)


### Bug Fixes

* **jsx:** Abide by Unsplash's attribution guidelines per [#212](https://github.com/randytarampi/me/issues/212). ([f576fa6](https://github.com/randytarampi/me/commit/f576fa6))





## [2.4.3](https://github.com/randytarampi/me/compare/v2.4.2...v2.4.3) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/css





## [2.4.2](https://github.com/randytarampi/me/compare/v2.4.1...v2.4.2) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/css





## [2.4.1](https://github.com/randytarampi/me/compare/v2.4.0...v2.4.1) (2018-12-08)

**Note:** Version bump only for package @randy.tarampi/css





# [2.4.0](https://github.com/randytarampi/me/compare/v2.3.0...v2.4.0) (2018-12-08)


### Features

* **jsx:** Show `Gallery` `Posts` and close [#133](https://github.com/randytarampi/me/issues/133). ([856c1ea](https://github.com/randytarampi/me/commit/856c1ea))





# [2.3.0](https://github.com/randytarampi/me/compare/v2.2.3...v2.3.0) (2018-12-06)


### Bug Fixes

* **css:** More sensible `.link--branded::before` `padding-right`. ([d8ff0dc](https://github.com/randytarampi/me/commit/d8ff0dc))
* **css:** Split out `$blockPadding` into `$blockPaddingVertical` and `$blockPaddingHorizontal`. ([7cad964](https://github.com/randytarampi/me/commit/7cad964))
* **css:** The camera icon is actually in `Font Awesome 5 Free`, not `Font Awesome 5 Brands`. ([6ab7121](https://github.com/randytarampi/me/commit/6ab7121))


### Features

* **jsx:** `Post`s and `Photo`s use `BrandedLink`s where possible. ([6376e1c](https://github.com/randytarampi/me/commit/6376e1c)), closes [#210](https://github.com/randytarampi/me/issues/210)
* **jsx:** Add a Tumblr `BrandedLink`. ([edd724d](https://github.com/randytarampi/me/commit/edd724d)), closes [#209](https://github.com/randytarampi/me/issues/209)
* **jsx:** Add an Unsplash `BrandedLink`. ([59a03ef](https://github.com/randytarampi/me/commit/59a03ef)), closes [#209](https://github.com/randytarampi/me/issues/209)





## [2.2.3](https://github.com/randytarampi/me/compare/v2.2.2...v2.2.3) (2018-12-02)

**Note:** Version bump only for package @randy.tarampi/css





## [2.2.2](https://github.com/randytarampi/me/compare/v2.2.1...v2.2.2) (2018-11-28)

**Note:** Version bump only for package @randy.tarampi/css





## [2.2.1](https://github.com/randytarampi/me/compare/v2.2.0...v2.2.1) (2018-11-28)

**Note:** Version bump only for package @randy.tarampi/css





# [2.2.0](https://github.com/randytarampi/me/compare/v2.1.4...v2.2.0) (2018-11-27)

**Note:** Version bump only for package @randy.tarampi/css





## [2.1.4](https://github.com/randytarampi/me/compare/v2.1.3...v2.1.4) (2018-11-27)

**Note:** Version bump only for package @randy.tarampi/css





## [2.1.3](https://github.com/randytarampi/me/compare/v2.1.2...v2.1.3) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/css





## [2.1.2](https://github.com/randytarampi/me/compare/v2.1.1...v2.1.2) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/css





## [2.1.1](https://github.com/randytarampi/me/compare/v2.1.0...v2.1.1) (2018-11-25)

**Note:** Version bump only for package @randy.tarampi/css





# [2.1.0](https://github.com/randytarampi/me/compare/v2.0.7...v2.1.0) (2018-11-25)


### Bug Fixes

* **jsx:** `Post` `ul > li` are full-width on `small` screens ([612397e](https://github.com/randytarampi/me/commit/612397e))
* **jsx:** Tighten up `.post-html p` whitespace. ([862316d](https://github.com/randytarampi/me/commit/862316d))


### Features

* **jsx:** `Photo` pulls `.post-metadata` out to the right on `.l` & `.xl` screens. ([1cd9251](https://github.com/randytarampi/me/commit/1cd9251)), closes [#131](https://github.com/randytarampi/me/issues/131)
* **jsx:** `Post` pulls `.post-metadata` out to the right on `.l` & `.xl` screens. ([42bd6fd](https://github.com/randytarampi/me/commit/42bd6fd)), closes [#131](https://github.com/randytarampi/me/issues/131)
* **jsx:** Polish off support for viewing `Post`s by `tags`, per [#76](https://github.com/randytarampi/me/issues/76). ([fa0b60e](https://github.com/randytarampi/me/commit/fa0b60e))
* **jsx:** Show tags for `Post`s, per [#76](https://github.com/randytarampi/me/issues/76). ([217f25a](https://github.com/randytarampi/me/commit/217f25a))
* **jsx:** Tighten up `Post` `ul > li` on `medium-and-up` screens. ([266dfee](https://github.com/randytarampi/me/commit/266dfee))





## [2.0.7](https://github.com/randytarampi/me/compare/v2.0.6...v2.0.7) (2018-11-25)

**Note:** Version bump only for package @randy.tarampi/css





## [2.0.6](https://github.com/randytarampi/me/compare/v2.0.5...v2.0.6) (2018-11-24)

**Note:** Version bump only for package @randy.tarampi/css





## [2.0.5](https://github.com/randytarampi/me/compare/v2.0.4...v2.0.5) (2018-11-23)

**Note:** Version bump only for package @randy.tarampi/css





## [2.0.4](https://github.com/randytarampi/me/compare/v2.0.3...v2.0.4) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/css





## [2.0.3](https://github.com/randytarampi/me/compare/v2.0.2...v2.0.3) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/css





## [2.0.2](https://github.com/randytarampi/me/compare/v2.0.1...v2.0.2) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/css





## [2.0.1](https://github.com/randytarampi/me/compare/v2.0.0...v2.0.1) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/css





# [2.0.0](https://github.com/randytarampi/me/compare/v1.7.2...v2.0.0) (2018-11-20)

**Note:** Version bump only for package @randy.tarampi/css





## [1.7.2](https://github.com/randytarampi/me/compare/v1.7.1...v1.7.2) (2018-11-19)

**Note:** Version bump only for package @randy.tarampi/css





## [1.7.1](https://github.com/randytarampi/me/compare/v1.7.0...v1.7.1) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/css





# [1.7.0](https://github.com/randytarampi/me/compare/v1.6.3...v1.7.0) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/css





## [1.6.3](https://github.com/randytarampi/me/compare/v1.6.2...v1.6.3) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/css





## [1.6.2](https://github.com/randytarampi/me/compare/v1.6.1...v1.6.2) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/css





## [1.6.1](https://github.com/randytarampi/me/compare/v1.6.0...v1.6.1) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/css





# [1.6.0](https://github.com/randytarampi/me/compare/v1.5.3...v1.6.0) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/css





## [1.5.3](https://github.com/randytarampi/me/compare/v1.5.2...v1.5.3) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/css





## [1.5.2](https://github.com/randytarampi/me/compare/v1.5.1...v1.5.2) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/css





## [1.5.1](https://github.com/randytarampi/me/compare/v1.5.0...v1.5.1) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/css





# [1.5.0](https://github.com/randytarampi/me/compare/v1.4.0...v1.5.0) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/css





# [1.4.0](https://github.com/randytarampi/me/compare/v1.3.9...v1.4.0) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.9](https://github.com/randytarampi/me/compare/v1.3.8...v1.3.9) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.8](https://github.com/randytarampi/me/compare/v1.3.7...v1.3.8) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.7](https://github.com/randytarampi/me/compare/v1.3.6...v1.3.7) (2018-11-08)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.6](https://github.com/randytarampi/me/compare/v1.3.5...v1.3.6) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.5](https://github.com/randytarampi/me/compare/v1.3.4...v1.3.5) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.4](https://github.com/randytarampi/me/compare/v1.3.3...v1.3.4) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.3](https://github.com/randytarampi/me/compare/v1.3.2...v1.3.3) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.2](https://github.com/randytarampi/me/compare/v1.3.1...v1.3.2) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/css





## [1.3.1](https://github.com/randytarampi/me/compare/v1.3.0...v1.3.1) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/css





# [1.3.0](https://github.com/randytarampi/me/compare/v1.2.5...v1.3.0) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/css





## [1.2.5](https://github.com/randytarampi/me/compare/v1.2.4...v1.2.5) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/css





## [1.2.4](https://github.com/randytarampi/me/compare/v1.2.3...v1.2.4) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/css





## [1.2.3](https://github.com/randytarampi/me/compare/v1.2.2...v1.2.3) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/css





## [1.2.2](https://github.com/randytarampi/me/compare/v1.2.1...v1.2.2) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/css





## [1.2.1](https://github.com/randytarampi/me/compare/v1.2.0...v1.2.1) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/css





# [1.2.0](https://github.com/randytarampi/me/compare/v1.1.8...v1.2.0) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.8](https://github.com/randytarampi/me/compare/v1.1.7...v1.1.8) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.7](https://github.com/randytarampi/me/compare/v1.1.6...v1.1.7) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.6](https://github.com/randytarampi/me/compare/v1.1.5...v1.1.6) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.5](https://github.com/randytarampi/me/compare/v1.1.4...v1.1.5) (2018-11-03)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.4](https://github.com/randytarampi/me/compare/v1.1.3...v1.1.4) (2018-11-03)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.3](https://github.com/randytarampi/me/compare/v1.1.2...v1.1.3) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.2](https://github.com/randytarampi/me/compare/v1.1.1...v1.1.2) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/css





## [1.1.1](https://github.com/randytarampi/me/compare/v1.1.0...v1.1.1) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/css





# [1.1.0](https://github.com/randytarampi/me/compare/v1.0.2...v1.1.0) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/css





## [1.0.2](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.2) (2018-11-01)


### Bug Fixes

* **package:** Packages don't `build` on `prepare` when `$IS_PUBLISHING`. ([44f196e](https://github.com/randytarampi/me/commit/44f196e))





## [1.0.1](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.1) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/css





# [1.0.0](https://github.com/randytarampi/me/compare/v0.48.0...v1.0.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/css





# [0.48.0](https://github.com/randytarampi/me/compare/v0.47.22...v0.48.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.22](https://github.com/randytarampi/me/compare/v0.47.21...v0.47.22) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.21](https://github.com/randytarampi/me/compare/v0.47.20...v0.47.21) (2018-10-31)


### Bug Fixes

* **travis:** Don't `build` on `prepare` when `$IS_PUBLISHING`. ([6cbf3c8](https://github.com/randytarampi/me/commit/6cbf3c8))





## [0.47.20](https://github.com/randytarampi/me/compare/v0.47.19...v0.47.20) (2018-10-31)


### Bug Fixes

* **travis:** Only rebuild on `prepack` when `$RELEASE` and `$CI`. ([f76a911](https://github.com/randytarampi/me/commit/f76a911))





## [0.47.19](https://github.com/randytarampi/me/compare/v0.47.18...v0.47.19) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.18](https://github.com/randytarampi/me/compare/v0.47.17...v0.47.18) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.17](https://github.com/randytarampi/me/compare/v0.47.16...v0.47.17) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.16](https://github.com/randytarampi/me/compare/v0.47.15...v0.47.16) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.15](https://github.com/randytarampi/me/compare/v0.47.14...v0.47.15) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.14](https://github.com/randytarampi/me/compare/v0.47.13...v0.47.14) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.13](https://github.com/randytarampi/me/compare/v0.47.12...v0.47.13) (2018-10-30)


### Bug Fixes

* **css:** Don't bother with `node-sass-tilde-importer`. ([31e9361](https://github.com/randytarampi/me/commit/31e9361))
* **package:** Fix inverted logic in 2bbe750e51d43f389ca8fb688fd8db8ab78ec9d0. ([118b1a2](https://github.com/randytarampi/me/commit/118b1a2))
* **posts:** Build `prd` assets for release once. ([2bbe750](https://github.com/randytarampi/me/commit/2bbe750))
* Remove `package-lock`s. ([b2bf2db](https://github.com/randytarampi/me/commit/b2bf2db))
* **travis:** Turns out Travis uses `sh` instead of `bash`, so make these standard conditionals. ([76fef6b](https://github.com/randytarampi/me/commit/76fef6b))





## [0.47.12](https://github.com/randytarampi/me/compare/v0.47.11...v0.47.12) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/css







**Note:** Version bump only for package @randy.tarampi/css





## [0.47.10](https://github.com/randytarampi/me/compare/v0.47.9...v0.47.10) (2018-10-29)


### Bug Fixes

* **css:** Bring in `node-sass-tilde-importer` per a3cd53bf685bf6fd5a3ed7996f19510bb276f257. ([2605402](https://github.com/randytarampi/me/commit/2605402))
* **css:** Fix `materialize-css` to `0.100.2`. ([815c6f5](https://github.com/randytarampi/me/commit/815c6f5))
* **package:** Just nuke all these `package-lock`s for now. ([a6c7d72](https://github.com/randytarampi/me/commit/a6c7d72))





## [0.47.9](https://github.com/randytarampi/me/compare/v0.47.8...v0.47.9) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.8](https://github.com/randytarampi/me/compare/v0.47.7...v0.47.8) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.7](https://github.com/randytarampi/me/compare/v0.47.6...v0.47.7) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.6](https://github.com/randytarampi/me/compare/v0.47.5...v0.47.6) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.5](https://github.com/randytarampi/me/compare/v0.47.4...v0.47.5) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.4](https://github.com/randytarampi/me/compare/v0.47.3...v0.47.4) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.3](https://github.com/randytarampi/me/compare/v0.47.2...v0.47.3) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.2](https://github.com/randytarampi/me/compare/v0.47.1...v0.47.2) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/css





## [0.47.1](https://github.com/randytarampi/me/compare/v0.47.0...v0.47.1) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/css





# [0.47.0](https://github.com/randytarampi/me/compare/v0.46.1...v0.47.0) (2018-10-28)


### Features

* **www:** Shill my RSS feed on `/`. ([f386e05](https://github.com/randytarampi/me/commit/f386e05)), closes [randytarampi/me.blog#3](https://github.com/randytarampi/me.blog/issues/3)





## [0.46.1](https://github.com/randytarampi/me/compare/v0.46.0...v0.46.1) (2018-10-26)

**Note:** Version bump only for package @randy.tarampi/css





# [0.46.0](https://github.com/randytarampi/me/compare/v0.45.8...v0.46.0) (2018-10-26)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.8](https://github.com/randytarampi/me/compare/v0.45.7...v0.45.8) (2018-10-24)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.7](https://github.com/randytarampi/me/compare/v0.45.6...v0.45.7) (2018-10-22)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.6](https://github.com/randytarampi/me/compare/v0.45.5...v0.45.6) (2018-10-21)


### Bug Fixes

* **css:** Correctly align `Post` and `Photo` text body content. ([e23d05d](https://github.com/randytarampi/me/commit/e23d05d))





## [0.45.5](https://github.com/randytarampi/me/compare/v0.45.4...v0.45.5) (2018-10-21)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.4](https://github.com/randytarampi/me/compare/v0.45.3...v0.45.4) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.3](https://github.com/randytarampi/me/compare/v0.45.2...v0.45.3) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.2](https://github.com/randytarampi/me/compare/v0.45.1...v0.45.2) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/css





## [0.45.1](https://github.com/randytarampi/me/compare/v0.45.0...v0.45.1) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/css





# [0.45.0](https://github.com/randytarampi/me/compare/v0.44.0...v0.45.0) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/css





# [0.44.0](https://github.com/randytarampi/me/compare/v0.43.13...v0.44.0) (2018-10-19)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.13](https://github.com/randytarampi/me/compare/v0.43.12...v0.43.13) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.12](https://github.com/randytarampi/me/compare/v0.43.11...v0.43.12) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.11](https://github.com/randytarampi/me/compare/v0.43.10...v0.43.11) (2018-10-18)


### Bug Fixes

* **css:** Force ligature support. ([4ae8531](https://github.com/randytarampi/me/commit/4ae8531))





## [0.43.10](https://github.com/randytarampi/me/compare/v0.43.9...v0.43.10) (2018-10-18)


### Bug Fixes

* **css:** Nudge over `.post-html` by `$blockPadding` as `.post-text` is. ([15803f7](https://github.com/randytarampi/me/commit/15803f7))





## [0.43.9](https://github.com/randytarampi/me/compare/v0.43.8...v0.43.9) (2018-10-17)


### Bug Fixes

* **css:** Ugh. Just hardcode the `orange` here to be `#ec7500`. ([a9d473f](https://github.com/randytarampi/me/commit/a9d473f)), closes [#ec7500](https://github.com/randytarampi/me/issues/ec7500)





## [0.43.8](https://github.com/randytarampi/me/compare/v0.43.7...v0.43.8) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.7](https://github.com/randytarampi/me/compare/v0.43.6...v0.43.7) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.6](https://github.com/randytarampi/me/compare/v0.43.5...v0.43.6) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.5](https://github.com/randytarampi/me/compare/v0.43.4...v0.43.5) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.4](https://github.com/randytarampi/me/compare/v0.43.3...v0.43.4) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.3](https://github.com/randytarampi/me/compare/v0.43.2...v0.43.3) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.2](https://github.com/randytarampi/me/compare/v0.43.1...v0.43.2) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/css





## [0.43.1](https://github.com/randytarampi/me/compare/v0.43.0...v0.43.1) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/css





# [0.43.0](https://github.com/randytarampi/me/compare/v0.42.2...v0.43.0) (2018-10-16)


### Bug Fixes

* **jsx:** Make `.nav-header__tabs` sticky. ([0c03512](https://github.com/randytarampi/me/commit/0c03512))
* **www:** Need to copy Roboto fonts 'cause of `materialize-css@0.100.2`. ([b82782b](https://github.com/randytarampi/me/commit/b82782b))





## [0.42.2](https://github.com/randytarampi/me/compare/v0.42.1...v0.42.2) (2018-10-16)


### Bug Fixes

* **css:** `li` `list-style-position` is `inside`. ([b4e3e33](https://github.com/randytarampi/me/commit/b4e3e33))





## [0.42.1](https://github.com/randytarampi/me/compare/v0.42.0...v0.42.1) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/css





# [0.42.0](https://github.com/randytarampi/me/compare/v0.41.7...v0.42.0) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.7](https://github.com/randytarampi/me/compare/v0.41.6...v0.41.7) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.6](https://github.com/randytarampi/me/compare/v0.41.5...v0.41.6) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.5](https://github.com/randytarampi/me/compare/v0.41.4...v0.41.5) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.4](https://github.com/randytarampi/me/compare/v0.41.3...v0.41.4) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.3](https://github.com/randytarampi/me/compare/v0.41.2...v0.41.3) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.2](https://github.com/randytarampi/me/compare/v0.41.1...v0.41.2) (2018-10-14)

**Note:** Version bump only for package @randy.tarampi/css





## [0.41.1](https://github.com/randytarampi/me/compare/v0.41.0...v0.41.1) (2018-10-13)

**Note:** Version bump only for package @randy.tarampi/css





# [0.41.0](https://github.com/randytarampi/me/compare/v0.40.19...v0.41.0) (2018-10-13)


### Features

* **www:** Use `react-swipeable-views` to knock off [#145](https://github.com/randytarampi/me/issues/145). ([c79241c](https://github.com/randytarampi/me/commit/c79241c))


### Reverts

* chore(package): update materialize-css to version 1.0.0 ([a5768c6](https://github.com/randytarampi/me/commit/a5768c6))





## [0.40.19](https://github.com/randytarampi/me/compare/v0.40.18...v0.40.19) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/css





## [0.40.18](https://github.com/randytarampi/me/compare/v0.40.17...v0.40.18) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/css





## [0.40.17](https://github.com/randytarampi/me/compare/v0.40.16...v0.40.17) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/css





## [0.40.16](https://github.com/randytarampi/me/compare/v0.40.15...v0.40.16) (2018-10-09)

**Note:** Version bump only for package @randy.tarampi/css





## [0.40.15](https://github.com/randytarampi/me/compare/v0.40.14...v0.40.15) (2018-10-05)

**Note:** Version bump only for package @randy.tarampi/css





## [0.40.14](https://github.com/randytarampi/me/compare/v0.40.13...v0.40.14) (2018-10-04)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.13"></a>
## [0.40.13](https://github.com/randytarampi/me/compare/v0.40.12...v0.40.13) (2018-09-30)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.12"></a>
## [0.40.12](https://github.com/randytarampi/me/compare/v0.40.11...v0.40.12) (2018-09-30)


### Bug Fixes

* **css:** Give `.post-text` some `.z-depth-*`. ([cc0d271](https://github.com/randytarampi/me/commit/cc0d271))
* **css:** Give `.post`s some `.z-depth-*`. ([d4eb61e](https://github.com/randytarampi/me/commit/d4eb61e))





<a name="0.40.11"></a>
## [0.40.11](https://github.com/randytarampi/me/compare/v0.40.10...v0.40.11) (2018-09-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.10"></a>
## [0.40.10](https://github.com/randytarampi/me/compare/v0.40.9...v0.40.10) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.9"></a>
## [0.40.9](https://github.com/randytarampi/me/compare/v0.40.8...v0.40.9) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.8"></a>
## [0.40.8](https://github.com/randytarampi/me/compare/v0.40.7...v0.40.8) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.7"></a>
## [0.40.7](https://github.com/randytarampi/me/compare/v0.40.6...v0.40.7) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.6"></a>
## [0.40.6](https://github.com/randytarampi/me/compare/v0.40.5...v0.40.6) (2018-09-26)


### Bug Fixes

* **css:** Restore `.z-depth-*` on `.text` and other block-y elements. ([9b106ac](https://github.com/randytarampi/me/commit/9b106ac))





<a name="0.40.5"></a>
## [0.40.5](https://github.com/randytarampi/me/compare/v0.40.4...v0.40.5) (2018-09-25)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.4"></a>
## [0.40.4](https://github.com/randytarampi/me/compare/v0.40.3...v0.40.4) (2018-09-25)


### Bug Fixes

* **css:** `blockquote` trim colour should be `$link-color`. ([036cac6](https://github.com/randytarampi/me/commit/036cac6))
* **css:** Add more `BrandedLink` styles. ([f0e9b42](https://github.com/randytarampi/me/commit/f0e9b42))
* **resume:** Support a `SoundCloudLink` from `[@randy](https://github.com/randy).tarampi/jsx`. ([0fa9d93](https://github.com/randytarampi/me/commit/0fa9d93))





<a name="0.40.3"></a>
## [0.40.3](https://github.com/randytarampi/me/compare/v0.40.2...v0.40.3) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.2"></a>
## [0.40.2](https://github.com/randytarampi/me/compare/v0.40.1...v0.40.2) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.1"></a>
## [0.40.1](https://github.com/randytarampi/me/compare/v0.40.0...v0.40.1) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.40.0"></a>
# [0.40.0](https://github.com/randytarampi/me/compare/v0.39.13...v0.40.0) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.13"></a>
## [0.39.13](https://github.com/randytarampi/me/compare/v0.39.12...v0.39.13) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.12"></a>
## [0.39.12](https://github.com/randytarampi/me/compare/v0.39.11...v0.39.12) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.11"></a>
## [0.39.11](https://github.com/randytarampi/me/compare/v0.39.10...v0.39.11) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.10"></a>
## [0.39.10](https://github.com/randytarampi/me/compare/v0.39.9...v0.39.10) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.9"></a>
## [0.39.9](https://github.com/randytarampi/me/compare/v0.39.8...v0.39.9) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.8"></a>
## [0.39.8](https://github.com/randytarampi/me/compare/v0.39.7...v0.39.8) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.7"></a>
## [0.39.7](https://github.com/randytarampi/me/compare/v0.39.6...v0.39.7) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.6"></a>
## [0.39.6](https://github.com/randytarampi/me/compare/v0.39.5...v0.39.6) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.39.5"></a>
## [0.39.5](https://github.com/randytarampi/me/compare/v0.39.4...v0.39.5) (2018-09-22)


### Bug Fixes

* **docs:** Better namespace the `ga-beacon` path. ([803878a](https://github.com/randytarampi/me/commit/803878a))





<a name="0.39.4"></a>
## [0.39.4](https://github.com/randytarampi/me/compare/v0.39.3...v0.39.4) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/css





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

**Note:** Version bump only for package @randy.tarampi/css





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

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.34.3"></a>
## [0.34.3](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.3) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.34.2"></a>
## [0.34.2](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.2) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.34.1"></a>
## [0.34.1](https://github.com/randytarampi/me/compare/v0.34.0...v0.34.1) (2018-09-19)


### Bug Fixes

* **style:** Only bump `.post-html ul` over a bit to the right. ([11936d2](https://github.com/randytarampi/me/commit/11936d2))





<a name="0.34.0"></a>
# [0.34.0](https://github.com/randytarampi/me/compare/v0.33.2...v0.34.0) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.33.2"></a>
## [0.33.2](https://github.com/randytarampi/me/compare/v0.33.1...v0.33.2) (2018-09-18)


### Bug Fixes

* **css:** `words` `.post-body__text` shouldn't have any background. ([570582b](https://github.com/randytarampi/me/commit/570582b))
* **jsx:** Words `Post`s raw HTML content should be well contained. ([c652ef4](https://github.com/randytarampi/me/commit/c652ef4))





<a name="0.33.1"></a>
## [0.33.1](https://github.com/randytarampi/me/compare/v0.33.0...v0.33.1) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.33.0"></a>
# [0.33.0](https://github.com/randytarampi/me/compare/v0.32.1...v0.33.0) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.32.1"></a>
## [0.32.1](https://github.com/randytarampi/me/compare/v0.32.0...v0.32.1) (2018-09-17)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.32.0"></a>
# [0.32.0](https://github.com/randytarampi/me/compare/v0.31.7...v0.32.0) (2018-09-17)


### Bug Fixes

* Try fixing iOS 6 Safari and IE<=10 brokenness by adding `[@babel](https://github.com/babel)/plugin-transform-proto-to-assign`. ([59b4cc7](https://github.com/randytarampi/me/commit/59b4cc7))





<a name="0.31.7"></a>
## [0.31.7](https://github.com/randytarampi/me/compare/v0.31.6...v0.31.7) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.31.6"></a>
## [0.31.6](https://github.com/randytarampi/me/compare/v0.31.5...v0.31.6) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.31.5"></a>
## [0.31.5](https://github.com/randytarampi/me/compare/v0.31.4...v0.31.5) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.31.4"></a>
## [0.31.4](https://github.com/randytarampi/me/compare/v0.31.3...v0.31.4) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.31.3"></a>
## [0.31.3](https://github.com/randytarampi/me/compare/v0.31.2...v0.31.3) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.31.2"></a>
## [0.31.2](https://github.com/randytarampi/me/compare/v0.31.1...v0.31.2) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.31.1"></a>
## [0.31.1](https://github.com/randytarampi/me/compare/v0.31.0...v0.31.1) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.30.0"></a>
# [0.30.0](https://github.com/randytarampi/me/compare/v0.29.1...v0.30.0) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.29.1"></a>
## [0.29.1](https://github.com/randytarampi/me/compare/v0.29.0...v0.29.1) (2018-09-14)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.29.0"></a>
# [0.29.0](https://github.com/randytarampi/me/compare/v0.28.0...v0.29.0) (2018-09-14)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.28.0"></a>
# [0.28.0](https://github.com/randytarampi/me/compare/v0.27.1...v0.28.0) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.27.1"></a>
## [0.27.1](https://github.com/randytarampi/me/compare/v0.27.0...v0.27.1) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.27.0"></a>
# [0.27.0](https://github.com/randytarampi/me/compare/v0.26.1...v0.27.0) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.26.1"></a>
## [0.26.1](https://github.com/randytarampi/me/compare/v0.26.0...v0.26.1) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.26.0"></a>
# [0.26.0](https://github.com/randytarampi/me/compare/v0.25.4...v0.26.0) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.25.4"></a>
## [0.25.4](https://github.com/randytarampi/me/compare/v0.25.3...v0.25.4) (2018-09-12)


### Bug Fixes

* **letter:** Give the footer a bit of room to breathe on `letter`s. ([bfbde6d](https://github.com/randytarampi/me/commit/bfbde6d)), closes [#107](https://github.com/randytarampi/me/issues/107)





<a name="0.25.3"></a>
## [0.25.3](https://github.com/randytarampi/me/compare/v0.25.2...v0.25.3) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.25.2"></a>
## [0.25.2](https://github.com/randytarampi/me/compare/v0.25.1...v0.25.2) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.25.1"></a>
## [0.25.1](https://github.com/randytarampi/me/compare/v0.25.0...v0.25.1) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.25.0"></a>
# [0.25.0](https://github.com/randytarampi/me/compare/v0.24.7...v0.25.0) (2018-09-11)


### Features

* **letter:** Boast about code quality per [#91](https://github.com/randytarampi/me/issues/91). ([f084d01](https://github.com/randytarampi/me/commit/f084d01))





<a name="0.24.6"></a>
## [0.24.6](https://github.com/randytarampi/me/compare/v0.24.5...v0.24.6) (2018-09-10)


### Bug Fixes

* **css:** Fix `.printable`s for the return of Roboto. ([7386eed](https://github.com/randytarampi/me/commit/7386eed))





<a name="0.24.5"></a>
## [0.24.5](https://github.com/randytarampi/me/compare/v0.24.4...v0.24.5) (2018-09-10)


### Bug Fixes

* **styles:** Fix build for https://github.com/Dogfalo/materialize/commit/3bb2847f679b0e42f3adf4b30c04c6eb0adbbe28. ([18ad26a](https://github.com/randytarampi/me/commit/18ad26a))





<a name="0.24.3"></a>
## [0.24.3](https://github.com/randytarampi/me/compare/v0.24.2...v0.24.3) (2018-09-09)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.24.2"></a>
## [0.24.2](https://github.com/randytarampi/me/compare/v0.24.1...v0.24.2) (2018-09-09)


### Bug Fixes

* **letter:** Fix letter size styling. ([1d0c8de](https://github.com/randytarampi/me/commit/1d0c8de))





<a name="0.24.0"></a>
# [0.24.0](https://github.com/randytarampi/me/compare/v0.23.12...v0.24.0) (2018-09-06)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.23.8"></a>
## [0.23.8](https://github.com/randytarampi/me/compare/v0.23.7...v0.23.8) (2018-09-04)


### Bug Fixes

* **jsx:** Add tests for some mostly stable components. Per [#12](https://github.com/randytarampi/me/issues/12). ([88abca3](https://github.com/randytarampi/me/commit/88abca3))





<a name="0.23.4"></a>
## [0.23.4](https://github.com/randytarampi/me/compare/v0.23.3...v0.23.4) (2018-09-03)


### Bug Fixes

* **css:** `.photo` is really just `.post--photo`. ([18dc56e](https://github.com/randytarampi/me/commit/18dc56e))
* **css:** These font urls should be in `"`s. ([731257a](https://github.com/randytarampi/me/commit/731257a))





<a name="0.23.0"></a>
# [0.23.0](https://github.com/randytarampi/me/compare/v0.22.9...v0.23.0) (2018-09-02)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.22.2"></a>
## [0.22.2](https://github.com/randytarampi/me/compare/v0.22.1...v0.22.2) (2018-08-31)


### Bug Fixes

* **www:** Make the `.loading` state greyer. ([2f249bd](https://github.com/randytarampi/me/commit/2f249bd))





<a name="0.22.0"></a>
# [0.22.0](https://github.com/randytarampi/me/compare/v0.21.0...v0.22.0) (2018-08-31)


### Features

* **jsx:** Add some low rent progressive image loading. ([ed43977](https://github.com/randytarampi/me/commit/ed43977))





<a name="0.21.0"></a>
# [0.21.0](https://github.com/randytarampi/me/compare/v0.20.6...v0.21.0) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.20.6"></a>
## [0.20.6](https://github.com/randytarampi/me/compare/v0.20.5...v0.20.6) (2018-08-31)


### Bug Fixes

* **jsx:** More working around jankiness loading `Post`s. ([184b88c](https://github.com/randytarampi/me/commit/184b88c))





<a name="0.20.0"></a>
# [0.20.0](https://github.com/randytarampi/me/compare/v0.19.6...v0.20.0) (2018-08-28)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.19.0"></a>
# [0.19.0](https://github.com/randytarampi/me/compare/v0.18.4...v0.19.0) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.18.4"></a>
## [0.18.4](https://github.com/randytarampi/me/compare/v0.18.3...v0.18.4) (2018-08-26)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.18.0"></a>
# [0.18.0](https://github.com/randytarampi/me/compare/v0.17.1...v0.18.0) (2018-08-24)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.17.0"></a>
# [0.17.0](https://github.com/randytarampi/me/compare/v0.16.5...v0.17.0) (2018-08-23)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.16.0"></a>
# [0.16.0](https://github.com/randytarampi/me/compare/v0.15.0...v0.16.0) (2018-08-20)


### Bug Fixes

* **jsx:** `.bear`s should be sized in `rem`s, not `pt`. ([19bc067](https://github.com/randytarampi/me/commit/19bc067))
* **jsx:** Per 3ddb39d855a34a9b756091c6b90286465ab2db89, fix `.loading-spinner` centering. ([4876717](https://github.com/randytarampi/me/commit/4876717))
* **www:** Fix error centering on mobile. ([3ddb39d](https://github.com/randytarampi/me/commit/3ddb39d))





<a name="0.15.0"></a>
# [0.15.0](https://github.com/randytarampi/me/compare/v0.14.3...v0.15.0) (2018-08-19)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.14.0"></a>
# [0.14.0](https://github.com/randytarampi/me/compare/v0.13.1...v0.14.0) (2018-08-18)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.13.0"></a>
# [0.13.0](https://github.com/randytarampi/me/compare/v0.12.1...v0.13.0) (2018-08-17)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.12.0"></a>
# [0.12.0](https://github.com/randytarampi/me/compare/v0.11.3...v0.12.0) (2018-08-17)


### Bug Fixes

* **ci:** Just use `lerna run` to run `cover` and `test` where appropriate. ([81be267](https://github.com/randytarampi/me/commit/81be267))


### Features

* **letter:** Copy/pasta from `resume` to build `letter`s. ([f31bdf7](https://github.com/randytarampi/me/commit/f31bdf7))





<a name="0.11.0"></a>
# [0.11.0](https://github.com/randytarampi/me/compare/v0.10.9...v0.11.0) (2018-08-14)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.10.8"></a>
## [0.10.8](https://github.com/randytarampi/me/compare/v0.10.7...v0.10.8) (2018-08-12)


### Bug Fixes

* **resume:** Fix the font loading issue outlined in [#32](https://github.com/randytarampi/me/issues/32). ([2c49c8c](https://github.com/randytarampi/me/commit/2c49c8c)), closes [/github.com/jsonresume/resume-cli/pull/275/files#diff-823940eea875d5b77bcbe2aa2595b14bR84](https://github.com//github.com/jsonresume/resume-cli/pull/275/files/issues/diff-823940eea875d5b77bcbe2aa2595b14bR84)





<a name="0.10.7"></a>
## [0.10.7](https://github.com/randytarampi/me/compare/v0.10.6...v0.10.7) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.10.6"></a>
## [0.10.6](https://github.com/randytarampi/me/compare/v0.10.5...v0.10.6) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.10.5"></a>
## [0.10.5](https://github.com/randytarampi/me/compare/v0.10.4...v0.10.5) (2018-08-11)


### Bug Fixes

* **resume:** See if these responsive print styles render on the Travis boxes. ([fbb5a85](https://github.com/randytarampi/me/commit/fbb5a85))





<a name="0.10.0"></a>
# [0.10.0](https://github.com/randytarampi/me/compare/v0.9.1...v0.10.0) (2018-08-10)


### Features

* **resume:** Add a couple more profile links to my resume. ([667a63f](https://github.com/randytarampi/me/commit/667a63f))





<a name="0.9.1"></a>
## [0.9.1](https://github.com/randytarampi/me/compare/v0.9.0...v0.9.1) (2018-08-10)


### Bug Fixes

* **www:** `.loading-spinner` should be centered. ([3edede9](https://github.com/randytarampi/me/commit/3edede9))





<a name="0.9.0"></a>
# [0.9.0](https://github.com/randytarampi/me/compare/v0.8.2...v0.9.0) (2018-08-10)


### Bug Fixes

* **travis:** Avoid `lerna run` and use `lerna exec -- npm run` instead. ([5cd4ec7](https://github.com/randytarampi/me/commit/5cd4ec7))


### Features

* **www:** Add a 404 page. ([ecd0a00](https://github.com/randytarampi/me/commit/ecd0a00)), closes [#28](https://github.com/randytarampi/me/issues/28)





<a name="0.8.0"></a>
# [0.8.0](https://github.com/randytarampi/me/compare/v0.7.0...v0.8.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.7.0"></a>
# [0.7.0](https://github.com/randytarampi/me/compare/v0.6.8...v0.7.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.6.1"></a>
## [0.6.1](https://github.com/randytarampi/me/compare/v0.6.0...v0.6.1) (2018-08-04)


### Bug Fixes

* **css:** Give `css` an npm `build` script. ([32aeb9b](https://github.com/randytarampi/me/commit/32aeb9b))
* **travis:** Fix broken deploy caused by e812d8a914397280b80406e365f274b8297173cd. ([1c38756](https://github.com/randytarampi/me/commit/1c38756))
* **www:** Hack around the fontawesome font copying issue. ([e812d8a](https://github.com/randytarampi/me/commit/e812d8a)), closes [#21](https://github.com/randytarampi/me/issues/21)
* **www:** More missing fontawesome font diagnosis per 58bd1331292461641c03805be47db84e91f04f51. ([fea25c8](https://github.com/randytarampi/me/commit/fea25c8))
* **www:** More missing fontawesome font diagnosis per 6b7c37f39cd7239ae29e0fedd92ead8074e1fba9. ([58bd133](https://github.com/randytarampi/me/commit/58bd133))





<a name="0.6.0"></a>
# [0.6.0](https://github.com/randytarampi/me/compare/v0.5.1...v0.6.0) (2018-08-03)


### Bug Fixes

* **resume:** Push the `small-screen` breakpoint back `6px` to facilitate printing on A4. ([5141d96](https://github.com/randytarampi/me/commit/5141d96)), closes [#18](https://github.com/randytarampi/me/issues/18)
* **www:** More missing fontawesome font diagnosis per ae8b63d46850ce58cda03381bccd5a4a27f23323. ([6b7c37f](https://github.com/randytarampi/me/commit/6b7c37f))





<a name="0.5.0"></a>
# [0.5.0](https://github.com/randytarampi/me/compare/v0.4.0...v0.5.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.4.0"></a>
# [0.4.0](https://github.com/randytarampi/me/compare/v0.3.2...v0.4.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.3.0"></a>
# [0.3.0](https://github.com/randytarampi/me/compare/v0.2.0...v0.3.0) (2018-08-01)


### Features

* **resume:** Use react SSR instead of handlebars. ([c6f6ae6](https://github.com/randytarampi/me/commit/c6f6ae6))





<a name="0.2.0"></a>
# [0.2.0](https://github.com/randytarampi/me/compare/v0.1.11...v0.2.0) (2018-07-30)


### Features

* **css:** Better print friendly CSS. ([20517cf](https://github.com/randytarampi/me/commit/20517cf))
* **css:** Style `resume` with my own `css`. ([cf1c122](https://github.com/randytarampi/me/commit/cf1c122))





<a name="0.1.7"></a>
## [0.1.7](https://github.com/randytarampi/me/compare/v0.1.6...v0.1.7) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.1.0"></a>
# [0.1.0](https://github.com/randytarampi/me/compare/v0.0.11...v0.1.0) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.0.11"></a>
## [0.0.11](https://github.com/randytarampi/me/compare/v0.0.10...v0.0.11) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.0.10"></a>
## [0.0.10](https://github.com/randytarampi/me/compare/v0.0.9...v0.0.10) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.0.9"></a>
## [0.0.9](https://github.com/randytarampi/me/compare/v0.0.8...v0.0.9) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.0.8"></a>
## [0.0.8](https://github.com/randytarampi/me/compare/v0.0.7...v0.0.8) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.0.7"></a>
## [0.0.7](https://github.com/randytarampi/me/compare/v0.0.6...v0.0.7) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/css





<a name="0.0.6"></a>
## 0.0.6 (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/css
