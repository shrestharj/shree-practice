const myPromise = new Promise((resolve, reject))=>
{
    const success = true;

    if (success) {
        resolve("Promise resolve")
    }
    else {
        reject("Promise rejected")
    }
});