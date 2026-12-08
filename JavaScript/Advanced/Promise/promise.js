let promise = new Promise((resolve, reject) => {
    let age = 20;
    if (age >= 18) {
        resolve("Age is valid");
    } else {
        reject("Age is not valid");
    }
});
promise
.then((result) => {
    console.log(result);
})
.catch((error) => {
    console.error(error);
})
.finally(() => {
    console.log("Execution completed");
});