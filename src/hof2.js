function addTen(num) {
    return num + 10;
}

function calculate(number, callback) {
    console.log(callback(number));
}

calculate(12, addTen);
calculate(102, addTen);
calculate(27, addTen);