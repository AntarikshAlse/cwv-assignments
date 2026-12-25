
async function promiseAllWithConcurrencyLimit(tasks, limit) {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new Error("Limit must be a positive integer");
    }

    let index = 0;
    const results = [];
    let executing = [];

    let firstError;
    let hasError = false;

    while (index < tasks.length || executing.length > 0) {

        // 1. Fill available execution slots
        while (
            !hasError &&
            index < tasks.length &&
            executing.length < limit
        ) {
            const currentIndex = index++;

            const promise = Promise.resolve().then(
                () => tasks[currentIndex]()
            );

            const trackedPromise = promise.then(
                result => ({
                    index: currentIndex,
                    status: "fulfilled",
                    result
                }),
                error => ({
                    index: currentIndex,
                    status: "rejected",
                    error
                })
            );

            executing.push({
                index: currentIndex,
                promise: trackedPromise
            });
        }

        // 2. Wait for one task to finish
        const completedTask = await Promise.race(
            executing.map(task => task.promise)
        );

        // 3. Remove completed task
        executing = executing.filter(
            task => task.index !== completedTask.index
        );

        // 4. Process its outcome
        if (completedTask.status === "rejected") {
            if (!hasError) {
                firstError = completedTask.error;
                hasError = true;
            }
        } else {
            results[completedTask.index] = completedTask.result;
        }
    }

    // 5. Throw after all running tasks finish
    if (hasError) {
        throw firstError;
    }

    return results;
}
