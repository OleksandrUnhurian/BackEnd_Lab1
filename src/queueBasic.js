class ControllableQueue {

    constructor() {
        this.queue = [];
        this.processing = false;
        this.paused = false;
    }

    add(promiseFactory) {
        this.queue.push(promiseFactory);
        if (!this.processing) this.process();
    }

    pause() {
        this.paused = true;
    }

    resume() {
        this.paused = false;
        this.process();
    }

    async process() {

        if (this.processing) return;
        this.processing = true;

        while (this.queue.length) {

            if (this.paused) {
                this.processing = false;
                return;
            }

            const task = this.queue.shift();
            await task();

        }

        this.processing = false;
    }
}

module.exports = { ControllableQueue };