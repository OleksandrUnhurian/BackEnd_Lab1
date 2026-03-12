const { makePromiseWithConstructor, checkEvenNumber, validateEmail } = require("./tasks1");
const { sumNumbers, addFullName, valuesToPromises } = require("./tasks2");
const { simpleChain, getUserWithPostCount, safeCalculation } = require("./tasks7");
const { job } = require("./tasksJob");
const { getFastestResponse, parallelComputation } = require("./tasks10");
const { fetchTodos } = require("./apiTask");
const { ControllableQueue } = require("./queueBasic");
const { MonitoredQueue } = require("./queueMonitor");
const { UniversalQueue } = require("./queueUniversal");

console.log("Program started");

// ==================== ТЕСТ 1.1 ====================
makePromiseWithConstructor(true)
    .then(res => console.log("Тест 1.1 (resolve):", res))
    .catch(err => console.log("Error:", err));

makePromiseWithConstructor(false)
    .then(() => console.log("Should not run"))
    .catch(err => console.log("Тест 1.1 (reject):", err));


// ==================== ТЕСТ 1.2 ====================
checkEvenNumber(4)
    .then(num => console.log("Тест 1.2 (even):", num))
    .catch(err => console.log("Error:", err));

checkEvenNumber(5)
    .then(() => console.log("Should not run"))
    .catch(err => console.log("Тест 1.2 (odd):", err));


// ==================== ТЕСТ 1.3 ====================
validateEmail("test@example.com")
    .then(email => console.log("Тест 1.3 (valid):", email))
    .catch(err => console.log("Error:", err));

validateEmail("invalid-email")
    .then(() => console.log("Should not run"))
    .catch(err => console.log("Тест 1.3 (invalid):", err));

// ==================== ТЕСТ 2.2 ====================
sumNumbers([1,2,3,4,5])
    .then(sum => console.log("Тест 2.2:", sum));


// ==================== ТЕСТ 2.3 ====================
addFullName({firstName:"John", lastName:"Doe"})
    .then(user => console.log("Тест 2.3:", user));


// ==================== ТЕСТ 2.6 ====================
const promises = valuesToPromises([1,2,3]);
Promise.all(promises)
    .then(res => console.log("Тест 2.6:", res));


// ==================== ТЕСТ 7.1 ====================
simpleChain()
    .then(res => console.log("Тест 7.1:", res));


// ==================== ТЕСТ 7.3 ====================
getUserWithPostCount(123)
    .then(res => console.log("Тест 7.3:", res));


// ==================== ТЕСТ 7.4 ====================
safeCalculation(10)
    .then(res => console.log("Тест 7.4a:", res));

safeCalculation(-5)
    .then(res => console.log("Тест 7.4b:", res));


// ==================== JOB ====================
const delays = [1000,2000,500,1500];

Promise.all(
    delays.map(d => job(`done ${d}`, d))
).then(results => results.forEach(r => console.log(r)));


// ==================== ТЕСТ 10.1 ====================
getFastestResponse([1000,500,2000,300])
    .then(res => console.log("Тест 10.1:", res));


// ==================== ТЕСТ 10.6 ====================
parallelComputation()
    .then(res => console.log("Тест 10.6:", res));


// ==================== API ====================
fetchTodos();


// ==================== QUEUE 21.3 ====================
const queue3 = new ControllableQueue();

queue3.add(()=>Promise.resolve(console.log("Task A")));
queue3.add(()=>Promise.resolve(console.log("Task B")));

setTimeout(()=>{
    queue3.pause();
    console.log("Queue paused");
},100);

setTimeout(()=>{
    queue3.add(()=>Promise.resolve(console.log("Task C")));
    queue3.resume();
    console.log("Queue resumed");
},500);


// ==================== QUEUE 21.6 ====================
const queue6 = new MonitoredQueue({
    onStart:(i)=>console.log(`Starting task ${i+1}`),
    onComplete:(i)=>console.log(`Task ${i+1} completed`),
    onError:(i,e)=>console.log(`Task ${i+1} failed`, e.message)
});

queue6.add(()=>Promise.resolve("OK"));
queue6.add(()=>Promise.reject(new Error("Fail")));
queue6.add(()=>Promise.resolve("OK"));


// ==================== QUEUE 21.7 ====================
const queue7 = new UniversalQueue({
    concurrency:2,
    maxRetries:2,
    onComplete:(task,res)=>console.log("Completed:",res),
    onDrain:()=>console.log("All tasks completed")
});

for(let i=1;i<=5;i++){
    queue7.add(()=>new Promise(resolve=>{
        setTimeout(()=>resolve(`Task ${i}`),Math.random()*500);
    }));
}

