function shree(a, callback) {
    console.log("hello" + a);
    callback();
}

function raj() {
    console.log("there")
}
shree("sanjeev", raj);