function sumNumbers(numbers) {
    const sum = numbers.reduce((acc, n) => acc + n, 0);
    return Promise.resolve(sum);
}

function addFullName(user) {

    const newUser = {
        ...user,
        fullName: `${user.firstName} ${user.lastName}`
    };

    return Promise.resolve(newUser);
}

function valuesToPromises(values) {
    return values.map(v => Promise.resolve(v));
}

module.exports = {
    sumNumbers,
    addFullName,
    valuesToPromises
};