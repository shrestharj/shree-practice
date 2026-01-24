function makeUpper(nam) {
    return nam.toUpperCase();
}

function handleName(name, callback) {
    console.log(callback(name));
}

handleName("shrestha", makeUpper);