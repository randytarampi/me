import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {spawn, spawnSync} from "node:child_process";
import {createServer} from "node:http";
import {test} from "node:test";
import {waitFor} from "./feed-v5-readiness.mjs";

const rootPackage = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("waitFor rejects promptly when a readiness child exits", async t => {
    for (const name of ["Serverless Offline", "webpack dev server", "local feed lifecycle"]) {
        await t.test(name, async () => {
            const child = spawn(process.execPath, ["-e", "setTimeout(() => process.exit(1), 25)"], {stdio: "ignore"});
            const startedAt = Date.now();

            await assert.rejects(waitFor("http://127.0.0.1:1/posts", {
                attempts: 1200,
                intervalMs: 500,
                children: [{child, name}]
            }), new RegExp(`${name} exited with code 1 while waiting`));
            assert.ok(Date.now() - startedAt < 2000, "child failure should not consume the readiness timeout");
        });
    }
});

test("waitFor resolves when the endpoint becomes ready", async () => {
    const server = createServer((request, response) => {
        response.writeHead(request.url === "/missing" ? 404 : 200).end();
    });
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    const {port} = server.address();

    try {
        await waitFor(`http://127.0.0.1:${port}/posts`, {attempts: 2, intervalMs: 10});
        await waitFor(`http://127.0.0.1:${port}/missing`, {attempts: 2, intervalMs: 10, acceptNotFound: true});
    } finally {
        await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    }
});

test("root test script collects reports and preserves the test failure status", () => {
    const result = spawnSync("sh", ["-c", `yarn() { if [ "$2" = "test:actual" ]; then return 7; fi; if [ "$2" = "test:collect" ]; then printf 'collector ran\\n'; return 9; fi; return 99; }; ${rootPackage.scripts.test}`], {encoding: "utf8"});

    assert.equal(result.status, 7);
    assert.match(result.stdout, /collector ran/);
});

test("root test script reports a collection failure when the tests pass", () => {
    const result = spawnSync("sh", ["-c", `yarn() { if [ "$2" = "test:actual" ]; then return 0; fi; if [ "$2" = "test:collect" ]; then return 9; fi; return 99; }; ${rootPackage.scripts.test}`], {encoding: "utf8"});

    assert.equal(result.status, 9);
});
