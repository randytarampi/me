import * as pulumi from "@pulumi/pulumi";

/**
 * The GitHub repository every trust relationship in this program is anchored to.
 *
 * NOTE-RT: deliberately constants rather than stack config. A stack that pointed at a different
 * repository would not be a different environment, it would be a different program — and making
 * the owner/repo configurable is exactly how an OIDC trust policy ends up with a wildcard in it.
 */
export const githubOwner = "randytarampi";
export const githubRepo = "me";
export const githubRepositoryFullName = `${githubOwner}/${githubRepo}` as const;

/** The branch `release.yml` versions, publishes and deploys from. */
export const defaultBranch = "main";

/**
 * The DIY S3 backend `Pulumi.yaml` points at.
 *
 * NOTE-RT: duplicated from `Pulumi.yaml`'s `backend.url` because the two need it for different
 * reasons and neither can read the other — `Pulumi.yaml` to *find* the state, `src/aws/oidc.ts` to
 * grant the preview role write access to the lock file. Change one, change both.
 */
export const pulumiStateBucket = "randytarampi-me-pulumi-state";

const config = new pulumi.Config("me");

/**
 * `dev` or `prd` — the same two names `service/env.yml`, `deploy.service.yml` and
 * `deploy.pages.yml` already use. Reusing them is what lets the OIDC `sub` condition below be
 * written against a GitHub environment that actually exists.
 */
export const stage = config.require("stage");

/**
 * The region this stack's stage-scoped resources live in — `us-east-1` for `dev`, `ca-central-1`
 * for `prd`, matching where `service`'s `deploy:dev`/`deploy:prd` scripts actually deploy.
 *
 * NOTE-RT: read straight off `aws:region` rather than through `aws.getRegion()`. It is the same
 * value, but as a plain string rather than an `Output`, so it can be interpolated into IAM policy
 * documents and SSM paths without dragging every one of them through an `apply`.
 */
export const region = new pulumi.Config("aws").require("region");

/**
 * Whether this stack owns the resources that exist once per *account* or once per *repository*
 * rather than once per stage — the IAM OIDC provider, the `main` ruleset, the environments, the
 * Actions secret inventory, the Pages settings and the npm trusted publishers.
 *
 * NOTE-RT: IAM and GitHub have no notion of a stage. Two stacks both declaring the same OIDC
 * provider or the same `main` ruleset would collide on the second `pulumi up` and leave that
 * stack permanently stuck, so exactly one stack is nominated as the owner and the other references
 * what it created. `prd` is the owner because it is the stack that must be right.
 */
export const ownsGlobalResources = config.getBoolean("ownsGlobalResources") ?? false;

/**
 * Extra branch patterns permitted to deploy to `dev`, on top of `main`.
 *
 * NOTE-RT: this exists for exactly one purpose, and it is temporary by design. The bootstrap depends
 * on proving the OIDC role and rehearsing a full `dev` deploy from a working branch *before* the
 * merge — but `pulumi up` is what creates the `main`-only deployment branch policy, so after the
 * first `up` the `workflow_dispatch` the rehearsal needs is rejected by the environment before the
 * job starts. Chicken, meet egg.
 *
 * Set it, rehearse, then remove it and `up` again. It applies to the `dev` environment only: the
 * whole point of the branch policy is that production deploys from `main` and nowhere else, and a
 * knob that could relax that is a knob that eventually will.
 *
 * NOTE-RT: set on the **`prd`** stack, despite the name. `src/github/environments.ts` only declares
 * the environments when `ownsGlobalResources` is true, and `prd` is the owner — a GitHub environment
 * exists once per repository, not once per stage. Setting this on `dev` does nothing at all.
 *
 *     pulumi config set --stack prd --path 'me:devDeploymentBranches[0]' 'chore/shippable-backlog'
 *     pulumi config rm  --stack prd --path 'me:devDeploymentBranches[0]'
 */
export const devDeploymentBranches = config.getObject<string[]>("devDeploymentBranches") ?? [];

/**
 * The `sub` claim a GitHub Actions job presents when it declares `environment: <environment>`.
 *
 * NOTE-RT: `randytarampi/me` was created 2018-07-17, so it predates immutable subject claims —
 * GitHub scopes the `repo:owner@<id>/repo@<id>:…` form to repositories created after 2026-07-15 or
 * explicitly opted in. If this repository ever opts in, every trust policy below has to move to
 * the immutable form in the same commit, or every deploy loses its credentials at once.
 *
 * @see https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws
 */
export const environmentSubject = (environment: string) =>
    `repo:${githubRepositoryFullName}:environment:${environment}`;

/**
 * The `sub` claim a `pull_request` job presents when it declares no environment.
 *
 * NOTE-RT: GitHub does not issue OIDC tokens to `pull_request` runs from public forks, so only a
 * branch pushed to this repository — i.e. someone with write access — can present this subject.
 */
export const pullRequestSubject = `repo:${githubRepositoryFullName}:pull_request`;

/** The OIDC issuer and audience GitHub Actions presents to AWS STS. */
export const githubOidcIssuer = "token.actions.githubusercontent.com";
export const githubOidcAudience = "sts.amazonaws.com";

/** Tags applied to everything this program creates, so the console says where it came from. */
export const tags = {
    ManagedBy: "pulumi",
    Project: "me",
    Stage: stage
};
