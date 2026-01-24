function double(num) {
    return num * 2;
}

function processNumber(number, callback) {
    console.log(callback(number));
}

processNumber(5, double);
processNumber(10, double);