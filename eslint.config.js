import js from "@eslint/js";
import importPlugin from "eslint-plugin-import";
import reactPlugin from "eslint-plugin-react";
import globals from "globals";

const buildGlobals = {
    Promise: "readonly",
    __BUILD_IS_DEVELOPMENT__: "readonly",
    __BUILD_IS_PUBLISHED__: "readonly",
    __BUILD_NODE_ENV__: "readonly",
    __BUILD_BABEL_ENV__: "readonly",
    __ASSET_URL__: "readonly",
    __RESUME_ASSET_URL__: "readonly",
    __LETTER_ASSET_URL__: "readonly",
    __APP_URL__: "readonly",
    __CODE_APP_URL__: "readonly",
    __WORDS_APP_URL__: "readonly",
    __POSTS_APP_URL__: "readonly",
    __MAP_APP_URL__: "readonly",
    __PHOTOS_APP_URL__: "readonly",
    __RESUME_APP_URL__: "readonly",
    __LETTER_APP_URL__: "readonly",
    __POSTS_FEED_URL__: "readonly",
    __PHOTOS_SERVICE_URL__: "readonly",
    __WORDS_SERVICE_URL__: "readonly",
    __POSTS_SERVICE_URL__: "readonly",
    __RESUME_SERVICE_URL__: "readonly",
    __LETTER_SERVICE_URL__: "readonly",
    __PUBLISHED_RESUME_URL__: "readonly",
    __PUBLISHED_LETTER_URL__: "readonly",
    __CAMPAIGN_SOURCE__: "readonly",
    __CAMPAIGN_MEDIUM__: "readonly",
    __CAMPAIGN_NAME__: "readonly",
    __CAMPAIGN_TERM__: "readonly",
    __CAMPAIGN_CONTENT__: "readonly",
    __RESUME_STYLES_PATH__: "readonly",
    __LETTER_STYLES_PATH__: "readonly",
    __PRINTABLE_TEMPLATE_PATH__: "readonly",
    __RESUME_PACKAGE_NAME__: "readonly",
    __LETTER_PACKAGE_NAME__: "readonly",
    __ME_PERSON_NAME__: "readonly",
    __GCP_API_KEY__: "readonly",
    __SW_BUNDLE_PATH__: "readonly"
};

