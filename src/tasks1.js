function makePromiseWithConstructor(itShouldResolve) {
    return new Promise((resolve, reject) => {
        if (itShouldResolve) {
            resolve("Success!");
        } else {
            reject("Failed!");
        }
    });
}

function checkEvenNumber(number) {
    return new Promise((resolve, reject) => {
        if (number % 2 === 0) {
            resolve(number);
        } else {
            reject("Число є непарним");
        }
    });
}

function validateEmail(email) {
    return new Promise((resolve, reject) => {
        if (email.includes("@") && email.includes(".")) {
            resolve(email);
        } else {
            reject("Невалідний email");
        }
    });
}

module.exports = {
    makePromiseWithConstructor,
    checkEvenNumber,
    validateEmail
};