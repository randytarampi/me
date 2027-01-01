import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";

export const inspectTrustedPublishers = (response, expected) => {
    const body = response.trim() ? JSON.parse(response) : [];
    const entries = Array.isArray(body) ? body : body ? [body] : [];
    const matchingIds = [];
    const staleIds = [];

    for (const entry of entries) {
        if (!entry.id) {
            throw new Error("npm trust list returned a configuration without an id; refusing to replace it");
        }

        const permissions = Array.isArray(entry.permissions) ? entry.permissions : [];
        const matches = entry.type === "github" &&
            entry.claims?.repository === expected.repository &&
            entry.claims?.workflow_ref?.file === expected.workflowFile &&
            entry.claims?.environment === expected.environment &&
            permissions.length === 1 &&
            permissions[0] === "createPackage";

        (matches ? matchingIds : staleIds).push(entry.id);
    }

    if (matchingIds.length > 1) {
        throw new Error("npm trust list returned multiple matching configurations; refusing to choose one");
    }

    return {matchingIds, staleIds};
};

const run = () => {
    if (process.argv[2] === "--skip-on-github") {
        if (process.env.GITHUB_ACTIONS === "true") {
            process.stdout.write("Skipping npm trusted-publisher reconciliation in GitHub Actions; Pulumi records this command as applied.\n");
            return 0;
        }

        return 1;
    }

    const [repository, workflowFile, environment] = process.argv.slice(2);
    if (!repository || !workflowFile || !environment) {
        throw new Error("Expected repository, workflow file and environment arguments");
    }

    const result = inspectTrustedPublishers(readFileSync(0, "utf8"), {
        repository,
        workflowFile,
        environment
    });
    process.stdout.write(JSON.stringify(result));
    return 0;
};

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
    try {
        process.exitCode = run();
    } catch (error) {
        process.stderr.write(`${error.message}\n`);
        process.exitCode = 1;
    }
}