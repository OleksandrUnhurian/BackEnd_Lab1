class MonitoredQueue {

    constructor(options = {}) {

        this.queue = [];
        this.processing = false;

        this.stats = {
            total: 0,
            completed: 0,
            failed: 0
        };

        this.options = options;
    }

    add(promiseFactory) {

        this.queue.push(promiseFactory);
        this.stats.total++;

        if (!this.processing) this.process();
    }

    async process() {

        this.processing = true;

        let index = 0;

        while (this.queue.length) {

            const task = this.queue.shift();

            try {

                if (this.options.onStart) this.options.onStart(index);

                const result = await task();

                this.stats.completed++;

                if (this.options.onComplete) this.options.onComplete(index, result);

            }
            catch (err) {

                this.stats.failed++;

                if (this.options.onError) this.options.onError(index, err);

            }

            index++;

        }

        this.processing = false;
    }

    getStats() {
        return this.stats;
    }
}

module.exports = { MonitoredQueue };