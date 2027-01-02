import {spawn} from "node:child_process";
import {assertNode24} from "./feed-v5-runtime.mjs";
import {waitFor} from "./feed-v5-readiness.mjs";

assertNode24();
const root = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const children = new Set();

const spawnChild = (command, args, options = {}) => {
    const child = spawn(command, args, {cwd: root, env: process.env, stdio: "inherit", ...options});
    children.add(child);
    child.once("exit", () => children.delete(child));
    return child;
};

const readinessAttempts = Number.parseInt(process.env.FEED_V5_READINESS_ATTEMPTS || "60", 10);
const readinessIntervalMs = Number.parseInt(process.env.FEED_V5_READINESS_INTERVAL_MS || "500", 10);

const cleanup = () => {
    for (const child of children) {
        try { process.kill(-child.pid, "SIGTERM"); } catch { child.kill("SIGTERM"); }
    }
};

const lifecycle = spawnChild("node", ["scripts/feed-v5-local.mjs"], {detached: true});
process.once("SIGINT", () => { cleanup(); process.exit(130); });
process.once("SIGTERM", () => { cleanup(); process.exit(143); });

try {
    await Promise.all([
        waitFor("http://localhost:3006/posts", {attempts: readinessAttempts, intervalMs: readinessIntervalMs, children: [{child: lifecycle, name: "local feed lifecycle"}]}),
        waitFor("http://localhost:8080/", {attempts: readinessAttempts, intervalMs: readinessIntervalMs, children: [{child: lifecycle, name: "local feed lifecycle"}], acceptNotFound: true})
    ]);

    const browser = spawnChild("node", ["scripts/www-browser.mjs"]);
    const exitCode = await new Promise((resolve, reject) => {
        browser.once("error", reject);
        browser.once("exit", code => resolve(code ?? 1));
        lifecycle.once("exit", code => reject(new Error(`local lifecycle exited during browser gate (${code})`)));
    });
    if (exitCode !== 0) process.exitCode = exitCode;
} finally {
    cleanup();
}
