# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [8.1.4](https://github.com/randytarampi/me/compare/v8.1.3...v8.1.4) (2027-01-02)

**Note:** Version bump only for package @randy.tarampi/service





## [8.1.3](https://github.com/randytarampi/me/compare/v8.1.2...v8.1.3) (2027-01-01)

**Note:** Version bump only for package @randy.tarampi/service





# [8.1.0](https://github.com/randytarampi/me/compare/v8.0.0...v8.1.0) (2026-12-31)

### Bug Fixes

* chunk DynamoDB batch writes to respect 25-item limit ([b6795a0](https://github.com/randytarampi/me/commit/b6795a0458e85559084562275d4d9478ba249b82)), closes [DynamooseModel#createRecords](https://github.com/DynamooseModel/issues/createRecords)
* declare the build binaries each package actually invokes ([7e2bb8d](https://github.com/randytarampi/me/commit/7e2bb8d4d4a15f9a77545352c9976adddfda9c17))
* **jsx:** steady native map cards ([dafd637](https://github.com/randytarampi/me/commit/dafd63762f1bfc07f22e8d973d2ea61947c7d317))
* **posts:** hydrate V5 feed records ([94cda8b](https://github.com/randytarampi/me/commit/94cda8bd2a368d4dde7631d7207b601ad87dab38))
* **posts:** normalize date cursors and fetched metadata ([3c6a42b](https://github.com/randytarampi/me/commit/3c6a42b00a5e48b61221ac0033d42b99b4651806))
* **posts:** reject unsupported V5 queries ([73c55fb](https://github.com/randytarampi/me/commit/73c55fbb7318a587354ac9656b46ba2d6c578751))
* **posts:** restore date-published blog pagination ([4080bc1](https://github.com/randytarampi/me/commit/4080bc16623a1a71fa23636177a20e54f9da5674))
* separate preuninstall from clean, use lerna run clean in clean.sh ([6daa335](https://github.com/randytarampi/me/commit/6daa335800dd46fe8968f7154b637a30d0e15046))
* **service:** address serverless file variables against the resolved value ([34c0b37](https://github.com/randytarampi/me/commit/34c0b378c78476d9e2a95941b6e7e4eebb981084))
* **service:** convert Lambda handlers to async, dropping callback-based signatures ([027567d](https://github.com/randytarampi/me/commit/027567d9905aafb8379e9e76490fd4dfbe8e33b7))
* **service:** correct per-type fetched-post metadata direction in V4 envelope ([914d781](https://github.com/randytarampi/me/commit/914d78196a5777492d8632bc2ac0db1edddc0433))
* **service:** default the unconfigured new-source identifiers to empty ([69c0226](https://github.com/randytarampi/me/commit/69c0226777e9cba7f5b3c3999ee6001e6ad6e8c7))
* **service:** derive combined-route fetched metadata from the returned page ([0b92131](https://github.com/randytarampi/me/commit/0b921312cf5092bf43f209e119f858231a449375))
* **service:** emit on-demand billing in the dynamoose cfn template ([0edc4e2](https://github.com/randytarampi/me/commit/0edc4e25fb4d10bf45f92b50d269faeb61a80a28))
* **service:** fill ordered post pages after validation ([73e0c8d](https://github.com/randytarampi/me/commit/73e0c8d6f122edc11bf57d594a37031a231afbbc))
* **service:** filter out photos whose individual Unsplash fetch fails ([7d0dee8](https://github.com/randytarampi/me/commit/7d0dee8ba44f5f962ac028bc2b70e26b07a92ea4))
* **service:** give combined Photo/Gallery routes one combined-category cursor ([ff05437](https://github.com/randytarampi/me/commit/ff05437f38ba8abaee4265a1191379ec1be16065))
* **service:** hide configured post sources ([43aeb64](https://github.com/randytarampi/me/commit/43aeb64c075eb16a265c1d3de42c92a937f6a468))
* **service:** impose deterministic V5 LSI ordering ([f36b185](https://github.com/randytarampi/me/commit/f36b1857cdb81781604c4a63f669dbcce5511542))
* **service:** isolate a single corrupted S3 object instead of discarding the whole batch ([8fc1040](https://github.com/randytarampi/me/commit/8fc1040a583c44e4ab1f814b2f948098484457d3))
* **service:** keep deployed Lambdas on their stage DynamoDB ([2db3c87](https://github.com/randytarampi/me/commit/2db3c87d012b9fe9e77d6c9729c74648c5e100c1))
* **service:** keep the sentry lambda sdk external to the esbuild bundle ([2bbc1a0](https://github.com/randytarampi/me/commit/2bbc1a0c884b437b70fcff61e28380e27ca4452e))
* **service:** Keep the terminal V5 record when DynamoDB returns no last key. The extra perPage+1th item was being sliced off before hasMore could be set, silently losing posts. ([e638b11](https://github.com/randytarampi/me/commit/e638b1173e5a84efe0f59bcfa7b68eca506b0400))
* **service:** normalize V5 DynamoDB cursors ([3fca8dc](https://github.com/randytarampi/me/commit/3fca8dce60b36a1aaf7a8ccabdeb4441569d90ff))
* **service:** omit empty tags instead of writing an empty Set ([12445d0](https://github.com/randytarampi/me/commit/12445d07cd41f998898958db46e99d19cb047ee4))
* **service:** point the dev ACM certificate at the ARN actually issued ([c462d2e](https://github.com/randytarampi/me/commit/c462d2eb1967994546007dc6870a2c5ebc3d1bbc))
* **service:** preserve raw payloads through dynamoose union decode ([0672e2f](https://github.com/randytarampi/me/commit/0672e2f2e8502e615e4ff25131a7dc9dc40393d3))
* **service:** reconcile post totals with validated rows ([6ae16c1](https://github.com/randytarampi/me/commit/6ae16c1d821abdf29cc079513857444af9196e23))
* **service:** rename the esbuild banner createRequire binding ([839141f](https://github.com/randytarampi/me/commit/839141fd46a6658368a60fad8ba789898235f36b))
* **service:** resolve DynamoDB table names from configuration, not `process.env` ([7f29ca0](https://github.com/randytarampi/me/commit/7f29ca0b6efc4d3ba3415ce11cca658f10a49faa))
* **service:** restore `resources` as a top-level serverless.yml section ([2f810e6](https://github.com/randytarampi/me/commit/2f810e6ec0e94cb60719ae622a67b147fca70599))
* **service:** restore require() in ESM Lambda bundles for CJS AWS SDK deps ([03bd9c8](https://github.com/randytarampi/me/commit/03bd9c8926e0a15cf8e162ca0060e399b6f50aec)), closes [evanw/esbuild#1921](https://github.com/evanw/esbuild/issues/1921) [serverless/serverless#13033](https://github.com/serverless/serverless/issues/13033)
* **service:** restore typed feed and bounded totals ([7f02c18](https://github.com/randytarampi/me/commit/7f02c184bdabbf24ba9bd207c884a7f58cacf812))
* **service:** restore V4 envelope fetched-post metadata semantics ([8e50698](https://github.com/randytarampi/me/commit/8e50698bbc9e82b5e36e26c8bad52cf7eb475f55))
* **service:** run the deploy script through a real shell ([73110b0](https://github.com/randytarampi/me/commit/73110b046e565f88e463ae766acb137bc9b61bcb))
* **service:** sanitize `raw` before writing so nested Dates don't break DynamoDB marshalling ([b7302e2](https://github.com/randytarampi/me/commit/b7302e2ad55caa3dd35f5eae61e3e438dbdd0827))
* **service:** skip corrupted s3 objects instead of failing the cache run ([3987367](https://github.com/randytarampi/me/commit/3987367de735cdc628c89c3da8180b4bcf3afc13))
* **service:** state the custom domain's endpoint type explicitly ([dce4e68](https://github.com/randytarampi/me/commit/dce4e68a819e2ce269ff597dd29fce3268268969))
* **service:** stop a fire-and-forget cache write from ever crashing the whole process ([02514f4](https://github.com/randytarampi/me/commit/02514f46dbc67b46fcdb517766dd15e40d75be06)), closes [docs/CONVENTIONS.md#error-handling](https://github.com/docs/CONVENTIONS.md/issues/error-handling)
* **service:** stop dynamoose from silently emptying the raw field on write ([105fc40](https://github.com/randytarampi/me/commit/105fc405ae077022086b86f6d93ac5fb9442ecba))
* **service:** stream V5 feed from visible posts ([9fbc53a](https://github.com/randytarampi/me/commit/9fbc53ae6aea84ed02d89a0179c83c1bcb0448e1))
* **service:** tolerate legacy string raw payloads when reading from dynamoose ([a945b0c](https://github.com/randytarampi/me/commit/a945b0c6693513b22071235a88a045fd06f9bbb7))
* **service:** treat a swallowed cache read failure as an empty result, not a crash ([d95dc16](https://github.com/randytarampi/me/commit/d95dc16e711e80500c6dc8f6731242cff14402af)), closes [docs/CONVENTIONS.md#error-handling](https://github.com/docs/CONVENTIONS.md/issues/error-handling)
* **service:** update serverless.yml for v4's stricter schema validation ([fd1da34](https://github.com/randytarampi/me/commit/fd1da346c9c36e69f85f040cc6fb699504f5d129))
* **test:** correct nyc require depth for relocated workspaces ([0369a62](https://github.com/randytarampi/me/commit/0369a6276e39e29708e31a6631a098b4d4774e81))
* **test:** point nyc at babel.register.cjs ([71f13a2](https://github.com/randytarampi/me/commit/71f13a2170dffa6fe9f3a293640558a096ce2480))
* **test:** report coverage instead of gating on a threshold nobody set ([21f2ded](https://github.com/randytarampi/me/commit/21f2ded6ba89275b5ee06d5197a7482fb3a9153d))
* **test:** stop nyc re-registering Babel in every child process ([4be8bf7](https://github.com/randytarampi/me/commit/4be8bf75c69c3fd5e43378f738a16601c91fb44f))

### Features

* **posts:** add V5 public feed pagination ([e634a09](https://github.com/randytarampi/me/commit/e634a096c51ddb141fb2abfbca91992e5a01246e))
* **posts:** declare public feed index ([1e03422](https://github.com/randytarampi/me/commit/1e03422e4c1bdbe49c4c6943e950a84ac4bdb285))
* **posts:** persist public feed attributes ([489b3d9](https://github.com/randytarampi/me/commit/489b3d9ad39279e01d02bf0061dc7fb482074ac9))
* **service,infrastructure:** make all thirteen service secrets optional ([07f4d46](https://github.com/randytarampi/me/commit/07f4d46ff27a77c0be3e95889629bddfed702376))
* **service:** add GitHub source for repos and gists ([2f7e384](https://github.com/randytarampi/me/commit/2f7e3847acb2d32cb5ee51c140c0495a93355324)), closes [#178](https://github.com/randytarampi/me/issues/178)
* **service:** add safe public-feed backfill ([0734e55](https://github.com/randytarampi/me/commit/0734e55fe82cd4c34f82481be7d58bb41b9f4b4d))
* **service:** add SoundCloud source for user tracks ([943fa1e](https://github.com/randytarampi/me/commit/943fa1e72e02a59787ff1e7971a86f78cec47337))
* **service:** add StackOverflow source for user posts ([2551951](https://github.com/randytarampi/me/commit/255195163ee065250a0daae7549c825528018349))
* **service:** Add the local V5 feed harness. One command owns LocalStack → migrate → seed → Offline → webpack → layered tests → cleanup, so we stop paying 30-minute deploy tolls to learn things localhost can tell us in seconds. 🏎️ ([f82304c](https://github.com/randytarampi/me/commit/f82304c72547487445196467bf9dfc9016dbe54d))
* **service:** add Vimeo source for user videos ([741b57b](https://github.com/randytarampi/me/commit/741b57b7a588de963476a163fbffe1d995497ea1))
* **service:** add WordPress source for blog posts ([c5a352f](https://github.com/randytarampi/me/commit/c5a352fbcc632dafc69be1d19def3205cefb6a14))
* **service:** add YouTube source for channel uploads ([5395d4b](https://github.com/randytarampi/me/commit/5395d4b2ed5cf8c49b58413f0a9a70a863f75177))
* **service:** wrap lambda handlers with sentry ([123a155](https://github.com/randytarampi/me/commit/123a15573c7108fdf48dd6f943ac734a0d4831dc))

### Performance Improvements

* **service:** raise dev Lambda memory ([34dc575](https://github.com/randytarampi/me/commit/34dc5754c58d68815e528cc59fbc32e2f5661803))
* **service:** raise Lambda memory across stages ([19490b1](https://github.com/randytarampi/me/commit/19490b13eba8baa15403429b5494f0272efd6c48))


# [8.0.0](https://github.com/randytarampi/me/compare/v7.0.1...v8.0.0) (2026-06-28)


### Bug Fixes

* **ci:** apply review feedback — fix workflow_dispatch schema, add environment: production, complete release.yml, fix deploy workflows. 🤞 ([7255208](https://github.com/randytarampi/me/commit/72552080782f55d1e2b7e5322f59843ed4535fd1))
* packages/service/package.json to reduce vulnerabilities ([30a21d7](https://github.com/randytarampi/me/commit/30a21d7fe4c0038797511d3625096e4e6fe0ef7c))
* **service:** Whoops. Revert to `unsplash-js@6` 'cause 7 is really breaking ([160987b](https://github.com/randytarampi/me/commit/160987b596a580b57383f0e2f0fef85ceb12b6ca))
* upgrade instagram-graph-sdk from 0.2.1 to 0.3.1 ([fb8df6b](https://github.com/randytarampi/me/commit/fb8df6be02faed92a4a5dbde5bc41b1964f498c8))


### chore

* **package:** Upgrade :allthethings:. ([533e87e](https://github.com/randytarampi/me/commit/533e87e4f39e13cc5e007b70cb760346c7f7bdad))
* **package:** Upgrade packages for 2020-11-22. ([1d6dc26](https://github.com/randytarampi/me/commit/1d6dc260baf7de78aa571b50830c7f8359b3b1fd))


### Features

* **service:** migrate dynamoose to v4 ([ad763d6](https://github.com/randytarampi/me/commit/ad763d684dfd5b9783bfb26ebcb33938790fde35))
* **service:** migrate flickr-sdk v7 + unsplash-js v7 ([3b6ff5d](https://github.com/randytarampi/me/commit/3b6ff5d96ffd27ca68ce063668b6264556d1445d))
* **service:** migrate serverless to v4 + serverless-dynamodb ([b325f40](https://github.com/randytarampi/me/commit/b325f40bac82f2053ebc2c17294870346de7aada))


### BREAKING CHANGES

* **package:** Also upgrade packages to support `node^12.22` (dropping support for `node<=10`), which is about to go unsupported this year anyways, but hey...

Signed-off-by: Randy Tarampi <rt@randytarampi.ca>
* **package:** Drop support for node@8





## [7.0.1](https://github.com/randytarampi/me/compare/v7.0.0...v7.0.1) (2020-10-21)


### Bug Fixes

* **service:** The instagram OAuth2 endpoint only returns `user_id` not a `user`. ([b0283f5](https://github.com/randytarampi/me/commit/b0283f56c5651c4779543779a6be196c07d97c7b))





# [7.0.0](https://github.com/randytarampi/me/compare/v6.3.5...v7.0.0) (2020-10-19)


### Bug Fixes

* **service:** Fix settings for serverless-offline^6 ([c358458](https://github.com/randytarampi/me/commit/c358458f7a96aa1537c78667054f8eff635a22ab))
* **service:** Migrate to the Instagram Graph API. ([fadd5ad](https://github.com/randytarampi/me/commit/fadd5ade60c82d52909f71fa77cde2fcb91ac4b3))


### BREAKING CHANGES

* **service:** I mean, technically, since we've had to create new API keys with a new service, read at https://developers.facebook.com/docs/instagram-basic-display-api. But it was broken since IG turned off the old API at the end of June so 🤷‍♂️

Just blindly switch to https://www.npmjs.com/package/instagram-graph-sdk, which I'll probably pitch in on to actually add the individual media call (instead of nakedly using `fetch` to do it myself).

We'll test this in `dev` in the morning 'cause the redirect doesn't work with non `https` callback URIs...





## [6.3.5](https://github.com/randytarampi/me/compare/v6.3.4...v6.3.5) (2020-10-17)


### Bug Fixes

* **service:** Prefer isomorphic-fetch^2.2.1. ([d8f1f70](https://github.com/randytarampi/me/commit/d8f1f70b7c2b01734a6459d4caffba53bc1eed19)), closes [/github.com/lquixada/cross-fetch/issues/15#issuecomment-388143640](https://github.com//github.com/lquixada/cross-fetch/issues/15/issues/issuecomment-388143640)





## [6.3.4](https://github.com/randytarampi/me/compare/v6.3.3...v6.3.4) (2020-09-23)


### Bug Fixes

* **package:** Upgrade packages for 2020-09-23. ([40b9654](https://github.com/randytarampi/me/commit/40b965499f1dcf6f232c8d6e31b6b699f8da9da2))





## [6.3.1](https://github.com/randytarampi/me/compare/v6.3.0...v6.3.1) (2020-08-29)


### Bug Fixes

* `webpack-node-externals` expects an `allowlist`, not a `whitelist`. ([d475acf](https://github.com/randytarampi/me/commit/d475acf580b94557d491f83b2852287bf2c29743))
* **package:** Bump packages for security updates (2020-08-29) ([ed0ea39](https://github.com/randytarampi/me/commit/ed0ea390730cd15ac879f2b1aba6f0acb3d03742)), closes [/github.com/randytarampi/slamscan/pull/131#issuecomment-669014514](https://github.com//github.com/randytarampi/slamscan/pull/131/issues/issuecomment-669014514) [/github.com/randytarampi/lwip/pull/47#issuecomment-669576137](https://github.com//github.com/randytarampi/lwip/pull/47/issues/issuecomment-669576137) [/github.com/randytarampi/lwip/pull/46#issuecomment-669587798](https://github.com//github.com/randytarampi/lwip/pull/46/issues/issuecomment-669587798) [/github.com/randytarampi/pseudolocalize/pull/43#issuecomment-669639431](https://github.com//github.com/randytarampi/pseudolocalize/pull/43/issues/issuecomment-669639431) [/github.com/randytarampi/pseudolocalize/pull/44#issuecomment-669640745](https://github.com//github.com/randytarampi/pseudolocalize/pull/44/issues/issuecomment-669640745) [/github.com/randytarampi/pseudoimage/pull/60#issuecomment-669730376](https://github.com//github.com/randytarampi/pseudoimage/pull/60/issues/issuecomment-669730376) [/github.com/randytarampi/slamscan/pull/132#issuecomment-669738806](https://github.com//github.com/randytarampi/slamscan/pull/132/issues/issuecomment-669738806) [/github.com/randytarampi/slamscan/pull/134#issuecomment-669738983](https://github.com//github.com/randytarampi/slamscan/pull/134/issues/issuecomment-669738983) [/github.com/randytarampi/slamscan/pull/133#issuecomment-669739016](https://github.com//github.com/randytarampi/slamscan/pull/133/issues/issuecomment-669739016) [/github.com/randytarampi/pseudoimage/pull/61#issuecomment-669743569](https://github.com//github.com/randytarampi/pseudoimage/pull/61/issues/issuecomment-669743569) [/github.com/randytarampi/slamscan/pull/135#issuecomment-671014646](https://github.com//github.com/randytarampi/slamscan/pull/135/issues/issuecomment-671014646) [/github.com/randytarampi/pseudolocalize/pull/45#issuecomment-673205158](https://github.com//github.com/randytarampi/pseudolocalize/pull/45/issues/issuecomment-673205158) [/github.com/randytarampi/pseudoimage/pull/62#issuecomment-673288919](https://github.com//github.com/randytarampi/pseudoimage/pull/62/issues/issuecomment-673288919) [/github.com/randytarampi/lwip/pull/48#issuecomment-674452146](https://github.com//github.com/randytarampi/lwip/pull/48/issues/issuecomment-674452146) [/github.com/randytarampi/me/pull/748#issuecomment-674633206](https://github.com//github.com/randytarampi/me/pull/748/issues/issuecomment-674633206)





# [6.3.0](https://github.com/randytarampi/me/compare/v6.2.11...v6.3.0) (2020-05-24)

**Note:** Version bump only for package @randy.tarampi/service





## [6.2.11](https://github.com/randytarampi/me/compare/v6.2.10...v6.2.11) (2020-05-07)

**Note:** Version bump only for package @randy.tarampi/service





## [6.2.10](https://github.com/randytarampi/me/compare/v6.2.9...v6.2.10) (2020-05-05)


### Bug Fixes

* Apply some Snyk patches. ([206ede9](https://github.com/randytarampi/me/commit/206ede927a84a2ed376d13adf294476538450223))





## [6.2.7](https://github.com/randytarampi/me/compare/v6.2.6...v6.2.7) (2020-05-04)

**Note:** Version bump only for package @randy.tarampi/service





## [6.2.6](https://github.com/randytarampi/me/compare/v6.2.5...v6.2.6) (2020-05-03)

**Note:** Version bump only for package @randy.tarampi/service





## [6.2.4](https://github.com/randytarampi/me/compare/v6.2.3...v6.2.4) (2020-05-02)

**Note:** Version bump only for package @randy.tarampi/service





## [6.2.3](https://github.com/randytarampi/me/compare/v6.2.2...v6.2.3) (2020-05-01)

**Note:** Version bump only for package @randy.tarampi/service





## [6.2.2](https://github.com/randytarampi/me/compare/v6.2.1...v6.2.2) (2020-05-01)


### Bug Fixes

* packages/service/package.json & packages/service/.snyk to reduce vulnerabilities ([1e1f3f4](https://github.com/randytarampi/me/commit/1e1f3f48b3fe3c49a95927e6e529fb969c67f057))
* packages/service/package.json & packages/service/.snyk to reduce vulnerabilities ([7c4183f](https://github.com/randytarampi/me/commit/7c4183f5fa393df4f49df2ce7b8ef2d63e1a541f))





## [6.1.21](https://github.com/randytarampi/me/compare/v6.1.20...v6.1.21) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.20](https://github.com/randytarampi/me/compare/v6.1.19...v6.1.20) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.19](https://github.com/randytarampi/me/compare/v6.1.18...v6.1.19) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.18](https://github.com/randytarampi/me/compare/v6.1.17...v6.1.18) (2020-04-26)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.17](https://github.com/randytarampi/me/compare/v6.1.16...v6.1.17) (2020-04-26)


### Bug Fixes

* **service:** Fix local test setup. ([afde585](https://github.com/randytarampi/me/commit/afde5853c8da11933b516bf647f093e97d2adde7))





## [6.1.16](https://github.com/randytarampi/me/compare/v6.1.15...v6.1.16) (2020-04-23)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.15](https://github.com/randytarampi/me/compare/v6.1.14...v6.1.15) (2020-04-22)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.14](https://github.com/randytarampi/me/compare/v6.1.13...v6.1.14) (2020-04-21)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.13](https://github.com/randytarampi/me/compare/v6.1.12...v6.1.13) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.12](https://github.com/randytarampi/me/compare/v6.1.11...v6.1.12) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.11](https://github.com/randytarampi/me/compare/v6.1.10...v6.1.11) (2020-02-16)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.10](https://github.com/randytarampi/me/compare/v6.1.9...v6.1.10) (2020-02-02)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.9](https://github.com/randytarampi/me/compare/v6.1.8...v6.1.9) (2020-01-26)


### Bug Fixes

* **service:** `FacebookSource.instanceToRecord` shouldn't explode if `!postJson.attachments`. ([c36cb96](https://github.com/randytarampi/me/commit/c36cb96f95dcab27a97cb4f3c0d0ea0a164f0ef7))





## [6.1.8](https://github.com/randytarampi/me/compare/v6.1.7...v6.1.8) (2020-01-20)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.7](https://github.com/randytarampi/me/compare/v6.1.6...v6.1.7) (2020-01-19)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.6](https://github.com/randytarampi/me/compare/v6.1.5...v6.1.6) (2020-01-18)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.5](https://github.com/randytarampi/me/compare/v6.1.4...v6.1.5) (2020-01-16)


### Bug Fixes

* **service:** Instagram no longer supports authenticating with the `public_content` scope. ([9161742](https://github.com/randytarampi/me/commit/916174202731c61153ca4cc040e380a0dc97f993))





## [6.1.4](https://github.com/randytarampi/me/compare/v6.1.3...v6.1.4) (2020-01-14)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.3](https://github.com/randytarampi/me/compare/v6.1.2...v6.1.3) (2020-01-14)


### Bug Fixes

* **service:** Fix `unsplash-js` client instantiation. ([1a5ae77](https://github.com/randytarampi/me/commit/1a5ae77451facd213623424467c8ff7feabc37da))





## [6.1.2](https://github.com/randytarampi/me/compare/v6.1.1...v6.1.2) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/service





## [6.1.1](https://github.com/randytarampi/me/compare/v6.1.0...v6.1.1) (2020-01-13)

**Note:** Version bump only for package @randy.tarampi/service





# [6.1.0](https://github.com/randytarampi/me/compare/v6.0.5...v6.1.0) (2020-01-12)

**Note:** Version bump only for package @randy.tarampi/service





## [6.0.5](https://github.com/randytarampi/me/compare/v6.0.4...v6.0.5) (2020-01-11)

**Note:** Version bump only for package @randy.tarampi/service





## [6.0.4](https://github.com/randytarampi/me/compare/v6.0.3...v6.0.4) (2020-01-11)


### Performance Improvements

* **service:** Give our Lambdas 256MB of memory. ([4203b92](https://github.com/randytarampi/me/commit/4203b920df48562dc96df0600fe5e4c1647bc2cd))
* **service:** Warmup our Lambdas again. ([8e1ccc7](https://github.com/randytarampi/me/commit/8e1ccc79a27cd3a14d03e2be94a932af4cc98eb7))





## [6.0.3](https://github.com/randytarampi/me/compare/v6.0.2...v6.0.3) (2020-01-10)


### Bug Fixes

* Don't serve our test web app out of `dev.randytarampi.ca`, but out of `www.dev.randytarampi.ca`. ([53df730](https://github.com/randytarampi/me/commit/53df730c21fd4eeac4671525ee733a885fddfacb))
* **service:** Specifically use a cert for `service.dev.randytarampi.ca`. ([ae75750](https://github.com/randytarampi/me/commit/ae7575026af0970c3b938b19b9ce9da72d098f18))
* `serverless-domain-manager` uses the `*.randytarampi.ca` certificate in all environments. ([18ffb10](https://github.com/randytarampi/me/commit/18ffb108fa52dd8b2db8613210c7a465e37a9b83))





## [6.0.2](https://github.com/randytarampi/me/compare/v6.0.1...v6.0.2) (2020-01-08)

**Note:** Version bump only for package @randy.tarampi/service





## [6.0.1](https://github.com/randytarampi/me/compare/v6.0.0...v6.0.1) (2020-01-06)

**Note:** Version bump only for package @randy.tarampi/service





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

* packages/service/.snyk & packages/service/package.json to reduce vulnerabilities ([2a3f93b](https://github.com/randytarampi/me/commit/2a3f93b))





## [4.0.15](https://github.com/randytarampi/me/compare/v4.0.14...v4.0.15) (2019-07-05)


### Bug Fixes

* **service:** Apply Synk patch for SNYK-JS-LODASH-450202. ([85b85dd](https://github.com/randytarampi/me/commit/85b85dd))
* packages/service/.snyk & packages/service/package.json to reduce vulnerabilities ([926765a](https://github.com/randytarampi/me/commit/926765a))
* packages/service/.snyk & packages/service/package.json to reduce vulnerabilities ([4aa7b2e](https://github.com/randytarampi/me/commit/4aa7b2e))





## [4.0.14](https://github.com/randytarampi/me/compare/v4.0.13...v4.0.14) (2019-06-01)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.13](https://github.com/randytarampi/me/compare/v4.0.12...v4.0.13) (2019-05-27)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.12](https://github.com/randytarampi/me/compare/v4.0.11...v4.0.12) (2019-05-20)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.11](https://github.com/randytarampi/me/compare/v4.0.10...v4.0.11) (2019-05-19)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.10](https://github.com/randytarampi/me/compare/v4.0.9...v4.0.10) (2019-05-13)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.9](https://github.com/randytarampi/me/compare/v4.0.8...v4.0.9) (2019-05-06)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.8](https://github.com/randytarampi/me/compare/v4.0.7...v4.0.8) (2019-05-04)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.7](https://github.com/randytarampi/me/compare/v4.0.6...v4.0.7) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.6](https://github.com/randytarampi/me/compare/v4.0.5...v4.0.6) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.5](https://github.com/randytarampi/me/compare/v4.0.4...v4.0.5) (2019-05-01)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.4](https://github.com/randytarampi/me/compare/v4.0.3...v4.0.4) (2019-04-28)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.3](https://github.com/randytarampi/me/compare/v4.0.2...v4.0.3) (2019-04-25)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.2](https://github.com/randytarampi/me/compare/v4.0.1...v4.0.2) (2019-04-22)

**Note:** Version bump only for package @randy.tarampi/service





## [4.0.1](https://github.com/randytarampi/me/compare/v4.0.0...v4.0.1) (2019-04-21)

**Note:** Version bump only for package @randy.tarampi/service





# [4.0.0](https://github.com/randytarampi/me/compare/v3.11.0...v4.0.0) (2019-04-21)

**Note:** Version bump only for package @randy.tarampi/service





# [3.11.0](https://github.com/randytarampi/me/compare/v3.10.1...v3.11.0) (2019-04-21)


### Bug Fixes

* **package:** Fix for react-materialize@3.1.1 (and materialize-css@1.0.0) ([318ea96](https://github.com/randytarampi/me/commit/318ea96))





## [3.10.1](https://github.com/randytarampi/me/compare/v3.10.0...v3.10.1) (2019-03-25)

**Note:** Version bump only for package @randy.tarampi/service





# [3.10.0](https://github.com/randytarampi/me/compare/v3.9.10...v3.10.0) (2019-03-23)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.10](https://github.com/randytarampi/me/compare/v3.9.9...v3.9.10) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.9](https://github.com/randytarampi/me/compare/v3.9.8...v3.9.9) (2019-03-19)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.8](https://github.com/randytarampi/me/compare/v3.9.7...v3.9.8) (2019-03-17)


### Performance Improvements

* **service:** Don't bother warming up these lambdas since our HCs do the same thing. ([4a15ae2](https://github.com/randytarampi/me/commit/4a15ae2))





## [3.9.7](https://github.com/randytarampi/me/compare/v3.9.6...v3.9.7) (2019-03-11)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.6](https://github.com/randytarampi/me/compare/v3.9.5...v3.9.6) (2019-03-10)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.5](https://github.com/randytarampi/me/compare/v3.9.4...v3.9.5) (2019-03-08)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.4](https://github.com/randytarampi/me/compare/v3.9.3...v3.9.4) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.3](https://github.com/randytarampi/me/compare/v3.9.2...v3.9.3) (2019-02-28)

**Note:** Version bump only for package @randy.tarampi/service





## [3.9.2](https://github.com/randytarampi/me/compare/v3.9.1...v3.9.2) (2019-02-20)


### Bug Fixes

* **package:** Prefer exact versions. Again. ([34addde](https://github.com/randytarampi/me/commit/34addde))





## [3.9.1](https://github.com/randytarampi/me/compare/v3.9.0...v3.9.1) (2019-02-19)


### Reverts

* chore(service): Consolidate these two `iamRoleStatements`. ([ce2741f](https://github.com/randytarampi/me/commit/ce2741f))





# [3.9.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.9.0) (2019-02-17)


### Features

* **package:** Add `repository.directory` field to `package.json` per https://github.com/lerna/lerna/commit/aec5023. ([9cf9a50](https://github.com/randytarampi/me/commit/9cf9a50))





# [3.8.0](https://github.com/randytarampi/me/compare/v3.7.1...v3.8.0) (2019-02-17)

**Note:** Version bump only for package @randy.tarampi/service





## [3.7.2](https://github.com/randytarampi/me/compare/v3.7.1...v3.7.2) (2019-02-15)

**Note:** Version bump only for package @randy.tarampi/service





## [3.7.1](https://github.com/randytarampi/me/compare/v3.7.0...v3.7.1) (2019-02-13)

**Note:** Version bump only for package @randy.tarampi/service





# [3.7.0](https://github.com/randytarampi/me/compare/v3.6.0...v3.7.0) (2019-02-12)


### Bug Fixes

* **service:** Fix forgotten bad stub. ([561286f](https://github.com/randytarampi/me/commit/561286f))


### Features

* **serverless:** Split off `responseBuilder` and `returnErrorResponse`. ([fef3423](https://github.com/randytarampi/me/commit/fef3423))





# [3.6.0](https://github.com/randytarampi/me/compare/v3.5.0...v3.6.0) (2019-02-12)


### Features

* **js:** Pull `RequestError` out of `[@randy](https://github.com/randy).tarampi/service`. ([2198883](https://github.com/randytarampi/me/commit/2198883))





## [3.5.2](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.2) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/service





## [3.5.1](https://github.com/randytarampi/me/compare/v3.5.0...v3.5.1) (2019-02-11)

**Note:** Version bump only for package @randy.tarampi/service





# [3.5.0](https://github.com/randytarampi/me/compare/v3.4.9...v3.5.0) (2019-02-11)


### Features

* **lambda-logger:** Split `[@randy](https://github.com/randy).tarampi/lambda-logger` out of `[@randy](https://github.com/randy).tarampi/service`. ([0019c6a](https://github.com/randytarampi/me/commit/0019c6a))





## [3.4.9](https://github.com/randytarampi/me/compare/v3.4.8...v3.4.9) (2019-02-10)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.8](https://github.com/randytarampi/me/compare/v3.4.7...v3.4.8) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.7](https://github.com/randytarampi/me/compare/v3.4.6...v3.4.7) (2019-02-09)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.6](https://github.com/randytarampi/me/compare/v3.4.5...v3.4.6) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.5](https://github.com/randytarampi/me/compare/v3.4.4...v3.4.5) (2019-02-08)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.4](https://github.com/randytarampi/me/compare/v3.4.3...v3.4.4) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.3](https://github.com/randytarampi/me/compare/v3.4.2...v3.4.3) (2019-02-06)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.2](https://github.com/randytarampi/me/compare/v3.4.1...v3.4.2) (2019-02-05)

**Note:** Version bump only for package @randy.tarampi/service





## [3.4.1](https://github.com/randytarampi/me/compare/v3.4.0...v3.4.1) (2019-01-30)

**Note:** Version bump only for package @randy.tarampi/service





# [3.4.0](https://github.com/randytarampi/me/compare/v3.3.3...v3.4.0) (2019-01-30)


### Features

* **service:** Polish off Facebook `Post`s per randytarampi/me.photos[#9](https://github.com/randytarampi/me/issues/9). ([e474a08](https://github.com/randytarampi/me/commit/e474a08))
* **service:** Pull Facebook posts per [#250](https://github.com/randytarampi/me/issues/250) and randytarampi/me.photos[#9](https://github.com/randytarampi/me/issues/9). ([d3c26d7](https://github.com/randytarampi/me/commit/d3c26d7))





## [3.3.3](https://github.com/randytarampi/me/compare/v3.3.2...v3.3.3) (2019-01-29)


### Bug Fixes

* **service:** Twitter `Post.tags` should be unique. ([cd46bf8](https://github.com/randytarampi/me/commit/cd46bf8))


### Reverts

* chore(webpack): Just let webpack figure out what to package here. ([d4396c0](https://github.com/randytarampi/me/commit/d4396c0))





## [3.3.2](https://github.com/randytarampi/me/compare/v3.3.1...v3.3.2) (2019-01-24)

**Note:** Version bump only for package @randy.tarampi/service





## [3.3.1](https://github.com/randytarampi/me/compare/v3.3.0...v3.3.1) (2019-01-24)


### Bug Fixes

* **service:** This is actually `addressCountry`. ([7f62705](https://github.com/randytarampi/me/commit/7f62705))





# [3.3.0](https://github.com/randytarampi/me/compare/v3.2.1...v3.3.0) (2019-01-23)


### Features

* **service:** Add support for Twitter. ([#253](https://github.com/randytarampi/me/issues/253)) ([49d888a](https://github.com/randytarampi/me/commit/49d888a))
* **service:** Add Twitter `cachePosts` cron job. ([573f8d7](https://github.com/randytarampi/me/commit/573f8d7))
* **service:** Add Twitter accounts per [#250](https://github.com/randytarampi/me/issues/250). ([a2c4248](https://github.com/randytarampi/me/commit/a2c4248))
* **service:** All tweets are just `Post`s. ([32f6f2d](https://github.com/randytarampi/me/commit/32f6f2d)), closes [#79](https://github.com/randytarampi/me/issues/79)
* **service:** First pass at adding Twitter. ([3f0e2ee](https://github.com/randytarampi/me/commit/3f0e2ee)), closes [#79](https://github.com/randytarampi/me/issues/79)
* **service:** Polish off coverage for 3d51c2a993ceb4bfdb51cbbd1fb95f04e478b5a9...f92f2f197daa0f32377cf0331ca82ecaf0ac49db. ([3a69a7e](https://github.com/randytarampi/me/commit/3a69a7e))
* **service:** Tweets `in_reply_to_screen_name` aren't worthy of visibility. ([f92f2f1](https://github.com/randytarampi/me/commit/f92f2f1))





## [3.2.1](https://github.com/randytarampi/me/compare/v3.2.0...v3.2.1) (2019-01-21)


### Bug Fixes

* **service:** `InstagramAuthInfo` needs a `recordsGetter` implementation. ([fb55e76](https://github.com/randytarampi/me/commit/fb55e76))
* **service:** Give the lambda role permissions on `SERVICE_AUTH_INFO_DYNAMODB_TABLE`. ([0d86cc4](https://github.com/randytarampi/me/commit/0d86cc4))





# [3.2.0](https://github.com/randytarampi/me/compare/v3.1.1...v3.2.0) (2019-01-21)


### Bug Fixes

* **service:** Bind `DynamooseModel` functions to `this` in the constructor. ([dcf54cb](https://github.com/randytarampi/me/commit/dcf54cb))


### Features

* **service:** `InstagramSource` supports `Gallery` posts. ([1ff693b](https://github.com/randytarampi/me/commit/1ff693b))
* **service:** Add support for multiple Instagram accounts. ([f0e0272](https://github.com/randytarampi/me/commit/f0e0272)), closes [randytarampi/me.photos#9](https://github.com/randytarampi/me.photos/issues/9) [#225](https://github.com/randytarampi/me/issues/225)





## [3.1.1](https://github.com/randytarampi/me/compare/v3.1.0...v3.1.1) (2019-01-18)

**Note:** Version bump only for package @randy.tarampi/service





# [3.1.0](https://github.com/randytarampi/me/compare/v3.0.2...v3.1.0) (2019-01-18)


### Bug Fixes

* **service:** `TumblrSource._jsonToGallery` needs to cast its `Photo`s back to plain JS instead of passing `Gallery.fromJS` some `Record`s. ([fde9b30](https://github.com/randytarampi/me/commit/fde9b30))





## [3.0.2](https://github.com/randytarampi/me/compare/v3.0.1...v3.0.2) (2019-01-17)

**Note:** Version bump only for package @randy.tarampi/service





## [3.0.1](https://github.com/randytarampi/me/compare/v3.0.0...v3.0.1) (2019-01-16)


### Bug Fixes

* **package:** update dynamoose to version 1.4.0 ([e02df1b](https://github.com/randytarampi/me/commit/e02df1b))
* **service:** Namespace the `postsSearchParameters` on the `cachePosts` cron event. ([2995a92](https://github.com/randytarampi/me/commit/2995a92))


### Performance Improvements

* **service:** Just pay for the RCUs and parallelize all our `Post` fetches. ([ea9904a](https://github.com/randytarampi/me/commit/ea9904a))





# [3.0.0](https://github.com/randytarampi/me/compare/v2.13.4...v3.0.0) (2019-01-14)


### chore

* **package:** Bump a major version. One last time. ([e1bad58](https://github.com/randytarampi/me/commit/e1bad58)), closes [#177](https://github.com/randytarampi/me/issues/177)


### BREAKING CHANGES

* **package:** There are many...
  - ad0f16f - Remove all support for `_rawFilter`.





## [2.13.4](https://github.com/randytarampi/me/compare/v2.13.3...v2.13.4) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/service





## [2.13.3](https://github.com/randytarampi/me/compare/v2.13.2...v2.13.3) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/service





## [2.13.2](https://github.com/randytarampi/me/compare/v2.13.1...v2.13.2) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/service





## [2.13.1](https://github.com/randytarampi/me/compare/v2.13.0...v2.13.1) (2019-01-14)

**Note:** Version bump only for package @randy.tarampi/service





# 2.13.0 (2019-01-14)


### Bug Fixes

* **package:** update aws-sdk to version 2.387.0 ([8e493ff](https://github.com/randytarampi/me/commit/8e493ff))
* **package:** update aws-sdk to version 2.387.0 ([#228](https://github.com/randytarampi/me/issues/228)) ([4de384d](https://github.com/randytarampi/me/commit/4de384d))
* **service:** `getPosts` recursively calls itself if there's a `lastKey` and still not the desired number of posts `perPage`. ([5a81be1](https://github.com/randytarampi/me/commit/5a81be1))
* **service:** `searchPosts` should only `getPosts` if there is a `total`. ([bcc62f9](https://github.com/randytarampi/me/commit/bcc62f9))
* **service:** Also include `_filters` for queries on `type` indexes. ([48fadfe](https://github.com/randytarampi/me/commit/48fadfe))
* **service:** Don't expire posts since we're doing [#177](https://github.com/randytarampi/me/issues/177) now. ([0397afb](https://github.com/randytarampi/me/commit/0397afb))
* **service:** Fix `SearchParams.Dynamoose` for queries with `type` and `source`. ([9e06a6d](https://github.com/randytarampi/me/commit/9e06a6d))
* **service:** Just deserialize `Post`s twice to simplify the logic around not making unnecessary individual API requests for `Post`s we're not gonna persist anyways. ([ccd3ad8](https://github.com/randytarampi/me/commit/ccd3ad8)), closes [#177](https://github.com/randytarampi/me/issues/177)
* **service:** Just don't retrieve `Post`s on `createPosts`. ([140cd3e](https://github.com/randytarampi/me/commit/140cd3e))
* **service:** These are actually `le` and `ge`, per the Dynamoose query builder functions. ([eba1798](https://github.com/randytarampi/me/commit/eba1798))


### Features

* **service:** Grab location data for Unsplash photos. ([45d7389](https://github.com/randytarampi/me/commit/45d7389)), closes [#212](https://github.com/randytarampi/me/issues/212) [randytarampi/me.photos#6](https://github.com/randytarampi/me.photos/issues/6) [randytarampi/me.photos#7](https://github.com/randytarampi/me.photos/issues/7)
* **service:** Pull place names for Instagram and Unsplash posts. ([62eb249](https://github.com/randytarampi/me/commit/62eb249))


### Performance Improvements

* **service:** `FlickrSource.allPostsGetter` grabs 500 `Post`s at a time. ([900841d](https://github.com/randytarampi/me/commit/900841d))
* **service:** Roll back e532c3f279d90b0eb9e02608181a400bccabb818 and 37eae87b86f40cb54f8b5331ed1570d9093e9008. ([8c4fd7a](https://github.com/randytarampi/me/commit/8c4fd7a))


### Reverts

* chore(service): Give serverless resources better names. ([764d785](https://github.com/randytarampi/me/commit/764d785))
* perf(service): `Post.createPosts` shouldn't `Post.scan().all()`. ([34eac86](https://github.com/randytarampi/me/commit/34eac86))
* perf(service): Prefer `ON_DEMAND` Dynamo DB billing over provisioned auto-scaling. ([bbc4d0a](https://github.com/randytarampi/me/commit/bbc4d0a))
* revert: perf(service): Prefer `ON_DEMAND` Dynamo DB billing over provisioned auto-scaling. ([6d9b881](https://github.com/randytarampi/me/commit/6d9b881))





## [2.12.4](https://github.com/randytarampi/me/compare/v2.12.3...v2.12.4) (2018-12-29)

**Note:** Version bump only for package @randy.tarampi/service





## [2.12.3](https://github.com/randytarampi/me/compare/v2.12.2...v2.12.3) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/service





## [2.12.2](https://github.com/randytarampi/me/compare/v2.12.1...v2.12.2) (2018-12-27)

**Note:** Version bump only for package @randy.tarampi/service





## [2.12.1](https://github.com/randytarampi/me/compare/v2.12.0...v2.12.1) (2018-12-26)

**Note:** Version bump only for package @randy.tarampi/service





# [2.12.0](https://github.com/randytarampi/me/compare/v2.11.5...v2.12.0) (2018-12-24)

**Note:** Version bump only for package @randy.tarampi/service





## [2.11.5](https://github.com/randytarampi/me/compare/v2.11.4...v2.11.5) (2018-12-22)

**Note:** Version bump only for package @randy.tarampi/service





## [2.11.4](https://github.com/randytarampi/me/compare/v2.11.3...v2.11.4) (2018-12-16)

**Note:** Version bump only for package @randy.tarampi/service





## [2.11.3](https://github.com/randytarampi/me/compare/v2.11.2...v2.11.3) (2018-12-16)

**Note:** Version bump only for package @randy.tarampi/service





## [2.11.2](https://github.com/randytarampi/me/compare/v2.11.1...v2.11.2) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/service





## [2.11.1](https://github.com/randytarampi/me/compare/v2.11.0...v2.11.1) (2018-12-15)

**Note:** Version bump only for package @randy.tarampi/service





# [2.11.0](https://github.com/randytarampi/me/compare/v2.10.6...v2.11.0) (2018-12-14)


### Bug Fixes

* **service:** Don't explode if there are no `postsForParsedQuerystringParameters`. ([f697386](https://github.com/randytarampi/me/commit/f697386))





## [2.10.6](https://github.com/randytarampi/me/compare/v2.10.5...v2.10.6) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/service





## [2.10.5](https://github.com/randytarampi/me/compare/v2.10.4...v2.10.5) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/service





## [2.10.4](https://github.com/randytarampi/me/compare/v2.10.3...v2.10.4) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/service





## [2.10.3](https://github.com/randytarampi/me/compare/v2.10.2...v2.10.3) (2018-12-13)

**Note:** Version bump only for package @randy.tarampi/service





## [2.10.2](https://github.com/randytarampi/me/compare/v2.10.1...v2.10.2) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/service





## [2.10.1](https://github.com/randytarampi/me/compare/v2.10.0...v2.10.1) (2018-12-12)

**Note:** Version bump only for package @randy.tarampi/service





# [2.10.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.10.0) (2018-12-12)


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))





# [2.9.0](https://github.com/randytarampi/me/compare/v2.8.1...v2.9.0) (2018-12-12)


### Features

* `build` produces ES modules, not ES5 compatible code. ([9ac0c2f](https://github.com/randytarampi/me/commit/9ac0c2f))
* **www:** Build `esm` and `es5` assets. ([e72e925](https://github.com/randytarampi/me/commit/e72e925))





## [2.8.1](https://github.com/randytarampi/me/compare/v2.8.0...v2.8.1) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/service





# [2.8.0](https://github.com/randytarampi/me/compare/v2.7.0...v2.8.0) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/service





# [2.7.0](https://github.com/randytarampi/me/compare/v2.6.0...v2.7.0) (2018-12-11)

**Note:** Version bump only for package @randy.tarampi/service





# [2.6.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.6.0) (2018-12-10)

**Note:** Version bump only for package @randy.tarampi/service





# [2.5.0](https://github.com/randytarampi/me/compare/v2.4.6...v2.5.0) (2018-12-10)

**Note:** Version bump only for package @randy.tarampi/service





## [2.4.6](https://github.com/randytarampi/me/compare/v2.4.5...v2.4.6) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/service





## [2.4.5](https://github.com/randytarampi/me/compare/v2.4.4...v2.4.5) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/service





## [2.4.4](https://github.com/randytarampi/me/compare/v2.4.3...v2.4.4) (2018-12-09)


### Bug Fixes

* **service:** Give DynamoDB some rest after caching `Flickr` posts. ([ae60a8c](https://github.com/randytarampi/me/commit/ae60a8c))





## [2.4.3](https://github.com/randytarampi/me/compare/v2.4.2...v2.4.3) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/service





## [2.4.2](https://github.com/randytarampi/me/compare/v2.4.1...v2.4.2) (2018-12-09)

**Note:** Version bump only for package @randy.tarampi/service





## [2.4.1](https://github.com/randytarampi/me/compare/v2.4.0...v2.4.1) (2018-12-08)

**Note:** Version bump only for package @randy.tarampi/service





# [2.4.0](https://github.com/randytarampi/me/compare/v2.3.0...v2.4.0) (2018-12-08)


### Features

* **service:** Support `Gallery` `Post`s, per [#133](https://github.com/randytarampi/me/issues/133). ([428d715](https://github.com/randytarampi/me/commit/428d715))





# [2.3.0](https://github.com/randytarampi/me/compare/v2.2.3...v2.3.0) (2018-12-06)


### Bug Fixes

* **service:** Spread out the `cachePosts` cron jobs. ([561336e](https://github.com/randytarampi/me/commit/561336e))





## [2.2.3](https://github.com/randytarampi/me/compare/v2.2.2...v2.2.3) (2018-12-02)

**Note:** Version bump only for package @randy.tarampi/service





## [2.2.2](https://github.com/randytarampi/me/compare/v2.2.1...v2.2.2) (2018-11-28)


### Bug Fixes

* **js:** Consistently use `Photo.name` and `Post.name` as keys instead of hardcoded strings. ([fb41257](https://github.com/randytarampi/me/commit/fb41257)), closes [/github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5#diff-32607347f8126e6534ebc7ebaec4853](https://github.com//github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5/issues/diff-32607347f8126e6534ebc7ebaec4853)
* **js:** Explicitly give `Post` and `Photo` classes a `type` so we can rely on that instead of the `class`'s `name`, which seems to get rekt in the minification process. ([113058b](https://github.com/randytarampi/me/commit/113058b)), closes [/github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5#diff-32607347f8126e6534ebc7ebaec4853](https://github.com//github.com/randytarampi/me/commit/2266e2252f5d1a6e82e36eefce655ee855d38cf5/issues/diff-32607347f8126e6534ebc7ebaec4853)





## [2.2.1](https://github.com/randytarampi/me/compare/v2.2.0...v2.2.1) (2018-11-28)

**Note:** Version bump only for package @randy.tarampi/service





# [2.2.0](https://github.com/randytarampi/me/compare/v2.1.4...v2.2.0) (2018-11-27)

**Note:** Version bump only for package @randy.tarampi/service





## [2.1.4](https://github.com/randytarampi/me/compare/v2.1.3...v2.1.4) (2018-11-27)

**Note:** Version bump only for package @randy.tarampi/service





## [2.1.3](https://github.com/randytarampi/me/compare/v2.1.2...v2.1.3) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/service





## [2.1.2](https://github.com/randytarampi/me/compare/v2.1.1...v2.1.2) (2018-11-26)

**Note:** Version bump only for package @randy.tarampi/service





## [2.1.1](https://github.com/randytarampi/me/compare/v2.1.0...v2.1.1) (2018-11-25)

**Note:** Version bump only for package @randy.tarampi/service





# [2.1.0](https://github.com/randytarampi/me/compare/v2.0.7...v2.1.0) (2018-11-25)


### Bug Fixes

* **service:** Normalize `tags` `toLowerCase` in the DB for easier search. ([6e579a8](https://github.com/randytarampi/me/commit/6e579a8))


### Features

* **service:** Add in better support for `tag` querying. ([c88cf14](https://github.com/randytarampi/me/commit/c88cf14))





## [2.0.7](https://github.com/randytarampi/me/compare/v2.0.6...v2.0.7) (2018-11-25)

**Note:** Version bump only for package @randy.tarampi/service





## [2.0.6](https://github.com/randytarampi/me/compare/v2.0.5...v2.0.6) (2018-11-24)


### Bug Fixes

* **service:** `Post` model operations using `scan` should actually work. ([ffddbba](https://github.com/randytarampi/me/commit/ffddbba))
* **service:** Don't run X-Ray when `IS_OFFLINE` or in `test`. ([23aeb4b](https://github.com/randytarampi/me/commit/23aeb4b))





## [2.0.5](https://github.com/randytarampi/me/compare/v2.0.4...v2.0.5) (2018-11-23)

**Note:** Version bump only for package @randy.tarampi/service





## [2.0.4](https://github.com/randytarampi/me/compare/v2.0.3...v2.0.4) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/service





## [2.0.3](https://github.com/randytarampi/me/compare/v2.0.2...v2.0.3) (2018-11-22)

**Note:** Version bump only for package @randy.tarampi/service





## [2.0.2](https://github.com/randytarampi/me/compare/v2.0.1...v2.0.2) (2018-11-20)


### Bug Fixes

* **posts:** `SERVICE_POSTS_S3_BUCKET_NAME` needs to vary by `stage`. ([d1c71a8](https://github.com/randytarampi/me/commit/d1c71a8))





## [2.0.1](https://github.com/randytarampi/me/compare/v2.0.0...v2.0.1) (2018-11-20)


### Bug Fixes

* **service:** Actually grant permissions on the correct `S3_BUCKET_NAME`. ([bf8d46b](https://github.com/randytarampi/me/commit/bf8d46b))
* **service:** Actually grant permissions on the correct `SERVICE_POSTS_S3_BUCKET_NAME`. ([98770f8](https://github.com/randytarampi/me/commit/98770f8))
* **service:** Don't persist empty tags. ([99d203b](https://github.com/randytarampi/me/commit/99d203b))


### Performance Improvements

* **service:** Max out throughput for our 25 WCUs and RCUs. ([974cec0](https://github.com/randytarampi/me/commit/974cec0))





# [2.0.0](https://github.com/randytarampi/me/compare/v1.7.2...v2.0.0) (2018-11-20)


### Bug Fixes

* **posts:** `buildPostsResponse` needs to `setPostRawToNull`. ([13e3e6c](https://github.com/randytarampi/me/commit/13e3e6c))
* **posts:** Restore broken `searchPosts` behaviour. ([aaf98f0](https://github.com/randytarampi/me/commit/aaf98f0))
* **posts:** Use a single, cross environment `SERVICE_POSTS_S3_BUCKET_NAME`. ([b647031](https://github.com/randytarampi/me/commit/b647031))


### Features

* **posts:** `Posts` has a `id`/`source` composite primary key. ([63af558](https://github.com/randytarampi/me/commit/63af558))
* **posts:** Just store the raw `Post` response in the DB. ([b1e48cc](https://github.com/randytarampi/me/commit/b1e48cc)), closes [#77](https://github.com/randytarampi/me/issues/77)
* **posts:** Remove unnecessary fields in DynamoDB. ([c70a011](https://github.com/randytarampi/me/commit/c70a011))
* **posts:** Roll with a new `POSTS_DYNAMODB_TABLE`. ([b1e2fca](https://github.com/randytarampi/me/commit/b1e2fca))
* **posts:** Set `useNativeBooleans` and `useDocumentTypes` to `true`. ([e743b6e](https://github.com/randytarampi/me/commit/e743b6e))
* **service:** `[@randy](https://github.com/randy).tarampi/posts` -> `[@randy](https://github.com/randy).tarampi/service`. ([128d3e3](https://github.com/randytarampi/me/commit/128d3e3)), closes [#164](https://github.com/randytarampi/me/issues/164)
* **service:** `SearchParams.dynamoDb` supports `lat`, `lng` and `geohashPrecision`. ([50b07f7](https://github.com/randytarampi/me/commit/50b07f7))
* **service:** Actually support querying the cache by `geohash`. ([35e56db](https://github.com/randytarampi/me/commit/35e56db))
* **service:** Pull `Flickr` `geo` data. ([d8ede58](https://github.com/randytarampi/me/commit/d8ede58))
* **service:** Pull `Flickr` `machine_tags` while we're in here. ([06d7fb0](https://github.com/randytarampi/me/commit/06d7fb0))
* **service:** Pull `Flickr` tags per [#76](https://github.com/randytarampi/me/issues/76). ([d2e5b46](https://github.com/randytarampi/me/commit/d2e5b46))
* **service:** Pull `Instagram` `lat`/`long` data. ([61b0e58](https://github.com/randytarampi/me/commit/61b0e58))
* **service:** Pull `Instagram` tags per [#76](https://github.com/randytarampi/me/issues/76). ([2fffdf6](https://github.com/randytarampi/me/commit/2fffdf6))
* **service:** Pull `S3` `lat`/`long` and `geohash` data. ([a37352c](https://github.com/randytarampi/me/commit/a37352c))
* **service:** Pull `S3` tags per [#76](https://github.com/randytarampi/me/issues/76). ([ecb7aff](https://github.com/randytarampi/me/commit/ecb7aff))
* **service:** Pull `Tumblr` tags per [#76](https://github.com/randytarampi/me/issues/76). ([cb733d8](https://github.com/randytarampi/me/commit/cb733d8))


### BREAKING CHANGES

* **posts:** ** Yeah... It's easier and more expedient to do this than try and get the existing & deployed `@randy.tarampi/posts` to play nice with the resources stood up by this stack.
* **posts:** Yeah, we'll need to rebuild the table after this.





## [1.7.2](https://github.com/randytarampi/me/compare/v1.7.1...v1.7.2) (2018-11-19)


### Bug Fixes

* Fix bad references to `[@randy](https://github.com/randy).tarampi/js`. ([336bdc2](https://github.com/randytarampi/me/commit/336bdc2))





## [1.7.1](https://github.com/randytarampi/me/compare/v1.7.0...v1.7.1) (2018-11-17)


### Bug Fixes

* **posts:** Actually pull `postSources` from cron events correctly. ([e2f6db0](https://github.com/randytarampi/me/commit/e2f6db0))





# [1.7.0](https://github.com/randytarampi/me/compare/v1.6.3...v1.7.0) (2018-11-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.6.3](https://github.com/randytarampi/me/compare/v1.6.2...v1.6.3) (2018-11-16)


### Bug Fixes

* **posts:** Stagger `cachePosts` jobs. ([2d4a3d4](https://github.com/randytarampi/me/commit/2d4a3d4))





## [1.6.2](https://github.com/randytarampi/me/compare/v1.6.1...v1.6.2) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.6.1](https://github.com/randytarampi/me/compare/v1.6.0...v1.6.1) (2018-11-16)


### Bug Fixes

* **posts:** Only cache `Post`s for specific `PostSource`s. ([1d3a026](https://github.com/randytarampi/me/commit/1d3a026))





# [1.6.0](https://github.com/randytarampi/me/compare/v1.5.3...v1.6.0) (2018-11-16)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.5.3](https://github.com/randytarampi/me/compare/v1.5.2...v1.5.3) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.5.2](https://github.com/randytarampi/me/compare/v1.5.1...v1.5.2) (2018-11-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.5.1](https://github.com/randytarampi/me/compare/v1.5.0...v1.5.1) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/posts





# [1.5.0](https://github.com/randytarampi/me/compare/v1.4.0...v1.5.0) (2018-11-14)


### Bug Fixes

* **posts:** `Rss.feedUrl` shouldn't have any query parameters. ([0de395c](https://github.com/randytarampi/me/commit/0de395c))


### Features

* **posts:** gzip encode Lambda API Gateway responses. ([2482452](https://github.com/randytarampi/me/commit/2482452))





# [1.4.0](https://github.com/randytarampi/me/compare/v1.3.9...v1.4.0) (2018-11-14)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.9](https://github.com/randytarampi/me/compare/v1.3.8...v1.3.9) (2018-11-10)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.8](https://github.com/randytarampi/me/compare/v1.3.7...v1.3.8) (2018-11-10)


### Bug Fixes

* **posts:** `getPostsRss` actually `augmentUrlWithTrackingParams`. ([644fd7e](https://github.com/randytarampi/me/commit/644fd7e))





## [1.3.7](https://github.com/randytarampi/me/compare/v1.3.6...v1.3.7) (2018-11-08)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.6](https://github.com/randytarampi/me/compare/v1.3.5...v1.3.6) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.5](https://github.com/randytarampi/me/compare/v1.3.4...v1.3.5) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.4](https://github.com/randytarampi/me/compare/v1.3.3...v1.3.4) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.3](https://github.com/randytarampi/me/compare/v1.3.2...v1.3.3) (2018-11-07)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.2](https://github.com/randytarampi/me/compare/v1.3.1...v1.3.2) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.3.1](https://github.com/randytarampi/me/compare/v1.3.0...v1.3.1) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/posts





# [1.3.0](https://github.com/randytarampi/me/compare/v1.2.5...v1.3.0) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.2.5](https://github.com/randytarampi/me/compare/v1.2.4...v1.2.5) (2018-11-06)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.2.4](https://github.com/randytarampi/me/compare/v1.2.3...v1.2.4) (2018-11-05)


### Bug Fixes

* **package:** `lib` now lives in `src/lib`. ([84cced2](https://github.com/randytarampi/me/commit/84cced2))





## [1.2.3](https://github.com/randytarampi/me/compare/v1.2.2...v1.2.3) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.2.2](https://github.com/randytarampi/me/compare/v1.2.1...v1.2.2) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.2.1](https://github.com/randytarampi/me/compare/v1.2.0...v1.2.1) (2018-11-05)

**Note:** Version bump only for package @randy.tarampi/posts





# [1.2.0](https://github.com/randytarampi/me/compare/v1.1.8...v1.2.0) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.1.8](https://github.com/randytarampi/me/compare/v1.1.7...v1.1.8) (2018-11-04)


### Reverts

* fix(webpack): Actually upload artifacts to Sentry on release builds. ([d9b1125](https://github.com/randytarampi/me/commit/d9b1125))





## [1.1.7](https://github.com/randytarampi/me/compare/v1.1.6...v1.1.7) (2018-11-04)


### Bug Fixes

* **webpack:** Actually upload artifacts to Sentry on release builds. ([12a6b8f](https://github.com/randytarampi/me/commit/12a6b8f))





## [1.1.6](https://github.com/randytarampi/me/compare/v1.1.5...v1.1.6) (2018-11-04)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.1.5](https://github.com/randytarampi/me/compare/v1.1.4...v1.1.5) (2018-11-03)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.1.4](https://github.com/randytarampi/me/compare/v1.1.3...v1.1.4) (2018-11-03)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.1.3](https://github.com/randytarampi/me/compare/v1.1.2...v1.1.3) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.1.2](https://github.com/randytarampi/me/compare/v1.1.1...v1.1.2) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.1.1](https://github.com/randytarampi/me/compare/v1.1.0...v1.1.1) (2018-11-02)

**Note:** Version bump only for package @randy.tarampi/posts





# [1.1.0](https://github.com/randytarampi/me/compare/v1.0.2...v1.1.0) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.0.2](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.2) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/posts





## [1.0.1](https://github.com/randytarampi/me/compare/v1.0.0...v1.0.1) (2018-11-01)

**Note:** Version bump only for package @randy.tarampi/posts





# [1.0.0](https://github.com/randytarampi/me/compare/v0.48.0...v1.0.0) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.48.0](https://github.com/randytarampi/me/compare/v0.47.22...v0.48.0) (2018-10-31)


### Features

* **posts:** Add a bunch of API keys to the `posts` lambda environment. ([3660d27](https://github.com/randytarampi/me/commit/3660d27)), closes [#79](https://github.com/randytarampi/me/issues/79) [#178](https://github.com/randytarampi/me/issues/178) [randytarampi/me.words#2](https://github.com/randytarampi/me.words/issues/2)





## [0.47.22](https://github.com/randytarampi/me/compare/v0.47.21...v0.47.22) (2018-10-31)


### Reverts

* fix(posts): Remove `serverless-aws-alias` for now. ([27780f2](https://github.com/randytarampi/me/commit/27780f2))





## [0.47.21](https://github.com/randytarampi/me/compare/v0.47.20...v0.47.21) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.20](https://github.com/randytarampi/me/compare/v0.47.19...v0.47.20) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.19](https://github.com/randytarampi/me/compare/v0.47.18...v0.47.19) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.18](https://github.com/randytarampi/me/compare/v0.47.17...v0.47.18) (2018-10-31)


### Bug Fixes

* ESLint. ([987e1e5](https://github.com/randytarampi/me/commit/987e1e5))





## [0.47.17](https://github.com/randytarampi/me/compare/v0.47.16...v0.47.17) (2018-10-31)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.16](https://github.com/randytarampi/me/compare/v0.47.15...v0.47.16) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.15](https://github.com/randytarampi/me/compare/v0.47.14...v0.47.15) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.14](https://github.com/randytarampi/me/compare/v0.47.13...v0.47.14) (2018-10-30)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.13](https://github.com/randytarampi/me/compare/v0.47.12...v0.47.13) (2018-10-30)


### Bug Fixes

* Remove `package-lock`s. ([b2bf2db](https://github.com/randytarampi/me/commit/b2bf2db))
* **posts:** Remove `serverless-aws-alias` for now. ([072c134](https://github.com/randytarampi/me/commit/072c134))
* **posts:** See if plugin order changes things here? ([9a26498](https://github.com/randytarampi/me/commit/9a26498))
* **travis:** Turns out Travis uses `sh` instead of `bash`, so make these standard conditionals. ([76fef6b](https://github.com/randytarampi/me/commit/76fef6b))


### Reverts

* fix(posts): Disable `serverless-plugin-tracing` for now. ([de52187](https://github.com/randytarampi/me/commit/de52187))
* fix(posts): Don't webpack in `production` mode. ([eb1dc2f](https://github.com/randytarampi/me/commit/eb1dc2f))
* fix(posts): Remove `serverless-plugin-tracing`. ([a9efa93](https://github.com/randytarampi/me/commit/a9efa93))
* fix(posts): See if plugin order changes things here? ([2ac726c](https://github.com/randytarampi/me/commit/2ac726c))





## [0.47.12](https://github.com/randytarampi/me/compare/v0.47.11...v0.47.12) (2018-10-30)


### Bug Fixes

* **posts:** Remove `serverless-plugin-tracing`. ([0135a5e](https://github.com/randytarampi/me/commit/0135a5e))







**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.10](https://github.com/randytarampi/me/compare/v0.47.9...v0.47.10) (2018-10-29)


### Bug Fixes

* **package:** Just nuke all these `package-lock`s for now. ([a6c7d72](https://github.com/randytarampi/me/commit/a6c7d72))





## [0.47.9](https://github.com/randytarampi/me/compare/v0.47.8...v0.47.9) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.8](https://github.com/randytarampi/me/compare/v0.47.7...v0.47.8) (2018-10-29)


### Bug Fixes

* **posts:** Don't webpack in `production` mode. ([e15494e](https://github.com/randytarampi/me/commit/e15494e))





## [0.47.7](https://github.com/randytarampi/me/compare/v0.47.6...v0.47.7) (2018-10-29)


### Bug Fixes

* **posts:** I don't know how this isn't creating a `Promise` in `ca-central-1`, but try this. ([56348a3](https://github.com/randytarampi/me/commit/56348a3))
* **posts:** Webpack explicitly targets `node`. ([c205b93](https://github.com/randytarampi/me/commit/c205b93))


### Reverts

* chore(posts): Don't use `console` when logging failed raven pushes. ([720b400](https://github.com/randytarampi/me/commit/720b400))





## [0.47.6](https://github.com/randytarampi/me/compare/v0.47.5...v0.47.6) (2018-10-29)


### Bug Fixes

* **posts:** Correct `*_URL` environment variables. ([92ca171](https://github.com/randytarampi/me/commit/92ca171))





## [0.47.5](https://github.com/randytarampi/me/compare/v0.47.4...v0.47.5) (2018-10-29)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.4](https://github.com/randytarampi/me/compare/v0.47.3...v0.47.4) (2018-10-29)


### Bug Fixes

* **posts:** Enable `serverless-plugin-tracing`. ([2ee492d](https://github.com/randytarampi/me/commit/2ee492d))





## [0.47.3](https://github.com/randytarampi/me/compare/v0.47.2...v0.47.3) (2018-10-28)


### Bug Fixes

* **posts:** `XRayedAwsSdk.dynamoDB` -> `XRayedAwsSdk.DynamoDB`. ([7068d17](https://github.com/randytarampi/me/commit/7068d17))





## [0.47.2](https://github.com/randytarampi/me/compare/v0.47.1...v0.47.2) (2018-10-28)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.47.1](https://github.com/randytarampi/me/compare/v0.47.0...v0.47.1) (2018-10-28)


### Bug Fixes

* **posts:** RSS file is served with `Content-Disposition: attachment`. ([9bbbb8b](https://github.com/randytarampi/me/commit/9bbbb8b))





# [0.47.0](https://github.com/randytarampi/me/compare/v0.46.1...v0.47.0) (2018-10-28)


### Bug Fixes

* **posts:** `parseQuerystringParameters` should always return an object. ([85f0dab](https://github.com/randytarampi/me/commit/85f0dab))
* Lock down `immutable@4.0.0-rc.10`. ([fc34855](https://github.com/randytarampi/me/commit/fc34855))


### Features

* **posts:** `augmentUrlWithTrackingParams` for each RSS link. ([e5b2083](https://github.com/randytarampi/me/commit/e5b2083))
* **posts:** Add RSS support. ([7ed77dd](https://github.com/randytarampi/me/commit/7ed77dd)), closes [randytarampi/me.blog#3](https://github.com/randytarampi/me.blog/issues/3)





## [0.46.1](https://github.com/randytarampi/me/compare/v0.46.0...v0.46.1) (2018-10-26)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.46.0](https://github.com/randytarampi/me/compare/v0.45.8...v0.46.0) (2018-10-26)


### Features

* **posts:** `SearchParams` buys into `castDatePropertyToDateTime`. ([e97465f](https://github.com/randytarampi/me/commit/e97465f))





## [0.45.8](https://github.com/randytarampi/me/compare/v0.45.7...v0.45.8) (2018-10-24)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.45.7](https://github.com/randytarampi/me/compare/v0.45.6...v0.45.7) (2018-10-22)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.45.6](https://github.com/randytarampi/me/compare/v0.45.5...v0.45.6) (2018-10-21)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.45.5](https://github.com/randytarampi/me/compare/v0.45.4...v0.45.5) (2018-10-21)


### Bug Fixes

* **posts:** Forcibly exclude `aws-sdk` from webpacked bundles. ([71d8425](https://github.com/randytarampi/me/commit/71d8425))





## [0.45.4](https://github.com/randytarampi/me/compare/v0.45.3...v0.45.4) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.45.3](https://github.com/randytarampi/me/compare/v0.45.2...v0.45.3) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.45.2](https://github.com/randytarampi/me/compare/v0.45.1...v0.45.2) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.45.1](https://github.com/randytarampi/me/compare/v0.45.0...v0.45.1) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.45.0](https://github.com/randytarampi/me/compare/v0.44.0...v0.45.0) (2018-10-20)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.44.0](https://github.com/randytarampi/me/compare/v0.43.13...v0.44.0) (2018-10-19)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.13](https://github.com/randytarampi/me/compare/v0.43.12...v0.43.13) (2018-10-18)


### Bug Fixes

* **posts:** `processCaptionHtml` also works on `ol` and `ul` elements. ([8450eff](https://github.com/randytarampi/me/commit/8450eff))
* **posts:** Only `processCaptionHtml` for Tumblr `Photo`s. ([41deda7](https://github.com/randytarampi/me/commit/41deda7))





## [0.43.12](https://github.com/randytarampi/me/compare/v0.43.11...v0.43.12) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.11](https://github.com/randytarampi/me/compare/v0.43.10...v0.43.11) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.10](https://github.com/randytarampi/me/compare/v0.43.9...v0.43.10) (2018-10-18)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.9](https://github.com/randytarampi/me/compare/v0.43.8...v0.43.9) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.8](https://github.com/randytarampi/me/compare/v0.43.7...v0.43.8) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.7](https://github.com/randytarampi/me/compare/v0.43.6...v0.43.7) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.6](https://github.com/randytarampi/me/compare/v0.43.5...v0.43.6) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.5](https://github.com/randytarampi/me/compare/v0.43.4...v0.43.5) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.4](https://github.com/randytarampi/me/compare/v0.43.3...v0.43.4) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.3](https://github.com/randytarampi/me/compare/v0.43.2...v0.43.3) (2018-10-17)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.2](https://github.com/randytarampi/me/compare/v0.43.1...v0.43.2) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.43.1](https://github.com/randytarampi/me/compare/v0.43.0...v0.43.1) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.43.0](https://github.com/randytarampi/me/compare/v0.42.2...v0.43.0) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.42.2](https://github.com/randytarampi/me/compare/v0.42.1...v0.42.2) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.42.1](https://github.com/randytarampi/me/compare/v0.42.0...v0.42.1) (2018-10-16)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.42.0](https://github.com/randytarampi/me/compare/v0.41.7...v0.42.0) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.7](https://github.com/randytarampi/me/compare/v0.41.6...v0.41.7) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.6](https://github.com/randytarampi/me/compare/v0.41.5...v0.41.6) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.5](https://github.com/randytarampi/me/compare/v0.41.4...v0.41.5) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.4](https://github.com/randytarampi/me/compare/v0.41.3...v0.41.4) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.3](https://github.com/randytarampi/me/compare/v0.41.2...v0.41.3) (2018-10-15)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.2](https://github.com/randytarampi/me/compare/v0.41.1...v0.41.2) (2018-10-14)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.41.1](https://github.com/randytarampi/me/compare/v0.41.0...v0.41.1) (2018-10-13)

**Note:** Version bump only for package @randy.tarampi/posts





# [0.41.0](https://github.com/randytarampi/me/compare/v0.40.19...v0.41.0) (2018-10-13)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.40.19](https://github.com/randytarampi/me/compare/v0.40.18...v0.40.19) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.40.18](https://github.com/randytarampi/me/compare/v0.40.17...v0.40.18) (2018-10-10)


### Bug Fixes

* **package:** update dynamoose to version 1.0.0 ([47f719e](https://github.com/randytarampi/me/commit/47f719e))





## [0.40.17](https://github.com/randytarampi/me/compare/v0.40.16...v0.40.17) (2018-10-10)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.40.16](https://github.com/randytarampi/me/compare/v0.40.15...v0.40.16) (2018-10-09)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.40.15](https://github.com/randytarampi/me/compare/v0.40.14...v0.40.15) (2018-10-05)

**Note:** Version bump only for package @randy.tarampi/posts





## [0.40.14](https://github.com/randytarampi/me/compare/v0.40.13...v0.40.14) (2018-10-04)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.13"></a>
## [0.40.13](https://github.com/randytarampi/me/compare/v0.40.12...v0.40.13) (2018-09-30)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.12"></a>
## [0.40.12](https://github.com/randytarampi/me/compare/v0.40.11...v0.40.12) (2018-09-30)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.11"></a>
## [0.40.11](https://github.com/randytarampi/me/compare/v0.40.10...v0.40.11) (2018-09-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.10"></a>
## [0.40.10](https://github.com/randytarampi/me/compare/v0.40.9...v0.40.10) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.9"></a>
## [0.40.9](https://github.com/randytarampi/me/compare/v0.40.8...v0.40.9) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.8"></a>
## [0.40.8](https://github.com/randytarampi/me/compare/v0.40.7...v0.40.8) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.7"></a>
## [0.40.7](https://github.com/randytarampi/me/compare/v0.40.6...v0.40.7) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.6"></a>
## [0.40.6](https://github.com/randytarampi/me/compare/v0.40.5...v0.40.6) (2018-09-26)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.5"></a>
## [0.40.5](https://github.com/randytarampi/me/compare/v0.40.4...v0.40.5) (2018-09-25)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.4"></a>
## [0.40.4](https://github.com/randytarampi/me/compare/v0.40.3...v0.40.4) (2018-09-25)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.3"></a>
## [0.40.3](https://github.com/randytarampi/me/compare/v0.40.2...v0.40.3) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.2"></a>
## [0.40.2](https://github.com/randytarampi/me/compare/v0.40.1...v0.40.2) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.1"></a>
## [0.40.1](https://github.com/randytarampi/me/compare/v0.40.0...v0.40.1) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.40.0"></a>
# [0.40.0](https://github.com/randytarampi/me/compare/v0.39.13...v0.40.0) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.13"></a>
## [0.39.13](https://github.com/randytarampi/me/compare/v0.39.12...v0.39.13) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.12"></a>
## [0.39.12](https://github.com/randytarampi/me/compare/v0.39.11...v0.39.12) (2018-09-24)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.11"></a>
## [0.39.11](https://github.com/randytarampi/me/compare/v0.39.10...v0.39.11) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.10"></a>
## [0.39.10](https://github.com/randytarampi/me/compare/v0.39.9...v0.39.10) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.9"></a>
## [0.39.9](https://github.com/randytarampi/me/compare/v0.39.8...v0.39.9) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.8"></a>
## [0.39.8](https://github.com/randytarampi/me/compare/v0.39.7...v0.39.8) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.7"></a>
## [0.39.7](https://github.com/randytarampi/me/compare/v0.39.6...v0.39.7) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.6"></a>
## [0.39.6](https://github.com/randytarampi/me/compare/v0.39.5...v0.39.6) (2018-09-23)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.5"></a>
## [0.39.5](https://github.com/randytarampi/me/compare/v0.39.4...v0.39.5) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.4"></a>
## [0.39.4](https://github.com/randytarampi/me/compare/v0.39.3...v0.39.4) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.3"></a>
## [0.39.3](https://github.com/randytarampi/me/compare/v0.39.2...v0.39.3) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.2"></a>
## [0.39.2](https://github.com/randytarampi/me/compare/v0.39.1...v0.39.2) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.39.1"></a>
## [0.39.1](https://github.com/randytarampi/me/compare/v0.39.0...v0.39.1) (2018-09-22)

**Note:** Version bump only for package @randy.tarampi/posts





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

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.34.3"></a>
## [0.34.3](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.3) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.34.2"></a>
## [0.34.2](https://github.com/randytarampi/me/compare/v0.34.1...v0.34.2) (2018-09-20)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.34.1"></a>
## [0.34.1](https://github.com/randytarampi/me/compare/v0.34.0...v0.34.1) (2018-09-19)


### Bug Fixes

* **posts:** Only show the first photo in a gallery, per [#133](https://github.com/randytarampi/me/issues/133). ([e2f0292](https://github.com/randytarampi/me/commit/e2f0292))





<a name="0.34.0"></a>
# [0.34.0](https://github.com/randytarampi/me/compare/v0.33.2...v0.34.0) (2018-09-18)


### Features

* **posts:** Remove the long unused `local` source. ([6049a9a](https://github.com/randytarampi/me/commit/6049a9a))


### Reverts

* chore(posts): Add a `build` script. ([04e1b8e](https://github.com/randytarampi/me/commit/04e1b8e))





<a name="0.33.2"></a>
## [0.33.2](https://github.com/randytarampi/me/compare/v0.33.1...v0.33.2) (2018-09-18)


### Bug Fixes

* **posts:** Reduce `words` post text in as a string, even when it's an array. ([b554a7f](https://github.com/randytarampi/me/commit/b554a7f))





<a name="0.33.1"></a>
## [0.33.1](https://github.com/randytarampi/me/compare/v0.33.0...v0.33.1) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.33.0"></a>
# [0.33.0](https://github.com/randytarampi/me/compare/v0.32.1...v0.33.0) (2018-09-18)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.32.1"></a>
## [0.32.1](https://github.com/randytarampi/me/compare/v0.32.0...v0.32.1) (2018-09-17)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.32.0"></a>
# [0.32.0](https://github.com/randytarampi/me/compare/v0.31.7...v0.32.0) (2018-09-17)


### Bug Fixes

* Try fixing iOS 6 Safari and IE<=10 brokenness by adding `[@babel](https://github.com/babel)/plugin-transform-proto-to-assign`. ([59b4cc7](https://github.com/randytarampi/me/commit/59b4cc7))





<a name="0.31.7"></a>
## [0.31.7](https://github.com/randytarampi/me/compare/v0.31.6...v0.31.7) (2018-09-16)


### Bug Fixes

* **posts:** Remove errant `"` on the `INSTAGRAM_USER_ID` definition. ([0cf85f3](https://github.com/randytarampi/me/commit/0cf85f3))





<a name="0.31.6"></a>
## [0.31.6](https://github.com/randytarampi/me/compare/v0.31.5...v0.31.6) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.31.5"></a>
## [0.31.5](https://github.com/randytarampi/me/compare/v0.31.4...v0.31.5) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.31.4"></a>
## [0.31.4](https://github.com/randytarampi/me/compare/v0.31.3...v0.31.4) (2018-09-16)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.31.3"></a>
## [0.31.3](https://github.com/randytarampi/me/compare/v0.31.2...v0.31.3) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.31.2"></a>
## [0.31.2](https://github.com/randytarampi/me/compare/v0.31.1...v0.31.2) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.31.1"></a>
## [0.31.1](https://github.com/randytarampi/me/compare/v0.31.0...v0.31.1) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.30.0"></a>
# [0.30.0](https://github.com/randytarampi/me/compare/v0.29.1...v0.30.0) (2018-09-15)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.29.1"></a>
## [0.29.1](https://github.com/randytarampi/me/compare/v0.29.0...v0.29.1) (2018-09-14)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.29.0"></a>
# [0.29.0](https://github.com/randytarampi/me/compare/v0.28.0...v0.29.0) (2018-09-14)


### Features

* **posts:** Pull these usernames out of the top level configuration. ([d2a105e](https://github.com/randytarampi/me/commit/d2a105e)), closes [#54](https://github.com/randytarampi/me/issues/54)





<a name="0.28.0"></a>
# [0.28.0](https://github.com/randytarampi/me/compare/v0.27.1...v0.28.0) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.27.1"></a>
## [0.27.1](https://github.com/randytarampi/me/compare/v0.27.0...v0.27.1) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.27.0"></a>
# [0.27.0](https://github.com/randytarampi/me/compare/v0.26.1...v0.27.0) (2018-09-13)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.26.1"></a>
## [0.26.1](https://github.com/randytarampi/me/compare/v0.26.0...v0.26.1) (2018-09-12)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.26.0"></a>
# [0.26.0](https://github.com/randytarampi/me/compare/v0.25.4...v0.26.0) (2018-09-12)


### Features

* Close [#24](https://github.com/randytarampi/me/issues/24) and fully flesh out module's public interfaces. ([0042eda](https://github.com/randytarampi/me/commit/0042eda)), closes [#67](https://github.com/randytarampi/me/issues/67)





<a name="0.25.4"></a>
## [0.25.4](https://github.com/randytarampi/me/compare/v0.25.3...v0.25.4) (2018-09-12)


### Bug Fixes

* Webpack config defers to `NODE_ENV` for `mode` definition. ([0306f1a](https://github.com/randytarampi/me/commit/0306f1a))





<a name="0.25.3"></a>
## [0.25.3](https://github.com/randytarampi/me/compare/v0.25.2...v0.25.3) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.25.2"></a>
## [0.25.2](https://github.com/randytarampi/me/compare/v0.25.1...v0.25.2) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.25.1"></a>
## [0.25.1](https://github.com/randytarampi/me/compare/v0.25.0...v0.25.1) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.25.0"></a>
# [0.25.0](https://github.com/randytarampi/me/compare/v0.24.7...v0.25.0) (2018-09-11)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.24.2"></a>
## [0.24.2](https://github.com/randytarampi/me/compare/v0.24.1...v0.24.2) (2018-09-09)


### Bug Fixes

* **posts:** `test` (and related) scripts should fail fast, per [#59](https://github.com/randytarampi/me/issues/59). ([9099db5](https://github.com/randytarampi/me/commit/9099db5))





<a name="0.24.0"></a>
# [0.24.0](https://github.com/randytarampi/me/compare/v0.23.12...v0.24.0) (2018-09-06)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.23.9"></a>
## [0.23.9](https://github.com/randytarampi/me/compare/v0.23.8...v0.23.9) (2018-09-05)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.23.5"></a>
## [0.23.5](https://github.com/randytarampi/me/compare/v0.23.4...v0.23.5) (2018-09-04)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.23.1"></a>
## [0.23.1](https://github.com/randytarampi/me/compare/v0.23.0...v0.23.1) (2018-09-02)


### Bug Fixes

* **posts:** `instagramAuthReturn` shouldn't be `private`. ([5b0adaf](https://github.com/randytarampi/me/commit/5b0adaf))
* **posts:** `instagramAuthReturn` shouldn't throw a 500 if you don't have a `code` in your querystring. ([8d3f7e1](https://github.com/randytarampi/me/commit/8d3f7e1))





<a name="0.23.0"></a>
# [0.23.0](https://github.com/randytarampi/me/compare/v0.22.9...v0.23.0) (2018-09-02)


### Features

* Use bunyan for logging per [#78](https://github.com/randytarampi/me/issues/78). ([d03610b](https://github.com/randytarampi/me/commit/d03610b)), closes [#81](https://github.com/randytarampi/me/issues/81) [#81](https://github.com/randytarampi/me/issues/81)





<a name="0.22.9"></a>
## [0.22.9](https://github.com/randytarampi/me/compare/v0.22.8...v0.22.9) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.22.8"></a>
## [0.22.8](https://github.com/randytarampi/me/compare/v0.22.7...v0.22.8) (2018-09-01)


### Bug Fixes

* **posts:** `initializeSources` actually calls `Object.values(sources)`. ([92a02a8](https://github.com/randytarampi/me/commit/92a02a8))





<a name="0.22.7"></a>
## [0.22.7](https://github.com/randytarampi/me/compare/v0.22.6...v0.22.7) (2018-09-01)


### Bug Fixes

* **posts:** Explicitly `initializeSources()` in order to pick up the injected secrets. ([bf6d67f](https://github.com/randytarampi/me/commit/bf6d67f))





<a name="0.22.6"></a>
## [0.22.6](https://github.com/randytarampi/me/compare/v0.22.5...v0.22.6) (2018-09-01)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.22.5"></a>
## [0.22.5](https://github.com/randytarampi/me/compare/v0.22.4...v0.22.5) (2018-09-01)


### Bug Fixes

* **posts:** `initializedSources` is actually a Promised array. ([30dd336](https://github.com/randytarampi/me/commit/30dd336))





<a name="0.22.4"></a>
## [0.22.4](https://github.com/randytarampi/me/compare/v0.22.3...v0.22.4) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.22.3"></a>
## [0.22.3](https://github.com/randytarampi/me/compare/v0.22.2...v0.22.3) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.22.2"></a>
## [0.22.2](https://github.com/randytarampi/me/compare/v0.22.1...v0.22.2) (2018-08-31)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.22.1"></a>
## [0.22.1](https://github.com/randytarampi/me/compare/v0.22.0...v0.22.1) (2018-08-31)


### Bug Fixes

* **posts:** Increase posts table read/write capacity to 4 units. ([140cc3d](https://github.com/randytarampi/me/commit/140cc3d))
* **posts:** It's totally unnecessary for these cron tasks to fail and post to the DLQ. ([fba81d0](https://github.com/randytarampi/me/commit/fba81d0))


### Reverts

* fix(posts): It's totally unnecessary for these cron tasks to fail and post to the DLQ. ([2dc1306](https://github.com/randytarampi/me/commit/2dc1306))





<a name="0.22.0"></a>
# [0.22.0](https://github.com/randytarampi/me/compare/v0.21.0...v0.22.0) (2018-08-31)


### Bug Fixes

* **posts:** `createPosts` returns `Post`s via a scan instead of `batchGet`. ([ac2f74d](https://github.com/randytarampi/me/commit/ac2f74d))
* **posts:** `parseQueryStringParametersIntoSearchParams` should call `SearchParams.fromJSON`. ([dec61fb](https://github.com/randytarampi/me/commit/dec61fb))
* **posts:** Bump the DynamoDB throughput since we're running up against the limit during caching operations. ([c01064b](https://github.com/randytarampi/me/commit/c01064b))
* **posts:** Instagram `allPostsGetter` passes an id into `beforeId`. ([5c10ac6](https://github.com/randytarampi/me/commit/5c10ac6))
* **posts:** Reduce posts table read/write capacity units to 1 and 4 respectively. ([b9b9940](https://github.com/randytarampi/me/commit/b9b9940))
* **posts:** Unsplash `sizedPhotos` don't actually specify a height, only a max width. ([9edd69c](https://github.com/randytarampi/me/commit/9edd69c))





<a name="0.21.0"></a>
# [0.21.0](https://github.com/randytarampi/me/compare/v0.20.6...v0.21.0) (2018-08-31)


### Bug Fixes

* **posts:** Actually load *all* Posts from each service. ([6e7511f](https://github.com/randytarampi/me/commit/6e7511f)), closes [#73](https://github.com/randytarampi/me/issues/73)


### Features

* **posts:** Sketch out a generic solution to pulling *all* posts at once. ([9491412](https://github.com/randytarampi/me/commit/9491412)), closes [#73](https://github.com/randytarampi/me/issues/73)





<a name="0.20.2"></a>
## [0.20.2](https://github.com/randytarampi/me/compare/v0.20.1...v0.20.2) (2018-08-29)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.20.0"></a>
# [0.20.0](https://github.com/randytarampi/me/compare/v0.19.6...v0.20.0) (2018-08-28)


### Bug Fixes

* **posts:** Resolve forgotten reference to `widthSorter`. ([1f34c90](https://github.com/randytarampi/me/commit/1f34c90))





<a name="0.19.4"></a>
## [0.19.4](https://github.com/randytarampi/me/compare/v0.19.3...v0.19.4) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.19.3"></a>
## [0.19.3](https://github.com/randytarampi/me/compare/v0.19.2...v0.19.3) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.19.2"></a>
## [0.19.2](https://github.com/randytarampi/me/compare/v0.19.1...v0.19.2) (2018-08-27)


### Bug Fixes

* **posts:** Build a new `POSTS_DYNAMODB_TABLE` for the schema changes in [#62](https://github.com/randytarampi/me/issues/62). ([0bb2412](https://github.com/randytarampi/me/commit/0bb2412))





<a name="0.19.1"></a>
## [0.19.1](https://github.com/randytarampi/me/compare/v0.19.0...v0.19.1) (2018-08-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.19.0"></a>
# [0.19.0](https://github.com/randytarampi/me/compare/v0.18.4...v0.19.0) (2018-08-27)


### Bug Fixes

* **jsx:** Prioritize `Post.datePublished` over `Post.dateCreated`. ([539d54e](https://github.com/randytarampi/me/commit/539d54e))
* **posts:** Parse flickr response's `datetaken` property properly. ([ecdb1ea](https://github.com/randytarampi/me/commit/ecdb1ea))





<a name="0.18.2"></a>
## [0.18.2](https://github.com/randytarampi/me/compare/v0.18.1...v0.18.2) (2018-08-24)


### Bug Fixes

* **posts:** Update the `dynamodb` install directory for `dynamodb-localhost`. ([749097e](https://github.com/randytarampi/me/commit/749097e))





<a name="0.18.1"></a>
## [0.18.1](https://github.com/randytarampi/me/compare/v0.18.0...v0.18.1) (2018-08-24)


### Bug Fixes

* User facing URLs should be `https`, and rooted at `www.randytarampi.ca`. ([f3ee4ea](https://github.com/randytarampi/me/commit/f3ee4ea))
* **posts:** Fix the `cover` script. ([129efe6](https://github.com/randytarampi/me/commit/129efe6)), closes [#53](https://github.com/randytarampi/me/issues/53)





<a name="0.18.0"></a>
# [0.18.0](https://github.com/randytarampi/me/compare/v0.17.1...v0.18.0) (2018-08-24)


### Bug Fixes

* Centralize most of the webpack configuration. ([9e44bb4](https://github.com/randytarampi/me/commit/9e44bb4))


### Features

* **resume:** Add a `Projects` section and link tracking. ([#53](https://github.com/randytarampi/me/issues/53)) ([d8e2ac2](https://github.com/randytarampi/me/commit/d8e2ac2)), closes [#46](https://github.com/randytarampi/me/issues/46) [#19](https://github.com/randytarampi/me/issues/19)
* **resume:** Add PDF resume link tracking via a `CampaignLink`. ([0547bd5](https://github.com/randytarampi/me/commit/0547bd5)), closes [#19](https://github.com/randytarampi/me/issues/19)





<a name="0.17.1"></a>
## [0.17.1](https://github.com/randytarampi/me/compare/v0.17.0...v0.17.1) (2018-08-23)


### Bug Fixes

* **posts:** Fix naked the `*` in the serverless configuration yaml. ([c6d16d2](https://github.com/randytarampi/me/commit/c6d16d2))
* **posts:** Fix the CORS configuration for the `ME-API-VERSION` header. ([e279233](https://github.com/randytarampi/me/commit/e279233))





<a name="0.17.0"></a>
# [0.17.0](https://github.com/randytarampi/me/compare/v0.16.5...v0.17.0) (2018-08-23)


### Bug Fixes

* **posts:** Fix Unsplash API query parameters. ([602c37f](https://github.com/randytarampi/me/commit/602c37f))
* **posts:** Header parsing should be case-insensitive. ([6d5a22d](https://github.com/randytarampi/me/commit/6d5a22d))
* **posts:** Make `SearchParams.orderBy` more explicit. ([618e7dd](https://github.com/randytarampi/me/commit/618e7dd))


### Features

* **posts:** Add a version 2 `get(Posts|Photos|Words)` response. ([b771479](https://github.com/randytarampi/me/commit/b771479)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15) [randytarampi/me.photos#11](https://github.com/randytarampi/me.photos/issues/11) [randytarampi/me.words#1](https://github.com/randytarampi/me.words/issues/1)
* **www:** Rework `Post` fetching and state management. ([#51](https://github.com/randytarampi/me/issues/51)) ([620be7d](https://github.com/randytarampi/me/commit/620be7d)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15) [randytarampi/me.photos#11](https://github.com/randytarampi/me.photos/issues/11) [randytarampi/me.words#1](https://github.com/randytarampi/me.words/issues/1) [#23](https://github.com/randytarampi/me/issues/23) [#12](https://github.com/randytarampi/me/issues/12)





<a name="0.16.4"></a>
## [0.16.4](https://github.com/randytarampi/me/compare/v0.16.3...v0.16.4) (2018-08-23)


### Bug Fixes

* **www:** Load `query-string` and other modules using babel. ([41ec9b4](https://github.com/randytarampi/me/commit/41ec9b4))





<a name="0.16.2"></a>
## [0.16.2](https://github.com/randytarampi/me/compare/v0.16.1...v0.16.2) (2018-08-21)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.16.1"></a>
## [0.16.1](https://github.com/randytarampi/me/compare/v0.16.0...v0.16.1) (2018-08-20)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.16.0"></a>
# [0.16.0](https://github.com/randytarampi/me/compare/v0.15.0...v0.16.0) (2018-08-20)


### Bug Fixes

* **posts:** `getPosts` actually returns the `limit`ed number of `Post`s. ([b7c43f1](https://github.com/randytarampi/me/commit/b7c43f1)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15)
* **posts:** `orderCompartor` -> `orderComparator`. ([370fc99](https://github.com/randytarampi/me/commit/370fc99))
* **posts:** `Post` model queries support `limit`s. ([c0794ef](https://github.com/randytarampi/me/commit/c0794ef)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15)
* **posts:** `posts` depends on `immutable`. ([dba7db9](https://github.com/randytarampi/me/commit/dba7db9)), closes [#23](https://github.com/randytarampi/me/issues/23)
* **posts:** Fix `cachedPostsGetter` and `cachedPostGetter` implementations. ([0bded4e](https://github.com/randytarampi/me/commit/0bded4e))
* **posts:** Pull results out of the cache in descending order. ([48242e8](https://github.com/randytarampi/me/commit/48242e8))
* **posts:** Use a separate `POSTS_DYNAMODB_TABLE` per my note in [#49](https://github.com/randytarampi/me/issues/49). ([ad3c88d](https://github.com/randytarampi/me/commit/ad3c88d))


### Features

* **posts:** `DataSource`s now assume `getPost` is passed `SearchParams`. ([092e0bb](https://github.com/randytarampi/me/commit/092e0bb))
* **posts:** `get(Photos|Posts|Words)` lambdas pull directly from the cache. ([7d678ec](https://github.com/randytarampi/me/commit/7d678ec))
* **posts:** Add some HTTP triggers to populate the cache. ([a6fad56](https://github.com/randytarampi/me/commit/a6fad56))
* **posts:** Fix Dynamoose ranged `SearchParams`. ([3c51a15](https://github.com/randytarampi/me/commit/3c51a15)), closes [randytarampi/me.photos#11](https://github.com/randytarampi/me.photos/issues/11) [randytarampi/me.words#1](https://github.com/randytarampi/me.words/issues/1)
* **posts:** If we can't create a Dynamoose query object, just assume it's a filter object for a scan. ([d24859f](https://github.com/randytarampi/me/commit/d24859f))


### Reverts

* feat(posts): Add some HTTP triggers to populate the cache. ([6b4d643](https://github.com/randytarampi/me/commit/6b4d643))





<a name="0.15.0"></a>
# [0.15.0](https://github.com/randytarampi/me/compare/v0.14.3...v0.15.0) (2018-08-19)


### Features

* **sentry:** Upload sentry artifacts for `dev` builds. ([508cff4](https://github.com/randytarampi/me/commit/508cff4))





<a name="0.14.2"></a>
## [0.14.2](https://github.com/randytarampi/me/compare/v0.14.1...v0.14.2) (2018-08-18)


### Bug Fixes

* **posts:** Caching functions have 60 second timeouts. ([dc61d81](https://github.com/randytarampi/me/commit/dc61d81))
* **posts:** Don't warm the caching functions. ([c3cc53c](https://github.com/randytarampi/me/commit/c3cc53c))





<a name="0.14.1"></a>
## [0.14.1](https://github.com/randytarampi/me/compare/v0.14.0...v0.14.1) (2018-08-18)


### Performance Improvements

* **posts:** Don't waste time sorting photos we're caching. ([3d5bf96](https://github.com/randytarampi/me/commit/3d5bf96))





<a name="0.14.0"></a>
# [0.14.0](https://github.com/randytarampi/me/compare/v0.13.1...v0.14.0) (2018-08-18)


### Features

* **posts:** Keep the cache warm – pull once every hour. ([41729f1](https://github.com/randytarampi/me/commit/41729f1))





<a name="0.13.1"></a>
## [0.13.1](https://github.com/randytarampi/me/compare/v0.13.0...v0.13.1) (2018-08-18)


### Bug Fixes

* **posts:** Fix lambda execution role permissions. ([1a0be84](https://github.com/randytarampi/me/commit/1a0be84))





<a name="0.13.0"></a>
# [0.13.0](https://github.com/randytarampi/me/compare/v0.12.1...v0.13.0) (2018-08-17)


### Bug Fixes

* **posts:** Remove an errant `'` from `serverless.yml`. ([eea5899](https://github.com/randytarampi/me/commit/eea5899))


### Features

* **posts:** Use `serverless-plugin-warmup` for the `get*` lambdas. ([1646ace](https://github.com/randytarampi/me/commit/1646ace))





<a name="0.12.1"></a>
## [0.12.1](https://github.com/randytarampi/me/compare/v0.12.0...v0.12.1) (2018-08-17)


### Bug Fixes

* **posts:** `getPosts` lambda should handle errors in `configureEnvironment`. ([9af7dfe](https://github.com/randytarampi/me/commit/9af7dfe))





<a name="0.12.0"></a>
# [0.12.0](https://github.com/randytarampi/me/compare/v0.11.3...v0.12.0) (2018-08-17)


### Bug Fixes

* **ci:** Just use `lerna run` to run `cover` and `test` where appropriate. ([81be267](https://github.com/randytarampi/me/commit/81be267))
* **posts:** `npm run pretest:dynamodb-local` right before `cover`/`test`. ([d87fe02](https://github.com/randytarampi/me/commit/d87fe02))
* **posts:** Pull Instagram photos at full(er) size. ([408e8ea](https://github.com/randytarampi/me/commit/408e8ea)), closes [randytarampi/me.photos#12](https://github.com/randytarampi/me.photos/issues/12)
* **posts:** Restore other non-Instagram `PhotoSource`s. ([66a8dd7](https://github.com/randytarampi/me/commit/66a8dd7))





<a name="0.11.3"></a>
## [0.11.3](https://github.com/randytarampi/me/compare/v0.11.2...v0.11.3) (2018-08-15)


### Bug Fixes

* **posts:** Use a 24 hour TTL on the Posts table until I push the cron task to refresh the cache. ([2b8b1e9](https://github.com/randytarampi/me/commit/2b8b1e9))





<a name="0.11.2"></a>
## [0.11.2](https://github.com/randytarampi/me/compare/v0.11.1...v0.11.2) (2018-08-15)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.11.1"></a>
## [0.11.1](https://github.com/randytarampi/me/compare/v0.11.0...v0.11.1) (2018-08-15)


### Bug Fixes

* **posts:** `me.service.client` throws when it receives unexpected responses. ([b86f8e2](https://github.com/randytarampi/me/commit/b86f8e2)), closes [#39](https://github.com/randytarampi/me/issues/39)
* **posts:** Give the lambda role permissions on the subresources of the `POSTS_DYNAMODB_TABLE` ([1d8ea47](https://github.com/randytarampi/me/commit/1d8ea47)), closes [#38](https://github.com/randytarampi/me/issues/38)
* **posts:** Use serverless-dynamodb-local@0.2.30. ([8d5468d](https://github.com/randytarampi/me/commit/8d5468d)), closes [#36](https://github.com/randytarampi/me/issues/36)





<a name="0.11.0"></a>
# [0.11.0](https://github.com/randytarampi/me/compare/v0.10.9...v0.11.0) (2018-08-14)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.10.7"></a>
## [0.10.7](https://github.com/randytarampi/me/compare/v0.10.6...v0.10.7) (2018-08-11)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.10.0"></a>
# [0.10.0](https://github.com/randytarampi/me/compare/v0.9.1...v0.10.0) (2018-08-10)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.9.0"></a>
# [0.9.0](https://github.com/randytarampi/me/compare/v0.8.2...v0.9.0) (2018-08-10)


### Bug Fixes

* **posts:** `${self:provider.service}` -> `${self:service}`. ([027e3a4](https://github.com/randytarampi/me/commit/027e3a4))
* **posts:** `kill` should send `TERM` not `-9`. ([a3b88e0](https://github.com/randytarampi/me/commit/a3b88e0))
* **posts:** `Post` model integration tests timeout after 60s. ([0dcbbd4](https://github.com/randytarampi/me/commit/0dcbbd4))
* **posts:** `sleep 3` before/after starting `dynamodb-local` if we're in a CI environment. ([2da0612](https://github.com/randytarampi/me/commit/2da0612))
* **posts:** Actually set values for the  `stage` and `service_name` tags in Sentry logs. ([34fe591](https://github.com/randytarampi/me/commit/34fe591))
* **posts:** Actually use the `dynamodb-local` installed by `posts`. ([11904d1](https://github.com/randytarampi/me/commit/11904d1))
* **posts:** Add dummy AWS credentials for `dynamoose` in `NODE_ENV=test`. ([1dda518](https://github.com/randytarampi/me/commit/1dda518))
* **posts:** Add test coverage for the `PhotoSource`s. ([e0e50ec](https://github.com/randytarampi/me/commit/e0e50ec)), closes [#12](https://github.com/randytarampi/me/issues/12)
* **posts:** Add test coverage for the `S3` and `Tumblr` `WordSource`s. ([f703f60](https://github.com/randytarampi/me/commit/f703f60)), closes [#12](https://github.com/randytarampi/me/issues/12)
* **posts:** Bleh. Remove extraneous `-` from the `kill` command. ([94dc454](https://github.com/randytarampi/me/commit/94dc454))
* **posts:** Don't kill the entire `dynamodb-local` process group. ([f8b4869](https://github.com/randytarampi/me/commit/f8b4869))
* **posts:** Don't log `info` and `debug` events to Sentry. ([988b2a8](https://github.com/randytarampi/me/commit/988b2a8))
* **posts:** Don't wait for `dynamodb-local` to start. ([84e1657](https://github.com/randytarampi/me/commit/84e1657))
* **posts:** Ensure that we're always `configureEnvironment` before running lambdas. ([5cbd9a0](https://github.com/randytarampi/me/commit/5cbd9a0))
* **posts:** Fix bad bash expression. ([ee530a3](https://github.com/randytarampi/me/commit/ee530a3))
* **posts:** Fix the individual packaging of our serverless functions. ([cdc0c12](https://github.com/randytarampi/me/commit/cdc0c12))
* **posts:** Give the serverless role `dynamodb:*` permissions on `POSTS_DYNAMODB_TABLE`. ([9afc298](https://github.com/randytarampi/me/commit/9afc298))
* **posts:** Make the `(Post|Word)Source` tests integration tests. ([67479b1](https://github.com/randytarampi/me/commit/67479b1))
* **posts:** Maybe dynamodb-local needs a bit of time to spin up? ([1c62357](https://github.com/randytarampi/me/commit/1c62357))
* **posts:** Prefix this path to a jar with `./`. ([cc3cafd](https://github.com/randytarampi/me/commit/cc3cafd))
* **posts:** Troubleshoot Travis build failure. ([77dbbc8](https://github.com/randytarampi/me/commit/77dbbc8))


### Features

* **posts:** `CachedDataSource`s only hit the service when they miss the cache. ([901755c](https://github.com/randytarampi/me/commit/901755c))
* **posts:** Actually hook up `(Photo|Word)Source`s to the cache. ([dc0935d](https://github.com/randytarampi/me/commit/dc0935d))
* **posts:** Actually make sure we're returning `Post`s from the cache. ([f278d9b](https://github.com/randytarampi/me/commit/f278d9b))
* **posts:** Add a `CachedDataSource` to be used by `PhotoSource` and `WordSource`. ([4b34388](https://github.com/randytarampi/me/commit/4b34388))
* **posts:** Add in a DynamoDB persistence (caching) layer for `Post`s. ([44538c3](https://github.com/randytarampi/me/commit/44538c3)), closes [randytarampi/me.photos#15](https://github.com/randytarampi/me.photos/issues/15) [randytarampi/me.photos#11](https://github.com/randytarampi/me.photos/issues/11) [randytarampi/me.words#1](https://github.com/randytarampi/me.words/issues/1)


### Reverts

* fix(posts): `kill` should send `TERM` not `-9`. ([8e86a15](https://github.com/randytarampi/me/commit/8e86a15))
* fix(posts): `sleep 3` before/after starting `dynamodb-local` if we're in a CI environment. ([9be4c00](https://github.com/randytarampi/me/commit/9be4c00))





<a name="0.8.2"></a>
## [0.8.2](https://github.com/randytarampi/me/compare/v0.8.1...v0.8.2) (2018-08-08)


### Bug Fixes

* **jsx:** `.post-body` should infer `p` children. ([6c8d072](https://github.com/randytarampi/me/commit/6c8d072))





<a name="0.8.0"></a>
# [0.8.0](https://github.com/randytarampi/me/compare/v0.7.0...v0.8.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.7.0"></a>
# [0.7.0](https://github.com/randytarampi/me/compare/v0.6.8...v0.7.0) (2018-08-08)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.6.4"></a>
## [0.6.4](https://github.com/randytarampi/me/compare/v0.6.3...v0.6.4) (2018-08-04)


### Bug Fixes

* **posts:** Fix bad `INSTAGRAM_AUTH_REDIRECT_URI` configuration. ([afe5d99](https://github.com/randytarampi/me/commit/afe5d99))





<a name="0.6.0"></a>
# [0.6.0](https://github.com/randytarampi/me/compare/v0.5.1...v0.6.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.5.0"></a>
# [0.5.0](https://github.com/randytarampi/me/compare/v0.4.0...v0.5.0) (2018-08-03)


### Features

* **jsx:** Handle the HTML returned in tumblr photo captions. ([177a9d9](https://github.com/randytarampi/me/commit/177a9d9)), closes [#12](https://github.com/randytarampi/me/issues/12) [randytarampi/me.photos#17](https://github.com/randytarampi/me.photos/issues/17)





<a name="0.4.0"></a>
# [0.4.0](https://github.com/randytarampi/me/compare/v0.3.2...v0.4.0) (2018-08-03)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.3.0"></a>
# [0.3.0](https://github.com/randytarampi/me/compare/v0.2.0...v0.3.0) (2018-08-01)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.2.0"></a>
# [0.2.0](https://github.com/randytarampi/me/compare/v0.1.11...v0.2.0) (2018-07-30)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.1.11"></a>
## [0.1.11](https://github.com/randytarampi/me/compare/v0.1.10...v0.1.11) (2018-07-28)


### Bug Fixes

* **webpack:** The commit env variable in Travis land is `TRAVIS_COMMIT`. ([e32f8ea](https://github.com/randytarampi/me/commit/e32f8ea))





<a name="0.1.10"></a>
## [0.1.10](https://github.com/randytarampi/me/compare/v0.1.9...v0.1.10) (2018-07-28)


### Bug Fixes

* Use `webpack-sentry-plugin` instead of `[@sentry](https://github.com/sentry)/webpack-plugin`. ([5522bab](https://github.com/randytarampi/me/commit/5522bab))





<a name="0.1.9"></a>
## [0.1.9](https://github.com/randytarampi/me/compare/v0.1.8...v0.1.9) (2018-07-28)


### Bug Fixes

* **posts:** Don't require babel to parse `webpack.serverless.config.js`. ([211934c](https://github.com/randytarampi/me/commit/211934c))





<a name="0.1.8"></a>
## [0.1.8](https://github.com/randytarampi/me/compare/v0.1.7...v0.1.8) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.1.7"></a>
## [0.1.7](https://github.com/randytarampi/me/compare/v0.1.6...v0.1.7) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.1.5"></a>
## [0.1.5](https://github.com/randytarampi/me/compare/v0.1.4...v0.1.5) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.1.0"></a>
# [0.1.0](https://github.com/randytarampi/me/compare/v0.0.11...v0.1.0) (2018-07-28)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.0.11"></a>
## [0.0.11](https://github.com/randytarampi/me/compare/v0.0.10...v0.0.11) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.0.10"></a>
## [0.0.10](https://github.com/randytarampi/me/compare/v0.0.9...v0.0.10) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.0.9"></a>
## [0.0.9](https://github.com/randytarampi/me/compare/v0.0.8...v0.0.9) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.0.8"></a>
## [0.0.8](https://github.com/randytarampi/me/compare/v0.0.7...v0.0.8) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.0.7"></a>
## [0.0.7](https://github.com/randytarampi/me/compare/v0.0.6...v0.0.7) (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/posts





<a name="0.0.6"></a>
## 0.0.6 (2018-07-27)

**Note:** Version bump only for package @randy.tarampi/posts
