class UniversalQueue {

    constructor(options = {}) {
        this.queue = [];
        this.running = 0;
        this.options = options;
    }

    add(promiseFactory, priority = 0) {

        this.queue.push({
            promiseFactory,
            priority,
            retries: 0
        });

        this.queue.sort((a, b) => b.priority - a.priority);

        if (this.options.autoStart !== false) {
            this.process();
        }
    }

    pause() {
        this.options.paused = true;
    }

    resume() {
        this.options.paused = false;
        this.process();
    }

    clear() {
        this.queue = [];
    }

    async process() {

        if (this.options.paused) return;

        while (
            this.running < (this.options.concurrency || 1)
            && this.queue.length
        ) {

            const task = this.queue.shift();

            this.running++;

            task.promiseFactory()
                .then((res) => {

                    if (this.options.onComplete)
                        this.options.onComplete(task, res);

                })
                .catch((err) => {

                    if (task.retries < (this.options.maxRetries || 0)) {
                        task.retries++;
                        this.queue.push(task);
                    }
                    else {
                        if (this.options.onError)
                            this.options.onError(task, err);
                    }

                })
                .finally(() => {

                    this.running--;
                    this.process();

                    if (!this.queue.length && this.running === 0) {
                        if (this.options.onDrain)
                            this.options.onDrain();
                    }

                });

        }
    }
}

module.exports = { UniversalQueue };