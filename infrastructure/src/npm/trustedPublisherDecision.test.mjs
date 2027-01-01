import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {test} from "node:test";
import {fileURLToPath} from "node:url";

import {inspectTrustedPublishers} from "./trustedPublisherDecision.mjs";

const scriptPath = fileURLToPath(new URL("./trustedPublisherDecision.mjs", import.meta.url));
const expected = {
    repository: "randytarampi/me",
    workflowFile: "release.yml",
    environment: "prd"
};
const matchingEntry = (overrides = {}) => ({
    id: "trust-match",
    type: "github",
    claims: {
        repository: expected.repository,
        workflow_ref: {file: expected.workflowFile},
        environment: expected.environment
    },
    permissions: ["createPackage"],
    ...overrides
});

test("keeps a publisher with the expected claims and publish-only permission", () => {
    assert.deepEqual(inspectTrustedPublishers(JSON.stringify([matchingEntry()]), expected), {
        matchingIds: ["trust-match"],
        staleIds: []
    });
});

test("marks mismatched claims and extra permissions for replacement", () => {
    const wrongEnvironment = matchingEntry({
        id: "wrong-environment",
        claims: {...matchingEntry().claims, environment: "production"}
    });
    const stagedPublisher = matchingEntry({
        id: "staged-publisher",
        permissions: ["createPackage", "createStagedPackage"]
    });

    assert.deepEqual(inspectTrustedPublishers(JSON.stringify([wrongEnvironment, stagedPublisher]), expected), {
        matchingIds: [],
        staleIds: ["wrong-environment", "staged-publisher"]
    });
});

test("handles an empty trust list", () => {
    assert.deepEqual(inspectTrustedPublishers("[]", expected), {matchingIds: [], staleIds: []});
});

test("fails closed when a configuration cannot be revoked by id", () => {
    assert.throws(() => inspectTrustedPublishers(JSON.stringify([{type: "github"}]), expected), /without an id/);
});

test("skips reconciliation in GitHub Actions and emits a notice", () => {
    const result = spawnSync(process.execPath, [scriptPath, "--skip-on-github"], {
        encoding: "utf8",
        env: {...process.env, GITHUB_ACTIONS: "true"}
    });

    assert.equal(result.status, 0);
    assert.match(result.stdout, /Skipping npm trusted-publisher reconciliation/);
});

test("runs the configured Pulumi decision script from the infrastructure source directory", () => {
    const trustedPublishersSource = readFileSync(new URL("./trustedPublishers.ts", import.meta.url), "utf8");
    const configuredPath = trustedPublishersSource.match(/const trustDecisionScriptPath = "([^"]+)";/)?.[1];
    const cwd = fileURLToPath(new URL("..", import.meta.url));

    assert.ok(configuredPath, "trustedPublishers.ts should configure the decision-script path");

    const githubResult = spawnSync(process.execPath, [configuredPath, "--skip-on-github"], {
        cwd,
        encoding: "utf8",
        env: {...process.env, GITHUB_ACTIONS: "true"}
    });

    assert.equal(githubResult.status, 0, githubResult.stderr);
    assert.match(githubResult.stdout, /Skipping npm trusted-publisher reconciliation/);

    const localResult = spawnSync(process.execPath, [configuredPath, "--skip-on-github"], {
        cwd,
        encoding: "utf8",
        env: {...process.env, GITHUB_ACTIONS: "false"}
    });

    assert.equal(localResult.status, 1);
    assert.equal(localResult.stderr, "");
});