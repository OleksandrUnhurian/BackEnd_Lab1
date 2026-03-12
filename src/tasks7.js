function simpleChain() {
    return Promise.resolve(5)
        .then(n => n * 2)
        .then(n => n + 10)
        .then(n => n.toString());
}

function fetchUserData(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id: userId, username: "user_" + userId });
        }, 100);
    });
}

function fetchUserPosts(user) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                ...user,
                posts: ["Post 1", "Post 2", "Post 3"]
            });
        }, 100);
    });
}

function countPosts(userData) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                ...userData,
                postCount: userData.posts.length
            });
        }, 100);
    });
}

function getUserWithPostCount(userId) {
    return fetchUserData(userId)
        .then(fetchUserPosts)
        .then(countPosts);
}

function validateNumber(number) {
    if (number < 0) {
        throw new Error("Number must be positive");
    }
    return number;
}

function safeCalculation(number) {

    return Promise.resolve(number)
        .then(validateNumber)
        .then(n => n * 2)
        .then(n => n + 5)
        .then(result => ({
            original: number,
            result
        }))
        .catch(err => ({
            error: err.message
        }));
}

module.exports = {
    simpleChain,
    getUserWithPostCount,
    safeCalculation
};