export default [
    {
        ignores: [
            "**/node_modules/**",
            "**/dist/**",
            "**/build/**",
            "**/docs/**",
            "**/coverage/**",
            "**/.nyc_output/**",
            "**/.serverless/**",
            "**/.webpack/**",
            "**/.dynamodb/**",
            "**/.idea/**",
            // NOTE-RT: private local diagnostic artifacts are ignored globally by Git and are not
            // repository source; do not make `yarn lint` depend on whichever probes a developer has.
            "**/.slim/**",
            // NOTE-RT: Yarn's own bundled releases. Linting `.yarn/releases/yarn-*.js` accounted for
            // 7,805 of the 8,376 problems `yarn lint` reported, which buried every real one.
            "**/.yarn/**",
            // NOTE-RT: Nx's persistent build cache replays recorded outputs (including compiled
            // copies of linted source); linting it accounted for 429 false hits on the
            // no-restricted-syntax defaultProps guard.
            "**/.nx/**",
            // NOTE-RT: `infrastructure/` is the only TypeScript in the repo, and this config has no
            // TypeScript parser — `js.configs.recommended` applies to every file, so without this
            // every `.ts` file would fail to parse. Adding `typescript-eslint` to lint one leaf
            // workspace would change the parser for the whole monorepo; that workspace is instead
            // type-checked by `tsc --noEmit` (its `build` script), which CI runs.
            "**/*.ts"
        ]
    },
    js.configs.recommended,
    reactPlugin.configs.flat.recommended,
    {
        // NOTE-RT: settings don't merge across flat-config blocks, they replace — so this has to be
        // stated globally, or every block that sets `settings` leaves the plugin guessing and
        // warning on every run.
        settings: {
            react: {
                version: "19.2"
            }
        }
    },
    {
        files: ["**/*.{js,jsx}"],
        plugins: {
            import: importPlugin
        },
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                }
            },
            globals: {
                ...globals.node,
                ...globals.browser,
                ...globals.mocha,
                ...buildGlobals
            }
        },
        settings: {
            react: {
                version: "19.2"
            },
            "import/resolver": {
                node: {
                    extensions: [".js", ".jsx", ".json"]
                }
            },
            // NOTE-RT: `eslint-import-resolver-node` predates package `exports` maps and only reads
            // `main`/`module`, so it cannot see these — all three are declared dependencies that
            // resolve fine at runtime. This is a resolver limitation, not a missing package.
            "import/core-modules": [
                "react-router",
                "@octokit/rest",
                "unsplash-js"
            ]
        },
        rules: {
            "no-useless-escape": "warn",
            eqeqeq: "error",
            semi: "error",
            quotes: ["error", "double"],
            "react/no-find-dom-node": "off",
            "react/no-unescaped-entities": "off",
            "react/prop-types": ["error", {ignore: ["children"]}],
            // NOTE-RT: React 19's jsx-runtime silently drops defaultProps on function and
            // memo-wrapped function components (three audit passes needed to close this class:
            // plain functions, react-redux's memo-wrapped Connect wrappers, and one straggler).
            // Class components are unaffected and may keep defaultProps. Any new default must be
            // a destructured parameter default, an explicit prop at the call site, or a closure
            // fallback (mapState/mapDispatchToProps).
            "no-restricted-syntax": ["error", {
                selector: "AssignmentExpression[left.property.name='defaultProps']",
                message: "defaultProps is silently ignored for function and memo-wrapped function components under React 19. Use destructured parameter defaults, explicit props at the call site, or a connect() closure fallback instead. Class components may set defaultProps, but prefer a static class property or constructor assignment so this rule stays quiet legitimately."
            }],
            "import/named": "error",
            "import/export": "error",
            "import/no-mutable-exports": "error",
            "import/first": "error",
            "import/no-duplicates": "error",
            "import/no-unresolved": "error",
            "import/default": "error",
            "no-global-assign": "error"
        }
    },
    {
        // NOTE-RT: prop-type validation is a production concern. Test files stand up throwaway
        // inline components purely as render probes, and declaring `propTypes` for those adds
        // ceremony without catching anything.
        files: ["**/test/**/*.{js,jsx}"],
        rules: {
            "react/prop-types": "off"
        }
    },
    {
        // NOTE-RT: `.cjs` is how this repo spells "this file has to be CommonJS" — see
        // docs/CONVENTIONS.md. Without a block of its own, `require`/`module`/`__dirname` are
        // undefined globals: the twelve `mocha.config.cjs` files alone reported 17 each.
        files: ["**/*.cjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",
            globals: {
                ...globals.node,
                ...globals.commonjs
            }
        }
    },
    {
        // NOTE-RT: infrastructure helpers are native Node ESM scripts inside the TypeScript
        // workspace; unlike `scripts/*.mjs`, they do not live under a top-level scripts directory.
        files: ["infrastructure/**/*.mjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.node
            }
        }
    },
    {
        // NOTE-RT: standalone probe/debug scripts (e.g. packages/*/scripts/*.mjs) run under
        // Node, not through the bundler — they get node globals so `URL`/`console` resolve.
        files: ["**/scripts/**/*.mjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.node
            }
        }
    },
    {
        // NOTE-RT: these scripts pass callbacks to the browser automation runtime, so their
        // `window`/`document` references are browser globals while the outer module runs in Node.
        files: ["scripts/feed-v5-local.mjs", "scripts/map-jitter-probe.mjs"],
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.browser
            }
        }
    }
];
