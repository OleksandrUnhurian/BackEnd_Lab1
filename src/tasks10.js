function getFastestResponse(delays) {

    const promises = delays.map(delay =>
        new Promise(resolve =>
            setTimeout(() => resolve(delay), delay)
        )
    );

    return Promise.race(promises);
}

function worker(workerId, complexity) {

    return new Promise(resolve => {

        const startTime = Date.now();

        setTimeout(() => {
            resolve({
                workerId,
                result: `Worker ${workerId} completed`,
                timeTaken: Date.now() - startTime
            });
        }, complexity * Math.random() * 100);

    });
}

function parallelComputation() {

    const workers = [
        worker(1, 1),
        worker(2, 2),
        worker(3, 3),
        worker(4, 4),
        worker(5, 5)
    ];

    return Promise.race(workers);
}

module.exports = {
    getFastestResponse,
    parallelComputation
};