export const waitFor = async (url, {attempts, intervalMs, children = [], acceptNotFound = false}) => {
    let lastError = "no response";
    let resolveChildFailure;
    const childFailure = new Promise(resolve => { resolveChildFailure = resolve; });
    const listeners = children.map(({child, name}) => {
        const onExit = (code, signal) => resolveChildFailure(new Error(`${name} exited with ${signal ? `signal ${signal}` : `code ${code}`} while waiting for ${url}`));
        const onError = error => resolveChildFailure(new Error(`${name} failed while waiting for ${url}: ${error.message}`));
        child.on("exit", onExit);
        child.on("error", onError);
        if (child.exitCode !== null || child.signalCode !== null) onExit(child.exitCode, child.signalCode);
        return () => {
            child.off("exit", onExit);
            child.off("error", onError);
        };
    });

    try {
        for (let attempt = 1; attempt <= attempts; attempt++) {
            const controller = new AbortController();
            const result = await Promise.race([
                fetch(url, {signal: controller.signal}).then(response => ({response}), error => ({error})),
                childFailure.then(error => ({childError: error}))
            ]);
            if (result.childError) {
                controller.abort();
                throw result.childError;
            }
            if (result.response?.ok || (acceptNotFound && result.response?.status === 404)) return;
            lastError = result.error?.message || `HTTP ${result.response.status}`;
            console.log(`Readiness retry ${attempt}/${attempts} for ${url}: ${lastError}`);

            const delayResult = await Promise.race([
                new Promise(resolve => setTimeout(resolve, intervalMs)).then(() => ({})),
                childFailure.then(error => ({childError: error}))
            ]);
            if (delayResult.childError) throw delayResult.childError;
        }
        throw new Error(`Timed out waiting for ${url} after ${attempts} attempts; last error: ${lastError}`);
    } finally {
        listeners.forEach(removeListeners => removeListeners());
    }
};
